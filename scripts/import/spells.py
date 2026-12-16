"""Заклинания: src/data/spells.ts из таблицы пользователя.

Запуск из корня проекта:
    python -I scripts/import/spells.py <Olden_Era_Заклинания.xlsx> <папка Spells с иконками>

Читает листы школ (ранг, тип, мана, уровни 1–4, искусная версия) и каталог
(английские названия), сводит их по русскому имени и проверяет, что у каждого
заклинания есть иконка. Проблемы печатает в stderr.
"""
import json
import os
import re
import sys
import unicodedata

# -I (рекомендуемый запуск) не кладёт папку скрипта в sys.path — кладём сами
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import read_sheets, run, write_module  # noqa: E402


# Sheet name -> school id, short label, icon folder. Order = order in the wiki.
SCHOOLS = [
    ("Магия дня", "daylight", "Дня", "Daylight"),
    ("Магия ночи", "nightshade", "Ночи", "Nightshade"),
    ("Арканная магия", "arcane", "Арканная", "Arcane"),
    ("Первородная магия", "primal", "Первородная", "Primal"),
    ("Нейтральная магия", "neutral", "Нейтральная", "Neutral"),
]
ROMAN = {"I": 1, "II": 2, "III": 3, "IV": 4, "V": 5}


def icon_name(en):
    """'Arina's Chosen' -> 'Arinas_Chosen', 'Coup de Grâce' -> 'Coup_de_Grace'."""
    plain = unicodedata.normalize("NFKD", en).encode("ascii", "ignore").decode()
    plain = re.sub(r"['!’]", "", plain)
    return re.sub(r"[\s\-]+", "_", plain.strip())


def spell_id(en):
    """Same rule as creature ids: English name, lowercase, letters and digits only."""
    plain = unicodedata.normalize("NFKD", en).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]", "", plain.lower())


# Ячейки уровней, где вместо текста игры пометка составителя таблицы.
# «Изгнание», ур. 2: игра так и пишет «Базовая сила эффекта: 1 > 2», хотя
# в описании базовое значение уже 2 (проверено 2026-12-16)
LEVEL_FIXES = {
    ("Изгнание", 2): "Базовая сила эффекта 1 → 2",
}


# Высшая нейтральная магия: с какого уровня герой может изучить заклинание.
# В таблице этого нет — по карточкам игры (скриншоты пользователя,
# 2026-12-16). Это все изучаемые нейтральные заклинания 2–4-го ранга:
# ранг 2 — 4-й уровень, ранг 3 — 8-й, ранг 4 — 12-й. У заклинаний 1-го ранга
# и призывов аватара требования нет
HERO_LEVEL = {
    "Второе дыхание": 4, "Полёт теней": 4,
    "Врата света": 8, "Портал в город": 8,
    "Дверь измерений": 12, "Карманное измерение": 12,
}


def table_rows(rows, header_first):
    """Rows after the header row whose first column equals header_first."""
    out, started = [], False
    for cells in rows:
        values = [cells.get(i, "") for i in range(max(cells) + 1)] if cells else []
        # data starts in column B (index 1)
        if not started:
            if values[1:2] == [header_first]:
                started = True
            continue
        if len(values) > 1 and values[1]:
            out.append(values[1:])
    return out


def main():
    xlsx, icon_dir = sys.argv[1:3]
    sheets = read_sheets(xlsx)

    english = {}
    for r in table_rows(sheets["Каталог"], "Заклинание"):
        english[r[0]] = r[1]

    spells, problems = [], []
    for sheet_name, school, _short, folder in SCHOOLS:
        for r in table_rows(sheets[sheet_name], "Заклинание"):
            r = r + [""] * (9 - len(r))
            ru, rank, kind, mana, l1, l2, l3, l4, masterful = r[:9]
            en = english.get(ru)
            if not en:
                problems.append(f"нет английского имени: {ru}")
                continue
            icon = f"{folder}/{icon_name(en)}.png"
            if not os.path.exists(os.path.join(icon_dir, icon)):
                problems.append(f"нет иконки: {icon}")
            levels = [l1] + [None if v in ("", "—") else v for v in (l2, l3, l4)]
            for (name, level), text in LEVEL_FIXES.items():
                if name == ru:
                    levels[level - 1] = text
            spells.append({
                "id": spell_id(en),
                "ru": ru,
                "en": en,
                "school": school,
                "rank": ROMAN[rank],
                "adventure": kind == "Походное",
                "mana": int(float(mana)),
                "levels": levels,
                "masterful": None if masterful in ("", "—") else masterful,
                "heroLevel": HERO_LEVEL.get(ru),
                "icon": icon,
            })

    unknown = set(HERO_LEVEL) - {s["ru"] for s in spells}
    if unknown:
        problems.append(f"требование уровня для неизвестных заклинаний: {sorted(unknown)}")

    ids = [s["id"] for s in spells]
    if len(ids) != len(set(ids)):
        problems.append("повтор id")
    missing = set(english) - {s["ru"] for s in spells}
    for name in sorted(missing):
        problems.append(f"есть в каталоге, нет на листе школы: {name}")

    schools = [{"id": s, "name": n, "short": sh} for n, s, sh, _f in SCHOOLS]
    write_module("spells", "spells.py", "Olden_Era_Заклинания.xlsx", ["School", "Spell"], [
        ("SCHOOLS", "School[]", schools),
        ("SPELLS", "Spell[]", spells),
    ])

    print(f"заклинаний: {len(spells)}")
    for p in problems:
        print("ПРОБЛЕМА:", p, file=sys.stderr)


if __name__ == "__main__":
    run(main)
