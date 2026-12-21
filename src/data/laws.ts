// Законы фракций. Ведутся вручную; первая версия выгружена из таблицы игровых данных.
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
    "en": "Resource Riches I",
    "rank": 1,
    "category": "faction",
    "effect": "Приняв этот закон, вы единоразово получаете {good:2500} золота, а также {good:5} дерева и руды.",
    "costs": [
      1
    ],
    "icon": "Temple/Resource_Riches_1.webp"
  },
  {
    "id": "trainingscouting",
    "faction": "temple",
    "ru": "Тренировка. Разведка",
    "en": "Training: Scouting",
    "rank": 1,
    "category": "faction",
    "effect": "Все ваши герои получают {good:+1} к радиусу обзора.",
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
    "effect": "Ежедневно приносит {good:250} очков астрологии.",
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
    "effect": "Повышает прирост мечников в ваших городах на {good:4}. Они получают {good:+2/4} к защите.",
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
    "effect": "Повышает прирост арбалетчиков в ваших городах на {good:4}. Они получают {good:+3/6} к атаке.",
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
    "effect": "Дружественные существа наносят {good:+20/40%} урона призванным существам противника.",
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
    "effect": "Ежедневно приносит {good:500/1000} золота.",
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
    "en": "Mining: Gems",
    "rank": 2,
    "category": "faction",
    "effect": "Ежедневно приносит драгоценные камни: {good:1/2}.",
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
    "effect": "Все ваши герои получают {good:+1} к боевому духу.",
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
    "effect": "Повышает прирост грифонов в ваших городах на {good:2}. Они получают {good:+3/6} к атаке и защите.",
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
    "effect": "Повышает прирост жриц Солнца в ваших городах на {good:2}. Они наносят {good:+2/4} урона.",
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
    "effect": "Дружественные существа получают {good:+1} к инициативе.",
    "costs": [
      6
    ],
    "icon": "Temple/Swift_Reflexes.webp"
  },
  {
    "id": "resourceriches2",
    "faction": "temple",
    "ru": "Запасы ресурсов II",
    "en": "Resource Riches II",
    "rank": 3,
    "category": "faction",
    "effect": "Приняв этот закон, вы единоразово получаете {good:5000} золота, а также {good:10} дерева и руды.",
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
    "effect": "Ваши источники золота приносят на {good:10/15/20%} больше золота.",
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
    "en": "Sun's Grace",
    "rank": 3,
    "category": "faction",
    "effect": "Заклинания дня ваших героев получают уровни: {good:+1}.",
    "costs": [
      3
    ],
    "icon": "Temple/Suns_Grace.webp"
  },
  {
    "id": "architectsmastery",
    "faction": "temple",
    "ru": "Умелые архитекторы",
    "en": "Architect's Mastery",
    "rank": 3,
    "category": "faction",
    "effect": "Вы можете строить больше зданий в день: {good:+1}.",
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
    "effect": "Повышает прирост кавалерии в ваших городах на {good:1}. Она получает {good:+3/6} к атаке и защите, а также {good:+1} к скорости.",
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
    "en": "Training: Melee Combat",
    "rank": 3,
    "category": "army",
    "effect": "Дружественные существа наносят {good:+5/10%} и получают {good:–5/10%} урона в ближнем бою. Существа не из Храма получают удвоенный бонус.",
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
    "en": "Training: Range Combat",
    "rank": 3,
    "category": "army",
    "effect": "Дружественные существа наносят {good:+5/10%} и получают {good:–5/10%} урона на расстоянии и от выстрелов. Существа не из Храма получают удвоенный бонус.",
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
    "en": "Training: Attack",
    "rank": 4,
    "category": "faction",
    "effect": "Все ваши герои получают {good:+2/4} к атаке.",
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
    "en": "Training: Defense",
    "rank": 4,
    "category": "faction",
    "effect": "Все ваши герои получают {good:+2/4} к защите.",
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
    "en": "Training: Spell Power",
    "rank": 4,
    "category": "faction",
    "effect": "Все ваши герои получают {good:+2/4} к силе магии.",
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
    "en": "Training: Knowledge",
    "rank": 4,
    "category": "faction",
    "effect": "Все ваши герои получают {good:+2/4} к знаниям.",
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
    "effect": "Повышает прирост инквизиторов в ваших городах на {good:1}. Они получают {good:+15/30} к здоровью и {good:+1} к скорости.",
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
    "effect": "Дружественные существа получают {good:+1/2%} к шансу сделать дополнительный ход за каждую единицу боевого духа.",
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
    "effect": "Контратаки дружественных существ наносят {good:+50/100%} урона.",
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
    "en": "Resource Riches III",
    "rank": 5,
    "category": "faction",
    "effect": "Приняв этот закон, вы единоразово получаете {good:7500} золота, а также {good:15} дерева и руды.",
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
    "effect": "Все ваши герои Храма могут изучать заклинания любого ранга.",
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
    "effect": "Дружественные герои становятся неуязвимы для отрицательных эффектов в бою и на карте приключений.",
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
    "effect": "Повышает прирост ангелов в ваших городах на {good:1}. Они игнорируют {good:10/20%} защиты цели и {good:10/20%} атаки нападающего.",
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
    "en": "Hero's Blessing",
    "rank": 5,
    "category": "army",
    "effect": "Атака и защита дружественных существ повышаются на {good:10/15/20%} от силы магии и знаний героя соответственно.",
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
    "en": "Resource Riches I",
    "rank": 1,
    "category": "faction",
    "effect": "Приняв этот закон, вы единоразово получаете {good:2500} золота, а также {good:5} дерева и руды.",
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
    "effect": "Ежедневно приносит {good:250/500/750} золота.",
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
    "en": "Animate Dead I",
    "rank": 1,
    "category": "faction",
    "effect": "Все ваши герои получают {good:+500} к максимуму некротической энергии.",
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
    "effect": "Все ваши герои получают {good:+1/2} к удаче.",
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
    "effect": "Повышает прирост скелетов в ваших городах на {good:4/8}. Они получают {good:+2} к атаке и защите.",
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
    "effect": "Повышает прирост призраков в ваших городах на {good:4/8}. Они получают {good:+1} к минимальному урону.",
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
    "effect": "Существа противника получают {good:+25/50%} урона от периодических эффектов.",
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
    "en": "Mining: Mercury",
    "rank": 2,
    "category": "faction",
    "effect": "Ежедневно приносит ртуть: {good:1/2}.",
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
    "en": "Stand to the Death!",
    "rank": 2,
    "category": "faction",
    "effect": "Все ваши герои получают {good:+1/2/3} к защите.",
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
    "en": "Animate Dead II",
    "rank": 2,
    "category": "faction",
    "effect": "Все ваши герои получают {good:+2,5%} к силе некромантии.",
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
    "effect": "Ваши города генерируют {good:+10/20/30%} очков законов.",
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
    "effect": "Повышает прирост оживших питомцев в ваших городах на {good:2/4}. Они получают {good:+2} к инициативе.",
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
    "effect": "Повышает прирост гробокопателей в ваших городах на {good:2/4}. Они призывают {good:+50%} существ.",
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
    "effect": "Дружественные существа из разных фракций не снижают боевой дух друг друга.",
    "costs": [
      4
    ],
    "icon": "Necropolis/Death_Equalizes_All.webp"
  },
  {
    "id": "resourceriches2",
    "faction": "necropolis",
    "ru": "Запасы ресурсов II",
    "en": "Resource Riches II",
    "rank": 3,
    "category": "faction",
    "effect": "Приняв этот закон, вы единоразово получаете {good:5000} золота, а также {good:10} дерева и руды.",
    "costs": [
      2
    ],
    "icon": "Necropolis/Resource_Riches_2.webp"
  },
  {
    "id": "moonsgrace",
    "faction": "necropolis",
    "ru": "Сила Луны",
    "en": "Moon's Grace",
    "rank": 3,
    "category": "faction",
    "effect": "Заклинания ночи ваших героев получают уровни: {good:+1}.",
    "costs": [
      3
    ],
    "icon": "Necropolis/Moons_Grace.webp"
  },
  {
    "id": "animatedead3",
    "faction": "necropolis",
    "ru": "Поднятие нежити III",
    "en": "Animate Dead III",
    "rank": 3,
    "category": "faction",
    "effect": "Все ваши герои получают {good:+500} к максимуму некротической энергии.",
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
    "effect": "Для улучшения ваших заклинаний требуется {good:–20/-30/-40%} алхимической пыли.",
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
    "effect": "Повышает прирост личей в ваших городах на {good:1/2}. Их способности восстанавливают {good:+50%} здоровья.",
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
    "effect": "Повышает прирост зловещих рыцарей в ваших городах на {good:1/2}. Они получают {good:+6} к максимальному урону.",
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
    "effect": "Вампиризм дружественных существ усилен на {good:50%}.",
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
    "effect": "Наём существ Некрополя стоит для вас {good:–10/-15/-20%} золота.",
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
    "effect": "Все битвы ваших героев Некрополя проходят на их родной земле.",
    "costs": [
      6
    ],
    "icon": "Necropolis/Terra_Mortis.webp"
  },
  {
    "id": "animatedead4",
    "faction": "necropolis",
    "ru": "Поднятие нежити IV",
    "en": "Animate Dead IV",
    "rank": 4,
    "category": "faction",
    "effect": "Все ваши герои получают {good:+2,5%} к силе некромантии.",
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
    "effect": "Повышает прирост вампиров в ваших городах на {good:1/2}. Они получают {good:+25} к здоровью.",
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
    "effect": "Дружественные существа получают {good:+1} к скорости в бою на родной земле.",
    "costs": [
      5
    ],
    "icon": "Necropolis/Return_to_the_Soil.webp"
  },
  {
    "id": "resourceriches3",
    "faction": "necropolis",
    "ru": "Запасы ресурсов III",
    "en": "Resource Riches III",
    "rank": 5,
    "category": "faction",
    "effect": "Приняв этот закон, вы единоразово получаете {good:7500} золота, а также {good:15} дерева и руды.",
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
    "effect": "{good:–1} к уровню всех заклинаний противника, принадлежащих к школам магии.",
    "costs": [
      6
    ],
    "icon": "Necropolis/Magic_Absorption.webp"
  },
  {
    "id": "animatedead5",
    "faction": "necropolis",
    "ru": "Поднятие нежити V",
    "en": "Animate Dead V",
    "rank": 5,
    "category": "faction",
    "effect": "Все ваши герои получают {good:+500} к максимуму некротической энергии.",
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
    "effect": "Дружественные существа могут проводить {good:+1} контратаку каждый раунд.",
    "costs": [
      4
    ],
    "icon": "Necropolis/Morituri_te_Salutant.webp"
  },
  {
    "id": "deathspresence",
    "faction": "necropolis",
    "ru": "Аура смерти",
    "en": "Death's Presence",
    "rank": 5,
    "category": "army",
    "effect": "Существа противника не из Некрополя, наносят {good:–5%} и получают {good:+5%} урона. Такие существа в вашей армии получают обратный эффект.",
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
    "effect": "Существа противника получают {good:–1/-2%} к шансу сделать дополнительный ход или нанести удачный удар за каждую единицу боевого духа или удачи соответственно.",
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
    "en": "Resource Riches I",
    "rank": 1,
    "category": "faction",
    "effect": "Приняв этот закон, вы единоразово получаете {good:2500} золота, а также {good:5} дерева и руды.",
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
    "effect": "Ежедневно приносит {good:500} золота.",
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
    "effect": "Все ваши герои получают {good:+1/2/3} к знаниям.",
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
    "effect": "Повышает прирост фавнов в ваших городах на {good:2/4/6}. Они контратакуют дважды: один раз до и один раз после атаки противника.",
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
    "effect": "Повышает прирост хмельков в ваших городах на {good:2/4/6}. Они всегда наносят максимальный урон.",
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
    "en": "Mining: Crystals",
    "rank": 2,
    "category": "faction",
    "effect": "Ежедневно приносит кристаллы: {good:1/2}.",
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
    "effect": "Ежедневно приносит {good:250} очков астрологии.",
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
    "effect": "{good:–40%} к стоимости найма героев.",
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
    "effect": "Повышает прирост корневых ириадов в ваших городах на {good:2}. Они получают {good:+5/10/15} к здоровью.",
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
    "en": "Nature's Wildness",
    "rank": 2,
    "category": "army",
    "effect": "Дружественные существа наносят {good:+25/50%} урона удачными ударами.",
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
    "effect": "В бою на принадлежащей вам территории все дружественные существа получают {good:+1/2/3} к атаке и защите.",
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
    "en": "Resource Riches II",
    "rank": 3,
    "category": "faction",
    "effect": "Приняв этот закон, вы единоразово получаете {good:5000} золота, а также {good:10} дерева и руды.",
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
    "effect": "Строительство стоит для вас {good:–20/-40%} дерева.",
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
    "effect": "Гильдии магов в ваших городах Рощи открывают больше заклинаний: {good:+1/2}.",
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
    "effect": "Противники не могут узнать детальную информации о вашей армии. (При её просмотре дружественные отряды будут выглядеть как случайные отряды Рощи.).",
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
    "effect": "Повышает прирост наяд в ваших городах на {good:2}. Они получают {good:+1/2/3} к скорости и инициативе.",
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
    "en": "Nature's Resolve",
    "rank": 3,
    "category": "army",
    "effect": "Все отрицательные эффекты на дружественных отрядах длятся меньше раундов: {good:–1}.",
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
    "effect": "Повышает прирост существ во всех ваших внешних жилищах на {good:100/200%}.",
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
    "effect": "{good:+1/2/3} к уровню всех ваших заклинаний из внешних источников (свитки, артефакты и т. д.).",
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
    "effect": "Снижает время восстановления всех боевых заклинаний ваших героев на несколько раундов: {good:–1}.",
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
    "effect": "Герои противников не могут сбегать или капитулировать из боя.",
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
    "effect": "Повышает прирост заклинателей трав в ваших городах на {good:1/2/3}. Применение их способностей не оканчивает ход.",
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
    "effect": "Повышает прирост киринов в ваших городах на {good:1}. Они получают {good:+3/6/9} к атаке и защите.",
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
    "effect": "Дружественные существа получают {good:+1/2/3%} к шансу нанести удачный удар за каждую единицу удачи.",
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
    "en": "Resource Riches III",
    "rank": 5,
    "category": "faction",
    "effect": "Приняв этот закон, вы единоразово получаете {good:7500} золота, а также {good:15} дерева и руды.",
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
    "effect": "Удар ваших героев наносит {good:+20} базового урона.",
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
    "effect": "Все ваши герои Рощи получают {good:+2/4} к радиусу обзора и {good:+15/30} к очкам движения.",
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
    "effect": "Каждый раунд боя ваша армия генерирует заряды концентрации: {good:+1}.",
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
    "effect": "Повышает прирост фениксов в ваших городах на {good:1}. Они получают {good:+10/15/20} к максимальному урону.",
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
    "effect": "Ваши фавны, хмельки и заклинатели трав получают {good:+2} к скорости и инициативе.",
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
    "effect": "Способности ваших корневых ириадов, наяд, киринов и фениксов стоят меньше зарядов концентрации:­ {good:–1}.",
    "costs": [
      5
    ],
    "icon": "Grove/Sanctuary.webp"
  },
  {
    "id": "resourceriches1",
    "faction": "hive",
    "ru": "Запасы ресурсов I",
    "en": "Resource Riches I",
    "rank": 1,
    "category": "faction",
    "effect": "Приняв этот закон, вы единоразово получаете {good:2500} золота, а также {good:5} дерева и руды.",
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
    "effect": "Требования для разблокировки законов более высоких уровней снижаются для вас на {good:2/4}.",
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
    "effect": "Заклинания ваших героев Роя стоят {good:–1/-2/-3} маны.",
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
    "effect": "Генерирует заряды концентрации в начале боя: {good:+1}.",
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
    "effect": "Дружественные существа Роя получают {good:+1/2} к атаке.",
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
    "effect": "Дружественные существа Роя получают {good:+1/2} к защите.",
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
    "en": "Hive Offsprings I",
    "rank": 1,
    "category": "army",
    "effect": "Призываемые в бою огненные личинки наносят {good:+50%} урона при смерти.",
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
    "effect": "Ежедневно приносит {good:250/500/750} золота.",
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
    "en": "Mining: Crystals",
    "rank": 2,
    "category": "faction",
    "effect": "Ежедневно приносит кристаллы: {good:1/2}.",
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
    "effect": "Все ваши герои Роя видят точную информацию о нейтральных армиях на карте в пределах 3 × радиус обзора героя.",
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
    "effect": "Повышает прирост паразитов в ваших городах на {good:4}. Они получают {good:+1/2} к максимальному урону.",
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
    "effect": "Повышает прирост саранчи в ваших городах на {good:4}. Она получает {good:+1/2} к скорости.",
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
    "effect": "Повышает прирост шершней в ваших городах на {good:2}. Они получают {good:+2/4} к минимальному урону.",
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
    "en": "Resource Riches II",
    "rank": 3,
    "category": "faction",
    "effect": "Приняв этот закон, вы единоразово получаете {good:5000} золота, а также {good:10} дерева и руды.",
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
    "effect": "Внешние жилища на территориях под вашим контролем позволяют нанимать улучшенных существ.",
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
    "effect": "Первородные заклинания ваших героев получают уровни: {good:+1}.",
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
    "effect": "Повышает прирост скорпионов в ваших городах на {good:2}. Время восстановления их способностей снижается: {good:–1/-2} раунда.",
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
    "effect": "Повышает прирост разорителей в ваших городах на {good:1}. Они получают {good:+1/2} к боевому духу и {good:+1/2} к удаче.",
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
    "effect": "Повышает прирост чревней в ваших городах на {good:1}. Они получают {good:+1/2} к инициативе.",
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
    "en": "Hive Offsprings II",
    "rank": 3,
    "category": "army",
    "effect": "Призываемые в бою огненные личинки провоцируют противников на соседних гексах атаковать их до конца раунда, в котором они были призваны.",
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
    "effect": "Внешние жилища повышают прирост существ в ваших городах на {good:50/100%}.",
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
    "en": "Beelzebub's Gaze",
    "rank": 4,
    "category": "faction",
    "effect": "Все ваши герои Роя видят точную информацию о героях и городах противника в пределах 3 × радиус обзора героя.",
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
    "effect": "Повышает прирост королев роя в ваших городах на {good:1}. Они наносят {good:+3/6} урона, получают {good:+3/6} к атаке и защите, а также {good:+1} к скорости и инициативе.",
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
    "effect": "В бою на территории под чужим контролем все дружественные существа получают {good:+1/2/3} к атаке и защите.",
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
    "en": "Resource Riches III",
    "rank": 5,
    "category": "faction",
    "effect": "Приняв этот закон, вы единоразово получаете {good:7500} золота, а также {good:15} дерева и руды.",
    "costs": [
      3
    ],
    "icon": "Hive/Resource_Riches_3.webp"
  },
  {
    "id": "evolveadaptovercome",
    "faction": "hive",
    "ru": "Эволюция, адаптация, превосходство",
    "en": "Evolve, Adapt, Overcome",
    "rank": 5,
    "category": "faction",
    "effect": "Улучшение и наём улучшенных существ Роя стоит для вас {good:–10/-20%} золота.",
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
    "effect": "Ваши герои Роя наносят {good:+10/20/30%} магического урона.",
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
    "effect": "Дружественные существа получают {good:+1/2/3%} к шансу сделать дополнительный ход или нанести удачный удар за каждую единицу боевого духа или удачи соответственно.",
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
    "effect": "Дружественные существа наносят {good:+1/2} урона.",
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
    "en": "Hive Offsprings III",
    "rank": 5,
    "category": "army",
    "effect": "Призываемые в бою огненные личинки атакуют дважды.",
    "costs": [
      5
    ],
    "icon": "Hive/Hive_Offsprings_3.webp"
  },
  {
    "id": "resourceriches1",
    "faction": "schism",
    "ru": "Запасы ресурсов I",
    "en": "Resource Riches I",
    "rank": 1,
    "category": "faction",
    "effect": "Приняв этот закон, вы единоразово получаете {good:2500} золота, а также {good:5} дерева и руды.",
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
    "effect": "При разрушении артефактов вы получаете {good:+10/20/30%} алхимической пыли.",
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
    "effect": "Ваши герои Раскола восстанавливают {good:+5/10/15%} маны каждое утро.",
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
    "en": "Elite Ra'Shoth",
    "rank": 1,
    "category": "army",
    "effect": "Повышает прирост ра’шотхов в ваших городах на {good:4/8}. Они получают {good:+1} к инициативе.",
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
    "en": "Unfrozen Strength I",
    "rank": 1,
    "category": "army",
    "effect": "Атака дружественных существ 1-го ранга повышается на {good:10%} от атаки и силы магии героя, а их защита — на {good:10%} от его защиты и знаний.",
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
    "effect": "Дружественные существа получают {good:+1/2/3} к атаке и защите в бою на родной земле.",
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
    "effect": "Ежедневно приносит {good:250/500} золота.",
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
    "en": "Mining: Mercury",
    "rank": 2,
    "category": "faction",
    "effect": "Ежедневно приносит ртуть: {good:1/2}.",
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
    "effect": "Все ваши герои получают {good:+10/20%} опыта.",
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
    "effect": "Все ваши герои получают {good:+1/2/3} к силе магии.",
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
    "effect": "Повышает прирост культистов в ваших городах на {good:4}. Они получают {good:+5} к здоровью.",
    "costs": [
      3
    ],
    "icon": "Schism/Elite_Cultists.webp"
  },
  {
    "id": "eliteagashothriders",
    "faction": "schism",
    "ru": "Элитные наездники на ага’шотхах",
    "en": "Elite Aga'Shoth Riders",
    "rank": 2,
    "category": "army",
    "effect": "Повышает прирост наездников на ага’шотхах в ваших городах на {good:2}. Они наносят {good:+2} урона.",
    "costs": [
      3
    ],
    "icon": "Schism/Elite_AgaShoth_Riders.webp"
  },
  {
    "id": "unfrozenstrength2",
    "faction": "schism",
    "ru": "Раскол навыков II",
    "en": "Unfrozen Strength II",
    "rank": 2,
    "category": "army",
    "effect": "Атака дружественных существ 2-го ранга повышается на {good:10%} от атаки и силы магии героя, а их защита — на {good:10%} от его защиты и знаний.",
    "costs": [
      2
    ],
    "icon": "Schism/Unfrozen_Strength_2.webp"
  },
  {
    "id": "unfrozenstrength3",
    "faction": "schism",
    "ru": "Раскол навыков III",
    "en": "Unfrozen Strength III",
    "rank": 2,
    "category": "army",
    "effect": "Атака дружественных существ 3-го ранга повышается на {good:10%} от атаки и силы магии героя, а их защита — на {good:10%} от его защиты и знаний.",
    "costs": [
      2
    ],
    "icon": "Schism/Unfrozen_Strength_3.webp"
  },
  {
    "id": "resourceriches2",
    "faction": "schism",
    "ru": "Запасы ресурсов II",
    "en": "Resource Riches II",
    "rank": 3,
    "category": "faction",
    "effect": "Приняв этот закон, вы единоразово получаете {good:5000} золота, а также {good:10} дерева и руды.",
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
    "effect": "Все ваши города приносят {good:+1/2} дерева и руды.",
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
    "effect": "Арканные заклинания ваших героев получают уровни: {good:+1}.",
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
    "effect": "Заклинания ваших героев Раскола и способности дружественных существ призывают {good:+10/20/30%} существ.",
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
    "effect": "Повышает прирост великих шотхов в ваших городах на {good:2/4}. Они получают {good:+1} к скорости.",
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
    "en": "Unfrozen Strength IV",
    "rank": 3,
    "category": "army",
    "effect": "Атака дружественных существ 4-го ранга повышается на {good:10%} от атаки и силы магии героя, а их защита — на {good:10%} от его защиты и знаний.",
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
    "effect": "Все эффекты, накладываемые вашими героями и дружественными существами, длятся на несколько раундов дольше: {good:+1/2}.",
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
    "effect": "Ежедневно приносит {good:500/1000/1500} очков астрологии.",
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
    "effect": "Повышает время восстановления всех боевых заклинаний героев противников на несколько раундов: {good:+1}.",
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
    "effect": "«Ледяные оковы» в ваших городах Раскола можно использовать дважды в неделю.",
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
    "effect": "Ваши герои Раскола начинают день с максимальным уровнем Причастия.",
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
    "effect": "Повышает прирост конкубин в ваших городах на {good:1}. Они получают {good:+6} к атаке и защите.",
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
    "effect": "Повышает прирост арбитров в ваших городах на {good:1}. Они наносят {good:+4} урона.",
    "costs": [
      3
    ],
    "icon": "Schism/Elite_Arbitrators.webp"
  },
  {
    "id": "unfrozenstrength5",
    "faction": "schism",
    "ru": "Раскол навыков V",
    "en": "Unfrozen Strength V",
    "rank": 4,
    "category": "army",
    "effect": "Атака дружественных существ 5-го ранга повышается на {good:10%} от атаки и силы магии героя, а их защита — на {good:10%} от его защиты и знаний.",
    "costs": [
      2
    ],
    "icon": "Schism/Unfrozen_Strength_5.webp"
  },
  {
    "id": "unfrozenstrength6",
    "faction": "schism",
    "ru": "Раскол навыков VI",
    "en": "Unfrozen Strength VI",
    "rank": 4,
    "category": "army",
    "effect": "Атака дружественных существ 6-го ранга повышается на {good:10%} от атаки и силы магии героя, а их защита — на {good:10%} от его защиты и знаний.",
    "costs": [
      2
    ],
    "icon": "Schism/Unfrozen_Strength_6.webp"
  },
  {
    "id": "resourceriches3",
    "faction": "schism",
    "ru": "Запасы ресурсов III",
    "en": "Resource Riches III",
    "rank": 5,
    "category": "faction",
    "effect": "Приняв этот закон, вы единоразово получаете {good:7500} золота, а также {good:15} дерева и руды.",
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
    "effect": "Каждый раунд боя противник теряет заряды концентрации: {good:-1}.",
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
    "effect": "Для всех дружественных существ любая земля становится родной.",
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
    "effect": "Повышает прирост посланников Бездны в ваших городах на {good:1/2}. Они получают {good:+2} к скорости и инициативе.",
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
    "en": "Unfrozen Strength VII",
    "rank": 5,
    "category": "army",
    "effect": "Атака дружественных существ 7-го ранга повышается на {good:10%} от атаки и силы магии героя, а их защита — на {good:10%} от его защиты и знаний.",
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
    "effect": "Все существа противника получают {good:–1} к скорости и инициативе.",
    "costs": [
      5
    ],
    "icon": "Schism/Ice_Storms.webp"
  },
  {
    "id": "resourceriches1",
    "faction": "dungeon",
    "ru": "Запасы ресурсов I",
    "en": "Resource Riches I",
    "rank": 1,
    "category": "faction",
    "effect": "Приняв этот закон, вы единоразово получаете {good:2500} золота, а также {good:5} дерева и руды.",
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
    "effect": "Ежедневно приносит {good:500} очков астрологии.",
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
    "effect": "Ваши герои генерируют {good:+10/20%} очков законов.",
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
    "effect": "Дружественные троглодиты наносят в {good:1,5} раз больше урона при использовании стиля боя. Они получают {good:+1/2} к минимальному урону.",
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
    "en": "Dungeon Masters I",
    "rank": 1,
    "category": "army",
    "effect": "Повышает прирост существ 1-го ранга в ваших городах на {good:4}.",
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
    "effect": "Дружественные существа получают {good:–5/-10/-15%} магического урона.",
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
    "effect": "Ежедневно приносит {good:250/500} золота.",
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
    "en": "Mining: Gems",
    "rank": 2,
    "category": "faction",
    "effect": "Ежедневно приносит драгоценные камни: {good:1/2}.",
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
    "en": "Alchemists Code I",
    "rank": 2,
    "category": "faction",
    "effect": "Приняв этот закон, вы единоразово получаете {good:75} алхимической пыли.",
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
    "effect": "Вcе ваши герои получают {good:+15} к максимальной мане.",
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
    "effect": "Дружественные лазутчики наносят в {good:1,5} раз больше урона при использовании стиля боя. Они получают {good:+1/2} к максимальному урону.",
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
    "effect": "Дружественные ониксовые танцовщицы наносят в {good:1,5} раз больше урона при использовании стиля боя. Они получают {good:+1/2} к удаче и боевому духу.",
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
    "en": "Dungeon Masters II",
    "rank": 2,
    "category": "army",
    "effect": "Повышает прирост существ 2-го ранга в ваших городах на {good:4}.",
    "costs": [
      2
    ],
    "icon": "Dungeon/Dungeon_Masters_2.webp"
  },
  {
    "id": "dungeonmasters3",
    "faction": "dungeon",
    "ru": "Дети подземелья III",
    "en": "Dungeon Masters III",
    "rank": 2,
    "category": "army",
    "effect": "Повышает прирост существ 3-го ранга в ваших городах на {good:2}.",
    "costs": [
      2
    ],
    "icon": "Dungeon/Dungeon_Masters_3.webp"
  },
  {
    "id": "resourceriches2",
    "faction": "dungeon",
    "ru": "Запасы ресурсов II",
    "en": "Resource Riches II",
    "rank": 3,
    "category": "faction",
    "effect": "Приняв этот закон, вы единоразово получаете {good:5000} золота, а также {good:10} дерева и руды.",
    "costs": [
      2
    ],
    "icon": "Dungeon/Resource_Riches_2.webp"
  },
  {
    "id": "ornoore",
    "faction": "dungeon",
    "ru": "Руду я не дам",
    "en": "Or No Ore?",
    "rank": 3,
    "category": "faction",
    "effect": "Строительство стоит для вас {good:–20/-40%} руды.",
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
    "effect": "Ваши герои получают {good:+10/20} к очкам движения.",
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
    "effect": "Все объекты на карте под вашим контролем получают {good:+2/4/6} к радиусу обзора.",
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
    "effect": "Дружественные минотавры наносят в {good:1,5} раз больше урона при использовании стиля боя. Они получают {good:+2/4} к атаке и защите, а также {good:+1} к скорости и инициативе.",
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
    "effect": "Дружественные медузы наносят в {good:1,5} раз больше урона при использовании стиля боя. Они получают {good:+1/2} к инициативе и {good:+4/8} к атаке.",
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
    "effect": "Существа противника получают {good:–1} к инициативе.",
    "costs": [
      6
    ],
    "icon": "Dungeon/Tactical_Advantage.webp"
  },
  {
    "id": "dungeonmasters4",
    "faction": "dungeon",
    "ru": "Дети подземелья IV",
    "en": "Dungeon Masters IV",
    "rank": 3,
    "category": "army",
    "effect": "Повышает прирост существ 4-го ранга в ваших городах на {good:2}.",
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
    "effect": "Убирает для вас наценку при обмене ресурсов на рынке в городах.",
    "costs": [
      6
    ],
    "icon": "Dungeon/Merchants_Guild.webp"
  },
  {
    "id": "triumviratesagents",
    "faction": "dungeon",
    "ru": "Агенты Триумвирата",
    "en": "Triumvirate's Agents",
    "rank": 4,
    "category": "faction",
    "effect": "Все ваши герои получают {good:+1/2} к атаке, защите и силе магии.",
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
    "en": "Alchemists Code II",
    "rank": 4,
    "category": "faction",
    "effect": "Приняв этот закон, вы единоразово получаете {good:150} алхимической пыли.",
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
    "effect": "Все ваши герои получают {good:+10/20%} к силе убеждения дипломатии.",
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
    "effect": "Дружественные гидры наносят в {good:1,5} раз больше урона при использовании стиля боя. Они получают {good:+1/2} к скорости и {good:+4/8} к защите.",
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
    "en": "Dungeon Masters V",
    "rank": 4,
    "category": "army",
    "effect": "Повышает прирост существ 5-го ранга в ваших городах на {good:1}.",
    "costs": [
      2
    ],
    "icon": "Dungeon/Dungeon_Masters_5.webp"
  },
  {
    "id": "dungeonmasters6",
    "faction": "dungeon",
    "ru": "Дети подземелья VI",
    "en": "Dungeon Masters VI",
    "rank": 4,
    "category": "army",
    "effect": "Повышает прирост существ 6-го ранга в ваших городах на {good:1}.",
    "costs": [
      2
    ],
    "icon": "Dungeon/Dungeon_Masters_6.webp"
  },
  {
    "id": "resourceriches3",
    "faction": "dungeon",
    "ru": "Запасы ресурсов III",
    "en": "Resource Riches III",
    "rank": 5,
    "category": "faction",
    "effect": "Приняв этот закон, вы единоразово получаете {good:7500} золота, а также {good:15} дерева и руды.",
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
    "effect": "Заклинания ваших героев получают уровни: {good:+1/2}.",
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
    "effect": "{good:+1} к максимуму зарядов концентрации.",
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
    "effect": "Дружественные пещерные драконы наносят в {good:1,5} раз больше урона при использовании стиля боя. Они получают {good:+4/8} к атаке и защите, а также {good:+1/2} к инициативе и скорости.",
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
    "en": "Dungeon Masters VII",
    "rank": 5,
    "category": "army",
    "effect": "Повышает прирост существ 7-го ранга в ваших городах на {good:1}.",
    "costs": [
      2
    ],
    "icon": "Dungeon/Dungeon_Masters_7.webp"
  }
]

// Английская страница: модуль дожидается своих английских текстов — см. en/overlay.ts
if (globalThis.document?.documentElement.lang === 'en') {
  const [{ applyEnglish }, { EN }] = await Promise.all([
    import('./en/overlay'),
    import('./en/laws'),
  ])
  applyEnglish('laws', { LAW_RANK_THRESHOLDS, LAWS }, EN)
}
