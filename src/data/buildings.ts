// Постройки городов. Ведутся вручную; первая версия выгружена из таблицы Cargo «Building» официальной вики.
import type { Building } from './types'

export const BUILDINGS: Record<string, Building[]> = {
  "temple": [
    {
      "id": "Build_Golden_Calf_L1",
      "ru": "Золотой телец",
      "en": "Golden Calf",
      "text": "Ваши города ежедневно приносят {good:1000} золота и по {good:1} остальных ресурсов. Повышает еженедельный прирост всех существ в городе на {good:100%}.",
      "icon": "H_build_golden_calf.webp",
      "x": 0,
      "y": 0,
      "requires": [],
      "cost": {
        "graal": 1
      }
    },
    {
      "id": "Build_Tavern_L1",
      "ru": "Таверна",
      "en": "Tavern",
      "text": "Позволяет нанимать новых героев.",
      "icon": "H_build_tavern.webp",
      "x": 0,
      "y": 1,
      "requires": [],
      "cost": {
        "gold": 500,
        "ore": 5
      }
    },
    {
      "id": "Build_Market_L1",
      "ru": "Рынок",
      "en": "Marketplace",
      "text": "Позволяет обменивать ресурсы.",
      "icon": "H_build_merchant.webp",
      "x": 0,
      "y": 2,
      "requires": [
        "Build_Tavern_L1"
      ],
      "cost": {
        "gold": 500,
        "wood": 5
      }
    },
    {
      "id": "Build_Artifact_Market_L1",
      "ru": "Рынок артефактов",
      "en": "Artifact Merchant",
      "text": "Позволяет торговать артефактами.",
      "icon": "Human_build_artifact_market.webp",
      "x": 0,
      "y": 3,
      "requires": [
        "Build_Market_L1"
      ],
      "cost": {
        "gold": 2500,
        "wood": 5,
        "ore": 5
      }
    },
    {
      "id": "Build_Main_L1",
      "ru": "Солнечный храм",
      "en": "Solar Temple",
      "text": "Ежедневно приносит {good:500} золота, очков законов и очков астрологии. Повышает максимальное количество героев на {good:1}.",
      "icon": "H_build_main_level_1.webp",
      "x": 1,
      "y": 0,
      "requires": [],
      "cost": {},
      "startBuilt": true
    },
    {
      "id": "Build_Main_L2",
      "ru": "Солнечный храм II",
      "en": "Solar Temple II",
      "text": "Ежедневно приносит {good:750} золота, очков законов и очков астрологии. Позволяет выбрать улучшение экономики 1-го уровня.",
      "icon": "H_build_main_level_2.webp",
      "x": 1,
      "y": 1,
      "requires": [
        "Build_Main_L1"
      ],
      "cost": {
        "gold": 2500,
        "wood": 5,
        "ore": 5
      },
      "upgrades": [
        "Ежедневно приносит ещё {good:500} золота.",
        "Ежедневно приносит ещё {good:500} очков законов.",
        "Ежедневно приносит ещё {good:500} очков астрологии."
      ]
    },
    {
      "id": "Build_Main_L3",
      "ru": "Солнечный храм III",
      "en": "Solar Temple III",
      "text": "Ежедневно приносит {good:1000} золота, очков законов и очков астрологии. Позволяет выбрать улучшение экономики 2-го уровня.",
      "icon": "H_build_main_level_3.webp",
      "x": 1,
      "y": 2,
      "requires": [
        "Build_Main_L2"
      ],
      "cost": {
        "gold": 5000,
        "wood": 10,
        "ore": 10
      },
      "upgrades": [
        "Ежедневно приносит ещё {good:1000} золота.",
        "Ежедневно приносит ещё {good:1000} очков законов.",
        "Ежедневно приносит ещё {good:1000} очков астрологии."
      ]
    },
    {
      "id": "Build_Resource_Depot_L1",
      "ru": "Хранилище ресурсов",
      "en": "Resource Depot",
      "text": "Ежедневно приносит драгоценные камни: {good:1}.",
      "icon": "H_build_resource_depot.webp",
      "x": 1,
      "y": 3,
      "requires": [
        "Build_Market_L1",
        "Build_Bank_L1"
      ],
      "cost": {
        "gold": 2000
      }
    },
    {
      "id": "Build_Resource_Depot_level_2_L1",
      "ru": "Алхимическое хранилище",
      "en": "Alchemic Depot",
      "text": "Ежедневно приносит алхимическую пыль: {good:5}.",
      "icon": "H_build_resource_depot_2.webp",
      "x": 1,
      "y": 4,
      "requires": [
        "Build_Resource_Depot_L1"
      ],
      "cost": {
        "gemstones": 3,
        "crystals": 3,
        "mercury": 3
      }
    },
    {
      "id": "Build_Training_Range_L1",
      "ru": "Гильдия шести ветров",
      "en": "Guild of Six Winds",
      "text": "Позволяет отправить выбранного героя тренироваться. Он будет недоступен до следующего дня и получит постоянный бонус к выбранной характеристике.",
      "icon": "H_build_training_range.webp",
      "x": 2,
      "y": 1,
      "requires": [],
      "cost": {
        "gold": 2500,
        "wood": 5,
        "ore": 5,
        "gemstones": 2,
        "crystals": 2,
        "mercury": 2
      }
    },
    {
      "id": "Build_Bank_L1",
      "ru": "Банк",
      "en": "Bank",
      "text": "Ежедневно приносит золото: {good:1000}.",
      "icon": "H_build_bank.webp",
      "x": 2,
      "y": 2,
      "requires": [
        "Build_Main_L2"
      ],
      "cost": {
        "gold": 2500,
        "wood": 5,
        "ore": 5
      }
    },
    {
      "id": "Build_Treasury_L1",
      "ru": "Сокровищница",
      "en": "Treasury",
      "text": "Ежедневно приносит золото: {good:2000}.",
      "icon": "H_build_treasury.webp",
      "x": 2,
      "y": 3,
      "requires": [
        "Build_Bank_L1",
        "Build_Wall_L1"
      ],
      "cost": {
        "gold": 5000,
        "gemstones": 5,
        "crystals": 5,
        "mercury": 5
      }
    },
    {
      "id": "Build_Intelligence_Academy_L1",
      "ru": "Дирижабль разведки",
      "en": "Scouting Skyship",
      "text": "Развеивает туман войны в пределах нескольких клеток вокруг города: 20.",
      "icon": "H_build_intelligence_academy.webp",
      "x": 3,
      "y": 1,
      "requires": [],
      "cost": {
        "gold": 2500
      }
    },
    {
      "id": "Build_Wall_L1",
      "ru": "Укрепления",
      "en": "Fortifications",
      "text": "Возводит стены, которые помогают оборонять город во время осады. Позволяет выбрать защитное улучшение 1-го уровня.",
      "icon": "H_build_walls_level_1.webp",
      "x": 3,
      "y": 2,
      "requires": [],
      "cost": {
        "gold": 2500,
        "ore": 5
      },
      "upgrades": [
        "В защитной стене появляются дополнительные проходы.",
        "На поле боя появляются ловушки. Они наносят урон прошедшим по ним и останавливают их.",
        "При обороне этого города появляется дополнительный отряд существ 1-го ранга."
      ]
    },
    {
      "id": "Build_Wall_L2",
      "ru": "Укрепления II",
      "en": "Fortifications II",
      "text": "Возводит две башни, которые стреляют по нападающим во время осады. Позволяет выбрать защитное улучшение 2-го уровня. Повышает еженедельный прирост всех существ в городе на {good:50%}.",
      "icon": "H_build_walls_level_1.webp",
      "x": 3,
      "y": 3,
      "requires": [
        "Build_Wall_L1"
      ],
      "cost": {
        "gold": 2500,
        "ore": 10
      },
      "upgrades": [
        "Башни теперь автоматически атакуют противников в пределах 2 гексов.",
        "Улучшает защитные башни: они наносят {good:150%} урона.",
        "{good:+50%} к прочности всех защитных построек."
      ]
    },
    {
      "id": "Build_Wall_L3",
      "ru": "Укрепления III",
      "en": "Fortifications III",
      "text": "Возводит ещё одну охранную башню и частокол, которые помогают обороняющимся во время осады. Позволяет выбрать защитное улучшение 3-го уровня. Повышает еженедельный прирост всех существ в городе на {good:100%}.",
      "icon": "H_build_walls_level_1.webp",
      "x": 3,
      "y": 4,
      "requires": [
        "Build_Wall_L2"
      ],
      "cost": {
        "gold": 5000,
        "ore": 15
      },
      "upgrades": [
        "Улучшает центральную башню: она наносит урон всем существам противника рядом с целью.",
        "Улучшает центральную башню: она стреляет дважды за раунд.",
        "Улучшает центральную башню: она наносит {good:300%} урона."
      ]
    },
    {
      "id": "Build_Tier_1_L2",
      "ru": "Гарнизон II",
      "en": "Garrison II",
      "text": "Позволяет нанимать капитанов стражи и защитников зари.",
      "icon": "H_build_tier_1_level_2.webp",
      "x": 4,
      "y": 2,
      "requires": [
        "Build_Tier_1_L1"
      ],
      "cost": {
        "gold": 1000,
        "ore": 5,
        "dust": 10
      },
      "hires": [
        "guardcaptain",
        "sunsaegis"
      ],
      "weekly": 18
    },
    {
      "id": "Build_Tier_5_L2",
      "ru": "Ипподром II",
      "en": "Hippodrome II",
      "text": "Позволяет нанимать благородную кавалерию и солнечную кавалерию.",
      "icon": "H_build_tier_5_level_2.webp",
      "x": 4,
      "y": 3,
      "requires": [
        "Build_Tier_5_L1"
      ],
      "cost": {
        "gold": 4000,
        "wood": 20,
        "ore": 5,
        "dust": 50
      },
      "hires": [
        "noblecavalry",
        "sunspearcavalry"
      ],
      "weekly": 3
    },
    {
      "id": "Build_Tier_1_L1",
      "ru": "Гарнизон",
      "en": "Garrison",
      "text": "Позволяет нанимать мечников.",
      "icon": "H_build_tier_1_level_1.webp",
      "x": 5,
      "y": 1,
      "requires": [],
      "cost": {},
      "startBuilt": true,
      "hires": [
        "swordsman"
      ],
      "weekly": 18
    },
    {
      "id": "Build_Tier_5_L1",
      "ru": "Ипподром",
      "en": "Hippodrome",
      "text": "Позволяет нанимать кавалерию.",
      "icon": "H_build_tier_5_level_1.webp",
      "x": 5,
      "y": 2,
      "requires": [
        "Build_Tier_1_L1",
        "Build_Tier_3_L1"
      ],
      "cost": {
        "gold": 6000,
        "wood": 15
      },
      "hires": [
        "cavalry"
      ],
      "weekly": 3
    },
    {
      "id": "Build_Tier_6_L1",
      "ru": "Базилика Предела",
      "en": "Threshold Basilica",
      "text": "Позволяет нанимать инквизиторов.",
      "icon": "H_build_tier_6_level_1.webp",
      "x": 5,
      "y": 3,
      "requires": [
        "Build_Tier_4_L1"
      ],
      "cost": {
        "gold": 4000,
        "ore": 10,
        "gemstones": 10
      },
      "hires": [
        "inquisitor"
      ],
      "weekly": 2
    },
    {
      "id": "Build_Tier_6_L2",
      "ru": "Базилика Предела II",
      "en": "Threshold Basilica II",
      "text": "Позволяет нанимать игумений и карательниц.",
      "icon": "H_build_tier_6_level_2.webp",
      "x": 5,
      "y": 4,
      "requires": [
        "Build_Tier_6_L1"
      ],
      "cost": {
        "gold": 2000,
        "ore": 10,
        "gemstones": 15,
        "dust": 75
      },
      "hires": [
        "mothersuperior",
        "excommunicator"
      ],
      "weekly": 2
    },
    {
      "id": "Build_Tier_2_L1",
      "ru": "Ястребятни",
      "en": "Mews",
      "text": "Позволяет нанимать арбалетчиков.",
      "icon": "H_build_tier_2_level_1.webp",
      "x": 6,
      "y": 0,
      "requires": [],
      "cost": {
        "gold": 2500,
        "wood": 5
      },
      "hires": [
        "crossbowman"
      ],
      "weekly": 14
    },
    {
      "id": "Build_Tier_3_L1",
      "ru": "Питомник грифонов",
      "en": "Griffin Rookery",
      "text": "Позволяет нанимать грифонов.",
      "icon": "H_build_tier_3_level_1.webp",
      "x": 6,
      "y": 1,
      "requires": [
        "Build_Tier_2_L1"
      ],
      "cost": {
        "gold": 3500,
        "wood": 5,
        "ore": 5
      },
      "hires": [
        "griffin"
      ],
      "weekly": 7
    },
    {
      "id": "Build_Tier_4_L1",
      "ru": "Часовня рассвета",
      "en": "Sundrop Chapel",
      "text": "Позволяет нанимать жриц Солнца.",
      "icon": "H_build_tier_4_level_1.webp",
      "x": 6,
      "y": 2,
      "requires": [
        "Build_Tier_3_L1"
      ],
      "cost": {
        "gold": 3500,
        "gemstones": 3,
        "crystals": 3,
        "mercury": 3
      },
      "hires": [
        "lightweaver"
      ],
      "weekly": 6
    },
    {
      "id": "Build_Tier_4_L2",
      "ru": "Часовня рассвета II",
      "en": "Sundrop Chapel II",
      "text": "Позволяет нанимать иерофантид и вестниц Солнца.",
      "icon": "H_build_tier_4_level_2.webp",
      "x": 6,
      "y": 3,
      "requires": [
        "Build_Tier_4_L1"
      ],
      "cost": {
        "gold": 3500,
        "gemstones": 6,
        "dust": 40
      },
      "hires": [
        "hierophant",
        "sunherald"
      ],
      "weekly": 6
    },
    {
      "id": "Build_Tier_2_L2",
      "ru": "Ястребятни II",
      "en": "Mews II",
      "text": "Позволяет нанимать сокольничьих и тяжёлых арбалетчиков.",
      "icon": "H_build_tier_2_level_2.webp",
      "x": 7,
      "y": 1,
      "requires": [
        "Build_Tier_2_L1"
      ],
      "cost": {
        "gold": 1500,
        "wood": 5,
        "dust": 20
      },
      "hires": [
        "austringer",
        "marksman"
      ],
      "weekly": 14
    },
    {
      "id": "Build_Tier_3_L2",
      "ru": "Питомник грифонов II",
      "en": "Griffin Rookery II",
      "text": "Позволяет нанимать храмовых грифонов и сторожевых грифонов.",
      "icon": "H_build_tier_3_level_2.webp",
      "x": 7,
      "y": 2,
      "requires": [
        "Build_Tier_3_L1"
      ],
      "cost": {
        "gold": 2500,
        "wood": 5,
        "ore": 5,
        "dust": 30
      },
      "hires": [
        "templegriffin",
        "guardiangriffin"
      ],
      "weekly": 7
    },
    {
      "id": "Build_Tier_7_L1",
      "ru": "Лучезарная кузница",
      "en": "Radiant Forge",
      "text": "Позволяет нанимать ангелов.",
      "icon": "H_build_tier_7_level_1.webp",
      "x": 7,
      "y": 3,
      "requires": [
        "Build_Tier_4_L1",
        "Build_Magic_Guild_L2"
      ],
      "cost": {
        "gold": 15000,
        "gemstones": 10,
        "crystals": 5,
        "mercury": 5
      },
      "hires": [
        "angel"
      ],
      "weekly": 1
    },
    {
      "id": "Build_Tier_7_L2",
      "ru": "Лучезарная кузница II",
      "en": "Radiant Forge II",
      "text": "Позволяет нанимать архангелов и апофеозов.",
      "icon": "H_build_tier_7_level_2.webp",
      "x": 7,
      "y": 4,
      "requires": [
        "Build_Tier_7_L1"
      ],
      "cost": {
        "gold": 17500,
        "gemstones": 20,
        "dust": 100
      },
      "hires": [
        "archangel",
        "apotheosis"
      ],
      "weekly": 1
    },
    {
      "id": "Build_Magic_Guild_L1",
      "ru": "Гильдия магов",
      "en": "Mage Guild",
      "text": "Открывает в магической обсерватории случайные заклинания 1-го ранга: 7, а также позволяет изучать и улучшать заклинания этого ранга. Добавляет в книгу магии посетивших город героев все заклинания 1-го ранга, открытые в обсерватории.",
      "icon": "H_build_mage_guild_level_1.webp",
      "x": 8,
      "y": 1,
      "requires": [],
      "cost": {
        "gold": 2500,
        "wood": 5
      }
    },
    {
      "id": "Build_Magic_Guild_L2",
      "ru": "Гильдия магов II",
      "en": "Mage Guild II",
      "text": "Открывает в магической обсерватории случайные заклинания 2-го ранга: 6, а также позволяет изучать и улучшать заклинания этого ранга. Добавляет в книгу магии посетивших город героев все заклинания 1—2-го рангов, открытые в обсерватории.",
      "icon": "H_build_mage_guild_level_2.webp",
      "x": 8,
      "y": 2,
      "requires": [
        "Build_Magic_Guild_L1"
      ],
      "cost": {
        "gold": 2500,
        "gemstones": 2,
        "crystals": 2,
        "mercury": 2
      }
    },
    {
      "id": "Build_Magic_Guild_L3",
      "ru": "Гильдия магов III",
      "en": "Mage Guild III",
      "text": "Открывает в магической обсерватории случайные заклинания 3-го ранга: 5, а также позволяет изучать и улучшать заклинания этого ранга. Добавляет в книгу магии посетивших город героев все заклинания 1—3-го рангов, открытые в обсерватории.",
      "icon": "H_build_mage_guild_level_3.webp",
      "x": 8,
      "y": 3,
      "requires": [
        "Build_Magic_Guild_L2"
      ],
      "cost": {
        "gold": 2500,
        "wood": 5,
        "gemstones": 3,
        "crystals": 3,
        "mercury": 3
      }
    },
    {
      "id": "Build_Magic_Guild_L4",
      "ru": "Гильдия магов IV",
      "en": "Mage Guild IV",
      "text": "Открывает в магической обсерватории случайные заклинания 4-го ранга: 4, а также позволяет изучать и улучшать заклинания этого ранга. Добавляет в книгу магии посетивших город героев все заклинания 1—4-го рангов, открытые в обсерватории.",
      "icon": "H_build_mage_guild_level_4.webp",
      "x": 8,
      "y": 4,
      "requires": [
        "Build_Magic_Guild_L3"
      ],
      "cost": {
        "gold": 2500,
        "gemstones": 5,
        "crystals": 5,
        "mercury": 5
      }
    }
  ],
  "necropolis": [
    {
      "id": "Build_Gaping_Maw_L1",
      "ru": "Бессмертный змий",
      "en": "Everserpent",
      "text": "Все дружественные существа получают в бою {good:+10} к защите и {good:–50%} урона от удачных ударов (в том числе от заклинаний). Повышает еженедельный прирост всех существ в городе на {good:100%}.",
      "icon": "N_build_gaping_maw.webp",
      "x": 0,
      "y": 0,
      "requires": [],
      "cost": {
        "graal": 1
      }
    },
    {
      "id": "Build_Tavern_L1",
      "ru": "Таверна",
      "en": "Tavern",
      "text": "Позволяет нанимать новых героев.",
      "icon": "N_build_tavern.webp",
      "x": 0,
      "y": 1,
      "requires": [],
      "cost": {
        "gold": 500,
        "ore": 5
      }
    },
    {
      "id": "Build_Market_L1",
      "ru": "Рынок",
      "en": "Marketplace",
      "text": "Позволяет обменивать ресурсы.",
      "icon": "N_build_merchant.webp",
      "x": 0,
      "y": 2,
      "requires": [
        "Build_Tavern_L1"
      ],
      "cost": {
        "gold": 500,
        "wood": 5
      }
    },
    {
      "id": "Build_Main_L1",
      "ru": "Лик вечности",
      "en": "Eternal Visage",
      "text": "Ежедневно приносит {good:500} золота, очков законов и очков астрологии. Повышает максимальное количество героев на {good:1}.",
      "icon": "N_build_main_level_1.webp",
      "x": 1,
      "y": 0,
      "requires": [],
      "cost": {},
      "startBuilt": true
    },
    {
      "id": "Build_Main_L2",
      "ru": "Лик вечности II",
      "en": "Eternal Visage II",
      "text": "Ежедневно приносит {good:750} золота, очков законов и очков астрологии. Позволяет выбрать улучшение экономики 1-го уровня.",
      "icon": "N_build_main_level_2.webp",
      "x": 1,
      "y": 1,
      "requires": [
        "Build_Main_L1"
      ],
      "cost": {
        "gold": 2500,
        "wood": 5,
        "ore": 5
      },
      "upgrades": [
        "Ежедневно приносит ещё {good:500} золота.",
        "Ежедневно приносит ещё {good:500} очков законов.",
        "Ежедневно приносит ещё {good:500} очков астрологии."
      ]
    },
    {
      "id": "Build_Main_L3",
      "ru": "Лик вечности III",
      "en": "Eternal Visage III",
      "text": "Ежедневно приносит {good:1000} золота, очков законов и очков астрологии. Позволяет выбрать улучшение экономики 2-го уровня.",
      "icon": "N_build_main_level_3.webp",
      "x": 1,
      "y": 2,
      "requires": [
        "Build_Main_L2"
      ],
      "cost": {
        "gold": 5000,
        "wood": 10,
        "ore": 10
      },
      "upgrades": [
        "Ежедневно приносит ещё {good:1000} золота.",
        "Ежедневно приносит ещё {good:1000} очков законов.",
        "Ежедневно приносит ещё {good:1000} очков астрологии."
      ]
    },
    {
      "id": "Build_Resource_Depot_L1",
      "ru": "Хранилище ресурсов",
      "en": "Resource Depot",
      "text": "Ежедневно приносит ртуть: {good:1}.",
      "icon": "N_build_resource_silo.webp",
      "x": 1,
      "y": 3,
      "requires": [
        "Build_Market_L1",
        "Build_Bank_L1"
      ],
      "cost": {
        "gold": 2000
      }
    },
    {
      "id": "Build_Resource_Depot_level_2_L1",
      "ru": "Алхимическое хранилище",
      "en": "Alchemic Depot",
      "text": "Ежедневно приносит алхимическую пыль: {good:5}.",
      "icon": "N_build_resource_silo_2.webp",
      "x": 1,
      "y": 4,
      "requires": [
        "Build_Resource_Depot_L1"
      ],
      "cost": {
        "gemstones": 3,
        "crystals": 3,
        "mercury": 3
      }
    },
    {
      "id": "Build_Bank_L1",
      "ru": "Банк",
      "en": "Bank",
      "text": "Ежедневно приносит золото: {good:1000}.",
      "icon": "N_build_bank.webp",
      "x": 2,
      "y": 2,
      "requires": [
        "Build_Main_L2"
      ],
      "cost": {
        "gold": 2500,
        "wood": 5,
        "ore": 5
      }
    },
    {
      "id": "Build_Treasury_L1",
      "ru": "Сокровищница",
      "en": "Treasury",
      "text": "Ежедневно приносит золото: {good:2000}.",
      "icon": "N_build_treasure.webp",
      "x": 2,
      "y": 3,
      "requires": [
        "Build_Bank_L1",
        "Build_Wall_L1"
      ],
      "cost": {
        "gold": 5000,
        "gemstones": 5,
        "crystals": 5,
        "mercury": 5
      }
    },
    {
      "id": "Build_Wall_L1",
      "ru": "Укрепления",
      "en": "Fortifications",
      "text": "Возводит стены, которые помогают оборонять город во время осады. Позволяет выбрать защитное улучшение 1-го уровня.",
      "icon": "N_build_walls_level_1.webp",
      "x": 3,
      "y": 2,
      "requires": [],
      "cost": {
        "gold": 2500,
        "ore": 5
      },
      "upgrades": [
        "В защитной стене появляются дополнительные проходы.",
        "На поле боя появляются ловушки. Они наносят урон прошедшим по ним и останавливают их.",
        "При обороне этого города появляется дополнительный отряд существ 1-го ранга."
      ]
    },
    {
      "id": "Build_Wall_L2",
      "ru": "Укрепления II",
      "en": "Fortifications II",
      "text": "Возводит две башни, которые стреляют по нападающим во время осады. Позволяет выбрать защитное улучшение 2-го уровня. Повышает еженедельный прирост всех существ в городе на {good:50%}.",
      "icon": "N_build_walls_level_1.webp",
      "x": 3,
      "y": 3,
      "requires": [
        "Build_Wall_L1"
      ],
      "cost": {
        "gold": 2500,
        "ore": 10
      },
      "upgrades": [
        "Башни теперь автоматически атакуют противников в пределах 2 гексов.",
        "Улучшает защитные башни: они наносят {good:150%} урона.",
        "{good:+50%} к прочности всех защитных построек."
      ]
    },
    {
      "id": "Build_Wall_L3",
      "ru": "Укрепления III",
      "en": "Fortifications III",
      "text": "Возводит ещё одну башню и частокол вдоль стены. Они помогают оборонять город во время осады. Позволяет выбрать защитное улучшение 3-го уровня. Повышает еженедельный прирост всех существ в городе на {good:100%}.",
      "icon": "N_build_walls_level_1.webp",
      "x": 3,
      "y": 4,
      "requires": [
        "Build_Wall_L2"
      ],
      "cost": {
        "gold": 5000,
        "ore": 15
      },
      "upgrades": [
        "Улучшает центральную башню: она наносит урон всем существам противника рядом с целью.",
        "Улучшает центральную башню: она стреляет дважды за раунд.",
        "Улучшает центральную башню: она наносит {good:300%} урона."
      ]
    },
    {
      "id": "Build_Skeleton_Converter_L1",
      "ru": "Преобразователь нежити",
      "en": "Undead Transformer",
      "text": "Позволяет принести в жертву любых существ и получить из них нежить того же ранга.",
      "icon": "N_build_skeleton_converter.webp",
      "x": 4,
      "y": 0,
      "requires": [],
      "cost": {
        "gold": 1000,
        "wood": 5,
        "ore": 5
      }
    },
    {
      "id": "Build_Tier_3_L1",
      "ru": "Псарня",
      "en": "Kennel",
      "text": "Позволяет нанимать оживших питомцев.",
      "icon": "N_build_tier_3_level_1.webp",
      "x": 4,
      "y": 1,
      "requires": [
        "Build_Tier_1_L1"
      ],
      "cost": {
        "gold": 3250,
        "wood": 10
      },
      "hires": [
        "undeadpet"
      ],
      "weekly": 13
    },
    {
      "id": "Build_Tier_6_L1",
      "ru": "Гробница воинов",
      "en": "Tomb of Warriors",
      "text": "Позволяет нанимать зловещих рыцарей.",
      "icon": "N_build_tier_5_level_1.webp",
      "x": 4,
      "y": 3,
      "requires": [
        "Build_Tier_3_L1",
        "Build_Wall_L1"
      ],
      "cost": {
        "gold": 6500,
        "wood": 5,
        "ore": 10
      },
      "hires": [
        "dreadknight"
      ],
      "weekly": 3
    },
    {
      "id": "Build_Tier_6_L2",
      "ru": "Гробница воинов II",
      "en": "Tomb of Warriors II",
      "text": "Позволяет нанимать воплощения войны и пустых жнецов.",
      "icon": "N_build_tier_5_level_2.webp",
      "x": 4,
      "y": 4,
      "requires": [
        "Build_Tier_6_L1"
      ],
      "cost": {
        "gold": 4500,
        "ore": 15,
        "mercury": 10,
        "dust": 75
      },
      "hires": [
        "avatarofwar",
        "hollowreaper"
      ],
      "weekly": 3
    },
    {
      "id": "Build_Tier_1_L1",
      "ru": "Могилы и склепы",
      "en": "Crypts and Graves",
      "text": "Позволяет нанимать скелетов.",
      "icon": "N_build_tier_1_level_1.webp",
      "x": 5,
      "y": 0,
      "requires": [],
      "cost": {},
      "startBuilt": true,
      "hires": [
        "skeleton"
      ],
      "weekly": 30
    },
    {
      "id": "Build_Tier_1_L2",
      "ru": "Могилы и склепы II",
      "en": "Crypts and Graves II",
      "text": "Позволяет нанимать скелетов-мечников и скелетов-лучников.",
      "icon": "N_build_tier_1_level_2.webp",
      "x": 5,
      "y": 1,
      "requires": [
        "Build_Tier_1_L1"
      ],
      "cost": {
        "gold": 1250,
        "dust": 10
      },
      "hires": [
        "skeletonwarrior",
        "skeletonarcher"
      ],
      "weekly": 30
    },
    {
      "id": "Build_Tier_3_L2",
      "ru": "Псарня II",
      "en": "Kennel II",
      "text": "Позволяет нанимать баргестов и бронированных гончих.",
      "icon": "N_build_tier_3_level_2.webp",
      "x": 5,
      "y": 2,
      "requires": [
        "Build_Tier_3_L1"
      ],
      "cost": {
        "gold": 2750,
        "wood": 5,
        "dust": 30
      },
      "hires": [
        "barghest",
        "armoredhound"
      ],
      "weekly": 13
    },
    {
      "id": "Build_Tier_5_L2",
      "ru": "Дом безвременья II",
      "en": "Timeless Mansion II",
      "text": "Позволяет нанимать чумных личей и багровых личей.",
      "icon": "N_build_tier_6_level_2.webp",
      "x": 5,
      "y": 3,
      "requires": [
        "Build_Tier_5_L1"
      ],
      "cost": {
        "gold": 3500,
        "mercury": 10,
        "dust": 50
      },
      "hires": [
        "pestilentlich",
        "sanguinelich"
      ],
      "weekly": 5
    },
    {
      "id": "Build_Tier_4_L1",
      "ru": "Биржа костей",
      "en": "Bone Exchange",
      "text": "Позволяет нанимать гробокопателей.",
      "icon": "N_build_tier_4_level_1.webp",
      "x": 6,
      "y": 1,
      "requires": [
        "Build_Tier_1_L1",
        "Build_Tier_2_L1"
      ],
      "cost": {
        "gold": 4000,
        "wood": 5,
        "ore": 5,
        "mercury": 5
      },
      "hires": [
        "graverobber"
      ],
      "weekly": 9
    },
    {
      "id": "Build_Tier_5_L1",
      "ru": "Дом безвременья",
      "en": "Timeless Mansion",
      "text": "Позволяет нанимать личей.",
      "icon": "N_build_tier_6_level_1.webp",
      "x": 6,
      "y": 2,
      "requires": [
        "Build_Tier_4_L1"
      ],
      "cost": {
        "gold": 4500,
        "wood": 5,
        "ore": 5,
        "mercury": 5
      },
      "hires": [
        "lich"
      ],
      "weekly": 5
    },
    {
      "id": "Build_Tier_7_L1",
      "ru": "Замок пиршеств",
      "en": "Chateau of Feasts",
      "text": "Позволяет нанимать вампиров.",
      "icon": "N_build_tier_7_level_1.webp",
      "x": 6,
      "y": 3,
      "requires": [
        "Build_Tier_5_L1"
      ],
      "cost": {
        "gold": 12500,
        "wood": 15,
        "ore": 15,
        "mercury": 15
      },
      "hires": [
        "vampire"
      ],
      "weekly": 2
    },
    {
      "id": "Build_Tier_7_L2",
      "ru": "Замок пиршеств II",
      "en": "Chateau of Feasts II",
      "text": "Позволяет нанимать знатных вампиров и учёных вампиров.",
      "icon": "N_build_tier_7_level_2.webp",
      "x": 6,
      "y": 4,
      "requires": [
        "Build_Tier_7_L1"
      ],
      "cost": {
        "gold": 17500,
        "wood": 10,
        "ore": 10,
        "mercury": 20,
        "dust": 100
      },
      "hires": [
        "vampirelord",
        "vampirescholar"
      ],
      "weekly": 2
    },
    {
      "id": "Build_Tier_2_L1",
      "ru": "Тихая беседка",
      "en": "Quiet Pavilion",
      "text": "Позволяет нанимать призраков.",
      "icon": "N_build_tier_2_level_1.webp",
      "x": 7,
      "y": 0,
      "requires": [],
      "cost": {
        "gold": 2500,
        "mercury": 5
      },
      "hires": [
        "wight"
      ],
      "weekly": 18
    },
    {
      "id": "Build_Tier_2_L2",
      "ru": "Тихая беседка II",
      "en": "Quiet Pavilion II",
      "text": "Позволяет нанимать духов и фантомов.",
      "icon": "N_build_tier_2_level_2.webp",
      "x": 7,
      "y": 1,
      "requires": [
        "Build_Tier_2_L1"
      ],
      "cost": {
        "gold": 1750,
        "mercury": 5,
        "dust": 20
      },
      "hires": [
        "wraith",
        "phantasm"
      ],
      "weekly": 18
    },
    {
      "id": "Build_Tier_4_L2",
      "ru": "Биржа костей II",
      "en": "Bone Exchange II",
      "text": "Позволяет нанимать торговцев смертью и псарей.",
      "icon": "N_build_tier_4_level_2.webp",
      "x": 7,
      "y": 2,
      "requires": [
        "Build_Tier_4_L1"
      ],
      "cost": {
        "gold": 3250,
        "wood": 5,
        "ore": 5,
        "mercury": 5,
        "dust": 40
      },
      "hires": [
        "merchantofdeath",
        "kennelmaster"
      ],
      "weekly": 9
    },
    {
      "id": "Build_Well_Of_Souls_L1",
      "ru": "Колодец душ",
      "en": "Well of Souls",
      "text": "Полностью и мгновенно восстанавливает ману всем посетившим город героям.",
      "icon": "N_build_well_of_souls.webp",
      "x": 7,
      "y": 3,
      "requires": [
        "Build_Magic_Guild_L3"
      ],
      "cost": {
        "gold": 2500,
        "gemstones": 3,
        "crystals": 3,
        "mercury": 3
      }
    },
    {
      "id": "Build_Magic_Guild_L1",
      "ru": "Гильдия магов",
      "en": "Mage Guild",
      "text": "Открывает в магической обсерватории случайные заклинания 1-го ранга: 7, а также позволяет изучать и улучшать заклинания этого ранга. Добавляет в книгу магии посетивших город героев все заклинания 1-го ранга, открытые в обсерватории.",
      "icon": "N_build_mage_guild_level_1.webp",
      "x": 8,
      "y": 0,
      "requires": [],
      "cost": {
        "gold": 2500,
        "wood": 5
      }
    },
    {
      "id": "Build_Magic_Guild_L2",
      "ru": "Гильдия магов II",
      "en": "Mage Guild II",
      "text": "Открывает в магической обсерватории случайные заклинания 2-го ранга: 6, а также позволяет изучать и улучшать заклинания этого ранга. Добавляет в книгу магии посетивших город героев все заклинания 1—2-го рангов, открытые в обсерватории.",
      "icon": "N_build_mage_guild_level_2.webp",
      "x": 8,
      "y": 1,
      "requires": [
        "Build_Magic_Guild_L1"
      ],
      "cost": {
        "gold": 2500,
        "gemstones": 2,
        "crystals": 2,
        "mercury": 2
      }
    },
    {
      "id": "Build_Magic_Guild_L3",
      "ru": "Гильдия магов III",
      "en": "Mage Guild III",
      "text": "Открывает в магической обсерватории случайные заклинания 3-го ранга: 5, а также позволяет изучать и улучшать заклинания этого ранга. Добавляет в книгу магии посетивших город героев все заклинания 1—3-го рангов, открытые в обсерватории.",
      "icon": "N_build_mage_guild_level_3.webp",
      "x": 8,
      "y": 2,
      "requires": [
        "Build_Magic_Guild_L2"
      ],
      "cost": {
        "gold": 2500,
        "wood": 5,
        "gemstones": 3,
        "crystals": 3,
        "mercury": 3
      }
    },
    {
      "id": "Build_Magic_Guild_L4",
      "ru": "Гильдия магов IV",
      "en": "Mage Guild IV",
      "text": "Открывает в магической обсерватории случайные заклинания 4-го ранга: 4, а также позволяет изучать и улучшать заклинания этого ранга. Добавляет в книгу магии посетивших город героев все заклинания 1—4-го рангов, открытые в обсерватории.",
      "icon": "N_build_mage_guild_level_4.webp",
      "x": 8,
      "y": 3,
      "requires": [
        "Build_Magic_Guild_L3"
      ],
      "cost": {
        "gold": 2500,
        "gemstones": 5,
        "crystals": 5,
        "mercury": 5
      }
    },
    {
      "id": "Build_Magic_Guild_L5",
      "ru": "Гильдия магов V",
      "en": "Mage Guild V",
      "text": "Открывает в магической обсерватории случайные заклинания 5-го ранга: 3, а также позволяет изучать и улучшать заклинания этого ранга. Добавляет в книгу магии посетивших город героев все заклинания 1—5-го рангов, открытые в обсерватории.",
      "icon": "N_build_mage_guild_level_5.webp",
      "x": 8,
      "y": 4,
      "requires": [
        "Build_Magic_Guild_L4"
      ],
      "cost": {
        "gold": 5000,
        "wood": 10,
        "gemstones": 5,
        "crystals": 5,
        "mercury": 5
      }
    }
  ],
  "grove": [
    {
      "id": "Build_Spring_of_Life_L1",
      "ru": "Источник жизни",
      "en": "Spring of Life",
      "text": "{good:+1} к приросту всех существ во всех ваших городах. Повышает еженедельный прирост всех существ в городе на {good:100%}.",
      "icon": "Nature_build_spring_of_life.webp",
      "x": 0,
      "y": 0,
      "requires": [],
      "cost": {
        "graal": 1
      }
    },
    {
      "id": "Build_Tavern_L1",
      "ru": "Таверна",
      "en": "Tavern",
      "text": "Позволяет нанимать новых героев.",
      "icon": "Nature_build_tavern.webp",
      "x": 0,
      "y": 1,
      "requires": [],
      "cost": {
        "gold": 500,
        "ore": 5
      }
    },
    {
      "id": "Build_Market_L1",
      "ru": "Рынок",
      "en": "Marketplace",
      "text": "Позволяет обменивать ресурсы.",
      "icon": "Nature_build_market.webp",
      "x": 0,
      "y": 2,
      "requires": [
        "Build_Tavern_L1"
      ],
      "cost": {
        "gold": 500,
        "wood": 5
      }
    },
    {
      "id": "Build_Artifact_Market_L1",
      "ru": "Рынок артефактов",
      "en": "Artifact Merchant",
      "text": "Позволяет торговать артефактами.",
      "icon": "Nature_build_artifact_market.webp",
      "x": 0,
      "y": 3,
      "requires": [
        "Build_Market_L1"
      ],
      "cost": {
        "gold": 2500,
        "wood": 5,
        "ore": 5
      }
    },
    {
      "id": "Build_Main_L1",
      "ru": "Дворец в роще",
      "en": "Grove Palace",
      "text": "Ежедневно приносит {good:500} золота, очков законов и очков астрологии. Повышает максимальное количество героев на {good:1}.",
      "icon": "Nature_build_main_level_1.webp",
      "x": 1,
      "y": 0,
      "requires": [],
      "cost": {},
      "startBuilt": true
    },
    {
      "id": "Build_Main_L2",
      "ru": "Дворец в роще II",
      "en": "Grove Palace II",
      "text": "Ежедневно приносит {good:750} золота, очков законов и очков астрологии. Позволяет выбрать улучшение экономики 1-го уровня.",
      "icon": "Nature_build_main_level_2.webp",
      "x": 1,
      "y": 1,
      "requires": [
        "Build_Main_L1"
      ],
      "cost": {
        "gold": 2500,
        "wood": 5,
        "ore": 5
      },
      "upgrades": [
        "Ежедневно приносит ещё {good:500} золота.",
        "Ежедневно приносит ещё {good:500} очков законов.",
        "Ежедневно приносит ещё {good:500} очков астрологии."
      ]
    },
    {
      "id": "Build_Main_L3",
      "ru": "Дворец в роще III",
      "en": "Grove Palace III",
      "text": "Ежедневно приносит {good:1000} золота, очков законов и очков астрологии. Позволяет выбрать улучшение экономики 2-го уровня.",
      "icon": "Nature_build_main_level_3.webp",
      "x": 1,
      "y": 2,
      "requires": [
        "Build_Main_L2"
      ],
      "cost": {
        "gold": 5000,
        "wood": 10,
        "ore": 10
      },
      "upgrades": [
        "Ежедневно приносит ещё {good:1000} золота.",
        "Ежедневно приносит ещё {good:1000} очков законов.",
        "Ежедневно приносит ещё {good:1000} очков астрологии."
      ]
    },
    {
      "id": "Build_Resource_Depot_L1",
      "ru": "Хранилище ресурсов",
      "en": "Resource Depot",
      "text": "Ежедневно приносит кристаллы: {good:1}.",
      "icon": "Nature_build_resource_depot.webp",
      "x": 1,
      "y": 3,
      "requires": [
        "Build_Market_L1",
        "Build_Bank_L1"
      ],
      "cost": {
        "gold": 2000
      }
    },
    {
      "id": "Build_Resource_Depot_level_2_L1",
      "ru": "Алхимическое хранилище",
      "en": "Alchemic Depot",
      "text": "Ежедневно приносит алхимическую пыль: {good:5}.",
      "icon": "Nature_build_resource_depot_2.webp",
      "x": 1,
      "y": 4,
      "requires": [
        "Build_Resource_Depot_L1"
      ],
      "cost": {
        "gemstones": 3,
        "crystals": 3,
        "mercury": 3
      }
    },
    {
      "id": "Build_Mother_Nature_L1",
      "ru": "Мать-природа",
      "en": "Mother Nature",
      "text": "Даёт каждому посетившему город герою {good:+2} к силе магии.",
      "icon": "Build_mother_nature_icon.webp",
      "x": 2,
      "y": 0,
      "requires": [],
      "cost": {
        "gold": 5000
      }
    },
    {
      "id": "Build_Bank_L1",
      "ru": "Банк",
      "en": "Bank",
      "text": "Ежедневно приносит золото: {good:1000}.",
      "icon": "Nature_build_bank.webp",
      "x": 2,
      "y": 2,
      "requires": [
        "Build_Main_L2"
      ],
      "cost": {
        "gold": 2500,
        "wood": 5,
        "ore": 5
      }
    },
    {
      "id": "Build_Treasury_L1",
      "ru": "Сокровищница",
      "en": "Treasury",
      "text": "Ежедневно приносит золото: {good:2000}.",
      "icon": "Nature_build_treasury.webp",
      "x": 2,
      "y": 3,
      "requires": [
        "Build_Bank_L1",
        "Build_Wall_L1"
      ],
      "cost": {
        "gold": 5000,
        "gemstones": 5,
        "crystals": 5,
        "mercury": 5
      }
    },
    {
      "id": "Build_Mycelium_Roots_L1",
      "ru": "Мицелий",
      "en": "Mycelium Roots",
      "text": "Позволяет переместить героя в другой ваш выбранный город.",
      "icon": "Nature_build_mycelium_roots.webp",
      "x": 2,
      "y": 4,
      "requires": [
        "Build_Wall_L2"
      ],
      "cost": {
        "gold": 5000,
        "gemstones": 5,
        "crystals": 5,
        "mercury": 5
      }
    },
    {
      "id": "Build_Wall_L1",
      "ru": "Укрепления",
      "en": "Fortifications",
      "text": "Возводит стены, которые помогают оборонять город во время осады. Позволяет выбрать защитное улучшение 1-го уровня.",
      "icon": "N_build_walls_level_2.webp",
      "x": 3,
      "y": 2,
      "requires": [],
      "cost": {
        "gold": 2500,
        "ore": 5
      },
      "upgrades": [
        "В защитной стене появляются дополнительные проходы.",
        "На поле боя появляются ловушки. Они наносят урон прошедшим по ним и останавливают их.",
        "При обороне этого города появляется дополнительный отряд существ 1-го ранга."
      ]
    },
    {
      "id": "Build_Wall_L2",
      "ru": "Укрепления II",
      "en": "Fortifications II",
      "text": "Возводит две башни, которые стреляют по нападающим во время осады. Позволяет выбрать защитное улучшение 2-го уровня. Повышает еженедельный прирост всех существ в городе на {good:50%}.",
      "icon": "N_build_walls_level_2.webp",
      "x": 3,
      "y": 3,
      "requires": [
        "Build_Wall_L1"
      ],
      "cost": {
        "gold": 2500,
        "ore": 10
      },
      "upgrades": [
        "Башни теперь автоматически атакуют противников в пределах 2 гексов.",
        "Улучшает защитные башни: они наносят {good:150%} урона.",
        "{good:+50%} к прочности всех защитных построек."
      ]
    },
    {
      "id": "Build_Wall_L3",
      "ru": "Укрепления III",
      "en": "Fortifications III",
      "text": "Возводит ещё одну охранную башню и частокол, которые помогают обороняющимся во время осады. Позволяет выбрать защитное улучшение 3-го уровня. Повышает еженедельный прирост всех существ в городе на {good:100%}.",
      "icon": "N_build_walls_level_2.webp",
      "x": 3,
      "y": 4,
      "requires": [
        "Build_Wall_L2"
      ],
      "cost": {
        "gold": 5000,
        "ore": 15
      },
      "upgrades": [
        "Улучшает центральную башню: она наносит урон всем существам противника рядом с целью.",
        "Улучшает центральную башню: она стреляет дважды за раунд.",
        "Улучшает центральную башню: она наносит {good:300%} урона."
      ]
    },
    {
      "id": "Build_Tier_1_L2",
      "ru": "Домики фавнов II",
      "en": "Faun Huts II",
      "text": "Позволяет нанимать фавнов-лучниц и фавнов-мечниц.",
      "icon": "Nature_build_tier_1_level_2.webp",
      "x": 4,
      "y": 1,
      "requires": [
        "Build_Tier_1_L1"
      ],
      "cost": {
        "gold": 1500,
        "wood": 5,
        "dust": 10
      },
      "hires": [
        "faunarcher",
        "faunwarrior"
      ],
      "weekly": 14
    },
    {
      "id": "Build_Tier_2_L2",
      "ru": "Полянка хмеля II",
      "en": "Hop Patch II",
      "text": "Позволяет нанимать рассветных хмельков и закатных хмельков.",
      "icon": "Nature_build_tier_2_level_2.webp",
      "x": 4,
      "y": 2,
      "requires": [
        "Build_Tier_2_L1"
      ],
      "cost": {
        "gold": 2250,
        "wood": 5,
        "crystals": 2,
        "dust": 20
      },
      "hires": [
        "dawnhoplet",
        "duskhoplet"
      ],
      "weekly": 10
    },
    {
      "id": "Build_Tier_1_L1",
      "ru": "Домики фавнов",
      "en": "Faun Huts",
      "text": "Позволяет нанимать фавнов.",
      "icon": "Nature_build_tier_1_level_1.webp",
      "x": 5,
      "y": 0,
      "requires": [],
      "cost": {},
      "startBuilt": true,
      "hires": [
        "faun"
      ],
      "weekly": 14
    },
    {
      "id": "Build_Tier_2_L1",
      "ru": "Полянка хмеля",
      "en": "Hop Patch",
      "text": "Позволяет нанимать хмельков.",
      "icon": "Nature_build_tier_2_level_1.webp",
      "x": 5,
      "y": 1,
      "requires": [
        "Build_Tier_1_L1"
      ],
      "cost": {
        "gold": 2750,
        "gemstones": 2,
        "crystals": 2,
        "mercury": 2
      },
      "hires": [
        "hoplet"
      ],
      "weekly": 10
    },
    {
      "id": "Build_Tier_5_L1",
      "ru": "Грибная хижина",
      "en": "Shroomwood Shack",
      "text": "Позволяет нанимать заклинателей трав.",
      "icon": "Nature_build_tier_5_level_1.webp",
      "x": 5,
      "y": 2,
      "requires": [
        "Build_Tier_2_L1"
      ],
      "cost": {
        "gold": 2750,
        "wood": 10,
        "gemstones": 3,
        "crystals": 3,
        "mercury": 3
      },
      "hires": [
        "herbomancer"
      ],
      "weekly": 3
    },
    {
      "id": "Build_Tier_5_L2",
      "ru": "Грибная хижина II",
      "en": "Shroomwood Shack II",
      "text": "Позволяет нанимать заклинателей грибов и заклинателей шёпотов.",
      "icon": "Nature_build_tier_5_level_2.webp",
      "x": 5,
      "y": 3,
      "requires": [
        "Build_Tier_5_L1"
      ],
      "cost": {
        "gold": 3250,
        "wood": 15,
        "crystals": 3,
        "dust": 50
      },
      "hires": [
        "sporemancer",
        "murmurmancer"
      ],
      "weekly": 3
    },
    {
      "id": "Build_Tier_3_L1",
      "ru": "Менгир",
      "en": "Menhir Circle",
      "text": "Позволяет нанимать корневых ириадов.",
      "icon": "Nature_build_tier_3_level_1.webp",
      "x": 6,
      "y": 0,
      "requires": [],
      "cost": {
        "gold": 1750,
        "wood": 5,
        "ore": 5,
        "crystals": 3
      },
      "hires": [
        "vineiriyad"
      ],
      "weekly": 6
    },
    {
      "id": "Build_Tier_3_L2",
      "ru": "Менгир II",
      "en": "Menhir Circle II",
      "text": "Позволяет нанимать грибных ириадов и кристальных ириадов.",
      "icon": "Nature_build_tier_3_level_2.webp",
      "x": 6,
      "y": 1,
      "requires": [
        "Build_Tier_3_L1"
      ],
      "cost": {
        "gold": 1500,
        "ore": 5,
        "crystals": 3,
        "dust": 30
      },
      "hires": [
        "fungaliriyad",
        "crystaliriyad"
      ],
      "weekly": 6
    },
    {
      "id": "Build_Tier_6_L1",
      "ru": "Логово бурь",
      "en": "Thunder Lair",
      "text": "Позволяет нанимать киринов.",
      "icon": "Nature_build_tier_6_level_1.webp",
      "x": 6,
      "y": 2,
      "requires": [
        "Build_Tier_2_L1",
        "Build_Tier_4_L1"
      ],
      "cost": {
        "gold": 5500,
        "wood": 5,
        "ore": 5,
        "crystals": 5
      },
      "hires": [
        "qilin"
      ],
      "weekly": 2
    },
    {
      "id": "Build_Tier_6_L2",
      "ru": "Логово бурь II",
      "en": "Thunder Lair II",
      "text": "Позволяет нанимать громовых киринов и туманных киринов.",
      "icon": "Nature_build_tier_6_level_2.webp",
      "x": 6,
      "y": 3,
      "requires": [
        "Build_Tier_6_L1"
      ],
      "cost": {
        "gold": 4000,
        "wood": 5,
        "ore": 5,
        "crystals": 10,
        "dust": 75
      },
      "hires": [
        "thunderqilin",
        "mistqilin"
      ],
      "weekly": 2
    },
    {
      "id": "Build_Tier_4_L1",
      "ru": "Цветущий пруд",
      "en": "Blooming Pond",
      "text": "Позволяет нанимать наяд.",
      "icon": "Nature_build_tier_4_level_1.webp",
      "x": 7,
      "y": 1,
      "requires": [
        "Build_Tier_3_L1"
      ],
      "cost": {
        "gold": 3250,
        "ore": 5,
        "crystals": 4
      },
      "hires": [
        "naiad"
      ],
      "weekly": 4
    },
    {
      "id": "Build_Tier_4_L2",
      "ru": "Цветущий пруд II",
      "en": "Blooming Pond II",
      "text": "Позволяет нанимать родниковых наяд и ледниковых наяд.",
      "icon": "Nature_build_tier_4_level_2.webp",
      "x": 7,
      "y": 2,
      "requires": [
        "Build_Tier_4_L1"
      ],
      "cost": {
        "gold": 2250,
        "ore": 5,
        "crystals": 4,
        "dust": 40
      },
      "hires": [
        "vernalnaiad",
        "brumalnaiad"
      ],
      "weekly": 4
    },
    {
      "id": "Build_Tier_7_L1",
      "ru": "Костровище",
      "en": "Pyre",
      "text": "Позволяет нанимать фениксов.",
      "icon": "Nature_build_tier_7_level_1.webp",
      "x": 7,
      "y": 3,
      "requires": [
        "Build_Tier_6_L1"
      ],
      "cost": {
        "gold": 17500,
        "wood": 5,
        "ore": 5,
        "crystals": 10
      },
      "hires": [
        "phoenix"
      ],
      "weekly": 1
    },
    {
      "id": "Build_Tier_7_L2",
      "ru": "Костровище II",
      "en": "Pyre II",
      "text": "Позволяет нанимать пылающих фениксов и энергетических фениксов.",
      "icon": "Nature_build_tier_7_level_2.webp",
      "x": 7,
      "y": 4,
      "requires": [
        "Build_Tier_7_L1"
      ],
      "cost": {
        "gold": 20000,
        "crystals": 20,
        "dust": 100
      },
      "hires": [
        "flamingphoenix",
        "energyphoenix"
      ],
      "weekly": 1
    },
    {
      "id": "Build_Magic_Guild_L1",
      "ru": "Гильдия магов",
      "en": "Mage Guild",
      "text": "Открывает в магической обсерватории случайные заклинания 1-го ранга: 7, а также позволяет изучать и улучшать заклинания этого ранга. Добавляет в книгу магии посетивших город героев все заклинания 1-го ранга, открытые в обсерватории.",
      "icon": "Nature_build_magic_guild_level_1.webp",
      "x": 8,
      "y": 0,
      "requires": [],
      "cost": {
        "gold": 2500,
        "wood": 5
      }
    },
    {
      "id": "Build_Magic_Guild_L2",
      "ru": "Гильдия магов II",
      "en": "Mage Guild II",
      "text": "Открывает в магической обсерватории случайные заклинания 2-го ранга: 6, а также позволяет изучать и улучшать заклинания этого ранга. Добавляет в книгу магии посетивших город героев все заклинания 1—2-го рангов, открытые в обсерватории.",
      "icon": "Nature_build_magic_guild_level_2.webp",
      "x": 8,
      "y": 1,
      "requires": [
        "Build_Magic_Guild_L1"
      ],
      "cost": {
        "gold": 2500,
        "gemstones": 2,
        "crystals": 2,
        "mercury": 2
      }
    },
    {
      "id": "Build_Magic_Guild_L3",
      "ru": "Гильдия магов III",
      "en": "Mage Guild III",
      "text": "Открывает в магической обсерватории случайные заклинания 3-го ранга: 5, а также позволяет изучать и улучшать заклинания этого ранга. Добавляет в книгу магии посетивших город героев все заклинания 1—3-го рангов, открытые в обсерватории.",
      "icon": "Nature_build_magic_guild_level_3.webp",
      "x": 8,
      "y": 2,
      "requires": [
        "Build_Magic_Guild_L2"
      ],
      "cost": {
        "gold": 2500,
        "wood": 5,
        "gemstones": 3,
        "crystals": 3,
        "mercury": 3
      }
    },
    {
      "id": "Build_Magic_Guild_L4",
      "ru": "Гильдия магов IV",
      "en": "Mage Guild IV",
      "text": "Открывает в магической обсерватории случайные заклинания 4-го ранга: 4, а также позволяет изучать и улучшать заклинания этого ранга. Добавляет в книгу магии посетивших город героев все заклинания 1—4-го рангов, открытые в обсерватории.",
      "icon": "Nature_build_magic_guild_level_4.webp",
      "x": 8,
      "y": 3,
      "requires": [
        "Build_Magic_Guild_L3"
      ],
      "cost": {
        "gold": 2500,
        "gemstones": 5,
        "crystals": 5,
        "mercury": 5
      }
    },
    {
      "id": "Build_Magic_Guild_L5",
      "ru": "Гильдия магов V",
      "en": "Mage Guild V",
      "text": "Открывает в магической обсерватории случайные заклинания 5-го ранга: 3, а также позволяет изучать и улучшать заклинания этого ранга. Добавляет в книгу магии посетивших город героев все заклинания 1—5-го рангов, открытые в обсерватории.",
      "icon": "Nature_build_magic_guild_level_5.webp",
      "x": 8,
      "y": 4,
      "requires": [
        "Build_Magic_Guild_L4"
      ],
      "cost": {
        "gold": 5000,
        "wood": 10,
        "gemstones": 5,
        "crystals": 5,
        "mercury": 5
      }
    }
  ],
  "hive": [
    {
      "id": "Build_Eternal_Flame_L1",
      "ru": "Дирижёр Хора",
      "en": "Chorus Conductor",
      "text": "Все дружественные существа получают в бою {good:+10} к атаке. Их удачные удары, а также удачные удары ваших героев (от заклинаний) наносят {good:+50%} урона. Повышает еженедельный прирост всех существ в городе на {good:100%}.",
      "icon": "D_build_graal.webp",
      "x": 0,
      "y": 0,
      "requires": [],
      "cost": {
        "graal": 1
      }
    },
    {
      "id": "Build_Tavern_L1",
      "ru": "Таверна",
      "en": "Tavern",
      "text": "Позволяет нанимать новых героев.",
      "icon": "D_build_tavern.webp",
      "x": 0,
      "y": 1,
      "requires": [],
      "cost": {
        "gold": 500,
        "ore": 5
      }
    },
    {
      "id": "Build_Market_L1",
      "ru": "Рынок",
      "en": "Marketplace",
      "text": "Позволяет обменивать ресурсы.",
      "icon": "D_build_market.webp",
      "x": 0,
      "y": 2,
      "requires": [
        "Build_Tavern_L1"
      ],
      "cost": {
        "gold": 500,
        "wood": 5
      }
    },
    {
      "id": "Build_Main_L1",
      "ru": "Сердце улья",
      "en": "Apiary's Heart",
      "text": "Ежедневно приносит {good:500} золота, очков законов и очков астрологии. Повышает максимальное количество героев на {good:1}.",
      "icon": "D_build_main_level_1.webp",
      "x": 1,
      "y": 0,
      "requires": [],
      "cost": {},
      "startBuilt": true
    },
    {
      "id": "Build_Main_L2",
      "ru": "Сердце улья II",
      "en": "Apiary's Heart II",
      "text": "Ежедневно приносит {good:750} золота, очков законов и очков астрологии. Позволяет выбрать улучшение экономики 1-го уровня.",
      "icon": "D_build_main_level_2.webp",
      "x": 1,
      "y": 1,
      "requires": [
        "Build_Main_L1"
      ],
      "cost": {
        "gold": 2500,
        "wood": 5,
        "ore": 5
      },
      "upgrades": [
        "Ежедневно приносит ещё {good:500} золота.",
        "Ежедневно приносит ещё {good:500} очков законов.",
        "Ежедневно приносит ещё {good:500} очков астрологии."
      ]
    },
    {
      "id": "Build_Main_L3",
      "ru": "Сердце улья III",
      "en": "Apiary's Heart III",
      "text": "Ежедневно приносит {good:1000} золота, очков законов и очков астрологии. Позволяет выбрать улучшение экономики 2-го уровня.",
      "icon": "D_build_main_level_3.webp",
      "x": 1,
      "y": 2,
      "requires": [
        "Build_Main_L2"
      ],
      "cost": {
        "gold": 5000,
        "wood": 10,
        "ore": 10
      },
      "upgrades": [
        "Ежедневно приносит ещё {good:1000} золота.",
        "Ежедневно приносит ещё {good:1000} очков законов.",
        "Ежедневно приносит ещё {good:1000} очков астрологии."
      ]
    },
    {
      "id": "Build_Resource_Depot_L1",
      "ru": "Хранилище ресурсов",
      "en": "Resource Depot",
      "text": "Ежедневно приносит кристаллы: {good:1}.",
      "icon": "D_build_resource_depot.webp",
      "x": 1,
      "y": 3,
      "requires": [
        "Build_Market_L1",
        "Build_Bank_L1"
      ],
      "cost": {
        "gold": 2000
      }
    },
    {
      "id": "Build_Resource_Depot_level_2_L1",
      "ru": "Алхимическое хранилище",
      "en": "Alchemic Depot",
      "text": "Ежедневно приносит алхимическую пыль: {good:5}.",
      "icon": "D_build_resource_depot_2.webp",
      "x": 1,
      "y": 4,
      "requires": [
        "Build_Resource_Depot_L1"
      ],
      "cost": {
        "gemstones": 3,
        "crystals": 3,
        "mercury": 3
      }
    },
    {
      "id": "Build_Beelzebubs_Hand_L1",
      "ru": "Длань Вельзевула",
      "en": "Beelzebub's Hand",
      "text": "Даёт каждому посетившему город герою {good:+2} к атаке.",
      "icon": "Demon_build_beelzebubs_hand_icon.webp",
      "x": 2,
      "y": 0,
      "requires": [],
      "cost": {
        "gold": 5000
      }
    },
    {
      "id": "Build_Bank_L1",
      "ru": "Банк",
      "en": "Bank",
      "text": "Ежедневно приносит золото: {good:1000}.",
      "icon": "D_build_bank.webp",
      "x": 2,
      "y": 2,
      "requires": [
        "Build_Main_L2"
      ],
      "cost": {
        "gold": 2500,
        "wood": 5,
        "ore": 5
      }
    },
    {
      "id": "Build_Treasury_L1",
      "ru": "Сокровищница",
      "en": "Treasury",
      "text": "Ежедневно приносит золото: {good:2000}.",
      "icon": "D_build_treasury.webp",
      "x": 2,
      "y": 3,
      "requires": [
        "Build_Bank_L1",
        "Build_Wall_L1"
      ],
      "cost": {
        "gold": 5000,
        "gemstones": 5,
        "crystals": 5,
        "mercury": 5
      }
    },
    {
      "id": "Build_Wall_L1",
      "ru": "Укрепления",
      "en": "Fortifications",
      "text": "Возводит стены, которые помогают обороняющимся во время осады. Позволяет выбрать защитное улучшение 1-го уровня.",
      "icon": "D_build_walls_level_1.webp",
      "x": 3,
      "y": 2,
      "requires": [],
      "cost": {
        "gold": 2500,
        "ore": 5
      },
      "upgrades": [
        "В защитной стене появляются дополнительные проходы.",
        "На поле боя появляются ловушки. Они наносят урон прошедшим по ним и останавливают их.",
        "При обороне этого города появляется дополнительный отряд существ 1-го ранга."
      ]
    },
    {
      "id": "Build_Wall_L2",
      "ru": "Укрепления II",
      "en": "Fortifications II",
      "text": "Возводит две башни, которые стреляют по нападающим во время осады. Позволяет выбрать защитное улучшение 2-го уровня. Повышает еженедельный прирост всех существ в городе на {good:50%}.",
      "icon": "D_build_walls_level_1.webp",
      "x": 3,
      "y": 3,
      "requires": [
        "Build_Wall_L1"
      ],
      "cost": {
        "gold": 2500,
        "ore": 10
      },
      "upgrades": [
        "Башни теперь автоматически атакуют противников в пределах 2 гексов.",
        "Улучшает защитные башни: они наносят {good:150%} урона.",
        "{good:+50%} к прочности всех защитных построек."
      ]
    },
    {
      "id": "Build_Wall_L3",
      "ru": "Укрепления III",
      "en": "Fortifications III",
      "text": "Возводит ещё одну охранную башню и частокол, которые помогают обороняющимся во время осады. Позволяет выбрать защитное улучшение 3-го уровня. Повышает еженедельный прирост всех существ в городе на {good:100%}.",
      "icon": "D_build_walls_level_1.webp",
      "x": 3,
      "y": 4,
      "requires": [
        "Build_Wall_L2"
      ],
      "cost": {
        "gold": 5000,
        "ore": 15
      },
      "upgrades": [
        "Улучшает центральную башню: она наносит урон всем существам противника рядом с целью.",
        "Улучшает центральную башню: она стреляет дважды за раунд.",
        "Улучшает центральную башню: она наносит {good:300%} урона."
      ]
    },
    {
      "id": "Build_Tier_2_L2",
      "ru": "Логово падальщиков II",
      "en": "Carrion Lair II",
      "text": "Позволяет нанимать толстую саранчу и прожорливую саранчу.",
      "icon": "D_build_tier_2_level_2.webp",
      "x": 4,
      "y": 1,
      "requires": [
        "Build_Tier_2_L1"
      ],
      "cost": {
        "gold": 3250,
        "dust": 20
      },
      "hires": [
        "overgrownlocust",
        "harvesterlocust"
      ],
      "weekly": 14
    },
    {
      "id": "Build_Tier_3_L2",
      "ru": "Бумажное гнездо II",
      "en": "Paper Nest II",
      "text": "Позволяет нанимать поющих шершней и пронзающих шершней.",
      "icon": "D_build_tier_3_level_2.webp",
      "x": 4,
      "y": 2,
      "requires": [
        "Build_Tier_3_L1"
      ],
      "cost": {
        "gold": 1500,
        "wood": 5,
        "crystals": 5,
        "dust": 30
      },
      "hires": [
        "chanter",
        "stinger"
      ],
      "weekly": 7
    },
    {
      "id": "Build_Rebirth_Of_Shrine_L1",
      "ru": "Сакрариум Редити",
      "en": "Sacrarium Rediti",
      "text": "Позволяет один раз вернуть героя на первый уровень. Взамен он получит постоянный бонус к характеристикам: чем выше уровень до перерождения, тем больше бонус.",
      "icon": "Demon_build_rebirth_of_shrine_icon.webp",
      "x": 4,
      "y": 3,
      "requires": [
        "Build_Wall_L1"
      ],
      "cost": {
        "gold": 2500,
        "gemstones": 5,
        "crystals": 5,
        "mercury": 5
      }
    },
    {
      "id": "Build_Tier_2_L1",
      "ru": "Логово падальщиков",
      "en": "Carrion Lair",
      "text": "Позволяет нанимать саранчу.",
      "icon": "D_build_tier_2_level_1.webp",
      "x": 5,
      "y": 0,
      "requires": [],
      "cost": {
        "gold": 2750,
        "wood": 5,
        "ore": 5
      },
      "hires": [
        "locust"
      ],
      "weekly": 14
    },
    {
      "id": "Build_Tier_3_L1",
      "ru": "Бумажное гнездо",
      "en": "Paper Nest",
      "text": "Позволяет нанимать шершней.",
      "icon": "D_build_tier_3_level_1.webp",
      "x": 5,
      "y": 1,
      "requires": [
        "Build_Tier_1_L1",
        "Build_Tier_2_L1"
      ],
      "cost": {
        "gold": 3000,
        "wood": 10
      },
      "hires": [
        "hornet"
      ],
      "weekly": 7
    },
    {
      "id": "Build_Tier_6_L1",
      "ru": "Норы горящих душ",
      "en": "Burning Soul Burrows",
      "text": "Позволяет нанимать чревней.",
      "icon": "D_build_tier_6_level_1.webp",
      "x": 5,
      "y": 2,
      "requires": [
        "Build_Tier_3_L1"
      ],
      "cost": {
        "gold": 6000,
        "ore": 10,
        "crystals": 5
      },
      "hires": [
        "waurms"
      ],
      "weekly": 2
    },
    {
      "id": "Build_Tier_6_L2",
      "ru": "Норы горящих душ II",
      "en": "Burning Soul Burrows II",
      "text": "Позволяет нанимать пожирателей и пироборосов.",
      "icon": "D_build_tier_6_level_2.webp",
      "x": 5,
      "y": 3,
      "requires": [
        "Build_Tier_6_L1"
      ],
      "cost": {
        "gold": 4000,
        "ore": 5,
        "crystals": 15,
        "dust": 75
      },
      "hires": [
        "devourer",
        "pyroboros"
      ],
      "weekly": 2
    },
    {
      "id": "Build_Tier_1_L1",
      "ru": "Покинутое обиталище",
      "en": "Neglected Housing",
      "text": "Позволяет нанимать паразитов.",
      "icon": "D_build_tier_1_level_1.webp",
      "x": 6,
      "y": 0,
      "requires": [],
      "cost": {},
      "startBuilt": true,
      "hires": [
        "parasite"
      ],
      "weekly": 22
    },
    {
      "id": "Build_Tier_1_L2",
      "ru": "Покинутое обиталище II",
      "en": "Neglected Housing II",
      "text": "Позволяет нанимать паразитов-смотрителей и паразитов-опустошителей.",
      "icon": "D_build_tier_1_level_2.webp",
      "x": 6,
      "y": 1,
      "requires": [
        "Build_Tier_1_L1"
      ],
      "cost": {
        "gold": 2000,
        "dust": 10
      },
      "hires": [
        "wardenparasite",
        "ravagerparasite"
      ],
      "weekly": 22
    },
    {
      "id": "Build_Tier_4_L2",
      "ru": "Хитиновый зиккурат II",
      "en": "Chitinous Ziggurat II",
      "text": "Позволяет нанимать вулканических скорпионов и глубинных скорпионов.",
      "icon": "D_build_tier_4_level_2.webp",
      "x": 6,
      "y": 2,
      "requires": [
        "Build_Tier_4_L1"
      ],
      "cost": {
        "gold": 1750,
        "ore": 10,
        "crystals": 5,
        "dust": 40
      },
      "hires": [
        "volcanicscorpion",
        "spelaeanscorpion"
      ],
      "weekly": 5
    },
    {
      "id": "Build_Tier_7_L1",
      "ru": "Башня любви",
      "en": "Tower of Love",
      "text": "Позволяет нанимать королев роя.",
      "icon": "D_build_tier_7_level_1.webp",
      "x": 6,
      "y": 3,
      "requires": [
        "Build_Tier_6_L1"
      ],
      "cost": {
        "gold": 12500,
        "wood": 5,
        "ore": 5,
        "crystals": 15
      },
      "hires": [
        "hivequeen"
      ],
      "weekly": 1
    },
    {
      "id": "Build_Tier_7_L2",
      "ru": "Башня любви II",
      "en": "Tower of Love II",
      "text": "Позволяет нанимать матерей роя и охотниц роя.",
      "icon": "D_build_tier_7_level_2.webp",
      "x": 6,
      "y": 4,
      "requires": [
        "Build_Tier_7_L1"
      ],
      "cost": {
        "gold": 15000,
        "wood": 10,
        "ore": 10,
        "crystals": 20,
        "dust": 100
      },
      "hires": [
        "hivemother",
        "hivehuntress"
      ],
      "weekly": 1
    },
    {
      "id": "Build_Tier_4_L1",
      "ru": "Хитиновый зиккурат",
      "en": "Chitinous Ziggurat",
      "text": "Позволяет нанимать скорпионов.",
      "icon": "D_build_tier_4_level_1.webp",
      "x": 7,
      "y": 1,
      "requires": [
        "Build_Tier_1_L1"
      ],
      "cost": {
        "gold": 4000,
        "ore": 10
      },
      "hires": [
        "scorpion"
      ],
      "weekly": 5
    },
    {
      "id": "Build_Tier_5_L1",
      "ru": "Пик",
      "en": "Apex",
      "text": "Позволяет нанимать разорителей.",
      "icon": "D_build_tier_5_level_1.webp",
      "x": 7,
      "y": 2,
      "requires": [
        "Build_Tier_4_L1"
      ],
      "cost": {
        "gold": 5500,
        "wood": 10,
        "crystals": 5
      },
      "hires": [
        "reaver"
      ],
      "weekly": 3
    },
    {
      "id": "Build_Tier_5_L2",
      "ru": "Пик II",
      "en": "Apex II",
      "text": "Позволяет нанимать жутких разорителей и кровожадных разорителей.",
      "icon": "D_build_tier_5_level_2.webp",
      "x": 7,
      "y": 3,
      "requires": [
        "Build_Tier_5_L1"
      ],
      "cost": {
        "gold": 4000,
        "wood": 5,
        "crystals": 10,
        "dust": 50
      },
      "hires": [
        "menacingreaver",
        "maniacalreaver"
      ],
      "weekly": 3
    },
    {
      "id": "Build_Magic_Guild_L1",
      "ru": "Гильдия магов",
      "en": "Mage Guild",
      "text": "Открывает в магической обсерватории случайные заклинания 1-го ранга: 7, а также позволяет изучать и улучшать заклинания этого ранга. Добавляет в книгу магии посетивших город героев все заклинания 1-го ранга, открытые в обсерватории.",
      "icon": "D_build_mage_guild_level_1.webp",
      "x": 8,
      "y": 0,
      "requires": [],
      "cost": {
        "gold": 2500,
        "wood": 5
      }
    },
    {
      "id": "Build_Magic_Guild_L2",
      "ru": "Гильдия магов II",
      "en": "Mage Guild II",
      "text": "Открывает в магической обсерватории случайные заклинания 2-го ранга: 6, а также позволяет изучать и улучшать заклинания этого ранга. Добавляет в книгу магии посетивших город героев все заклинания 1—2-го рангов, открытые в обсерватории.",
      "icon": "D_build_mage_guild_level_2.webp",
      "x": 8,
      "y": 1,
      "requires": [
        "Build_Magic_Guild_L1"
      ],
      "cost": {
        "gold": 2500,
        "gemstones": 2,
        "crystals": 2,
        "mercury": 2
      }
    },
    {
      "id": "Build_Magic_Guild_L3",
      "ru": "Гильдия магов III",
      "en": "Mage Guild III",
      "text": "Открывает в магической обсерватории случайные заклинания 3-го ранга: 5, а также позволяет изучать и улучшать заклинания этого ранга. Добавляет в книгу магии посетивших город героев все заклинания 1—3-го рангов, открытые в обсерватории.",
      "icon": "D_build_mage_guild_level_3.webp",
      "x": 8,
      "y": 2,
      "requires": [
        "Build_Magic_Guild_L2"
      ],
      "cost": {
        "gold": 2500,
        "wood": 5,
        "gemstones": 3,
        "crystals": 3,
        "mercury": 3
      }
    },
    {
      "id": "Build_Magic_Guild_L4",
      "ru": "Гильдия магов IV",
      "en": "Mage Guild IV",
      "text": "Открывает в магической обсерватории случайные заклинания 4-го ранга: 4, а также позволяет изучать и улучшать заклинания этого ранга. Добавляет в книгу магии посетивших город героев все заклинания 1—4-го рангов, открытые в обсерватории.",
      "icon": "D_build_mage_guild_level_4.webp",
      "x": 8,
      "y": 3,
      "requires": [
        "Build_Magic_Guild_L3"
      ],
      "cost": {
        "gold": 2500,
        "gemstones": 5,
        "crystals": 5,
        "mercury": 5
      }
    },
    {
      "id": "Build_Magic_Guild_L5",
      "ru": "Гильдия магов V",
      "en": "Mage Guild V",
      "text": "Открывает в магической обсерватории случайные заклинания 5-го ранга: 3, а также позволяет изучать и улучшать заклинания этого ранга. Добавляет в книгу магии посетивших город героев все заклинания 1—5-го рангов, открытые в обсерватории.",
      "icon": "D_build_mage_guild_level_5.webp",
      "x": 8,
      "y": 4,
      "requires": [
        "Build_Magic_Guild_L4"
      ],
      "cost": {
        "gold": 5000,
        "wood": 10,
        "gemstones": 5,
        "crystals": 5,
        "mercury": 5
      }
    }
  ],
  "schism": [
    {
      "id": "Build_Frigid_Firmament_L1",
      "ru": "Твердь Бездны",
      "en": "Firmament's Abyss",
      "text": "Строительство гильдии магов в этом городе открывает все заклинания соответствующего ранга. Повышает еженедельный прирост всех существ в городе на {good:100%}.",
      "icon": "U_build_frigid_firmament.webp",
      "x": 0,
      "y": 0,
      "requires": [],
      "cost": {
        "graal": 1
      }
    },
    {
      "id": "Build_Tavern_L1",
      "ru": "Таверна",
      "en": "Tavern",
      "text": "Позволяет нанимать новых героев.",
      "icon": "U_build_tavern.webp",
      "x": 0,
      "y": 1,
      "requires": [],
      "cost": {
        "gold": 500,
        "ore": 5
      }
    },
    {
      "id": "Build_Market_L1",
      "ru": "Рынок",
      "en": "Marketplace",
      "text": "Позволяет обменивать ресурсы.",
      "icon": "U_build_resource_market.webp",
      "x": 0,
      "y": 2,
      "requires": [
        "Build_Tavern_L1"
      ],
      "cost": {
        "gold": 500,
        "wood": 5
      }
    },
    {
      "id": "Build_Artifact_Market_L1",
      "ru": "Рынок артефактов",
      "en": "Artifact Merchant",
      "text": "Позволяет торговать артефактами.",
      "icon": "U_build_Artifact_Market.webp",
      "x": 0,
      "y": 3,
      "requires": [
        "Build_Market_L1"
      ],
      "cost": {
        "gold": 2500,
        "wood": 5,
        "ore": 5
      }
    },
    {
      "id": "Build_Main_L1",
      "ru": "Осколок Бездны",
      "en": "Abyssal Remnant",
      "text": "Ежедневно приносит {good:500} золота, очков законов и очков астрологии. Повышает максимальное количество героев на {good:1}.",
      "icon": "U_build_main_level_1.webp",
      "x": 1,
      "y": 0,
      "requires": [],
      "cost": {},
      "startBuilt": true
    },
    {
      "id": "Build_Main_L2",
      "ru": "Осколок Бездны II",
      "en": "Abyssal Remnant II",
      "text": "Ежедневно приносит {good:750} золота, очков законов и очков астрологии. Позволяет выбрать улучшение экономики 1-го уровня.",
      "icon": "U_build_main_level_2.webp",
      "x": 1,
      "y": 1,
      "requires": [
        "Build_Main_L1"
      ],
      "cost": {
        "gold": 2500,
        "wood": 5,
        "ore": 5
      },
      "upgrades": [
        "Ежедневно приносит ещё {good:500} золота.",
        "Ежедневно приносит ещё {good:500} очков законов.",
        "Ежедневно приносит ещё {good:500} очков астрологии."
      ]
    },
    {
      "id": "Build_Main_L3",
      "ru": "Осколок Бездны III",
      "en": "Abyssal Remnant III",
      "text": "Ежедневно приносит {good:1000} золота, очков законов и очков астрологии. Позволяет выбрать улучшение экономики 2-го уровня.",
      "icon": "U_build_main_level_3.webp",
      "x": 1,
      "y": 2,
      "requires": [
        "Build_Main_L2"
      ],
      "cost": {
        "gold": 5000,
        "wood": 10,
        "ore": 10
      },
      "upgrades": [
        "Ежедневно приносит ещё {good:1000} золота.",
        "Ежедневно приносит ещё {good:1000} очков законов.",
        "Ежедневно приносит ещё {good:1000} очков астрологии."
      ]
    },
    {
      "id": "Build_Resource_Depot_L1",
      "ru": "Хранилище ресурсов",
      "en": "Resource Depot",
      "text": "Ежедневно приносит ртуть: {good:1}.",
      "icon": "U_build_resource_depot.webp",
      "x": 1,
      "y": 3,
      "requires": [
        "Build_Market_L1",
        "Build_Bank_L1"
      ],
      "cost": {
        "gold": 2000
      }
    },
    {
      "id": "Build_Resource_Depot_level_2_L1",
      "ru": "Алхимическое хранилище",
      "en": "Alchemic Depot",
      "text": "Ежедневно приносит алхимическую пыль: {good:5}.",
      "icon": "U_build_resource_depot_2.webp",
      "x": 1,
      "y": 4,
      "requires": [
        "Build_Resource_Depot_L1"
      ],
      "cost": {
        "gemstones": 3,
        "crystals": 3,
        "mercury": 3
      }
    },
    {
      "id": "Build_Endless_Library_L1",
      "ru": "Великая библиотека",
      "en": "Great Library",
      "text": "Даёт каждому посетившему город герою {good:+2} к знаниям.",
      "icon": "U_build_endless_library.webp",
      "x": 2,
      "y": 0,
      "requires": [],
      "cost": {
        "gold": 5000
      }
    },
    {
      "id": "Build_Portal_Summoning_L1",
      "ru": "Ледяные оковы",
      "en": "Involuntary Summons",
      "text": "Один раз в неделю позволяет нанять в городе недельный прирост любого существа из внешнего жилища, даже если в самом жилище нет существ.",
      "icon": "U_build_portal_summoning.webp",
      "x": 2,
      "y": 1,
      "requires": [
        "Build_Endless_Library_L1"
      ],
      "cost": {
        "gold": 5000,
        "gemstones": 3,
        "crystals": 3,
        "mercury": 3
      }
    },
    {
      "id": "Build_Bank_L1",
      "ru": "Банк",
      "en": "Bank",
      "text": "Ежедневно приносит золото: {good:1000}.",
      "icon": "U_build_bank.webp",
      "x": 2,
      "y": 2,
      "requires": [
        "Build_Main_L2"
      ],
      "cost": {
        "gold": 2500,
        "wood": 5,
        "ore": 5
      }
    },
    {
      "id": "Build_Treasury_L1",
      "ru": "Сокровищница",
      "en": "Treasury",
      "text": "Ежедневно приносит золото: {good:2000}.",
      "icon": "U_build_treasury.webp",
      "x": 2,
      "y": 3,
      "requires": [
        "Build_Bank_L1",
        "Build_Wall_L1"
      ],
      "cost": {
        "gold": 5000,
        "gemstones": 5,
        "crystals": 5,
        "mercury": 5
      }
    },
    {
      "id": "Build_Wall_L1",
      "ru": "Укрепления",
      "en": "Fortifications",
      "text": "Возводит стены, которые помогают оборонять город во время осады. Позволяет выбрать защитное улучшение 1-го уровня.",
      "icon": "U_build_walls_level_1.webp",
      "x": 3,
      "y": 2,
      "requires": [],
      "cost": {
        "gold": 2500,
        "ore": 5
      },
      "upgrades": [
        "В защитной стене появляются дополнительные проходы.",
        "На поле боя появляются ловушки. Они наносят урон прошедшим по ним и останавливают их.",
        "При обороне этого города появляется дополнительный отряд существ 1-го ранга."
      ]
    },
    {
      "id": "Build_Wall_L2",
      "ru": "Укрепления II",
      "en": "Fortifications II",
      "text": "Возводит две башни, которые стреляют по нападающим во время осады. Позволяет выбрать защитное улучшение 2-го уровня. Повышает еженедельный прирост всех существ в городе на {good:50%}.",
      "icon": "U_build_walls_level_1.webp",
      "x": 3,
      "y": 3,
      "requires": [
        "Build_Wall_L1"
      ],
      "cost": {
        "gold": 2500,
        "ore": 10
      },
      "upgrades": [
        "Башни теперь автоматически атакуют противников в пределах 2 гексов.",
        "Улучшает защитные башни: они наносят {good:150%} урона.",
        "{good:+50%} к прочности всех защитных построек."
      ]
    },
    {
      "id": "Build_Wall_L3",
      "ru": "Укрепления III",
      "en": "Fortifications III",
      "text": "Возводит ещё одну охранную башню и частокол, которые помогают обороняющимся во время осады. Позволяет выбрать защитное улучшение 3-го уровня. Повышает еженедельный прирост всех существ в городе на {good:100%}.",
      "icon": "U_build_walls_level_1.webp",
      "x": 3,
      "y": 4,
      "requires": [
        "Build_Wall_L2"
      ],
      "cost": {
        "gold": 5000,
        "ore": 15
      },
      "upgrades": [
        "Улучшает центральную башню: она наносит урон всем существам противника рядом с целью.",
        "Улучшает центральную башню: она стреляет дважды за раунд.",
        "Улучшает центральную башню: она наносит {good:300%} урона."
      ]
    },
    {
      "id": "Build_Tier_2_L1",
      "ru": "Шпиль культистов",
      "en": "Cultist Spire",
      "text": "Позволяет нанимать культистов.",
      "icon": "U_build_tier_2_level_1.webp",
      "x": 4,
      "y": 0,
      "requires": [],
      "cost": {
        "gold": 2500,
        "wood": 5,
        "ore": 5
      },
      "hires": [
        "cultist"
      ],
      "weekly": 12
    },
    {
      "id": "Build_Tier_2_L2",
      "ru": "Шпиль культистов II",
      "en": "Cultist Spire II",
      "text": "Позволяет нанимать зачарователей и служителей.",
      "icon": "U_build_tier_2_level_2.webp",
      "x": 4,
      "y": 1,
      "requires": [
        "Build_Tier_2_L1"
      ],
      "cost": {
        "gold": 1750,
        "wood": 5,
        "ore": 5,
        "dust": 20
      },
      "hires": [
        "binder",
        "votary"
      ],
      "weekly": 12
    },
    {
      "id": "Build_Tier_5_L1",
      "ru": "Дом цепей",
      "en": "House of Chains",
      "text": "Позволяет нанимать конкубин.",
      "icon": "U_build_tier_5_level_1.webp",
      "x": 4,
      "y": 2,
      "requires": [
        "Build_Tier_3_L1"
      ],
      "cost": {
        "gold": 3250,
        "wood": 5,
        "ore": 5,
        "mercury": 5
      },
      "hires": [
        "concubus"
      ],
      "weekly": 3
    },
    {
      "id": "Build_Tier_5_L2",
      "ru": "Дом цепей II",
      "en": "House of Chains II",
      "text": "Позволяет нанимать владычиц цепей и чаровниц.",
      "icon": "U_build_tier_5_level_2.webp",
      "x": 4,
      "y": 3,
      "requires": [
        "Build_Tier_5_L1"
      ],
      "cost": {
        "gold": 2000,
        "wood": 15,
        "ore": 15,
        "dust": 50
      },
      "hires": [
        "mistressofchains",
        "bewitcher"
      ],
      "weekly": 3
    },
    {
      "id": "Build_Tier_3_L1",
      "ru": "Загон ага’шотхов",
      "en": "Aga'Shoth Stables",
      "text": "Позволяет нанимать наездников на ага’шотхах.",
      "icon": "U_build_tier_3_level_1.webp",
      "x": 5,
      "y": 1,
      "requires": [
        "Build_Tier_2_L1"
      ],
      "cost": {
        "gold": 3500,
        "wood": 5,
        "ore": 5
      },
      "hires": [
        "agashothrider"
      ],
      "weekly": 8
    },
    {
      "id": "Build_Tier_3_L2",
      "ru": "Загон ага’шотхов II",
      "en": "Aga'Shoth Stables II",
      "text": "Позволяет нанимать укротителей ага’шотхов и ага’шотх матха.",
      "icon": "U_build_tier_3_level_2.webp",
      "x": 5,
      "y": 2,
      "requires": [
        "Build_Tier_3_L1"
      ],
      "cost": {
        "gold": 1250,
        "wood": 10,
        "ore": 10,
        "dust": 30
      },
      "hires": [
        "agashothtamer",
        "agashothmatha"
      ],
      "weekly": 8
    },
    {
      "id": "Build_Tier_6_L1",
      "ru": "Вздутый особняк",
      "en": "Bloated Mansion",
      "text": "Позволяет нанимать арбитров.",
      "icon": "U_build_tier_6_level_1.webp",
      "x": 5,
      "y": 3,
      "requires": [
        "Build_Tier_5_L1"
      ],
      "cost": {
        "gold": 5750,
        "wood": 5,
        "ore": 5,
        "mercury": 5
      },
      "hires": [
        "arbitrator"
      ],
      "weekly": 2
    },
    {
      "id": "Build_Tier_6_L2",
      "ru": "Вздутый особняк II",
      "en": "Bloated Mansion II",
      "text": "Позволяет нанимать арбитров Разлома и вздувшихся арбитров.",
      "icon": "U_build_tier_6_level_2.webp",
      "x": 5,
      "y": 4,
      "requires": [
        "Build_Tier_6_L1"
      ],
      "cost": {
        "gold": 2750,
        "wood": 20,
        "ore": 20,
        "dust": 75
      },
      "hires": [
        "riftarbitrator",
        "bloatedarbitrator"
      ],
      "weekly": 2
    },
    {
      "id": "Build_Tier_1_L1",
      "ru": "Малый портал призыва",
      "en": "Lesser Summoning Rite",
      "text": "Позволяет нанимать ра’шотхов.",
      "icon": "U_build_tier_1_level_1.webp",
      "x": 6,
      "y": 0,
      "requires": [],
      "cost": {},
      "startBuilt": true,
      "hires": [
        "rashoth"
      ],
      "weekly": 20
    },
    {
      "id": "Build_Tier_1_L2",
      "ru": "Малый портал призыва II",
      "en": "Lesser Summoning Rite II",
      "text": "Позволяет нанимать жалящих ра’шотхов и свирепых ра’шотхов.",
      "icon": "U_build_tier_1_level_2.webp",
      "x": 6,
      "y": 1,
      "requires": [
        "Build_Tier_1_L1"
      ],
      "cost": {
        "gold": 500,
        "mercury": 5,
        "dust": 10
      },
      "hires": [
        "stingingrashoth",
        "ferociousrashoth"
      ],
      "weekly": 20
    },
    {
      "id": "Build_Tier_7_L1",
      "ru": "Жуткий портал призыва",
      "en": "Eerie Summoning Rite",
      "text": "Позволяет нанимать посланников Бездны.",
      "icon": "U_build_tier_7_level_1.webp",
      "x": 6,
      "y": 2,
      "requires": [
        "Build_Tier_3_L1",
        "Build_Tier_4_L1"
      ],
      "cost": {
        "gold": 12500,
        "gemstones": 5,
        "crystals": 5,
        "mercury": 20
      },
      "hires": [
        "abyssalenvoy"
      ],
      "weekly": 1
    },
    {
      "id": "Build_Tier_7_L2",
      "ru": "Жуткий портал призыва II",
      "en": "Eerie Summoning Rite II",
      "text": "Позволяет нанимать надзирателей Бездны и карателей Бездны.",
      "icon": "U_build_tier_7_level_2.webp",
      "x": 6,
      "y": 3,
      "requires": [
        "Build_Tier_7_L1"
      ],
      "cost": {
        "gold": 17500,
        "mercury": 25,
        "dust": 100
      },
      "hires": [
        "abyssaloverseer",
        "abyssalexecutor"
      ],
      "weekly": 1
    },
    {
      "id": "Build_Tier_4_L1",
      "ru": "Гнетущий портал призыва",
      "en": "Disturbing Summoning Rite",
      "text": "Позволяет нанимать великих шотхов.",
      "icon": "U_build_tier_4_level_1.webp",
      "x": 7,
      "y": 1,
      "requires": [
        "Build_Tier_1_L1",
        "Build_Magic_Guild_L1"
      ],
      "cost": {
        "gold": 2750,
        "gemstones": 3,
        "crystals": 3,
        "mercury": 6
      },
      "hires": [
        "grandshoth"
      ],
      "weekly": 4
    },
    {
      "id": "Build_Tier_4_L2",
      "ru": "Гнетущий портал призыва II",
      "en": "Disturbing Summoning Rite II",
      "text": "Позволяет нанимать невыразимых шотхов и немыслимых шотхов.",
      "icon": "U_build_tier_4_level_2.webp",
      "x": 7,
      "y": 2,
      "requires": [
        "Build_Tier_4_L1"
      ],
      "cost": {
        "gold": 2250,
        "mercury": 10,
        "dust": 40
      },
      "hires": [
        "unspeakableshoth",
        "unthinkableshoth"
      ],
      "weekly": 4
    },
    {
      "id": "Build_Magic_Guild_L1",
      "ru": "Гильдия магов",
      "en": "Mage Guild",
      "text": "Открывает в магической обсерватории случайные заклинания 1-го ранга: 7, а также позволяет изучать и улучшать заклинания этого ранга. Добавляет в книгу магии посетивших город героев все заклинания 1-го ранга, открытые в обсерватории.",
      "icon": "U_build_mage_guild_level_1.webp",
      "x": 8,
      "y": 0,
      "requires": [],
      "cost": {
        "gold": 2500,
        "wood": 5
      }
    },
    {
      "id": "Build_Magic_Guild_L2",
      "ru": "Гильдия магов II",
      "en": "Mage Guild II",
      "text": "Открывает в магической обсерватории случайные заклинания 2-го ранга: 6, а также позволяет изучать и улучшать заклинания этого ранга. Добавляет в книгу магии посетивших город героев все заклинания 1—2-го рангов, открытые в обсерватории.",
      "icon": "U_build_mage_guild_level_2.webp",
      "x": 8,
      "y": 1,
      "requires": [
        "Build_Magic_Guild_L1"
      ],
      "cost": {
        "gold": 2500,
        "gemstones": 2,
        "crystals": 2,
        "mercury": 2
      }
    },
    {
      "id": "Build_Magic_Guild_L3",
      "ru": "Гильдия магов III",
      "en": "Mage Guild III",
      "text": "Открывает в магической обсерватории случайные заклинания 3-го ранга: 5, а также позволяет изучать и улучшать заклинания этого ранга. Добавляет в книгу магии посетивших город героев все заклинания 1—3-го рангов, открытые в обсерватории.",
      "icon": "U_build_mage_guild_level_3.webp",
      "x": 8,
      "y": 2,
      "requires": [
        "Build_Magic_Guild_L2"
      ],
      "cost": {
        "gold": 2500,
        "wood": 5,
        "gemstones": 3,
        "crystals": 3,
        "mercury": 3
      }
    },
    {
      "id": "Build_Magic_Guild_L4",
      "ru": "Гильдия магов IV",
      "en": "Mage Guild IV",
      "text": "Открывает в магической обсерватории случайные заклинания 4-го ранга: 4, а также позволяет изучать и улучшать заклинания этого ранга. Добавляет в книгу магии посетивших город героев все заклинания 1—4-го рангов, открытые в обсерватории.",
      "icon": "U_build_mage_guild_level_4.webp",
      "x": 8,
      "y": 3,
      "requires": [
        "Build_Magic_Guild_L3"
      ],
      "cost": {
        "gold": 2500,
        "gemstones": 5,
        "crystals": 5,
        "mercury": 5
      }
    }
  ],
  "dungeon": [
    {
      "id": "Build_Spy_Network_L1",
      "ru": "Шпионская сеть",
      "en": "Spy Network",
      "text": "Полностью развеивает туман войны. Повышает еженедельный прирост всех существ в городе на {good:+100%}.",
      "icon": "Dungeon_build_spy_network.webp",
      "x": 0,
      "y": 0,
      "requires": [],
      "cost": {
        "graal": 1
      }
    },
    {
      "id": "Build_Tavern_L1",
      "ru": "Таверна",
      "en": "Tavern",
      "text": "Позволяет нанимать новых героев.",
      "icon": "G_build_tavern.webp",
      "x": 0,
      "y": 1,
      "requires": [],
      "cost": {
        "gold": 500,
        "ore": 5
      }
    },
    {
      "id": "Build_Market_L1",
      "ru": "Рынок",
      "en": "Marketplace",
      "text": "Позволяет обменивать ресурсы.",
      "icon": "G_build_market.webp",
      "x": 0,
      "y": 2,
      "requires": [
        "Build_Tavern_L1"
      ],
      "cost": {
        "gold": 500,
        "wood": 5
      }
    },
    {
      "id": "Build_Artifact_Market_L1",
      "ru": "Рынок артефактов",
      "en": "Artifact Merchant",
      "text": "Позволяет торговать артефактами.",
      "icon": "G_Artifact_Market.webp",
      "x": 0,
      "y": 3,
      "requires": [
        "Build_Market_L1"
      ],
      "cost": {
        "gold": 2500,
        "wood": 5,
        "ore": 5
      }
    },
    {
      "id": "Build_Main_L1",
      "ru": "Скрытый дворец",
      "en": "Byzantine Palace",
      "text": "Ежедневно приносит {good:500} золота, очков законов и очков астрологии. Повышает максимальное количество героев на {good:1}.",
      "icon": "G_build_Main_Level_1.webp",
      "x": 1,
      "y": 0,
      "requires": [],
      "cost": {},
      "startBuilt": true
    },
    {
      "id": "Build_Main_L2",
      "ru": "Скрытый дворец II",
      "en": "Byzantine Palace II",
      "text": "Ежедневно приносит {good:750} золота, очков законов и очков астрологии. Позволяет выбрать улучшение экономики 1-го уровня.",
      "icon": "G_build_Main_Level_2.webp",
      "x": 1,
      "y": 1,
      "requires": [
        "Build_Main_L1"
      ],
      "cost": {
        "gold": 2500,
        "wood": 5,
        "ore": 5
      },
      "upgrades": [
        "Ежедневно приносит ещё {good:500} золота.",
        "Ежедневно приносит ещё {good:500} очков законов.",
        "Ежедневно приносит ещё {good:500} очков астрологии."
      ]
    },
    {
      "id": "Build_Main_L3",
      "ru": "Скрытый дворец III",
      "en": "Byzantine Palace III",
      "text": "Ежедневно приносит {good:1000} золота, очков законов и очков астрологии. Позволяет выбрать улучшение экономики 2-го уровня.",
      "icon": "G_build_Main_Level_3.webp",
      "x": 1,
      "y": 2,
      "requires": [
        "Build_Main_L2"
      ],
      "cost": {
        "gold": 5000,
        "wood": 10,
        "ore": 10
      },
      "upgrades": [
        "Ежедневно приносит ещё {good:1000} золота.",
        "Ежедневно приносит ещё {good:1000} очков законов.",
        "Ежедневно приносит ещё {good:1000} очков астрологии."
      ]
    },
    {
      "id": "Build_Resource_Depot_L1",
      "ru": "Хранилище ресурсов",
      "en": "Resource Depot",
      "text": "Ежедневно приносит драгоценные камни: {good:1}.",
      "icon": "G_build_Resource_Depot.webp",
      "x": 1,
      "y": 3,
      "requires": [
        "Build_Market_L1",
        "Build_Bank_L1"
      ],
      "cost": {
        "gold": 2000
      }
    },
    {
      "id": "Build_Resource_Depot_level_2_L1",
      "ru": "Алхимическое хранилище",
      "en": "Alchemic Depot",
      "text": "Ежедневно приносит алхимическую пыль: {good:5}.",
      "icon": "G_build_resource_depot_2.webp",
      "x": 1,
      "y": 4,
      "requires": [
        "Build_Resource_Depot_L1"
      ],
      "cost": {
        "gemstones": 3,
        "crystals": 3,
        "mercury": 3
      }
    },
    {
      "id": "Build_Gymnasium_L1",
      "ru": "Гимнасий",
      "en": "Gymnasium",
      "text": "Один раз повышает уровень каждого посетившего город героя.",
      "icon": "G_build_gymnasium.webp",
      "x": 2,
      "y": 0,
      "requires": [],
      "cost": {
        "gold": 5000
      }
    },
    {
      "id": "Build_Lyceum_L1",
      "ru": "Лицей",
      "en": "Lyceum",
      "text": "Позволяет улучшать обычные свитки заклинаний, чтобы они давали максимальный уровень заклинания.",
      "icon": "G_build_lyceum.webp",
      "x": 2,
      "y": 1,
      "requires": [],
      "cost": {
        "gold": 2500
      }
    },
    {
      "id": "Build_Bank_L1",
      "ru": "Банк",
      "en": "Bank",
      "text": "Ежедневно приносит золото: {good:1000}.",
      "icon": "G_build_Bank.webp",
      "x": 2,
      "y": 2,
      "requires": [
        "Build_Main_L2"
      ],
      "cost": {
        "gold": 2500,
        "wood": 5,
        "ore": 5
      }
    },
    {
      "id": "Build_Treasury_L1",
      "ru": "Сокровищница",
      "en": "Treasury",
      "text": "Ежедневно приносит золото: {good:2000}.",
      "icon": "G_build_Treasury.webp",
      "x": 2,
      "y": 3,
      "requires": [
        "Build_Bank_L1",
        "Build_Wall_L1"
      ],
      "cost": {
        "gold": 5000,
        "gemstones": 5,
        "crystals": 5,
        "mercury": 5
      }
    },
    {
      "id": "Build_Wall_L1",
      "ru": "Укрепления",
      "en": "Fortifications",
      "text": "Возводит стены, которые помогают обороняющимся во время осады. Позволяет выбрать защитное улучшение 1-го уровня.",
      "icon": "G_build_walls_level_1.webp",
      "x": 3,
      "y": 2,
      "requires": [],
      "cost": {
        "gold": 2500,
        "ore": 5
      },
      "upgrades": [
        "В защитной стене появляются дополнительные проходы.",
        "На поле боя появляются ловушки. Они наносят урон прошедшим по ним и останавливают их.",
        "При обороне этого города появляется дополнительный отряд существ 1-го ранга."
      ]
    },
    {
      "id": "Build_Wall_L2",
      "ru": "Укрепления II",
      "en": "Fortifications II",
      "text": "Возводит две башни, которые стреляют по нападающим во время осады. Позволяет выбрать защитное улучшение 2-го уровня. Повышает еженедельный прирост всех существ в городе на {good:50%}.",
      "icon": "G_build_walls_level_1.webp",
      "x": 3,
      "y": 3,
      "requires": [
        "Build_Wall_L1"
      ],
      "cost": {
        "gold": 2500,
        "ore": 10
      },
      "upgrades": [
        "Башни теперь автоматически атакуют противников в пределах 2 гексов.",
        "Улучшает защитные башни: они наносят {good:150%} урона.",
        "{good:+50%} к прочности всех защитных построек."
      ]
    },
    {
      "id": "Build_Wall_L3",
      "ru": "Укрепления III",
      "en": "Fortifications III",
      "text": "Возводит ещё одну охранную башню и частокол, которые помогают обороняющимся во время осады. Позволяет выбрать защитное улучшение 3-го уровня. Повышает еженедельный прирост всех существ в городе на {good:100%}.",
      "icon": "G_build_walls_level_1.webp",
      "x": 3,
      "y": 4,
      "requires": [
        "Build_Wall_L2"
      ],
      "cost": {
        "gold": 5000,
        "ore": 15
      },
      "upgrades": [
        "Улучшает центральную башню: она наносит урон всем существам противника рядом с целью.",
        "Улучшает центральную башню: она стреляет дважды за раунд.",
        "Улучшает центральную башню: она наносит {good:300%} урона."
      ]
    },
    {
      "id": "Build_Tier_1_L1",
      "ru": "Норы",
      "en": "Warren",
      "text": "Позволяет нанимать троглодитов.",
      "icon": "G_build_tier_1_level_1.webp",
      "x": 4,
      "y": 0,
      "requires": [],
      "cost": {},
      "startBuilt": true,
      "hires": [
        "troglodyte"
      ],
      "weekly": 27
    },
    {
      "id": "Build_Tier_1_L2",
      "ru": "Норы II",
      "en": "Warren II",
      "text": "Позволяет нанимать адских троглодитов и ядовитых троглодитов.",
      "icon": "G_build_tier_1_level_2.webp",
      "x": 4,
      "y": 1,
      "requires": [
        "Build_Tier_1_L1"
      ],
      "cost": {
        "gold": 1000,
        "ore": 5,
        "dust": 10
      },
      "hires": [
        "infernaltroglodyte",
        "toxictroglodyte"
      ],
      "weekly": 27
    },
    {
      "id": "Build_Tier_3_L2",
      "ru": "Амфитеатр II",
      "en": "Amphitheater II",
      "text": "Позволяет нанимать яшмовых танцовщиц и золотых танцовщиц.",
      "icon": "G_build_tier_3_level_2.webp",
      "x": 4,
      "y": 2,
      "requires": [
        "Build_Tier_3_L1"
      ],
      "cost": {
        "gold": 2000,
        "ore": 5,
        "gemstones": 2,
        "dust": 30
      },
      "hires": [
        "jasperdancer",
        "aureatedancer"
      ],
      "weekly": 7
    },
    {
      "id": "Build_Tier_3_L1",
      "ru": "Амфитеатр",
      "en": "Amphitheater",
      "text": "Позволяет нанимать ониксовых танцовщиц.",
      "icon": "G_build_tier_3_level_1.webp",
      "x": 5,
      "y": 1,
      "requires": [
        "Build_Tier_1_L1",
        "Build_Tier_2_L1"
      ],
      "cost": {
        "gold": 1750,
        "ore": 5,
        "gemstones": 2,
        "crystals": 2,
        "mercury": 2
      },
      "hires": [
        "onyxdancer"
      ],
      "weekly": 7
    },
    {
      "id": "Build_Tier_5_L1",
      "ru": "Храм безмолвия",
      "en": "Stilled Voices",
      "text": "Позволяет нанимать медуз.",
      "icon": "G_build_tier_5_level_1.webp",
      "x": 5,
      "y": 2,
      "requires": [
        "Build_Tier_3_L1",
        "Build_Tier_4_L1"
      ],
      "cost": {
        "gold": 2250,
        "wood": 5,
        "gemstones": 3,
        "crystals": 3,
        "mercury": 3
      },
      "hires": [
        "medusa"
      ],
      "weekly": 3
    },
    {
      "id": "Build_Tier_5_L2",
      "ru": "Храм безмолвия II",
      "en": "Stilled Voices II",
      "text": "Позволяет нанимать медуз-скульпторов и королев-медуз.",
      "icon": "G_build_tier_5_level_2.webp",
      "x": 5,
      "y": 3,
      "requires": [
        "Build_Tier_5_L1"
      ],
      "cost": {
        "gold": 2250,
        "wood": 5,
        "gemstones": 5,
        "dust": 50
      },
      "hires": [
        "medusasculptor",
        "medusaqueen"
      ],
      "weekly": 3
    },
    {
      "id": "Build_Tier_2_L1",
      "ru": "Укрытие",
      "en": "Safe House",
      "text": "Позволяет нанимать лазутчиков.",
      "icon": "G_build_tier_2_level_1.webp",
      "x": 6,
      "y": 0,
      "requires": [],
      "cost": {
        "gold": 2250,
        "wood": 5,
        "gemstones": 1,
        "crystals": 1,
        "mercury": 1
      },
      "hires": [
        "infiltrator"
      ],
      "weekly": 13
    },
    {
      "id": "Build_Tier_2_L2",
      "ru": "Укрытие II",
      "en": "Safe House II",
      "text": "Позволяет нанимать коварных лазутчиков и мрачных лазутчиков.",
      "icon": "G_build_tier_2_level_2.webp",
      "x": 6,
      "y": 1,
      "requires": [
        "Build_Tier_2_L1"
      ],
      "cost": {
        "gold": 1750,
        "wood": 5,
        "gemstones": 1,
        "dust": 20
      },
      "hires": [
        "guileinfiltrator",
        "bleakinfiltrator"
      ],
      "weekly": 13
    },
    {
      "id": "Build_Tier_4_L2",
      "ru": "Лабиринт II",
      "en": "Labyrinth II",
      "text": "Позволяет нанимать минотавров-лордов и авангард минотавров.",
      "icon": "G_build_tier_4_level_2.webp",
      "x": 6,
      "y": 2,
      "requires": [
        "Build_Tier_4_L1"
      ],
      "cost": {
        "gold": 3500,
        "wood": 5,
        "ore": 10,
        "dust": 40
      },
      "hires": [
        "minotaurlord",
        "minotaurvanguard"
      ],
      "weekly": 5
    },
    {
      "id": "Build_Tier_6_L1",
      "ru": "Хтонический дом",
      "en": "Chthonic Home",
      "text": "Позволяет нанимать гидр.",
      "icon": "G_build_tier_6_level_1.webp",
      "x": 6,
      "y": 3,
      "requires": [
        "Build_Tier_5_L1"
      ],
      "cost": {
        "gold": 2500,
        "wood": 10,
        "ore": 5,
        "gemstones": 10
      },
      "hires": [
        "hydra"
      ],
      "weekly": 2
    },
    {
      "id": "Build_Tier_6_L2",
      "ru": "Хтонический дом II",
      "en": "Chthonic Home II",
      "text": "Позволяет нанимать хтонических гидр и адских гидр.",
      "icon": "G_build_tier_6_level_2.webp",
      "x": 6,
      "y": 4,
      "requires": [
        "Build_Tier_6_L1"
      ],
      "cost": {
        "gold": 3500,
        "wood": 5,
        "ore": 5,
        "gemstones": 5,
        "dust": 75
      },
      "hires": [
        "chthonichydra",
        "infernalhydra"
      ],
      "weekly": 2
    },
    {
      "id": "Build_Tier_4_L1",
      "ru": "Лабиринт",
      "en": "Labyrinth",
      "text": "Позволяет нанимать минотавров.",
      "icon": "G_build_tier_4_level_1.webp",
      "x": 7,
      "y": 1,
      "requires": [
        "Build_Tier_2_L1"
      ],
      "cost": {
        "gold": 4500,
        "wood": 5,
        "ore": 10
      },
      "hires": [
        "minotaur"
      ],
      "weekly": 5
    },
    {
      "id": "Build_Tier_7_L1",
      "ru": "Подземный дворец",
      "en": "Cave Palace",
      "text": "Позволяет нанимать пещерных драконов.",
      "icon": "G_build_tier_7_level_1.webp",
      "x": 7,
      "y": 2,
      "requires": [
        "Build_Tier_4_L1",
        "Build_Magic_Guild_L2"
      ],
      "cost": {
        "gold": 17500,
        "wood": 5,
        "ore": 5,
        "gemstones": 20
      },
      "hires": [
        "cavedragon"
      ],
      "weekly": 1
    },
    {
      "id": "Build_Tier_7_L2",
      "ru": "Подземный дворец II",
      "en": "Cave Palace II",
      "text": "Позволяет нанимать чёрных драконов и пепельных драконов.",
      "icon": "G_build_tier_7_level_2.webp",
      "x": 7,
      "y": 3,
      "requires": [
        "Build_Tier_7_L1",
        "Build_Magic_Guild_L3"
      ],
      "cost": {
        "gold": 22500,
        "wood": 5,
        "ore": 5,
        "gemstones": 25,
        "dust": 100
      },
      "hires": [
        "blackdragon",
        "ashendragon"
      ],
      "weekly": 1
    },
    {
      "id": "Build_Magic_Guild_L1",
      "ru": "Гильдия магов",
      "en": "Mage Guild",
      "text": "Открывает в магической обсерватории случайные заклинания 1-го ранга: 7, а также позволяет изучать и улучшать заклинания этого ранга. Добавляет в книгу магии посетивших город героев все заклинания 1-го ранга, открытые в обсерватории.",
      "icon": "G_build_mage_guild_level_1.webp",
      "x": 8,
      "y": 0,
      "requires": [],
      "cost": {
        "gold": 2500,
        "wood": 5
      }
    },
    {
      "id": "Build_Magic_Guild_L2",
      "ru": "Гильдия магов II",
      "en": "Mage Guild II",
      "text": "Открывает в магической обсерватории случайные заклинания 2-го ранга: 6, а также позволяет изучать и улучшать заклинания этого ранга. Добавляет в книгу магии посетивших город героев все заклинания 1—2-го рангов, открытые в обсерватории.",
      "icon": "G_build_mage_guild_level_2.webp",
      "x": 8,
      "y": 1,
      "requires": [
        "Build_Magic_Guild_L1"
      ],
      "cost": {
        "gold": 2500,
        "gemstones": 2,
        "crystals": 2,
        "mercury": 2
      }
    },
    {
      "id": "Build_Magic_Guild_L3",
      "ru": "Гильдия магов III",
      "en": "Mage Guild III",
      "text": "Открывает в магической обсерватории случайные заклинания 3-го ранга: 5, а также позволяет изучать и улучшать заклинания этого ранга. Добавляет в книгу магии посетивших город героев все заклинания 1—3-го рангов, открытые в обсерватории.",
      "icon": "G_build_mage_guild_level_3.webp",
      "x": 8,
      "y": 2,
      "requires": [
        "Build_Magic_Guild_L2"
      ],
      "cost": {
        "gold": 2500,
        "wood": 5,
        "gemstones": 3,
        "crystals": 3,
        "mercury": 3
      }
    },
    {
      "id": "Build_Magic_Guild_L4",
      "ru": "Гильдия магов IV",
      "en": "Mage Guild IV",
      "text": "Открывает в магической обсерватории случайные заклинания 4-го ранга: 4, а также позволяет изучать и улучшать заклинания этого ранга. Добавляет в книгу магии посетивших город героев все заклинания 1—4-го рангов, открытые в обсерватории.",
      "icon": "G_build_mage_guild_level_4.webp",
      "x": 8,
      "y": 3,
      "requires": [
        "Build_Magic_Guild_L3"
      ],
      "cost": {
        "gold": 2500,
        "gemstones": 5,
        "crystals": 5,
        "mercury": 5
      }
    },
    {
      "id": "Build_Magic_Guild_L5",
      "ru": "Гильдия магов V",
      "en": "Mage Guild V",
      "text": "Открывает в магической обсерватории случайные заклинания 5-го ранга: 3, а также позволяет изучать и улучшать заклинания этого ранга. Добавляет в книгу магии посетивших город героев все заклинания 1—5-го рангов, открытые в обсерватории.",
      "icon": "G_build_mage_guild_level_5.webp",
      "x": 8,
      "y": 4,
      "requires": [
        "Build_Magic_Guild_L4"
      ],
      "cost": {
        "gold": 5000,
        "wood": 10,
        "gemstones": 5,
        "crystals": 5,
        "mercury": 5
      }
    }
  ]
}

// Английская страница: модуль дожидается своих английских текстов — см. en/overlay.ts
if (globalThis.document?.documentElement.lang === 'en') {
  const [{ applyEnglish }, { EN }] = await Promise.all([
    import('./en/overlay'),
    import('./en/buildings'),
  ])
  applyEnglish('buildings', { BUILDINGS }, EN)
}
