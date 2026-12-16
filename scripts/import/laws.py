"""Законы фракций: src/data/laws.ts из таблицы пользователя.

Запуск из корня проекта:
    python -I scripts/import/laws.py <Olden_Era_Законы.xlsx> <папка Laws с иконками>

В таблице только русские названия, а иконки названы по-английски (в архиве
по алфавиту, так что порядок не помогает). Словарь ICONS ниже сопоставляет
русское имя с файлом иконки (пользователь сверил иконки с игрой 2026-12-16);
скрипт проверяет, что каждому закону досталась существующая иконка, а каждая
иконка фракции — ровно одному закону.
"""
import json
import os
import re
import sys

# -I (рекомендуемый запуск) не кладёт папку скрипта в sys.path — кладём сами
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import read_sheets, run, write_module  # noqa: E402


# sheet -> faction id, genitive for titles ("Законы Храма"), icon folder
FACTIONS = [
    ("Храм", "temple", "Храма", "Temple"),
    ("Некрополь", "necropolis", "Некрополя", "Necropolis"),
    ("Роща", "grove", "Рощи", "Grove"),
    ("Рой", "hive", "Роя", "Hive"),
    ("Раскол", "schism", "Раскола", "Schism"),
    ("Подземелье", "dungeon", "Подземелья", "Dungeon"),
]
ROMAN = {"I": 1, "II": 2, "III": 3, "IV": 4, "V": 5}

# Общие для всех фракций законы
COMMON = {
    "Запасы ресурсов I": "Resource_Riches_1",
    "Запасы ресурсов II": "Resource_Riches_2",
    "Запасы ресурсов III": "Resource_Riches_3",
    "Сборщики податей": "Tax_Collectors",
    "Добыча. Драгоценные камни": "Mining_Gems",
    "Добыча. Ртуть": "Mining_Mercury",
    "Добыча. Кристаллы": "Mining_Crystals",
}

