"""Навыки и поднавыки: src/data/skills.ts из таблицы пользователя.

Запуск из корня проекта:
    python -I scripts/import/skills.py <Olden_Era_Навыки.xlsx> <Skills.zip> <папка Skills с иконками>

В таблице только русские названия, иконки названы по-английски. Skills.zip
перечисляет их в порядке строк таблицы (базовый уровень, продвинутый, три его
поднавыка, экспертный, три его поднавыка) — по этому порядку они и сопоставлены,
с проверкой: строки уровней должны попасть на файлы Basic_/Advanced_/Expert_.
"""
import json
import os
import re
import sys
import zipfile

# -I (рекомендуемый запуск) не кладёт папку скрипта в sys.path — кладём сами
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import read_sheets, run, write_module  # noqa: E402


# sheet -> category id, label, icon folder. Order = order in the wiki.
CATEGORIES = [
    ("Боевые", "might", "Боевые", "Might"),
    ("Магические", "magic", "Магические", "Magic"),
    ("Общие", "general", "Общие", "General"),
    ("Фракционные", "faction", "Фракционные", "Faction"),
]
LEVELS = {"Базовый": "basic", "Продвинутый": "advanced", "Экспертный": "expert"}
FACTIONS = {
    "Храм": "temple", "Некрополь": "necropolis", "Роща": "grove",
    "Рой": "hive", "Раскол": "schism", "Подземелье": "dungeon",
}


def table_rows(rows, header_first):
    """Rows (from column B) after the header row whose first cell is header_first."""
    out, started = [], False
    for cells in rows:
        values = [cells.get(i, "") for i in range(max(cells) + 1)] if cells else []
        if not started:
            started = values[1:2] == [header_first]
            continue
        if len(values) > 1 and values[1]:
            out.append(values[1:] + [""] * 8)
    return out


def folder_name(en):
    return re.sub(r"\s+", "_", re.sub(r"['’!]", "", en).strip())


def slug(text):
    return re.sub(r"[^a-z0-9]", "", text.lower())


def main():
    xlsx, zip_path, icon_dir = sys.argv[1:4]
    sheets = read_sheets(xlsx)
    problems = []

    # icons of each skill folder, in archive order
    icons = {}
    for name in zipfile.ZipFile(zip_path).namelist():
        parts = name.split("/")
        if len(parts) == 4 and parts[3].endswith(".png"):
            icons.setdefault(f"{parts[1]}/{parts[2]}", []).append(parts[3])

    overview = {}
    for r in table_rows(sheets["Обзор"], "Навык"):
        name, category, access, summary, en = r[:5]
        overview[name] = {"category": category, "access": access, "summary": summary, "en": en}
    id_by_name = {name: slug(o["en"]) for name, o in overview.items()}

    skills = []
    for sheet, category, _label, folder in CATEGORIES:
        rows_by_skill = {}
        for r in table_rows(sheets[sheet], "Навык"):
            rows_by_skill.setdefault(r[0], []).append(r)
        for name, rows in rows_by_skill.items():
            o = overview[name]
            path = f"{folder}/{folder_name(o['en'])}"
            files = icons.get(path, [])
            if len(files) != len(rows):
                problems.append(f"{name}: строк {len(rows)}, иконок {len(files)} в {path}")
                continue
            if o["access"] == "Все герои":
                access = "all"
            elif o["access"] == "Только воины":
                access = "warrior"
            elif o["access"] == "Только маги":
                access = "mage"
            else:
                access = FACTIONS[o["access"]]

            skill = {
                "id": id_by_name[name], "ru": name, "en": o["en"], "category": category,
                "access": access, "summary": o["summary"],
                "levels": [], "subskills": [],
            }
            for r, file in zip(rows, files):
                _skill, level, kind, title, effect, doubled = r[:6]
                # пометка составителя таблицы о расхождении вики, а не текст игры
                # («В английской вики указано +20…»); +20% игра подтвердила
                effect = re.sub(r"\s*[^.]*\bвики\b[^.]*\.", "", effect)
                icon = f"{path}/{file}"
                if not os.path.exists(os.path.join(icon_dir, icon)):
                    problems.append(f"нет файла: {icon}")
                if kind == "Навык":
                    prefix = {"basic": "Basic_", "advanced": "Advanced_", "expert": "Expert_"}[LEVELS[level]]
                    if not file.startswith(prefix):
                        problems.append(f"{title}: уровень попал на {file}")
                    skill["levels"].append({"level": LEVELS[level], "name": title, "effect": effect, "icon": icon})
                else:
                    if doubled and doubled not in id_by_name:
                        problems.append(f"{title}: неизвестный навык «{doubled}»")
                    skill["subskills"].append({
                        "id": slug(file[:-4]), "ru": title, "en": file[:-4].replace("_", " "),
                        "level": LEVELS[level], "effect": effect, "icon": icon,
                        "doubledBy": id_by_name.get(doubled) if doubled else None,
                    })
            skills.append(skill)

    categories = [{"id": c, "name": label} for _s, c, label, _f in CATEGORIES]
    write_module("skills", "skills.py", "Olden_Era_Навыки.xlsx", ["Group", "Skill", "SkillCategoryId"], [
        ("SKILL_CATEGORIES", "Group<SkillCategoryId>[]", categories),
        ("SKILLS", "Skill[]", skills),
    ])

    print(f"навыков: {len(skills)}, поднавыков: {sum(len(s['subskills']) for s in skills)}")
    for p in problems:
        print("ПРОБЛЕМА:", p, file=sys.stderr)


if __name__ == "__main__":
    run(main)
