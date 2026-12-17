"""Постройки городов для планировщика: src/data/buildings.ts из выгрузки вики.

Запуск из корня проекта:
    python -I scripts/import/buildings.py <папка выгрузки>

В папке выгрузки:
- buildings/ — картинки построек из вики, PNG под именами файлов вики;
- buildings-wiki.json — Cargo-таблица Building официальной вики и её переводы
  (Translation, type=building, ru и en). Выгружена через браузер: прямые
  запросы к вики режет Cloudflare (как — см. DEVELOPMENT.md, «Данные из вики»);
- upgrades-from-game.json — улучшения на выбор у главного здания II–III и
  укреплений I–III. В таблице вики их нет — тексты сняты со скриншотов игры.

Генератор, как и остальные, проверяет исходные PNG, а в данные пишет путь к WebP.
Сами WebP в src/assets/images/buildings/ делает после него
    node scripts/import/icons.mjs buildings <папка выгрузки>/buildings

Поправки к данным вики (сверено со скриншотами игры 2026-12-17):
- у всех уровней укреплений в игре одна картинка — первого уровня;
- Роща и Некрополь ссылаются на одни и те же файлы N_build_Walls_*: под level_1
  в вики лежит ограда Некрополя, под level_2/3 — частокол Рощи;
- картинки жилищ 5-го и 6-го ранга Некрополя лежат в вики под именами друг друга.
"""
import json
import os
import re
import sys

# -I (рекомендуемый запуск) не кладёт папку скрипта в sys.path — кладём сами
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import load_creatures, run, write_module  # noqa: E402

# фракция вики -> фракция проекта, в порядке калькулятора
FACTIONS = [
    ("human", "temple"),
    ("undead", "necropolis"),
    ("nature", "grove"),
    ("demon", "hive"),
    ("unfrozen", "schism"),
    ("dungeon", "dungeon"),
]

RESOURCES = ["gold", "wood", "ore", "gemstones", "crystals", "mercury", "dust", "graal"]

# на всех шаблонах карт построены с начала игры (проверено в игре пользователем):
# цену в игре не узнать, поэтому в данных её нет
START_BUILT = {"Build_Main_L1", "Build_Tier_1_L1"}


def icon_name(b):
    """Имя файла иконки по данным вики — с поправками, см. описание модуля."""
    name, fid, sid, level = b["icon"], b["faction"], b["sid"], int(b["level"])
    if sid == "Build_Wall":
        return {"undead": "N_build_walls_level_1", "nature": "N_build_walls_level_2"}.get(
            fid, re.sub(r"\d$", "1", name))
    if fid == "undead" and sid in ("Build_Tier_5", "Build_Tier_6"):
        other = "6" if sid == "Build_Tier_5" else "5"
        return f"N_build_tier_{other}_level_{level}"
    return name


def hires(creatures, faction, key):
    """Кого нанимает жилище: I уровня — базовое существо ранга, II — оба улучшения.
    Существа без прироста не нанимаются (Огненная личинка Роя того же ранга)."""
    m = re.fullmatch(r"Build_Tier_(\d)_L(\d)", key)
    if not m:
        return None
    tier, upgraded = int(m.group(1)), m.group(2) == "2"
    return [c["id"] for c in creatures
            if c["faction"] == faction and c["tier"] == tier and c["growth"] and c["upgraded"] == upgraded]


def main():
    if len(sys.argv) != 2:
        sys.exit("Запуск: python -I scripts/import/buildings.py <папка выгрузки>")
    folder = sys.argv[1]
    data = json.load(open(os.path.join(folder, "buildings-wiki.json"), encoding="utf-8"))
    upgrades = json.load(open(os.path.join(folder, "upgrades-from-game.json"), encoding="utf-8"))["upgrades"]
    names = {}
    for t in data["translations"]:
        if t["type"] == "building":
            names.setdefault(t["target_id"], {})[t["language"]] = t
    # имя PNG без расширения, строчными -> имя WebP с настоящим регистром (на Linux он важен)
    png = os.path.join(folder, "buildings")
    files = {f[:-4].lower(): f[:-4] + ".webp" for f in os.listdir(png) if f.endswith(".png")}
    creatures = load_creatures()

    buildings, problems = {}, []
    for wiki_id, fid in FACTIONS:
        rows = [b for b in data["buildings"] if b["faction"] == wiki_id]
        keys = {f"{b['sid']}_L{b['level']}" for b in rows}
        items = []
        for b in rows:
            key = f"{b['sid']}_L{b['level']}"
            icon = files.get(icon_name(b).lower())
            if not icon:
                problems.append(f"нет картинки {icon_name(b)}.png ({b['id']})")
            item = {
                "id": key,
                "ru": names[b["id"]]["ru"]["name"],
                "en": names[b["id"]]["en"]["name"],
                "text": names[b["id"]]["ru"]["description"],
                "icon": icon,
                "x": int(b["node_pos_x"]),
                "y": int(b["node_pos_y"]),
                "requires": [p.strip() for p in (b["prereqs"] or "").split(",") if p.strip() in keys],
                "cost": {} if key in START_BUILT else
                        {r: int(b[f"{r}_cost"]) for r in RESOURCES if b[f"{r}_cost"]},
            }
            if key in START_BUILT:
                item["startBuilt"] = True
            hired = hires(creatures, fid, key)
            if hired is not None:
                if not hired:
                    problems.append(f"{fid} {key}: не нашлось существ")
                item["hires"] = hired
                item["weekly"] = int(b["units_weekly"])
            if f"{b['sid']}_L{b['level']}" in upgrades:
                item["upgrades"] = upgrades[key]
            items.append(item)
        # порядок — по столбцам дерева: так же идёт список на телефоне
        items.sort(key=lambda i: (i["x"], i["y"]))
        buildings[fid] = items

    if problems:
        sys.exit("\n".join(problems))

    path = write_module(
        "buildings", "buildings.py", "выгрузки вики (Cargo: Building)", ["Building"],
        [("BUILDINGS", "Record<string, Building[]>", buildings)],
    )
    print(path, {fid: len(items) for fid, items in buildings.items()})


if __name__ == "__main__":
    run(main)