# Русское название закона -> имя файла иконки (без .png), по фракциям
ICONS = {
    "temple": {
        "Тренировка. Разведка": "Training_Scouting", "Вера в магию": "Faith_in_Magic",
        "Элитные мечники": "Elite_Swordsmen", "Элитные арбалетчики": "Elite_Crossbowmen",
        "Поход инквизиции": "Inquisition_Crusade", "Герои сказаний": "Heroes_of_Tales",
        "Элитные грифоны": "Elite_Griffins", "Элитные жрицы": "Elite_Lightweavers",
        "Быстрые рефлексы": "Swift_Reflexes", "Монетная реформа": "Coinage_Reform",
        "Сила Солнца": "Suns_Grace", "Умелые архитекторы": "Architects_Mastery",
        "Элитная кавалерия": "Elite_Cavalry", "Тренировка. Ближний бой": "Training_Melee_Combat",
        "Тренировка. Стрельба": "Training_Range_Combat", "Тренировка. Атака": "Training_Attack",
        "Тренировка. Защита": "Training_Defense", "Тренировка. Сила магии": "Training_Spell_Power",
        "Тренировка. Знания": "Training_Knowledge", "Элитные инквизиторы": "Elite_Inquisitors",
        "Воодушевление": "Encouragement", "Мстительный удар": "Vengeful_Strike",
        "Сила веры": "Power_of_Faith", "Священная защита": "Sacred_Protection",
        "Элитные ангелы": "Elite_Angels", "Благословение героя": "Heros_Blessing",
    },
    "necropolis": {
        "Поднятие нежити I": "Animate_Dead_1", "Поднятие нежити II": "Animate_Dead_2",
        "Поднятие нежити III": "Animate_Dead_3", "Поднятие нежити IV": "Animate_Dead_4",
        "Поднятие нежити V": "Animate_Dead_5", "Загробные дары": "Gifts_of_the_Afterlife",
        "Элитные скелеты": "Elite_Skeletons", "Элитные призраки": "Elite_Wights",
        "Чёрный мор": "Black_Death", "Стоять насмерть!": "Stand_to_the_Death",
        "Законы бессмертных": "Laws_of_the_Immortals", "Элитные ожившие питомцы": "Elite_Undead_Pets",
        "Элитные гробокопатели": "Elite_Graverobbers", "Перед смертью все равны": "Death_Equalizes_All",
        "Сила Луны": "Moons_Grace", "Запретная алхимия": "Forbidden_Alchemy",
        "Элитные личи": "Elite_Liches", "Элитные зловещие рыцари": "Elite_Dread_Knights",
        "Кровожадность": "Bloodthirst", "Смерть ничего не стоит": "Free_Death",
        "Поля смерти": "Terra_Mortis", "Элитные вампиры": "Elite_Vampires",
        "Земля примет всех": "Return_to_the_Soil", "Поглощение магии": "Magic_Absorption",
        "Идущие на смерть": "Morituri_te_Salutant", "Аура смерти": "Deaths_Presence",
        "Страх и ужас": "Terror_and_Dread",
    },
    "grove": {
        "Знание — сила": "Knowledge_is_Power", "Элитные фавны": "Elite_Fauns",
        "Элитные хмельки": "Elite_Hoplets", "Чистое небо": "Clear_Sky",
        "Герои из народа": "Folk_Heroes", "Элитные ириады": "Elite_Iriyads",
        "Природная дикость": "Natures_Wildness", "Под сенью деревьев": "Veiled_by_the_Trees",
        "Сохраним леса!": "Save_the_Forests", "Магия рощи": "Forest_Magic",
        "Лесные партизаны": "Woodland_Resistance", "Элитные наяды": "Elite_Naiads",
        "Природу не подчинить": "Natures_Resolve", "Благодатная почва": "Fertile_Ground",
        "Что написано пером…": "The_Power_of_the_Written_Word", "Природное спокойствие": "Natural_Serenity",
        "Живые корни": "Live_roots", "Элитные заклинатели": "Elite_Mancers",
        "Элитные кирины": "Elite_Qilins", "Везёт сильнейшим": "Luck_of_the_Fittest",
        "Сила природы": "Force_of_Nature", "Дети лесов": "Children_of_the_Wild",
        "Концентрация": "Focus", "Элитные фениксы": "Elite_Phoenixes",
        "Феи-крёстные": "Fairy_Tale", "Первородный заповедник": "Sanctuary",
    },
    "hive": {
        "Законы Роя": "Laws_of_the_Hive", "Пожирание маны": "Mana_Devour",
        "Пристальное внимание": "Focus_Reserves", "Рой поглощающий": "Hive_Integration",
        "Рой принимающий": "Hive_Reception", "Демоническое потомство I": "Hive_Offsprings_1",
        "Демоническое потомство II": "Hive_Offsprings_2", "Демоническое потомство III": "Hive_Offsprings_3",
        "Потаённые желания": "Hidden_Desires", "Элитные паразиты": "Elite_Parasites",
        "Элитная саранча": "Elite_Locusts", "Элитные шершни": "Elite_Hornets",
        "Естественный отбор": "Natural_Selection", "Древняя мощь": "Ancient_Power",
        "Элитные скорпионы": "Elite_Scorpions", "Элитные разорители": "Elite_Reavers",
        "Элитные чревни": "Elite_Waurmos", "Плодитесь и размножайтесь": "Prosper_and_Flourish",
        "Взор Вельзевула": "Beelzebubs_Gaze", "Элитные королевы роя": "Elite_Hive_Queens",
        "Великий поход": "Great_Conquest", "Эволюция, адаптация, превосходство": "Evolve_Adapt_Overcome",
        "Магия Роя": "Hive_Magic", "Без сострадания": "No_Compassion",
        "Инфернальная ярость": "Infernal_Rage",
    },
    "schism": {
        "Неизбежное разрушение": "Inevitable_Destruction", "Глубины сознания": "Depths_of_Mind",
        "Элитные ра’шотхи": "Elite_RaShoth", "Родные льды": "Frozen_Homeland",
        "Раскол навыков I": "Unfrozen_Strength_1", "Раскол навыков II": "Unfrozen_Strength_2",
        "Раскол навыков III": "Unfrozen_Strength_3", "Раскол навыков IV": "Unfrozen_Strength_4",
        "Раскол навыков V": "Unfrozen_Strength_5", "Раскол навыков VI": "Unfrozen_Strength_6",
        "Раскол навыков VII": "Unfrozen_Strength_7", "Опыт поколений": "Generational_Wisdom",
        "Магия льдов": "Ice_Power", "Элитные культисты": "Elite_Cultists",
        "Элитные наездники на ага’шотхах": "Elite_AgaShoth_Riders", "Условия выживания": "Survival_Conditions",
        "Потусторонняя магия": "Otherworldly_Magic", "Зов глубин": "Call_of_the_Deep",
        "Элитные великие шотхи": "Elite_Grand_Shoth", "Морозное касание": "Cold_Touch",
        "Исследователи планов": "Planar_Explorers", "Абсолютный холод": "Absolute_Zero",
        "Холодное приветствие": "Cold_Shoulder", "Бездна смотрит в тебя": "The_Abyss_Stares_Back",
        "Элитные конкубины": "Elite_Concubi", "Элитные арбитры": "Elite_Arbitrators",
        "Застывший разум": "Mind_Freeze", "Мир у твоих ног": "The_World_is_Ours",
        "Элитные посланники Бездны": "Elite_Abyssal_Envoys", "Ледяные шторма": "Ice_Storms",
    },
    "dungeon": {
        "Небесные карты": "Celestial_Maps", "Лидеры нации": "Leaders_of_the_Nation",
        "Элитные троглодиты": "Elite_Troglodytes", "Драконья чешуя": "Dragon_Scales",
        "Дети подземелья I": "Dungeon_Masters_1", "Дети подземелья II": "Dungeon_Masters_2",
        "Дети подземелья III": "Dungeon_Masters_3", "Дети подземелья IV": "Dungeon_Masters_4",
        "Дети подземелья V": "Dungeon_Masters_5", "Дети подземелья VI": "Dungeon_Masters_6",
        "Дети подземелья VII": "Dungeon_Masters_7", "Кодекс алхимиков I": "Alchemists_Code_1",
        "Кодекс алхимиков II": "Alchemists_Code_2", "Тайные знания": "Arcane_Knowledge",
        "Элитные лазутчики": "Elite_Infiltrators", "Элитные танцовщицы": "Elite_Dancers",
        "Руду я не дам": "Or_No_Ore", "Карты Джадама": "Jadame_Maps",
        "Шпионская сеть": "Spy_Network", "Элитные минотавры": "Elite_Minotaurs",
        "Элитные медузы": "Elite_Medusae", "Тактическое преимущество": "Tactical_Advantage",
        "Торговая гильдия": "Merchants_Guild", "Агенты Триумвирата": "Triumvirates_Agents",
        "Народы Джадама": "Peoples_of_Jadame", "Элитные гидры": "Elite_Hydras",
        "Магическое образование": "Magical_Education", "Насыщение": "Saturation",
        "Элитные пещерные драконы": "Elite_Cave_Dragons",
    },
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


def main():
    xlsx, icon_dir = sys.argv[1:3]
    sheets = read_sheets(xlsx)
    problems, laws = [], []

    for sheet, faction, _gen, folder in FACTIONS:
        files = {f[:-4] for f in os.listdir(os.path.join(icon_dir, folder)) if f.endswith(".png")}
        used = set()
        names = {**COMMON, **ICONS[faction]}
        for r in table_rows(sheets[sheet], "Закон"):
            name, rank, category, effect, c1, c2, c3, _total = r[:8]
            icon = names.get(name)
            if not icon:
                problems.append(f"{sheet}: нет иконки для «{name}»")
                continue
            if icon not in files:
                problems.append(f"{sheet}: нет файла {icon}.png для «{name}»")
            if icon in used:
                problems.append(f"{sheet}: {icon}.png досталась двум законам")
            used.add(icon)
            costs = [int(float(c)) for c in (c1, c2, c3) if c]
            laws.append({
                "id": re.sub(r"[^a-z0-9]", "", icon.lower()),
                "faction": faction, "ru": name, "en": icon.replace("_", " "),
                "rank": ROMAN[rank],
                "category": "faction" if category == "Фракция" else "army",
                "effect": effect, "costs": costs,
                "icon": f"{folder}/{icon}.png",
            })
        for icon in sorted(files - used):
            problems.append(f"{sheet}: иконка {icon}.png не досталась ни одному закону")

    # фракции — общие, FACTIONS из creatures.ts; здесь только законы
    write_module("laws", "laws.py", "Olden_Era_Законы.xlsx", ["Law"], [
        # сколько печатей нужно потратить на законы, чтобы открыть ранг I…V
        ("LAW_RANK_THRESHOLDS", "number[]", [0, 5, 15, 30, 50]),
        ("LAWS", "Law[]", laws),
    ])

    print(f"законов: {len(laws)}")
    for p in problems:
        print("ПРОБЛЕМА:", p, file=sys.stderr)


if __name__ == "__main__":
    run(main)
