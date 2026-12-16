"""Артефакты и наборы: src/data/artifacts.ts из таблицы пользователя.

Запуск из корня проекта:
    python -I scripts/import/artifacts.py <Olden_Era_Артефакты.xlsx> <папка Artifacts с иконками>

Листы: «Каталог» (артефакты), «Наборы» (наборы и бонусы), «Свитки» (какие
заклинания бывают в свитке), «Улучшения» (многоуровневые улучшения). Иконки
ищутся по английскому имени; недостающие скрипт печатает.
"""
import json
import os
import re
import sys
import unicodedata

# -I (рекомендуемый запуск) не кладёт папку скрипта в sys.path — кладём сами
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import read_sheets, run, write_module  # noqa: E402


# slot -> id, icon folder. Order = order of groups in the list (as in the catalog).
SLOTS = [
    ("Основное оружие", "mainhand", "Main_Hand"),
    ("Вспомогательное оружие", "offhand", "Off_Hand"),
    ("Доспехи", "armor", "Armor"),
    ("Шлем", "head", "Head"),
    ("Обувь", "boots", "Boots"),
    ("Пояс", "belt", "Belt"),
    ("Плащ", "back", "Back"),
    ("Кольцо", "ring", "Rings"),
    ("Предмет", "item", "Item"),
    ("Реликвия", "relic", "Relic"),
]
RARITY = {"I": 1, "II": 2, "III": 3, "IV": 4}
# свиток в каталоге -> папка вариантов и префикс файлов
SCROLLS = {
    "Магический свиток": "Magic_Scroll",
    "Зачарованный магический свиток": "Enchanted_Magic_Scroll",
    "Мифический магический свиток": "Mythic_Magic_Scroll",
}


def table_rows(rows, header_first):
    out, started = [], False
    for cells in rows:
        values = [cells.get(i, "") for i in range(max(cells) + 1)] if cells else []
        if not started:
            started = values[1:2] == [header_first]
            continue
        if len(values) > 1 and values[1]:
            out.append(values[1:] + [""] * 8)
    return out


def plain(text):
    return unicodedata.normalize("NFKD", text).encode("ascii", "ignore").decode()


def icon_name(en):
    """'Alchemist's Signet-Ring' -> 'Alchemists_Signet_Ring'."""
    return re.sub(r"[\s\-]+", "_", re.sub(r"['’!]", "", plain(en)).strip())


def slug(text):
    return re.sub(r"[^a-z0-9]", "", plain(text).lower())


def dash(value):
    return None if value in ("", "—") else value


def main():
    xlsx, icon_dir = sys.argv[1:3]
    sheets = read_sheets(xlsx)
    problems = []
    slot_by_name = {name: (sid, folder) for name, sid, folder in SLOTS}

    # варианты свитков: свиток -> заклинания (id как у заклинаний)
    scroll_spells = {}
    for r in table_rows(sheets["Свитки"], "Заклинание"):
        _ru, en, scroll = r[:3]
        scroll_spells.setdefault(scroll, []).append({"spell": slug(en), "icon": icon_name(en)})

    # многоуровневые улучшения
    upgrades = {}
    for r in table_rows(sheets["Улучшения"], "Артефакт"):
        name, level, _effect, _first, _step, per_level, total = r[:7]
        upgrades.setdefault(name, []).append({
            "level": int(float(level)), "cost": int(float(per_level)), "total": int(float(total)),
        })

    artifacts, id_by_ru = [], {}
    for r in table_rows(sheets["Каталог"], "Артефакт"):
        ru, en, slot, rarity, effect, upgrade, dust, set_name = r[:8]
        sid, folder = slot_by_name[slot]
        aid = slug(en)
        if ru in SCROLLS:
            prefix = SCROLLS[ru]
            variants = scroll_spells.get(ru, [])
            icon = f"{folder}/{prefix}/{prefix}_{variants[0]['icon']}.png"
            scrolls = [v["spell"] for v in variants]
            for v in variants:
                path = f"{folder}/{prefix}/{prefix}_{v['icon']}.png"
                if not os.path.exists(os.path.join(icon_dir, path)):
                    problems.append(f"нет иконки свитка: {path}")
        else:
            icon = f"{folder}/{icon_name(en)}.png"
            scrolls = None
        if not os.path.exists(os.path.join(icon_dir, icon)):
            problems.append(f"нет иконки: {icon}")
        id_by_ru[ru] = aid
        artifacts.append({
            "id": aid, "ru": ru, "en": en, "slot": sid,
            "rarity": RARITY[rarity.split()[0]],
            # у реликвий список навыков — отдельной строкой в ячейке
            "effect": re.sub(r"\s*\n\s*", " ", effect),
            "upgrade": dash(upgrade),
            "dust": int(float(dust)) if dash(dust) else None,
            "set": None, "set_name": dash(set_name),
            "levels": upgrades.get(ru),
            "scrolls": scrolls,
            "icon": icon,
        })

    sets = []
    for r in table_rows(sheets["Наборы"], "Набор"):
        ru, en, _count, members, bonuses, _wiki_note = r[:6]
        set_id = slug(en)
        member_ids = []
        for name in [m.strip() for m in members.split(",")]:
            if name not in id_by_ru:
                problems.append(f"набор «{ru}»: нет артефакта «{name}»")
                continue
            member_ids.append(id_by_ru[name])
        parsed = []
        # каждый порог набора — своей строкой в ячейке: «3 · текст»
        for part in [p for p in re.split(r"\s*\n\s*", bonuses) if p]:
            count, text = part.split(" · ", 1)
            parsed.append({"count": int(count), "text": text.strip()})
        # столбец «Расхождения со сводкой вики» не берём: значения из карточек
        # артефактов игра подтвердила (2026-12-16)
        sets.append({"id": set_id, "ru": ru, "en": en, "members": member_ids,
                     "bonuses": parsed})

    set_by_name = {s["ru"]: s["id"] for s in sets}
    for a in artifacts:
        name = a.pop("set_name")
        if name:
            if name not in set_by_name:
                problems.append(f"{a['ru']}: неизвестный набор «{name}»")
            a["set"] = set_by_name.get(name)
    # состав набора и поле «Набор» в каталоге должны совпадать
    for s in sets:
        listed = {a["id"] for a in artifacts if a["set"] == s["id"]}
        if listed != set(s["members"]):
            problems.append(f"набор «{s['ru']}»: состав и каталог расходятся")

    slots = [{"id": sid, "name": name} for name, sid, _f in SLOTS]
    write_module("artifacts", "artifacts.py", "Olden_Era_Артефакты.xlsx", ["Artifact", "ArtifactSet", "Group"], [
        ("ARTIFACT_SLOTS", "Group[]", slots),
        ("ARTIFACT_SETS", "ArtifactSet[]", sets),
        ("ARTIFACTS", "Artifact[]", artifacts),
    ])

    print(f"артефактов: {len(artifacts)}, наборов: {len(sets)}, "
          f"многоуровневых: {sum(1 for a in artifacts if a['levels'])}")
    for p in problems:
        print("ПРОБЛЕМА:", p, file=sys.stderr)


if __name__ == "__main__":
    run(main)
