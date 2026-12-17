"""Подробности о существах: src/data/creatureDetails.ts из выгрузки официальной вики.

Запуск из корня проекта:
    python -I scripts/import/creatures.py <olden-era-units-wiki.json>

Выгрузка — таблицы Cargo официальной вики. Вики закрыта Cloudflare
от автоматических запросов, поэтому выгрузку делают из обычного браузера,
со страницы вики, — см. «Данные справочника» в DEVELOPMENT.md.
Существо определяется по русскому имени и записывается под id калькулятора
(src/data/creatures.ts). Оттуда же — имена, фракция, ранг, прирост и числа
для расчёта; здесь — то, чего калькулятору не нужно: инициатива, скорость,
боевой дух, удача, цена, тип атаки, ответный удар, тип существа,
передвижение, общие свойства и собственные способности.

Тексты хранятся один раз: общие свойства («Снайпер», «Дуэлянт»…) и способности
лежат словарями по id, а существо перечисляет id. Существа, помеченные
в игровых данных неиспользуемыми, пропускаются, описания мира (лор) не берутся.
Если числа калькулятора расходятся с вики, скрипт их печатает — сверять в игре.
Неизвестное имя или непереведённая способность останавливает скрипт.
"""
import json
import os
import re
import sys

# -I (рекомендуемый запуск) не кладёт папку скрипта в sys.path — кладём сами
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import load_creatures, norm, run, write_module  # noqa: E402

# поле цены → ресурс (id ресурса в переводах вики)
COSTS = [
    ("gold_cost", "gold"), ("wood_cost", "wood"), ("ore_cost", "ore"),
    ("mercury_cost", "mercury"), ("dust_cost", "dust"),
    ("crystal_cost", "crystals"), ("gemstone_cost", "gemstones"),
]

# Тип атаки → группа для фильтра. Названия и описания — из переводов вики
ATTACK_GROUP = {
    "melee_attack": "melee", "melee_attack_no_counter": "melee",
    "ranged_attack": "ranged", "ranged_attack_no_close": "ranged",
    "ranged_attack_no_range": "ranged", "ranged_attack_no_range_close": "ranged",
    "remote_attack": "reach",
}

# Общие «свойства», которые не свойства: тип атаки и передвижение уже
# показаны отдельно (передвижение берём из move_type: у трёх существ Роя
# в списке «Полёт», а ходят они скачком), «Ближний бой» стрелка — это
# переход в рукопашную, о нём говорит описание выстрела
NOT_PROPS = re.compile(r"^base_passive_(melee|ranged|remote)_attack|^base_passive_(flyer|blink)$|^common_attack_1$")

# Оговорки нет в переводах вики. Текст составлен по образцу соседних
# и сверен с игрой 2026-12-16 («Ядовитая кровь»): совпадает дословно
EXCEPT_FALLBACK = {
    "description_effect_undead_dragon_embodiment_construct_immunities":
        "Не действует на нежить, драконов, воплощения и конструкты",
}

ROMAN_TAIL = re.compile(r"\s+[IVX]+$")


def clean(text, where):
    """Разметка вики → простой текст: перенос строки — \\n, жирный — **…**.
    Формулы в квадратных скобках остаются: их оформляет страница."""
    text = text.replace("<br/>", "\n").replace("<br>", "\n")
    text = re.sub(r"'''(.+?)'''", r"**\1**", text)
    text = re.sub(r"''(.+?)''", r"\1", text)
    text = re.sub(r"(\d)—(\d)", r"\1–\2", text)  # «2—3» в формулах → «2–3»
    if re.search(r"<|\{\{|\[\[|''", text):
        sys.exit(f"неизвестная разметка в {where}: {text!r}")
    return text.strip()


