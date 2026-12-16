// Сгенерировано scripts/import/laws.py из Olden_Era_Законы.xlsx.
// Правки руками перезапишет следующий импорт — исправлять в генераторе.
import type { Law } from './types'

export const LAW_RANK_THRESHOLDS: number[] = [
  0,
  5,
  15,
  30,
  50
]

export const LAWS: Law[] = [
  {
    "id": "resourceriches1",
    "faction": "temple",
    "ru": "Запасы ресурсов I",
    "en": "Resource Riches 1",
    "rank": 1,
    "category": "faction",
    "effect": "При принятии вы получаете 2500 золота, 5 дерева и 5 руды.",
    "costs": [
      1
    ],
    "icon": "Temple/Resource_Riches_1.webp"
  },
  {
    "id": "trainingscouting",
    "faction": "temple",
    "ru": "Тренировка. Разведка",
    "en": "Training Scouting",
    "rank": 1,
    "category": "faction",
    "effect": "Радиус обзора каждого героя увеличивается на 1.",
    "costs": [
      2
    ],
    "icon": "Temple/Training_Scouting.webp"
  },
  {
    "id": "faithinmagic",
    "faction": "temple",
    "ru": "Вера в магию",
    "en": "Faith in Magic",
    "rank": 1,
    "category": "faction",
    "effect": "Доход в день — 250 очков астрологии.",
    "costs": [
      2
    ],
    "icon": "Temple/Faith_in_Magic.webp"
  },
  {
    "id": "eliteswordsmen",
    "faction": "temple",
    "ru": "Элитные мечники",
    "en": "Elite Swordsmen",
    "rank": 1,
    "category": "army",
    "effect": "Прирост мечников в городах +4. Защита +2/4.",
    "costs": [
      3,
      2
    ],
    "icon": "Temple/Elite_Swordsmen.webp"
  },
  {
    "id": "elitecrossbowmen",
    "faction": "temple",
    "ru": "Элитные арбалетчики",
    "en": "Elite Crossbowmen",
    "rank": 1,
    "category": "army",
    "effect": "Прирост арбалетчиков в городах +4. Атака +3/6.",
    "costs": [
      3,
      2
    ],
    "icon": "Temple/Elite_Crossbowmen.webp"
  },
  {
    "id": "inquisitioncrusade",
    "faction": "temple",
    "ru": "Поход инквизиции",
    "en": "Inquisition Crusade",
    "rank": 1,
    "category": "army",
    "effect": "Ваши войска наносят на 20%/40% больше урона существам, которых призвал враг.",
    "costs": [
      2,
      2
    ],
    "icon": "Temple/Inquisition_Crusade.webp"
  },
  {
    "id": "taxcollectors",
    "faction": "temple",
    "ru": "Сборщики податей",
    "en": "Tax Collectors",
    "rank": 2,
    "category": "faction",
    "effect": "Доход в день — 500/1000 золота.",
    "costs": [
      3,
      3
    ],
    "icon": "Temple/Tax_Collectors.webp"
  },
  {
    "id": "mininggems",
    "faction": "temple",
    "ru": "Добыча. Драгоценные камни",
    "en": "Mining Gems",
    "rank": 2,
    "category": "faction",
    "effect": "Ежедневная добыча драгоценных камней +1/2.",
    "costs": [
      2,
      2
    ],
    "icon": "Temple/Mining_Gems.webp"
  },
  {
    "id": "heroesoftales",
    "faction": "temple",
    "ru": "Герои сказаний",
    "en": "Heroes of Tales",
    "rank": 2,
    "category": "faction",
    "effect": "Боевой дух всех героев +1.",
    "costs": [
      3
    ],
    "icon": "Temple/Heroes_of_Tales.webp"
  },
  {
    "id": "elitegriffins",
    "faction": "temple",
    "ru": "Элитные грифоны",
    "en": "Elite Griffins",
    "rank": 2,
    "category": "army",
    "effect": "Прирост грифонов в городах +2. Здоровье +3/6.",
    "costs": [
      3,
      2
    ],
    "icon": "Temple/Elite_Griffins.webp"
  },
  {
    "id": "elitelightweavers",
    "faction": "temple",
    "ru": "Элитные жрицы",
    "en": "Elite Lightweavers",
    "rank": 2,
    "category": "army",
    "effect": "Прирост жриц Солнца в городах +2. Урон +2/4.",
    "costs": [
      3,
      2
    ],
    "icon": "Temple/Elite_Lightweavers.webp"
  },
  {
    "id": "swiftreflexes",
    "faction": "temple",
    "ru": "Быстрые рефлексы",
    "en": "Swift Reflexes",
    "rank": 2,
    "category": "army",
    "effect": "Инициатива ваших существ +1.",
    "costs": [
      6
    ],
    "icon": "Temple/Swift_Reflexes.webp"
  },
  {
    "id": "resourceriches2",
    "faction": "temple",
    "ru": "Запасы ресурсов II",
    "en": "Resource Riches 2",
    "rank": 3,
    "category": "faction",
    "effect": "При принятии вы получаете 5000 золота, 10 дерева и 10 руды.",
    "costs": [
      2
    ],
    "icon": "Temple/Resource_Riches_2.webp"
  },
  {
    "id": "coinagereform",
    "faction": "temple",
    "ru": "Монетная реформа",
    "en": "Coinage Reform",
    "rank": 3,
    "category": "faction",
    "effect": "Каждый источник золота даёт на 10%/15%/20% больше.",
    "costs": [
      4,
      2,
      2
    ],
    "icon": "Temple/Coinage_Reform.webp"
  },
  {
    "id": "sunsgrace",
    "faction": "temple",
    "ru": "Сила Солнца",
    "en": "Suns Grace",
    "rank": 3,
    "category": "faction",
    "effect": "Уровень заклинаний дня у ваших героев +1.",
    "costs": [
      3
    ],
    "icon": "Temple/Suns_Grace.webp"
  },
  {
    "id": "architectsmastery",
    "faction": "temple",
    "ru": "Умелые архитекторы",
    "en": "Architects Mastery",
    "rank": 3,
    "category": "faction",
    "effect": "За день можно возвести на 1 здание больше.",
    "costs": [
      3
    ],
    "icon": "Temple/Architects_Mastery.webp"
  },
  {
    "id": "elitecavalry",
    "faction": "temple",
    "ru": "Элитная кавалерия",
    "en": "Elite Cavalry",
    "rank": 3,
    "category": "army",
    "effect": "Прирост кавалерии в городах +1. Атака и защита +3/6, скорость +1.",
    "costs": [
      3,
      2
    ],
    "icon": "Temple/Elite_Cavalry.webp"
  },
  {
    "id": "trainingmeleecombat",
    "faction": "temple",
    "ru": "Тренировка. Ближний бой",
    "en": "Training Melee Combat",
    "rank": 3,
    "category": "army",
    "effect": "В ближнем бою ваши войска наносят на 5%/10% больше урона и получают на 5%/10% меньше. Для войск других фракций оба бонуса удваиваются.",
    "costs": [
      4,
      4
    ],
    "icon": "Temple/Training_Melee_Combat.webp"
  },
  {
    "id": "trainingrangecombat",
    "faction": "temple",
    "ru": "Тренировка. Стрельба",
    "en": "Training Range Combat",
    "rank": 3,
    "category": "army",
    "effect": "При выстрелах и ударах на расстоянии ваши войска наносят на 5%/10% больше урона и получают на 5%/10% меньше. Для войск других фракций оба бонуса удваиваются.",
    "costs": [
      4,
      4
    ],
    "icon": "Temple/Training_Range_Combat.webp"
  },
  {
    "id": "trainingattack",
    "faction": "temple",
    "ru": "Тренировка. Атака",
    "en": "Training Attack",
    "rank": 4,
    "category": "faction",
    "effect": "Атака всех героев +2/4.",
    "costs": [
      3,
      3
    ],
    "icon": "Temple/Training_Attack.webp"
  },
  {
    "id": "trainingdefense",
    "faction": "temple",
    "ru": "Тренировка. Защита",
    "en": "Training Defense",
    "rank": 4,
    "category": "faction",
    "effect": "Защита всех героев +2/4.",
    "costs": [
      3,
      3
    ],
    "icon": "Temple/Training_Defense.webp"
  },
  {
    "id": "trainingspellpower",
    "faction": "temple",
    "ru": "Тренировка. Сила магии",
    "en": "Training Spell Power",
    "rank": 4,
    "category": "faction",
    "effect": "Сила магии всех героев +2/4.",
    "costs": [
      3,
      3
    ],
    "icon": "Temple/Training_Spell_Power.webp"
  },
  {
    "id": "trainingknowledge",
    "faction": "temple",
    "ru": "Тренировка. Знания",
    "en": "Training Knowledge",
    "rank": 4,
    "category": "faction",
    "effect": "Знания всех героев +2/4.",
    "costs": [
      3,
      3
    ],
    "icon": "Temple/Training_Knowledge.webp"
  },
  {
    "id": "eliteinquisitors",
    "faction": "temple",
    "ru": "Элитные инквизиторы",
    "en": "Elite Inquisitors",
    "rank": 4,
    "category": "army",
    "effect": "Прирост инквизиторов в городах +1. Здоровье +15/30, скорость +1.",
    "costs": [
      3,
      2
    ],
    "icon": "Temple/Elite_Inquisitors.webp"
  },
  {
    "id": "encouragement",
    "faction": "temple",
    "ru": "Воодушевление",
    "en": "Encouragement",
    "rank": 4,
    "category": "army",
    "effect": "Каждое очко боевого духа даёт вашим существам ещё 1%/2% к шансу дополнительного хода.",
    "costs": [
      3,
      3
    ],
    "icon": "Temple/Encouragement.webp"
  },
  {
    "id": "vengefulstrike",
    "faction": "temple",
    "ru": "Мстительный удар",
    "en": "Vengeful Strike",
    "rank": 4,
    "category": "army",
    "effect": "Урон ваших отрядов при контратаке +50%/100%.",
    "costs": [
      3,
      3
    ],
    "icon": "Temple/Vengeful_Strike.webp"
  },
  {
    "id": "resourceriches3",
    "faction": "temple",
    "ru": "Запасы ресурсов III",
    "en": "Resource Riches 3",
    "rank": 5,
    "category": "faction",
    "effect": "При принятии вы получаете 7500 золота, 15 дерева и 15 руды.",
    "costs": [
      3
    ],
    "icon": "Temple/Resource_Riches_3.webp"
  },
  {
    "id": "poweroffaith",
    "faction": "temple",
    "ru": "Сила веры",
    "en": "Power of Faith",
    "rank": 5,
    "category": "faction",
    "effect": "Героям Храма доступны для изучения заклинания всех рангов.",
    "costs": [
      3
    ],
    "icon": "Temple/Power_of_Faith.webp"
  },
  {
    "id": "sacredprotection",
    "faction": "temple",
    "ru": "Священная защита",
    "en": "Sacred Protection",
    "rank": 5,
    "category": "faction",
    "effect": "На карте приключений и в бою на ваших героев не действуют отрицательные эффекты.",
    "costs": [
      5
    ],
    "icon": "Temple/Sacred_Protection.webp"
  },
  {
    "id": "eliteangels",
    "faction": "temple",
    "ru": "Элитные ангелы",
    "en": "Elite Angels",
    "rank": 5,
    "category": "army",
    "effect": "Прирост ангелов в городах +1. При ударе они игнорируют 10%/20% защиты цели, а при получении удара — 10%/20% атаки врага.",
    "costs": [
      3,
      2
    ],
    "icon": "Temple/Elite_Angels.webp"
  },
  {
    "id": "herosblessing",
    "faction": "temple",
    "ru": "Благословение героя",
    "en": "Heros Blessing",
    "rank": 5,
    "category": "army",
    "effect": "К атаке войск прибавляется 10%/15%/20% силы магии героя, к защите — такая же доля его знаний.",
    "costs": [
      4,
      2,
      2
    ],
    "icon": "Temple/Heros_Blessing.webp"
  },
  {
    "id": "resourceriches1",
    "faction": "necropolis",
    "ru": "Запасы ресурсов I",
    "en": "Resource Riches 1",
    "rank": 1,
    "category": "faction",
    "effect": "При принятии вы получаете 2500 золота, 5 дерева и 5 руды.",
    "costs": [
      1
    ],
    "icon": "Necropolis/Resource_Riches_1.webp"
  },
  {
    "id": "taxcollectors",
    "faction": "necropolis",
    "ru": "Сборщики податей",
    "en": "Tax Collectors",
    "rank": 1,
    "category": "faction",
    "effect": "Доход в день — 250/500/750 золота.",
    "costs": [
      2,
      2,
      2
    ],
    "icon": "Necropolis/Tax_Collectors.webp"
  },
  {
    "id": "animatedead1",
    "faction": "necropolis",
    "ru": "Поднятие нежити I",
    "en": "Animate Dead 1",
    "rank": 1,
    "category": "faction",
    "effect": "Максимальный запас некротической энергии каждого героя +500.",
    "costs": [
      3
    ],
    "icon": "Necropolis/Animate_Dead_1.webp"
  },
  {
    "id": "giftsoftheafterlife",
    "faction": "necropolis",
    "ru": "Загробные дары",
    "en": "Gifts of the Afterlife",
    "rank": 1,
    "category": "faction",
    "effect": "Удача всех героев +1/2.",
    "costs": [
      3,
      3
    ],
    "icon": "Necropolis/Gifts_of_the_Afterlife.webp"
  },
  {
    "id": "eliteskeletons",
    "faction": "necropolis",
    "ru": "Элитные скелеты",
    "en": "Elite Skeletons",
    "rank": 1,
    "category": "army",
    "effect": "Прирост скелетов в городах +4/8. Атака и защита +2.",
    "costs": [
      3,
      2
    ],
    "icon": "Necropolis/Elite_Skeletons.webp"
  },
  {
    "id": "elitewights",
    "faction": "necropolis",
    "ru": "Элитные призраки",
    "en": "Elite Wights",
    "rank": 1,
    "category": "army",
    "effect": "Прирост призраков в городах +4/8. Минимальный урон +1.",
    "costs": [
      3,
      2
    ],
    "icon": "Necropolis/Elite_Wights.webp"
  },
  {
    "id": "blackdeath",
    "faction": "necropolis",
    "ru": "Чёрный мор",
    "en": "Black Death",
    "rank": 1,
    "category": "army",
    "effect": "Периодический урон по вражеским отрядам возрастает на 25%/50%.",
    "costs": [
      2,
      2
    ],
    "icon": "Necropolis/Black_Death.webp"
  },
  {
    "id": "miningmercury",
    "faction": "necropolis",
    "ru": "Добыча. Ртуть",
    "en": "Mining Mercury",
    "rank": 2,
    "category": "faction",
    "effect": "Ежедневная добыча ртути +1/2.",
    "costs": [
      2,
      2
    ],
    "icon": "Necropolis/Mining_Mercury.webp"
  },
  {
    "id": "standtothedeath",
    "faction": "necropolis",
    "ru": "Стоять насмерть!",
    "en": "Stand to the Death",
    "rank": 2,
    "category": "faction",
    "effect": "Защита всех героев +1/2/3.",
    "costs": [
      2,
      2,
      2
    ],
    "icon": "Necropolis/Stand_to_the_Death.webp"
  },
  {
    "id": "animatedead2",
    "faction": "necropolis",
    "ru": "Поднятие нежити II",
    "en": "Animate Dead 2",
    "rank": 2,
    "category": "faction",
    "effect": "Сила некромантии всех героев +2,5%.",
    "costs": [
      3
    ],
    "icon": "Necropolis/Animate_Dead_2.webp"
  },
  {
    "id": "lawsoftheimmortals",
    "faction": "necropolis",
    "ru": "Законы бессмертных",
    "en": "Laws of the Immortals",
    "rank": 2,
    "category": "faction",
    "effect": "Города дают на 10%/20%/30% больше очков закона.",
    "costs": [
      2,
      2,
      2
    ],
    "icon": "Necropolis/Laws_of_the_Immortals.webp"
  },
  {
    "id": "eliteundeadpets",
    "faction": "necropolis",
    "ru": "Элитные ожившие питомцы",
    "en": "Elite Undead Pets",
    "rank": 2,
    "category": "army",
    "effect": "Прирост оживших питомцев в городах +2/4. Инициатива +2.",
    "costs": [
      3,
      2
    ],
    "icon": "Necropolis/Elite_Undead_Pets.webp"
  },
  {
    "id": "elitegraverobbers",
    "faction": "necropolis",
    "ru": "Элитные гробокопатели",
    "en": "Elite Graverobbers",
    "rank": 2,
    "category": "army",
    "effect": "Прирост гробокопателей в городах +2/4. Они призывают на 50% больше существ.",
    "costs": [
      3,
      2
    ],
    "icon": "Necropolis/Elite_Graverobbers.webp"
  },
  {
    "id": "deathequalizesall",
    "faction": "necropolis",
    "ru": "Перед смертью все равны",
    "en": "Death Equalizes All",
    "rank": 2,
    "category": "army",
    "effect": "Смешанный состав армии больше не снижает боевой дух отрядов разных фракций.",
    "costs": [
      4
    ],
    "icon": "Necropolis/Death_Equalizes_All.webp"
  },
  {
    "id": "resourceriches2",
    "faction": "necropolis",
    "ru": "Запасы ресурсов II",
    "en": "Resource Riches 2",
    "rank": 3,
    "category": "faction",
    "effect": "При принятии вы получаете 5000 золота, 10 дерева и 10 руды.",
    "costs": [
      2
    ],
    "icon": "Necropolis/Resource_Riches_2.webp"
  },
  {
    "id": "moonsgrace",
    "faction": "necropolis",
    "ru": "Сила Луны",
    "en": "Moons Grace",
    "rank": 3,
    "category": "faction",
    "effect": "Уровень заклинаний ночи у ваших героев +1.",
    "costs": [
      3
    ],
    "icon": "Necropolis/Moons_Grace.webp"
  },
  {
    "id": "animatedead3",
    "faction": "necropolis",
    "ru": "Поднятие нежити III",
    "en": "Animate Dead 3",
    "rank": 3,
    "category": "faction",
    "effect": "Максимальный запас некротической энергии каждого героя +500.",
    "costs": [
      4
    ],
    "icon": "Necropolis/Animate_Dead_3.webp"
  },
  {
    "id": "forbiddenalchemy",
    "faction": "necropolis",
    "ru": "Запретная алхимия",
    "en": "Forbidden Alchemy",
    "rank": 3,
    "category": "faction",
    "effect": "Расход алхимической пыли на улучшение заклинаний снижается на 20%/30%/40%.",
    "costs": [
      2,
      1,
      1
    ],
    "icon": "Necropolis/Forbidden_Alchemy.webp"
  },
  {
    "id": "eliteliches",
    "faction": "necropolis",
    "ru": "Элитные личи",
    "en": "Elite Liches",
    "rank": 3,
    "category": "army",
    "effect": "Прирост личей в городах +1/2. Их лечение восстанавливает на 50% больше здоровья.",
    "costs": [
      3,
      2
    ],
    "icon": "Necropolis/Elite_Liches.webp"
  },
  {
    "id": "elitedreadknights",
    "faction": "necropolis",
    "ru": "Элитные зловещие рыцари",
    "en": "Elite Dread Knights",
    "rank": 3,
    "category": "army",
    "effect": "Прирост зловещих рыцарей в городах +1/2. Максимальный урон +6.",
    "costs": [
      3,
      2
    ],
    "icon": "Necropolis/Elite_Dread_Knights.webp"
  },
  {
    "id": "bloodthirst",
    "faction": "necropolis",
    "ru": "Кровожадность",
    "en": "Bloodthirst",
    "rank": 3,
    "category": "army",
    "effect": "Эффективность вампиризма у ваших отрядов +50%.",
    "costs": [
      6
    ],
    "icon": "Necropolis/Bloodthirst.webp"
  },
  {
    "id": "freedeath",
    "faction": "necropolis",
    "ru": "Смерть ничего не стоит",
    "en": "Free Death",
    "rank": 4,
    "category": "faction",
    "effect": "На наём войск Некрополя уходит на 10%/15%/20% меньше золота.",
    "costs": [
      4,
      3,
      3
    ],
    "icon": "Necropolis/Free_Death.webp"
  },
  {
    "id": "terramortis",
    "faction": "necropolis",
    "ru": "Поля смерти",
    "en": "Terra Mortis",
    "rank": 4,
    "category": "faction",
    "effect": "Для героев Некрополя любое поле боя считается родной землёй.",
    "costs": [
      6
    ],
    "icon": "Necropolis/Terra_Mortis.webp"
  },
  {
    "id": "animatedead4",
    "faction": "necropolis",
    "ru": "Поднятие нежити IV",
    "en": "Animate Dead 4",
    "rank": 4,
    "category": "faction",
    "effect": "Сила некромантии всех героев +2,5%.",
    "costs": [
      3
    ],
    "icon": "Necropolis/Animate_Dead_4.webp"
  },
  {
    "id": "elitevampires",
    "faction": "necropolis",
    "ru": "Элитные вампиры",
    "en": "Elite Vampires",
    "rank": 4,
    "category": "army",
    "effect": "Прирост вампиров в городах +1/2. Здоровье +25.",
    "costs": [
      3,
      2
    ],
    "icon": "Necropolis/Elite_Vampires.webp"
  },
  {
    "id": "returntothesoil",
    "faction": "necropolis",
    "ru": "Земля примет всех",
    "en": "Return to the Soil",
    "rank": 4,
    "category": "army",
    "effect": "На родной земле скорость ваших существ в бою возрастает на 1.",
    "costs": [
      5
    ],
    "icon": "Necropolis/Return_to_the_Soil.webp"
  },
  {
    "id": "resourceriches3",
    "faction": "necropolis",
    "ru": "Запасы ресурсов III",
    "en": "Resource Riches 3",
    "rank": 5,
    "category": "faction",
    "effect": "При принятии вы получаете 7500 золота, 15 дерева и 15 руды.",
    "costs": [
      3
    ],
    "icon": "Necropolis/Resource_Riches_3.webp"
  },
  {
    "id": "magicabsorption",
    "faction": "necropolis",
    "ru": "Поглощение магии",
    "en": "Magic Absorption",
    "rank": 5,
    "category": "faction",
    "effect": "Уровень заклинаний противника из всех школ магии снижается на 1.",
    "costs": [
      6
    ],
    "icon": "Necropolis/Magic_Absorption.webp"
  },
  {
    "id": "animatedead5",
    "faction": "necropolis",
    "ru": "Поднятие нежити V",
    "en": "Animate Dead 5",
    "rank": 5,
    "category": "faction",
    "effect": "Максимальный запас некротической энергии каждого героя +500.",
    "costs": [
      5
    ],
    "icon": "Necropolis/Animate_Dead_5.webp"
  },
  {
    "id": "morituritesalutant",
    "faction": "necropolis",
    "ru": "Идущие на смерть",
    "en": "Morituri te Salutant",
    "rank": 5,
    "category": "army",
    "effect": "Вашим отрядам доступна ещё 1 контратака за раунд.",
    "costs": [
      4
    ],
    "icon": "Necropolis/Morituri_te_Salutant.webp"
  },
  {
    "id": "deathspresence",
    "faction": "necropolis",
    "ru": "Аура смерти",
    "en": "Deaths Presence",
    "rank": 5,
    "category": "army",
    "effect": "Войска врага вне фракции Некрополя наносят на 5% меньше урона и получают на 5% больше. У ваших войск вне Некрополя бонусы обратные.",
    "costs": [
      5
    ],
    "icon": "Necropolis/Deaths_Presence.webp"
  },
  {
    "id": "terroranddread",
    "faction": "necropolis",
    "ru": "Страх и ужас",
    "en": "Terror and Dread",
    "rank": 5,
    "category": "army",
    "effect": "У врагов шанс дополнительного хода снижается на 1%/2% за очко боевого духа, а шанс удачного удара — на столько же за очко удачи.",
    "costs": [
      3,
      3
    ],
    "icon": "Necropolis/Terror_and_Dread.webp"
  },
  {
    "id": "resourceriches1",
    "faction": "grove",
    "ru": "Запасы ресурсов I",
    "en": "Resource Riches 1",
    "rank": 1,
    "category": "faction",
    "effect": "При принятии вы получаете 2500 золота, 5 дерева и 5 руды.",
    "costs": [
      1
    ],
    "icon": "Grove/Resource_Riches_1.webp"
  },
  {
    "id": "taxcollectors",
    "faction": "grove",
    "ru": "Сборщики податей",
    "en": "Tax Collectors",
    "rank": 1,
    "category": "faction",
    "effect": "Доход в день — 500 золота.",
    "costs": [
      3
    ],
    "icon": "Grove/Tax_Collectors.webp"
  },
  {
    "id": "knowledgeispower",
    "faction": "grove",
    "ru": "Знание — сила",
    "en": "Knowledge is Power",
    "rank": 1,
    "category": "faction",
    "effect": "Знания всех героев +1/2/3.",
    "costs": [
      2,
      2,
      2
    ],
    "icon": "Grove/Knowledge_is_Power.webp"
  },
  {
    "id": "elitefauns",
    "faction": "grove",
    "ru": "Элитные фавны",
    "en": "Elite Fauns",
    "rank": 1,
    "category": "army",
    "effect": "Прирост фавнов в городах +2/4/6. Фавны контратакуют и перед ударом врага, и после него.",
    "costs": [
      3,
      2,
      1
    ],
    "icon": "Grove/Elite_Fauns.webp"
  },
  {
    "id": "elitehoplets",
    "faction": "grove",
    "ru": "Элитные хмельки",
    "en": "Elite Hoplets",
    "rank": 1,
    "category": "army",
    "effect": "Прирост хмельков в городах +2/4/6. Каждый удар наносит максимальный урон.",
    "costs": [
      3,
      2,
      1
    ],
    "icon": "Grove/Elite_Hoplets.webp"
  },
  {
    "id": "miningcrystals",
    "faction": "grove",
    "ru": "Добыча. Кристаллы",
    "en": "Mining Crystals",
    "rank": 2,
    "category": "faction",
    "effect": "Ежедневная добыча кристаллов +1/2.",
    "costs": [
      2,
      2
    ],
    "icon": "Grove/Mining_Crystals.webp"
  },
  {
    "id": "clearsky",
    "faction": "grove",
    "ru": "Чистое небо",
    "en": "Clear Sky",
    "rank": 2,
    "category": "faction",
    "effect": "Доход в день — 250 очков астрологии.",
    "costs": [
      1
    ],
    "icon": "Grove/Clear_Sky.webp"
  },
  {
    "id": "folkheroes",
    "faction": "grove",
    "ru": "Герои из народа",
    "en": "Folk Heroes",
    "rank": 2,
    "category": "faction",
    "effect": "На наём героев уходит на 40% меньше золота.",
    "costs": [
      4
    ],
    "icon": "Grove/Folk_Heroes.webp"
  },
  {
    "id": "eliteiriyads",
    "faction": "grove",
    "ru": "Элитные ириады",
    "en": "Elite Iriyads",
    "rank": 2,
    "category": "army",
    "effect": "Прирост корневых ириадов в городах +2. Здоровье +5/10/15.",
    "costs": [
      3,
      2,
      1
    ],
    "icon": "Grove/Elite_Iriyads.webp"
  },
  {
    "id": "natureswildness",
    "faction": "grove",
    "ru": "Природная дикость",
    "en": "Natures Wildness",
    "rank": 2,
    "category": "army",
    "effect": "Урон от удачных ударов ваших существ +25%/50%.",
    "costs": [
      2,
      2
    ],
    "icon": "Grove/Natures_Wildness.webp"
  },
  {
    "id": "veiledbythetrees",
    "faction": "grove",
    "ru": "Под сенью деревьев",
    "en": "Veiled by the Trees",
    "rank": 2,
    "category": "army",
    "effect": "На подконтрольной вам территории атака и защита ваших войск в бою возрастают на 1/2/3.",
    "costs": [
      2,
      2,
      2
    ],
    "icon": "Grove/Veiled_by_the_Trees.webp"
  },
  {
    "id": "resourceriches2",
    "faction": "grove",
    "ru": "Запасы ресурсов II",
    "en": "Resource Riches 2",
    "rank": 3,
    "category": "faction",
    "effect": "При принятии вы получаете 5000 золота, 10 дерева и 10 руды.",
    "costs": [
      2
    ],
    "icon": "Grove/Resource_Riches_2.webp"
  },
  {
    "id": "savetheforests",
    "faction": "grove",
    "ru": "Сохраним леса!",
    "en": "Save the Forests",
    "rank": 3,
    "category": "faction",
    "effect": "На постройки уходит на 20%/40% меньше дерева.",
    "costs": [
      2,
      2
    ],
    "icon": "Grove/Save_the_Forests.webp"
  },
  {
    "id": "forestmagic",
    "faction": "grove",
    "ru": "Магия рощи",
    "en": "Forest Magic",
    "rank": 3,
    "category": "faction",
    "effect": "Каждое улучшение гильдии магов в городе Рощи открывает в обсерватории ещё 1/2 заклинания.",
    "costs": [
      3,
      3
    ],
    "icon": "Grove/Forest_Magic.webp"
  },
  {
    "id": "woodlandresistance",
    "faction": "grove",
    "ru": "Лесные партизаны",
    "en": "Woodland Resistance",
    "rank": 3,
    "category": "faction",
    "effect": "Враг видит вместо состава вашей армии случайные отряды Рощи со случайной численностью.",
    "costs": [
      4
    ],
    "icon": "Grove/Woodland_Resistance.webp"
  },
  {
    "id": "elitenaiads",
    "faction": "grove",
    "ru": "Элитные наяды",
    "en": "Elite Naiads",
    "rank": 3,
    "category": "army",
    "effect": "Прирост наяд в городах +2. Скорость и инициатива +1/2/3.",
    "costs": [
      3,
      2,
      1
    ],
    "icon": "Grove/Elite_Naiads.webp"
  },
  {
    "id": "naturesresolve",
    "faction": "grove",
    "ru": "Природу не подчинить",
    "en": "Natures Resolve",
    "rank": 3,
    "category": "army",
    "effect": "Отрицательные эффекты действуют на ваши войска на 1 раунд меньше.",
    "costs": [
      3
    ],
    "icon": "Grove/Natures_Resolve.webp"
  },
  {
    "id": "fertileground",
    "faction": "grove",
    "ru": "Благодатная почва",
    "en": "Fertile Ground",
    "rank": 4,
    "category": "faction",
    "effect": "Прирост во всех ваших внешних жилищах увеличивается на 100%/200%.",
    "costs": [
      4,
      4
    ],
    "icon": "Grove/Fertile_Ground.webp"
  },
  {
    "id": "thepowerofthewrittenword",
    "faction": "grove",
    "ru": "Что написано пером…",
    "en": "The Power of the Written Word",
    "rank": 4,
    "category": "faction",
    "effect": "Уровень временных заклинаний героев от свитков, артефактов и других источников +1/2/3.",
    "costs": [
      4,
      4,
      4
    ],
    "icon": "Grove/The_Power_of_the_Written_Word.webp"
  },
  {
    "id": "naturalserenity",
    "faction": "grove",
    "ru": "Природное спокойствие",
    "en": "Natural Serenity",
    "rank": 4,
    "category": "faction",
    "effect": "Боевые заклинания ваших героев восстанавливаются на 1 раунд быстрее.",
    "costs": [
      4
    ],
    "icon": "Grove/Natural_Serenity.webp"
  },
  {
    "id": "liveroots",
    "faction": "grove",
    "ru": "Живые корни",
    "en": "Live roots",
    "rank": 4,
    "category": "faction",
    "effect": "Вражеские герои не могут отступить или сдаться.",
    "costs": [
      5
    ],
    "icon": "Grove/Live_roots.webp"
  },
  {
    "id": "elitemancers",
    "faction": "grove",
    "ru": "Элитные заклинатели",
    "en": "Elite Mancers",
    "rank": 4,
    "category": "army",
    "effect": "Прирост заклинателей трав в городах +1/2/3. После применения способности их ход продолжается.",
    "costs": [
      3,
      2,
      1
    ],
    "icon": "Grove/Elite_Mancers.webp"
  },
  {
    "id": "eliteqilins",
    "faction": "grove",
    "ru": "Элитные кирины",
    "en": "Elite Qilins",
    "rank": 4,
    "category": "army",
    "effect": "Прирост киринов в городах +1. Атака и защита +3/6/9.",
    "costs": [
      3,
      2,
      1
    ],
    "icon": "Grove/Elite_Qilins.webp"
  },
  {
    "id": "luckofthefittest",
    "faction": "grove",
    "ru": "Везёт сильнейшим",
    "en": "Luck of the Fittest",
    "rank": 4,
    "category": "army",
    "effect": "Каждое очко удачи даёт вашим существам ещё 1%/2%/3% к шансу удачного удара.",
    "costs": [
      2,
      2,
      2
    ],
    "icon": "Grove/Luck_of_the_Fittest.webp"
  },
  {
    "id": "resourceriches3",
    "faction": "grove",
    "ru": "Запасы ресурсов III",
    "en": "Resource Riches 3",
    "rank": 5,
    "category": "faction",
    "effect": "При принятии вы получаете 7500 золота, 15 дерева и 15 руды.",
    "costs": [
      3
    ],
    "icon": "Grove/Resource_Riches_3.webp"
  },
  {
    "id": "forceofnature",
    "faction": "grove",
    "ru": "Сила природы",
    "en": "Force of Nature",
    "rank": 5,
    "category": "faction",
    "effect": "Базовый урон от удара героя +20.",
    "costs": [
      6
    ],
    "icon": "Grove/Force_of_Nature.webp"
  },
  {
    "id": "childrenofthewild",
    "faction": "grove",
    "ru": "Дети лесов",
    "en": "Children of the Wild",
    "rank": 5,
    "category": "faction",
    "effect": "У героев Рощи радиус обзора +2/4, запас очков передвижения +15/30.",
    "costs": [
      2,
      2
    ],
    "icon": "Grove/Children_of_the_Wild.webp"
  },
  {
    "id": "focus",
    "faction": "grove",
    "ru": "Концентрация",
    "en": "Focus",
    "rank": 5,
    "category": "faction",
    "effect": "В каждом раунде боя вы получаете 1 заряд концентрации.",
    "costs": [
      2
    ],
    "icon": "Grove/Focus.webp"
  },
  {
    "id": "elitephoenixes",
    "faction": "grove",
    "ru": "Элитные фениксы",
    "en": "Elite Phoenixes",
    "rank": 5,
    "category": "army",
    "effect": "Прирост фениксов в городах +1. Максимальный урон +10/15/20.",
    "costs": [
      3,
      2,
      1
    ],
    "icon": "Grove/Elite_Phoenixes.webp"
  },
  {
    "id": "fairytale",
    "faction": "grove",
    "ru": "Феи-крёстные",
    "en": "Fairy Tale",
    "rank": 5,
    "category": "army",
    "effect": "У фавнов, хмельков и заклинателей трав скорость и инициатива +2.",
    "costs": [
      5
    ],
    "icon": "Grove/Fairy_Tale.webp"
  },
  {
    "id": "sanctuary",
    "faction": "grove",
    "ru": "Первородный заповедник",
    "en": "Sanctuary",
    "rank": 5,
    "category": "army",
    "effect": "Корневые ириады, наяды, кирины и фениксы тратят на способности на 1 заряд концентрации меньше.",
    "costs": [
      5
    ],
    "icon": "Grove/Sanctuary.webp"
  },
  {
    "id": "resourceriches1",
    "faction": "hive",
    "ru": "Запасы ресурсов I",
    "en": "Resource Riches 1",
    "rank": 1,
    "category": "faction",
    "effect": "При принятии вы получаете 2500 золота, 5 дерева и 5 руды.",
    "costs": [
      1
    ],
    "icon": "Hive/Resource_Riches_1.webp"
  },
  {
    "id": "lawsofthehive",
    "faction": "hive",
    "ru": "Законы Роя",
    "en": "Laws of the Hive",
    "rank": 1,
    "category": "faction",
    "effect": "Чтобы открыть следующие ранги законов, нужно потратить на 2/4 печати меньше.",
    "costs": [
      1,
      1
    ],
    "icon": "Hive/Laws_of_the_Hive.webp"
  },
  {
    "id": "manadevour",
    "faction": "hive",
    "ru": "Пожирание маны",
    "en": "Mana Devour",
    "rank": 1,
    "category": "faction",
    "effect": "Герои Роя расходуют на заклинания на 1/2/3 единицы маны меньше.",
    "costs": [
      2,
      2,
      2
    ],
    "icon": "Hive/Mana_Devour.webp"
  },
  {
    "id": "focusreserves",
    "faction": "hive",
    "ru": "Пристальное внимание",
    "en": "Focus Reserves",
    "rank": 1,
    "category": "faction",
    "effect": "В начале каждого боя вы получаете 1 дополнительный заряд концентрации.",
    "costs": [
      4
    ],
    "icon": "Hive/Focus_Reserves.webp"
  },
  {
    "id": "hiveintegration",
    "faction": "hive",
    "ru": "Рой поглощающий",
    "en": "Hive Integration",
    "rank": 1,
    "category": "army",
    "effect": "Атака ваших существ Роя +1/2.",
    "costs": [
      3,
      3
    ],
    "icon": "Hive/Hive_Integration.webp"
  },
  {
    "id": "hivereception",
    "faction": "hive",
    "ru": "Рой принимающий",
    "en": "Hive Reception",
    "rank": 1,
    "category": "army",
    "effect": "Защита ваших существ Роя +1/2.",
    "costs": [
      3,
      3
    ],
    "icon": "Hive/Hive_Reception.webp"
  },
  {
    "id": "hiveoffsprings1",
    "faction": "hive",
    "ru": "Демоническое потомство I",
    "en": "Hive Offsprings 1",
    "rank": 1,
    "category": "army",
    "effect": "При гибели призванные огненные личинки наносят на 50% больше урона.",
    "costs": [
      3
    ],
    "icon": "Hive/Hive_Offsprings_1.webp"
  },
  {
    "id": "taxcollectors",
    "faction": "hive",
    "ru": "Сборщики податей",
    "en": "Tax Collectors",
    "rank": 2,
    "category": "faction",
    "effect": "Доход в день — 250/500/750 золота.",
    "costs": [
      2,
      2,
      2
    ],
    "icon": "Hive/Tax_Collectors.webp"
  },
  {
    "id": "miningcrystals",
    "faction": "hive",
    "ru": "Добыча. Кристаллы",
    "en": "Mining Crystals",
    "rank": 2,
    "category": "faction",
    "effect": "Ежедневная добыча кристаллов +1/2.",
    "costs": [
      2,
      2
    ],
    "icon": "Hive/Mining_Crystals.webp"
  },
  {
    "id": "hiddendesires",
    "faction": "hive",
    "ru": "Потаённые желания",
    "en": "Hidden Desires",
    "rank": 2,
    "category": "faction",
    "effect": "Герои Роя видят точный состав нейтральных армий на расстоянии до 3 радиусов обзора героя.",
    "costs": [
      3
    ],
    "icon": "Hive/Hidden_Desires.webp"
  },
  {
    "id": "eliteparasites",
    "faction": "hive",
    "ru": "Элитные паразиты",
    "en": "Elite Parasites",
    "rank": 2,
    "category": "army",
    "effect": "Прирост паразитов в городах +4. Максимальный урон +1/2.",
    "costs": [
      3,
      2
    ],
    "icon": "Hive/Elite_Parasites.webp"
  },
  {
    "id": "elitelocusts",
    "faction": "hive",
    "ru": "Элитная саранча",
    "en": "Elite Locusts",
    "rank": 2,
    "category": "army",
    "effect": "Прирост саранчи в городах +4. Скорость +1/2.",
    "costs": [
      3,
      2
    ],
    "icon": "Hive/Elite_Locusts.webp"
  },
  {
    "id": "elitehornets",
    "faction": "hive",
    "ru": "Элитные шершни",
    "en": "Elite Hornets",
    "rank": 2,
    "category": "army",
    "effect": "Прирост шершней в городах +2. Минимальный урон +2/4.",
    "costs": [
      3,
      2
    ],
    "icon": "Hive/Elite_Hornets.webp"
  },
  {
    "id": "resourceriches2",
    "faction": "hive",
    "ru": "Запасы ресурсов II",
    "en": "Resource Riches 2",
    "rank": 3,
    "category": "faction",
    "effect": "При принятии вы получаете 5000 золота, 10 дерева и 10 руды.",
    "costs": [
      2
    ],
    "icon": "Hive/Resource_Riches_2.webp"
  },
  {
    "id": "naturalselection",
    "faction": "hive",
    "ru": "Естественный отбор",
    "en": "Natural Selection",
    "rank": 3,
    "category": "faction",
    "effect": "Во внешних жилищах на вашей территории можно нанимать улучшенных существ.",
    "costs": [
      4
    ],
    "icon": "Hive/Natural_Selection.webp"
  },
  {
    "id": "ancientpower",
    "faction": "hive",
    "ru": "Древняя мощь",
    "en": "Ancient Power",
    "rank": 3,
    "category": "faction",
    "effect": "Уровень первородных заклинаний у ваших героев +1.",
    "costs": [
      3
    ],
    "icon": "Hive/Ancient_Power.webp"
  },
  {
    "id": "elitescorpions",
    "faction": "hive",
    "ru": "Элитные скорпионы",
    "en": "Elite Scorpions",
    "rank": 3,
    "category": "army",
    "effect": "Прирост скорпионов в городах +2. Способности восстанавливаются на 1/2 раунда быстрее.",
    "costs": [
      3,
      2
    ],
    "icon": "Hive/Elite_Scorpions.webp"
  },
  {
    "id": "elitereavers",
    "faction": "hive",
    "ru": "Элитные разорители",
    "en": "Elite Reavers",
    "rank": 3,
    "category": "army",
    "effect": "Прирост разорителей в городах +1. Боевой дух +1/2, удача +1/2.",
    "costs": [
      3,
      2
    ],
    "icon": "Hive/Elite_Reavers.webp"
  },
  {
    "id": "elitewaurmos",
    "faction": "hive",
    "ru": "Элитные чревни",
    "en": "Elite Waurmos",
    "rank": 3,
    "category": "army",
    "effect": "Прирост чревней в городах +1. Инициатива +1/2.",
    "costs": [
      3,
      2
    ],
    "icon": "Hive/Elite_Waurmos.webp"
  },
  {
    "id": "hiveoffsprings2",
    "faction": "hive",
    "ru": "Демоническое потомство II",
    "en": "Hive Offsprings 2",
    "rank": 3,
    "category": "army",
    "effect": "До конца раунда призыва огненные личинки вынуждают соседних противников атаковать их в первую очередь.",
    "costs": [
      4
    ],
    "icon": "Hive/Hive_Offsprings_2.webp"
  },
  {
    "id": "prosperandflourish",
    "faction": "hive",
    "ru": "Плодитесь и размножайтесь",
    "en": "Prosper and Flourish",
    "rank": 4,
    "category": "faction",
    "effect": "Внешние жилища увеличивают городской прирост соответствующих существ на 50%/100%.",
    "costs": [
      4,
      4
    ],
    "icon": "Hive/Prosper_and_Flourish.webp"
  },
  {
    "id": "beelzebubsgaze",
    "faction": "hive",
    "ru": "Взор Вельзевула",
    "en": "Beelzebubs Gaze",
    "rank": 4,
    "category": "faction",
    "effect": "Герои Роя видят точные сведения о вражеских героях и городах на расстоянии до 3 радиусов обзора героя.",
    "costs": [
      3
    ],
    "icon": "Hive/Beelzebubs_Gaze.webp"
  },
  {
    "id": "elitehivequeens",
    "faction": "hive",
    "ru": "Элитные королевы роя",
    "en": "Elite Hive Queens",
    "rank": 4,
    "category": "army",
    "effect": "Прирост королев роя в городах +1. Урон +3/6, атака и защита +3/6, скорость и инициатива +1.",
    "costs": [
      3,
      2
    ],
    "icon": "Hive/Elite_Hive_Queens.webp"
  },
  {
    "id": "greatconquest",
    "faction": "hive",
    "ru": "Великий поход",
    "en": "Great Conquest",
    "rank": 4,
    "category": "army",
    "effect": "В бою за пределами подконтрольных вам земель атака и защита ваших войск возрастают на 1/2/3.",
    "costs": [
      2,
      2,
      2
    ],
    "icon": "Hive/Great_Conquest.webp"
  },
  {
    "id": "resourceriches3",
    "faction": "hive",
    "ru": "Запасы ресурсов III",
    "en": "Resource Riches 3",
    "rank": 5,
    "category": "faction",
    "effect": "При принятии вы получаете 7500 золота, 15 дерева и 15 руды.",
    "costs": [
      3
    ],
    "icon": "Hive/Resource_Riches_3.webp"
  },
  {
    "id": "evolveadaptovercome",
    "faction": "hive",
    "ru": "Эволюция, адаптация, превосходство",
    "en": "Evolve Adapt Overcome",
    "rank": 5,
    "category": "faction",
    "effect": "На улучшение существ Роя и наём уже улучшенных войск Роя уходит на 10%/20% меньше золота.",
    "costs": [
      5,
      5
    ],
    "icon": "Hive/Evolve_Adapt_Overcome.webp"
  },
  {
    "id": "hivemagic",
    "faction": "hive",
    "ru": "Магия Роя",
    "en": "Hive Magic",
    "rank": 5,
    "category": "faction",
    "effect": "Магический урон героев Роя +10%/20%/30%.",
    "costs": [
      3,
      3,
      3
    ],
    "icon": "Hive/Hive_Magic.webp"
  },
  {
    "id": "nocompassion",
    "faction": "hive",
    "ru": "Без сострадания",
    "en": "No Compassion",
    "rank": 5,
    "category": "army",
    "effect": "У ваших войск шанс дополнительного хода растёт на 1%/2%/3% за очко боевого духа, а шанс удачного удара — на столько же за очко удачи.",
    "costs": [
      3,
      3,
      3
    ],
    "icon": "Hive/No_Compassion.webp"
  },
  {
    "id": "infernalrage",
    "faction": "hive",
    "ru": "Инфернальная ярость",
    "en": "Infernal Rage",
    "rank": 5,
    "category": "army",
    "effect": "Урон ваших отрядов +1/2.",
    "costs": [
      4,
      4
    ],
    "icon": "Hive/Infernal_Rage.webp"
  },
  {
    "id": "hiveoffsprings3",
    "faction": "hive",
    "ru": "Демоническое потомство III",
    "en": "Hive Offsprings 3",
    "rank": 5,
    "category": "army",
    "effect": "Призванные огненные личинки совершают по две атаки.",
    "costs": [
      5
    ],
    "icon": "Hive/Hive_Offsprings_3.webp"
  },
  {
    "id": "resourceriches1",
    "faction": "schism",
    "ru": "Запасы ресурсов I",
    "en": "Resource Riches 1",
    "rank": 1,
    "category": "faction",
    "effect": "При принятии вы получаете 2500 золота, 5 дерева и 5 руды.",
    "costs": [
      1
    ],
    "icon": "Schism/Resource_Riches_1.webp"
  },
  {
    "id": "inevitabledestruction",
    "faction": "schism",
    "ru": "Неизбежное разрушение",
    "en": "Inevitable Destruction",
    "rank": 1,
    "category": "faction",
    "effect": "Разрушение артефактов даёт на 10%/20%/30% больше алхимической пыли.",
    "costs": [
      2,
      2,
      2
    ],
    "icon": "Schism/Inevitable_Destruction.webp"
  },
  {
    "id": "depthsofmind",
    "faction": "schism",
    "ru": "Глубины сознания",
    "en": "Depths of Mind",
    "rank": 1,
    "category": "faction",
    "effect": "Утром герои Раскола дополнительно восстанавливают 5%/10%/15% маны.",
    "costs": [
      2,
      2,
      2
    ],
    "icon": "Schism/Depths_of_Mind.webp"
  },
  {
    "id": "eliterashoth",
    "faction": "schism",
    "ru": "Элитные ра’шотхи",
    "en": "Elite RaShoth",
    "rank": 1,
    "category": "army",
    "effect": "Прирост ра’шотхов в городах +4/8. Инициатива +1.",
    "costs": [
      3,
      2
    ],
    "icon": "Schism/Elite_RaShoth.webp"
  },
  {
    "id": "unfrozenstrength1",
    "faction": "schism",
    "ru": "Раскол навыков I",
    "en": "Unfrozen Strength 1",
    "rank": 1,
    "category": "army",
    "effect": "У существ 1-го ранга прибавка к атаке равна 10% от суммы атаки и силы магии героя, к защите — 10% от суммы его защиты и знаний.",
    "costs": [
      2
    ],
    "icon": "Schism/Unfrozen_Strength_1.webp"
  },
  {
    "id": "frozenhomeland",
    "faction": "schism",
    "ru": "Родные льды",
    "en": "Frozen Homeland",
    "rank": 1,
    "category": "army",
    "effect": "На родной земле атака и защита ваших войск в бою возрастают на 1/2/3.",
    "costs": [
      3,
      3,
      3
    ],
    "icon": "Schism/Frozen_Homeland.webp"
  },
  {
    "id": "taxcollectors",
    "faction": "schism",
    "ru": "Сборщики податей",
    "en": "Tax Collectors",
    "rank": 2,
    "category": "faction",
    "effect": "Доход в день — 250/500 золота.",
    "costs": [
      2,
      2
    ],
    "icon": "Schism/Tax_Collectors.webp"
  },
  {
    "id": "miningmercury",
    "faction": "schism",
    "ru": "Добыча. Ртуть",
    "en": "Mining Mercury",
    "rank": 2,
    "category": "faction",
    "effect": "Ежедневная добыча ртути +1/2.",
    "costs": [
      2,
      2
    ],
    "icon": "Schism/Mining_Mercury.webp"
  },
  {
    "id": "generationalwisdom",
    "faction": "schism",
    "ru": "Опыт поколений",
    "en": "Generational Wisdom",
    "rank": 2,
    "category": "faction",
    "effect": "Опыт, который получают герои, увеличивается на 10%/20%.",
    "costs": [
      4,
      4
    ],
    "icon": "Schism/Generational_Wisdom.webp"
  },
  {
    "id": "icepower",
    "faction": "schism",
    "ru": "Магия льдов",
    "en": "Ice Power",
    "rank": 2,
    "category": "faction",
    "effect": "Сила магии всех героев +1/2/3.",
    "costs": [
      2,
      2,
      2
    ],
    "icon": "Schism/Ice_Power.webp"
  },
  {
    "id": "elitecultists",
    "faction": "schism",
    "ru": "Элитные культисты",
    "en": "Elite Cultists",
    "rank": 2,
    "category": "army",
    "effect": "Прирост культистов в городах +4. Здоровье +5.",
    "costs": [
      3
    ],
    "icon": "Schism/Elite_Cultists.webp"
  },
  {
    "id": "eliteagashothriders",
    "faction": "schism",
    "ru": "Элитные наездники на ага’шотхах",
    "en": "Elite AgaShoth Riders",
    "rank": 2,
    "category": "army",
    "effect": "Прирост наездников на ага’шотхах в городах +2. Урон +2.",
    "costs": [
      3
    ],
    "icon": "Schism/Elite_AgaShoth_Riders.webp"
  },
  {
    "id": "unfrozenstrength2",
    "faction": "schism",
    "ru": "Раскол навыков II",
    "en": "Unfrozen Strength 2",
    "rank": 2,
    "category": "army",
    "effect": "У существ 2-го ранга прибавка к атаке равна 10% от суммы атаки и силы магии героя, к защите — 10% от суммы его защиты и знаний.",
    "costs": [
      2
    ],
    "icon": "Schism/Unfrozen_Strength_2.webp"
  },
  {
    "id": "unfrozenstrength3",
    "faction": "schism",
    "ru": "Раскол навыков III",
    "en": "Unfrozen Strength 3",
    "rank": 2,
    "category": "army",
    "effect": "У существ 3-го ранга прибавка к атаке равна 10% от суммы атаки и силы магии героя, к защите — 10% от суммы его защиты и знаний.",
    "costs": [
      2
    ],
    "icon": "Schism/Unfrozen_Strength_3.webp"
  },
  {
    "id": "resourceriches2",
    "faction": "schism",
    "ru": "Запасы ресурсов II",
    "en": "Resource Riches 2",
    "rank": 3,
    "category": "faction",
    "effect": "При принятии вы получаете 5000 золота, 10 дерева и 10 руды.",
    "costs": [
      2
    ],
    "icon": "Schism/Resource_Riches_2.webp"
  },
  {
    "id": "survivalconditions",
    "faction": "schism",
    "ru": "Условия выживания",
    "en": "Survival Conditions",
    "rank": 3,
    "category": "faction",
    "effect": "Каждый ваш город даёт дополнительно по 1/2 единицы дерева и руды.",
    "costs": [
      3,
      3
    ],
    "icon": "Schism/Survival_Conditions.webp"
  },
  {
    "id": "otherworldlymagic",
    "faction": "schism",
    "ru": "Потусторонняя магия",
    "en": "Otherworldly Magic",
    "rank": 3,
    "category": "faction",
    "effect": "Уровень арканных заклинаний у ваших героев +1.",
    "costs": [
      3
    ],
    "icon": "Schism/Otherworldly_Magic.webp"
  },
  {
    "id": "callofthedeep",
    "faction": "schism",
    "ru": "Зов глубин",
    "en": "Call of the Deep",
    "rank": 3,
    "category": "faction",
    "effect": "Заклинания героев Раскола и способности ваших войск призывают на 10%/20%/30% больше существ.",
    "costs": [
      2,
      2,
      2
    ],
    "icon": "Schism/Call_of_the_Deep.webp"
  },
  {
    "id": "elitegrandshoth",
    "faction": "schism",
    "ru": "Элитные великие шотхи",
    "en": "Elite Grand Shoth",
    "rank": 3,
    "category": "army",
    "effect": "Прирост великих шотхов в городах +2/4. Скорость +1.",
    "costs": [
      3,
      2
    ],
    "icon": "Schism/Elite_Grand_Shoth.webp"
  },
  {
    "id": "unfrozenstrength4",
    "faction": "schism",
    "ru": "Раскол навыков IV",
    "en": "Unfrozen Strength 4",
    "rank": 3,
    "category": "army",
    "effect": "У существ 4-го ранга прибавка к атаке равна 10% от суммы атаки и силы магии героя, к защите — 10% от суммы его защиты и знаний.",
    "costs": [
      2
    ],
    "icon": "Schism/Unfrozen_Strength_4.webp"
  },
  {
    "id": "coldtouch",
    "faction": "schism",
    "ru": "Морозное касание",
    "en": "Cold Touch",
    "rank": 3,
    "category": "army",
    "effect": "Эффекты от ваших героев и существ сохраняются на 1/2 раунда дольше.",
    "costs": [
      4,
      4
    ],
    "icon": "Schism/Cold_Touch.webp"
  },
  {
    "id": "planarexplorers",
    "faction": "schism",
    "ru": "Исследователи планов",
    "en": "Planar Explorers",
    "rank": 4,
    "category": "faction",
    "effect": "Доход в день — 500/1000/1500 очков астрологии.",
    "costs": [
      3,
      3,
      3
    ],
    "icon": "Schism/Planar_Explorers.webp"
  },
  {
    "id": "absolutezero",
    "faction": "schism",
    "ru": "Абсолютный холод",
    "en": "Absolute Zero",
    "rank": 4,
    "category": "faction",
    "effect": "Боевые заклинания вражеских героев восстанавливаются на 1 раунд дольше.",
    "costs": [
      3
    ],
    "icon": "Schism/Absolute_Zero.webp"
  },
  {
    "id": "coldshoulder",
    "faction": "schism",
    "ru": "Холодное приветствие",
    "en": "Cold Shoulder",
    "rank": 4,
    "category": "faction",
    "effect": "В городах Раскола «Ледяные оковы» доступны два раза в неделю.",
    "costs": [
      6
    ],
    "icon": "Schism/Cold_Shoulder.webp"
  },
  {
    "id": "theabyssstaresback",
    "faction": "schism",
    "ru": "Бездна смотрит в тебя",
    "en": "The Abyss Stares Back",
    "rank": 4,
    "category": "faction",
    "effect": "К началу каждого дня у героев Раскола максимальный уровень Причастия.",
    "costs": [
      4
    ],
    "icon": "Schism/The_Abyss_Stares_Back.webp"
  },
  {
    "id": "eliteconcubi",
    "faction": "schism",
    "ru": "Элитные конкубины",
    "en": "Elite Concubi",
    "rank": 4,
    "category": "army",
    "effect": "Прирост конкубин в городах +1. Атака и защита +6.",
    "costs": [
      3
    ],
    "icon": "Schism/Elite_Concubi.webp"
  },
  {
    "id": "elitearbitrators",
    "faction": "schism",
    "ru": "Элитные арбитры",
    "en": "Elite Arbitrators",
    "rank": 4,
    "category": "army",
    "effect": "Прирост арбитров в городах +1. Урон +4.",
    "costs": [
      3
    ],
    "icon": "Schism/Elite_Arbitrators.webp"
  },
  {
    "id": "unfrozenstrength5",
    "faction": "schism",
    "ru": "Раскол навыков V",
    "en": "Unfrozen Strength 5",
    "rank": 4,
    "category": "army",
    "effect": "У существ 5-го ранга прибавка к атаке равна 10% от суммы атаки и силы магии героя, к защите — 10% от суммы его защиты и знаний.",
    "costs": [
      2
    ],
    "icon": "Schism/Unfrozen_Strength_5.webp"
  },
  {
    "id": "unfrozenstrength6",
    "faction": "schism",
    "ru": "Раскол навыков VI",
    "en": "Unfrozen Strength 6",
    "rank": 4,
    "category": "army",
    "effect": "У существ 6-го ранга прибавка к атаке равна 10% от суммы атаки и силы магии героя, к защите — 10% от суммы его защиты и знаний.",
    "costs": [
      2
    ],
    "icon": "Schism/Unfrozen_Strength_6.webp"
  },
  {
    "id": "resourceriches3",
    "faction": "schism",
    "ru": "Запасы ресурсов III",
    "en": "Resource Riches 3",
    "rank": 5,
    "category": "faction",
    "effect": "При принятии вы получаете 7500 золота, 15 дерева и 15 руды.",
    "costs": [
      3
    ],
    "icon": "Schism/Resource_Riches_3.webp"
  },
  {
    "id": "mindfreeze",
    "faction": "schism",
    "ru": "Застывший разум",
    "en": "Mind Freeze",
    "rank": 5,
    "category": "faction",
    "effect": "В каждом раунде боя у противника исчезает 1 заряд концентрации.",
    "costs": [
      4
    ],
    "icon": "Schism/Mind_Freeze.webp"
  },
  {
    "id": "theworldisours",
    "faction": "schism",
    "ru": "Мир у твоих ног",
    "en": "The World is Ours",
    "rank": 5,
    "category": "faction",
    "effect": "Все типы местности считаются родной землёй для ваших отрядов.",
    "costs": [
      6
    ],
    "icon": "Schism/The_World_is_Ours.webp"
  },
  {
    "id": "eliteabyssalenvoys",
    "faction": "schism",
    "ru": "Элитные посланники Бездны",
    "en": "Elite Abyssal Envoys",
    "rank": 5,
    "category": "army",
    "effect": "Прирост посланников Бездны в городах +1/2. Скорость и инициатива +2.",
    "costs": [
      3,
      2
    ],
    "icon": "Schism/Elite_Abyssal_Envoys.webp"
  },
  {
    "id": "unfrozenstrength7",
    "faction": "schism",
    "ru": "Раскол навыков VII",
    "en": "Unfrozen Strength 7",
    "rank": 5,
    "category": "army",
    "effect": "У существ 7-го ранга прибавка к атаке равна 10% от суммы атаки и силы магии героя, к защите — 10% от суммы его защиты и знаний.",
    "costs": [
      2
    ],
    "icon": "Schism/Unfrozen_Strength_7.webp"
  },
  {
    "id": "icestorms",
    "faction": "schism",
    "ru": "Ледяные шторма",
    "en": "Ice Storms",
    "rank": 5,
    "category": "army",
    "effect": "Скорость и инициатива вражеских отрядов снижаются на 1.",
    "costs": [
      5
    ],
    "icon": "Schism/Ice_Storms.webp"
  },
  {
    "id": "resourceriches1",
    "faction": "dungeon",
    "ru": "Запасы ресурсов I",
    "en": "Resource Riches 1",
    "rank": 1,
    "category": "faction",
    "effect": "При принятии вы получаете 2500 золота, 5 дерева и 5 руды.",
    "costs": [
      1
    ],
    "icon": "Dungeon/Resource_Riches_1.webp"
  },
  {
    "id": "celestialmaps",
    "faction": "dungeon",
    "ru": "Небесные карты",
    "en": "Celestial Maps",
    "rank": 1,
    "category": "faction",
    "effect": "Доход в день — 500 очков астрологии.",
    "costs": [
      6
    ],
    "icon": "Dungeon/Celestial_Maps.webp"
  },
  {
    "id": "leadersofthenation",
    "faction": "dungeon",
    "ru": "Лидеры нации",
    "en": "Leaders of the Nation",
    "rank": 1,
    "category": "faction",
    "effect": "Герои приносят на 10%/20% больше очков закона.",
    "costs": [
      3,
      3
    ],
    "icon": "Dungeon/Leaders_of_the_Nation.webp"
  },
  {
    "id": "elitetroglodytes",
    "faction": "dungeon",
    "ru": "Элитные троглодиты",
    "en": "Elite Troglodytes",
    "rank": 1,
    "category": "army",
    "effect": "При использовании стиля боя урон троглодитов умножается на 1,5. Минимальный урон +1/2.",
    "costs": [
      3,
      2
    ],
    "icon": "Dungeon/Elite_Troglodytes.webp"
  },
  {
    "id": "dungeonmasters1",
    "faction": "dungeon",
    "ru": "Дети подземелья I",
    "en": "Dungeon Masters 1",
    "rank": 1,
    "category": "army",
    "effect": "Городской прирост существ 1-го ранга +4.",
    "costs": [
      2
    ],
    "icon": "Dungeon/Dungeon_Masters_1.webp"
  },
  {
    "id": "dragonscales",
    "faction": "dungeon",
    "ru": "Драконья чешуя",
    "en": "Dragon Scales",
    "rank": 1,
    "category": "army",
    "effect": "Ваши войска получают на 5%/10%/15% меньше магического урона.",
    "costs": [
      2,
      2,
      2
    ],
    "icon": "Dungeon/Dragon_Scales.webp"
  },
  {
    "id": "taxcollectors",
    "faction": "dungeon",
    "ru": "Сборщики податей",
    "en": "Tax Collectors",
    "rank": 2,
    "category": "faction",
    "effect": "Доход в день — 250/500 золота.",
    "costs": [
      2,
      2
    ],
    "icon": "Dungeon/Tax_Collectors.webp"
  },
  {
    "id": "mininggems",
    "faction": "dungeon",
    "ru": "Добыча. Драгоценные камни",
    "en": "Mining Gems",
    "rank": 2,
    "category": "faction",
    "effect": "Ежедневная добыча драгоценных камней +1/2.",
    "costs": [
      2,
      2
    ],
    "icon": "Dungeon/Mining_Gems.webp"
  },
  {
    "id": "alchemistscode1",
    "faction": "dungeon",
    "ru": "Кодекс алхимиков I",
    "en": "Alchemists Code 1",
    "rank": 2,
    "category": "faction",
    "effect": "При принятии вы получаете 75 единиц алхимической пыли.",
    "costs": [
      4
    ],
    "icon": "Dungeon/Alchemists_Code_1.webp"
  },
  {
    "id": "arcaneknowledge",
    "faction": "dungeon",
    "ru": "Тайные знания",
    "en": "Arcane Knowledge",
    "rank": 2,
    "category": "faction",
    "effect": "Максимальный запас маны каждого героя +15.",
    "costs": [
      2
    ],
    "icon": "Dungeon/Arcane_Knowledge.webp"
  },
  {
    "id": "eliteinfiltrators",
    "faction": "dungeon",
    "ru": "Элитные лазутчики",
    "en": "Elite Infiltrators",
    "rank": 2,
    "category": "army",
    "effect": "При использовании стиля боя урон лазутчиков умножается на 1,5. Максимальный урон +1/2.",
    "costs": [
      3,
      2
    ],
    "icon": "Dungeon/Elite_Infiltrators.webp"
  },
  {
    "id": "elitedancers",
    "faction": "dungeon",
    "ru": "Элитные танцовщицы",
    "en": "Elite Dancers",
    "rank": 2,
    "category": "army",
    "effect": "При использовании стиля боя урон ониксовых танцовщиц умножается на 1,5. Удача и боевой дух +1/2.",
    "costs": [
      3,
      2
    ],
    "icon": "Dungeon/Elite_Dancers.webp"
  },
  {
    "id": "dungeonmasters2",
    "faction": "dungeon",
    "ru": "Дети подземелья II",
    "en": "Dungeon Masters 2",
    "rank": 2,
    "category": "army",
    "effect": "Городской прирост существ 2-го ранга +4.",
    "costs": [
      2
    ],
    "icon": "Dungeon/Dungeon_Masters_2.webp"
  },
  {
    "id": "dungeonmasters3",
    "faction": "dungeon",
    "ru": "Дети подземелья III",
    "en": "Dungeon Masters 3",
    "rank": 2,
    "category": "army",
    "effect": "Городской прирост существ 3-го ранга +2.",
    "costs": [
      2
    ],
    "icon": "Dungeon/Dungeon_Masters_3.webp"
  },
  {
    "id": "resourceriches2",
    "faction": "dungeon",
    "ru": "Запасы ресурсов II",
    "en": "Resource Riches 2",
    "rank": 3,
    "category": "faction",
    "effect": "При принятии вы получаете 5000 золота, 10 дерева и 10 руды.",
    "costs": [
      2
    ],
    "icon": "Dungeon/Resource_Riches_2.webp"
  },
  {
    "id": "ornoore",
    "faction": "dungeon",
    "ru": "Руду я не дам",
    "en": "Or No Ore",
    "rank": 3,
    "category": "faction",
    "effect": "На постройки уходит на 20%/40% меньше руды.",
    "costs": [
      3,
      3
    ],
    "icon": "Dungeon/Or_No_Ore.webp"
  },
  {
    "id": "jadamemaps",
    "faction": "dungeon",
    "ru": "Карты Джадама",
    "en": "Jadame Maps",
    "rank": 3,
    "category": "faction",
    "effect": "Запас очков передвижения каждого героя +10/20.",
    "costs": [
      5,
      5
    ],
    "icon": "Dungeon/Jadame_Maps.webp"
  },
  {
    "id": "spynetwork",
    "faction": "dungeon",
    "ru": "Шпионская сеть",
    "en": "Spy Network",
    "rank": 3,
    "category": "faction",
    "effect": "Радиус обзора внешних зданий и сооружений под вашим контролем +2/4/6.",
    "costs": [
      2,
      2,
      2
    ],
    "icon": "Dungeon/Spy_Network.webp"
  },
  {
    "id": "eliteminotaurs",
    "faction": "dungeon",
    "ru": "Элитные минотавры",
    "en": "Elite Minotaurs",
    "rank": 3,
    "category": "army",
    "effect": "При использовании стиля боя урон минотавров умножается на 1,5. Атака и защита +2/4, скорость и инициатива +1.",
    "costs": [
      3,
      2
    ],
    "icon": "Dungeon/Elite_Minotaurs.webp"
  },
  {
    "id": "elitemedusae",
    "faction": "dungeon",
    "ru": "Элитные медузы",
    "en": "Elite Medusae",
    "rank": 3,
    "category": "army",
    "effect": "При использовании стиля боя урон медуз умножается на 1,5. Инициатива +1/2, атака +4/8.",
    "costs": [
      3,
      2
    ],
    "icon": "Dungeon/Elite_Medusae.webp"
  },
  {
    "id": "tacticaladvantage",
    "faction": "dungeon",
    "ru": "Тактическое преимущество",
    "en": "Tactical Advantage",
    "rank": 3,
    "category": "army",
    "effect": "Инициатива всех вражеских отрядов снижается на 1.",
    "costs": [
      6
    ],
    "icon": "Dungeon/Tactical_Advantage.webp"
  },
  {
    "id": "dungeonmasters4",
    "faction": "dungeon",
    "ru": "Дети подземелья IV",
    "en": "Dungeon Masters 4",
    "rank": 3,
    "category": "army",
    "effect": "Городской прирост существ 4-го ранга +2.",
    "costs": [
      2
    ],
    "icon": "Dungeon/Dungeon_Masters_4.webp"
  },
  {
    "id": "merchantsguild",
    "faction": "dungeon",
    "ru": "Торговая гильдия",
    "en": "Merchants Guild",
    "rank": 4,
    "category": "faction",
    "effect": "При обмене ресурсов на рынке нет наценки.",
    "costs": [
      6
    ],
    "icon": "Dungeon/Merchants_Guild.webp"
  },
  {
    "id": "triumviratesagents",
    "faction": "dungeon",
    "ru": "Агенты Триумвирата",
    "en": "Triumvirates Agents",
    "rank": 4,
    "category": "faction",
    "effect": "Атака, защита и сила магии всех героев +1/2.",
    "costs": [
      4,
      4
    ],
    "icon": "Dungeon/Triumvirates_Agents.webp"
  },
  {
    "id": "alchemistscode2",
    "faction": "dungeon",
    "ru": "Кодекс алхимиков II",
    "en": "Alchemists Code 2",
    "rank": 4,
    "category": "faction",
    "effect": "При принятии вы получаете 150 единиц алхимической пыли.",
    "costs": [
      4
    ],
    "icon": "Dungeon/Alchemists_Code_2.webp"
  },
  {
    "id": "peoplesofjadame",
    "faction": "dungeon",
    "ru": "Народы Джадама",
    "en": "Peoples of Jadame",
    "rank": 4,
    "category": "faction",
    "effect": "Сила убеждения героев при использовании дипломатии +10%/20%.",
    "costs": [
      3,
      3
    ],
    "icon": "Dungeon/Peoples_of_Jadame.webp"
  },
  {
    "id": "elitehydras",
    "faction": "dungeon",
    "ru": "Элитные гидры",
    "en": "Elite Hydras",
    "rank": 4,
    "category": "army",
    "effect": "При использовании стиля боя урон гидр умножается на 1,5. Скорость +1/2, защита +4/8.",
    "costs": [
      3,
      2
    ],
    "icon": "Dungeon/Elite_Hydras.webp"
  },
  {
    "id": "dungeonmasters5",
    "faction": "dungeon",
    "ru": "Дети подземелья V",
    "en": "Dungeon Masters 5",
    "rank": 4,
    "category": "army",
    "effect": "Городской прирост существ 5-го ранга +1.",
    "costs": [
      2
    ],
    "icon": "Dungeon/Dungeon_Masters_5.webp"
  },
  {
    "id": "dungeonmasters6",
    "faction": "dungeon",
    "ru": "Дети подземелья VI",
    "en": "Dungeon Masters 6",
    "rank": 4,
    "category": "army",
    "effect": "Городской прирост существ 6-го ранга +1.",
    "costs": [
      2
    ],
    "icon": "Dungeon/Dungeon_Masters_6.webp"
  },
  {
    "id": "resourceriches3",
    "faction": "dungeon",
    "ru": "Запасы ресурсов III",
    "en": "Resource Riches 3",
    "rank": 5,
    "category": "faction",
    "effect": "При принятии вы получаете 7500 золота, 15 дерева и 15 руды.",
    "costs": [
      3
    ],
    "icon": "Dungeon/Resource_Riches_3.webp"
  },
  {
    "id": "magicaleducation",
    "faction": "dungeon",
    "ru": "Магическое образование",
    "en": "Magical Education",
    "rank": 5,
    "category": "faction",
    "effect": "Уровень всех заклинаний ваших героев +1/2.",
    "costs": [
      4,
      4
    ],
    "icon": "Dungeon/Magical_Education.webp"
  },
  {
    "id": "saturation",
    "faction": "dungeon",
    "ru": "Насыщение",
    "en": "Saturation",
    "rank": 5,
    "category": "faction",
    "effect": "Предельное число зарядов концентрации увеличивается на 1.",
    "costs": [
      3
    ],
    "icon": "Dungeon/Saturation.webp"
  },
  {
    "id": "elitecavedragons",
    "faction": "dungeon",
    "ru": "Элитные пещерные драконы",
    "en": "Elite Cave Dragons",
    "rank": 5,
    "category": "army",
    "effect": "При использовании стиля боя урон пещерных драконов умножается на 1,5. Атака и защита +4/8, скорость и инициатива +1/2.",
    "costs": [
      3,
      2
    ],
    "icon": "Dungeon/Elite_Cave_Dragons.webp"
  },
  {
    "id": "dungeonmasters7",
    "faction": "dungeon",
    "ru": "Дети подземелья VII",
    "en": "Dungeon Masters 7",
    "rank": 5,
    "category": "army",
    "effect": "Городской прирост существ 7-го ранга +1.",
    "costs": [
      2
    ],
    "icon": "Dungeon/Dungeon_Masters_7.webp"
  }
]
