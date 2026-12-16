"""Герои: src/data/heroes.ts из таблицы пользователя.

Запуск из корня проекта (после spells.py и skills.py — герой ссылается на них):
    python -I scripts/import/heroes.py <Olden_Era_Герои.xlsx> <папка Heroes с портретами>

Листы: «Каталог» (фракция, тип, характеристики), «Специализации» (действие
и рост с уровнем героя), «Навыки и магия» (стартовые навыки и заклинания),
«Армии» (стартовые отряды). Не берутся: классы («Рыцарь», «Некромант» — в игре
герои делятся только на воинов и магов) и «Биографии» (в справочнике нет лора).

Навыки, заклинания и существа герой хранит по id: имена сверяются с уже
сгенерированными src/data/skills.ts и spells.ts и со списком существ
калькулятора (src/data/creatures.ts). Неизвестное имя останавливает скрипт —
переименованный навык или новое существо видно сразу, а не битой ссылкой.
"""
import os
import re
import sys
import unicodedata

# -I (рекомендуемый запуск) не кладёт папку скрипта в sys.path — кладём сами
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import load_creatures, load_export, norm, read_sheets, run, write_module  # noqa: E402


# фракция в таблице → id (как в creatures.ts) и папка иконок
FACTIONS = [
    ("Храм", "temple", "Temple"),
    ("Некрополь", "necropolis", "Necropolis"),
    ("Роща", "grove", "Grove"),
    ("Рой", "hive", "Hive"),
    ("Раскол", "schism", "Schism"),
    ("Подземелье", "dungeon", "Dungeon"),
]
FACTION = {ru: (fid, folder) for ru, fid, folder in FACTIONS}

TYPE = {"Воин": "might", "Маг": "magic"}
SKILL_LEVEL = {"Базовый": "basic", "Продвинутый": "advanced"}

# Порядок категорий специализаций в фильтре: от боя к карте
CATEGORIES = [
    "Армия", "Существа", "Удар героя", "Искусное заклинание", "Магия",
    "Аватар", "Концентрация", "Защита", "Навыки", "Развитие", "Ресурсы",
    "Передвижение",
]

# Исправления по проверке в игре (2026-12-16). У Старого лорда Мандалла
# таблица заполнена по английской статье («до конца следующего раунда»),
# а в игре уязвимость цели держится до конца боя — как в русской таблице.
# Числа стартовых армий из английских статей игра подтвердила, поэтому
# столбец «Русская версия вики» не берём.
SPEC_FIXES = {
    "Old Lord Mandall": ("До конца следующего раунда", "До конца боя"),
}


def ascii_name(text):
    """Jänhei → Janhei: убрать диакритику."""
    return unicodedata.normalize("NFKD", text).encode("ascii", "ignore").decode()


def icon_name(en):
    """Имя файла иконки героя: «Zoran, the Self-Founded» → Zoran_the_Self_Founded."""
    name = ascii_name(en)
    name = re.sub(r"['’,!]", "", name)
    name = re.sub(r"[\s\-]+", "_", name.strip())
    return name


def slug(en):
    return re.sub(r"[^a-z0-9]", "", ascii_name(en).lower())


def table(rows):
    """Строки листа после заголовка «Герой | …» → словари по заголовкам."""
    start = next(i for i, r in enumerate(rows) if r.get(1) == "Герой")
    head = rows[start]
    out = []
    for r in rows[start + 1:]:
        if not r.get(1):
            continue
        out.append({head[k]: r.get(k, "") for k in head if head[k]})
    return out


def dash(value):
    return None if value in ("", "—") else value