def main():
    src = sys.argv[1]
    data = json.load(open(src, encoding="utf-8"))
    tables = data["tables"]
    tr = {(r["type"], r["target_id"], r["language"]): r for r in tables["Translation"]}

    def name(kind, key, lang="ru"):
        row = tr.get((kind, key, lang))
        if not row or not row["name"]:
            sys.exit(f"нет перевода {kind}/{key}/{lang}")
        return row["name"]

    def text(kind, key):
        return clean(tr[(kind, key, "ru")]["description"], f"{kind}/{key}")

    units = {u["id"]: u for u in tables["Unit"] if u["unused"] != "1"}
    attacks = {a["unit_id"]: a for a in tables["UnitAttack"]}
    by_ru = {norm(name("unit", uid)): uid for uid in units}

    # ── существа калькулятора ↔ записи вики (по русскому имени) ──
    project = load_creatures()
    wiki_of = {}
    for c in project:
        uid = by_ru.get(norm(c["ru"]))
        if uid:
            wiki_of[c["id"]] = uid
        else:
            print(f"пропущено: {c['ru']} — в данных вики нет или помечено unused")
    project = [c for c in project if c["id"] in wiki_of]
    id_of = {uid: cid for cid, uid in wiki_of.items()}
    missing = set(units) - set(id_of)
    if missing:
        sys.exit(f"в вики есть, в калькуляторе нет: {sorted(missing)}")

    # ── общие свойства ──
    props = {}
    for u in units.values():
        for raw in filter(None, u["shared_abilities"].split(",")):
            key = raw[:-5] if raw.endswith("_name") else raw
            if NOT_PROPS.search(key) or key in props:
                continue
            ru = name("unit_ability", key)
            props[key] = {
                "id": key.replace("base_passive_", ""),
                "ru": ru,
                "en": name("unit_ability", key, "en"),
                "family": ROMAN_TAIL.sub("", ru),
                "text": text("unit_ability", key),
            }

    # ── собственные способности: один текст — одна запись ──
    flags_ru = lambda key: name("info_description", key) if key else None

    def except_ru(key):
        """Оговорка к способности: на кого не действует. Одной строки в
        переводах вики нет — составляем её из соседних по образцу."""
        if not key:
            return None
        if ("immunity", key, "ru") in tr:
            return name("immunity", key)
        if key in EXCEPT_FALLBACK:
            return EXCEPT_FALLBACK[key]
        return name("immunity", key)  # остановится с сообщением
    abilities, ability_key = [], {}

    def add_ability(row, kind):
        record = {
            "ru": name("unit_ability", row["ability_id"]),
            "en": name("unit_ability", row["ability_id"], "en"),
            "kind": kind,
            "text": text("unit_ability", row["ability_id"]),
        }
        if kind == "active":
            record["type"] = name("ability_type", row["active_type"])
            # уровень концентрации (заряды) и перезарядка в раундах; −1 и 0 — без перезарядки
            record["energy"] = int(row["energy_level"]) if row["energy_level"] not in ("", "0") else None
            record["cd"] = int(row["cd"]) if row["cd"] not in ("", "0", "-1") else None
            record["flags"] = flags_ru(row["info_description"])
        record["except"] = except_ru(row["excaption_in_tooltip"])
        key = json.dumps(record, ensure_ascii=False, sort_keys=True)
        if key not in ability_key:
            record["id"] = row["ability_id"]
            ability_key[key] = record["id"]
            abilities.append(record)
        return ability_key[key]

    own = {uid: [] for uid in units}
    order = lambda row: int(row["ordinal"] or 0)
    for kind, rows in (("active", tables["UnitAbilityActive"]), ("passive", tables["UnitAbilityPassive"])):
        for row in sorted(rows, key=order):
            if row["unit_id"] in own:
                own[row["unit_id"]].append(add_ability(row, kind))

    # ── типы атаки и типы существ ──
    attack_types = {
        key: {"id": key, "group": group, "ru": name("attack_archetype", key),
              "text": text("attack_archetype", key)}
        for key, group in ATTACK_GROUP.items()
    }
    creature_types = {}
    for key in sorted({u["creature_type"] for u in units.values()}):
        # Три абзаца: описание мира (лор — не берём), диапазоны боевого духа
        # и удачи (у существа свои, точнее — карточка показывает их) и
        # пометка, можно ли поднять погибших в нежить, — её и берём
        paragraphs = text("creature_type", key).split("\n\n")
        if len(paragraphs) != 3:
            sys.exit(f"у типа {key} не три абзаца: {paragraphs}")
        creature_types[key] = {"id": key, "ru": name("creature_type", key), "note": paragraphs[2]}
    movement = {key: {"id": key, "ru": name("movement", key), "text": text("movement", key)}
                for key in ("fly", "teleport")}
    resources = {res: name("resource", res) for _, res in COSTS}

    # ── подробности существ: по id калькулятора ──
    details, mismatches = {}, []
    for c in project:
        u = units[wiki_of[c["id"]]]
        a = attacks[u["id"]]
        if a["default_attack_type"] not in attack_types:
            sys.exit(f"неизвестный тип атаки {a['default_attack_type']} у {c['ru']}")
        wiki_stats = {"hp": int(u["hp"]), "attack": int(u["offence"]), "defense": int(u["defence"]),
                      "dmgMin": int(u["damage_min"]), "dmgMax": int(u["damage_max"])}
        diff = [f"{k} {c[k]} → {v}" for k, v in wiki_stats.items() if c[k] != v]
        if diff:
            mismatches.append(f"{c['ru']}: {', '.join(diff)}")
        details[c["id"]] = {
            "initiative": int(u["initiative"]),
            "speed": int(u["speed"]),
            "morale": [int(u["morale"]), int(u["morale_min"]), int(u["morale_max"])],
            "luck": [int(u["luck"]), int(u["luck_min"]), int(u["luck_max"])],
            "cost": [[res, int(u[field])] for field, res in COSTS if u[field]],
            "attack": a["default_attack_type"],
            # ответный удар: как бьёт и с каким множителем урона (1 — полный)
            "counter": [a["counter_attack_type"], float(a["counter_stat_dmg_mult"] or 1)],
            "type": u["creature_type"],
            "move": u["move_type"] if u["move_type"] in movement else None,
            "props": [props[k]["id"] for k in (
                (raw[:-5] if raw.endswith("_name") else raw) for raw in u["shared_abilities"].split(",") if raw)
                if k in props],
            "abilities": own[u["id"]],
        }

    used_props = {p for d in details.values() for p in d["props"]}
    prop_list = [p for p in props.values() if p["id"] in used_props]

    write_module("creatureDetails", "creatures.py", "выгрузки таблиц официальной вики",
                 ["AttackType", "CreatureAbility", "CreatureDetails", "CreatureProperty", "CreatureType", "Movement"], [
        ("ATTACK_TYPES", "AttackType[]", list(attack_types.values())),
        ("CREATURE_TYPES", "CreatureType[]", list(creature_types.values())),
        ("MOVEMENT", "Movement[]", list(movement.values())),
        # названия ресурсов цены: «Драгоценные камни»
        ("RESOURCES", "Record<string, string>", resources),
        ("CREATURE_PROPERTIES", "CreatureProperty[]", prop_list),
        ("CREATURE_ABILITIES", "CreatureAbility[]", abilities),
        ("CREATURE_DETAILS", "Record<string, CreatureDetails>", details),
    ])

    print(f"существ: {len(details)}, свойств: {len(prop_list)}, способностей: {len(abilities)} (без повторов)")
    for line in mismatches:
        print("ЧИСЛА РАСХОДЯТСЯ С ВИКИ (сверить в игре):", line, file=sys.stderr)


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    run(main)