def main():
    xlsx, icon_dir = sys.argv[1:3]
    sheets = read_sheets(xlsx)
    catalog = table(sheets["Каталог"])
    specs = {r["Герой"]: r for r in table(sheets["Специализации"])}
    starts = {r["Герой"]: r for r in table(sheets["Навыки и магия"])}
    armies = {r["Герой"]: r for r in table(sheets["Армии"])}

    skills = load_export("skills", "SKILLS")
    spells = load_export("spells", "SPELLS")
    skill_by_name = {norm(s["ru"]): s["id"] for s in skills}
    spell_by_name = {norm(s["ru"]): s["id"] for s in spells}
    creatures = load_creatures()
    creature_by_name = {norm(c["ru"]): c for c in creatures}

    def skill_id(name):
        if norm(name) not in skill_by_name:
            sys.exit(f"навык не найден: {name}")
        return skill_by_name[norm(name)]

    def spell_ref(name):
        """«Искусная целебная вода» → (healingwater, True)."""
        masterful = bool(re.match(r"искусн\w+ ", norm(name)))
        base = re.sub(r"^искусн\w+ ", "", norm(name))
        if base not in spell_by_name:
            sys.exit(f"заклинание не найдено: {name}")
        return {"id": spell_by_name[base], "masterful": masterful}

    def creature(name):
        if norm(name) not in creature_by_name:
            sys.exit(f"существо не найдено: {name}")
        return creature_by_name[norm(name)]["id"]

    def spec_creature(effect, faction):
        """«Прирост мечников в городах +1» → Мечник: базовое существо фракции,
        у которого первое слово имени — начало слова из текста (падеж другой)."""
        m = re.match(r"Прирост (.+?) в городах", effect)
        word = norm(m.group(1)).split()[0]
        found = []
        for c in creatures:
            if c["faction"] != faction or c["upgraded"]:
                continue
            first = norm(c["ru"]).split()[0]
            common = len(os.path.commonprefix([word, first]))
            # «чревней» / «Чревень» — общие 4 буквы; «личей» / «Лич» — всё слово
            if common >= min(len(first), 4):
                found.append(c)
        if len(found) != 1:
            sys.exit(f"существо специализации неоднозначно: {effect} → {[c['ru'] for c in found]}")
        return found[0]["id"]

    heroes = []
    for row in catalog:
        name = row["Герой"]
        en = row["Английское имя"]
        fid, folder = FACTION[row["Фракция"]]
        portrait = f"{folder}/{icon_name(en)}.png"
        spec_icon = f"{folder}/Specializations/{icon_name(en)}.png"
        for rel in (portrait, spec_icon):
            if not os.path.exists(os.path.join(icon_dir, rel)):
                sys.exit(f"нет иконки: {rel}")

        sp = specs[name]
        if sp["Категория"] not in CATEGORIES:
            sys.exit(f"новая категория специализации: {sp['Категория']}")
        effect = sp["Действие"]
        if en in SPEC_FIXES:
            old, new = SPEC_FIXES[en]
            if old not in effect:
                sys.exit(f"исправление для {en} не подошло: в таблице уже другой текст")
            effect = effect.replace(old, new)
        spec = {
            "ru": sp["Специализация"],
            "en": sp["Название на английском"],
            "category": sp["Категория"],
            "effect": effect,
            "growth": sp["Бонус за уровни героя"],
            "icon": spec_icon,
        }
        if spec["category"] == "Существа":
            spec["creature"] = spec_creature(spec["effect"], fid)

        st = starts[name]
        start_skills = [{"id": skill_id(st["Фракционный навык"]),
                         "level": SKILL_LEVEL[st["Уровень навыка"]], "faction": True}]
        if dash(st["Второй навык"]):
            start_skills.append({"id": skill_id(st["Второй навык"]), "level": "basic"})
        spell = spell_ref(st["Заклинание"]) if dash(st["Заклинание"]) else None
        if spell and spell["masterful"] != (st["Версия"] == "Искусная"):
            sys.exit(f"версия заклинания не сходится: {name}")
        extra = [spell_ref(s)["id"] for s in (dash(st["Доп. заклинания"]) or "").split("\n") if s.strip()]

        ar = armies[name]
        army = []
        for i in (1, 2, 3):
            unit = dash(ar[{1: "Первый отряд", 2: "Второй отряд", 3: "Третий отряд"}[i]])
            if unit:
                army.append({"creature": creature(unit), "count": ar[f"Число {i}"]})

        heroes.append({
            "id": slug(en),
            "ru": name,
            "en": en,
            "faction": fid,
            "type": TYPE[row["Тип"]],
            "stats": [int(row[k]) for k in ("Атака", "Защита", "Сила магии", "Знания")],
            "portrait": portrait,
            "spec": spec,
            "skills": start_skills,
            "spell": spell,
            "extraSpells": extra,
            "army": army,
        })

    ids = [h["id"] for h in heroes]
    if len(ids) != len(set(ids)):
        sys.exit("повторяются id героев")

    # фракции — общие, FACTIONS из creatures.ts; здесь только герои
    write_module("heroes", "heroes.py", "Olden_Era_Герои.xlsx", ["Hero"], [
        ("SPEC_CATEGORIES", "string[]", CATEGORIES),
        ("HEROES", "Hero[]", heroes),
    ])

    spec_creatures = sum(1 for h in heroes if "creature" in h["spec"])
    print(f"{len(heroes)} героев, {len({h['spec']['en'] for h in heroes})} специализаций, "
          f"существ специализаций: {spec_creatures}")


if __name__ == "__main__":
    run(main)
