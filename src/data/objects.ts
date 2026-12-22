import type { Arena, ArenaId, Cell, MapObject } from './types'

/** Семь клеток в середине поля, вокруг которых стоит охрана */
const CENTER: Cell[] = [[4, 2], [7, 2], [3, 5], [6, 5], [9, 5], [4, 8], [7, 8]]
/** Два левых столбца — место игрока в обычном бою */
const LEFT: Cell[] = Array.from({ length: 22 }, (_, i) => [i % 2, Math.floor(i / 2)])

/**
 * Где на поле 13 × 11 стоят отряды в бою за объект (DB/arenas игры). Клетки охраны —
 * только для того числа отрядов, какое у объектов бывает.
 */
export const ARENAS: Record<ArenaId, Arena> = {
  around: {
    hero: CENTER,
    guard: {
      3: [[11, 2], [11, 8], [0, 5]],
      4: [[11, 2], [11, 8], [0, 2], [0, 8]],
      5: [[10, 0], [12, 5], [10, 10], [0, 2], [0, 8]],
      6: [[10, 0], [12, 5], [10, 10], [1, 0], [0, 5], [1, 10]],
      7: [[10, 0], [11, 2], [11, 8], [10, 10], [1, 0], [0, 5], [1, 10]],
    },
  },
  corners: {
    hero: CENTER,
    guard: { 2: [[0, 0], [11, 10]] },
  },
  line: {
    hero: LEFT,
    tactics: true,
    guard: { 1: [[12, 5]], 3: [[11, 2], [12, 5], [11, 8]] },
  },
}

/**
 * Объекты карты приключений: шахты, жилища, хранилища с охраной, рынки… Описания — тексты
 * игры, числа — из её базы (DB/objects_logic); сверяет их scripts/game-objects.mjs. Порядок записей — порядок списка, группы идут подряд.
 *
 * Варианты, которые отличаются только числами, сложены в один с диапазоном: у «Вороньего
 * гнезда» в базе 38 вариантов, здесь — 6. Пояснения note и награды словами — наши.
 */
export const OBJECTS: MapObject[] = [
  {
    "id": "trophyhuntersden",
    "ru": "Хижина охотника за трофеями",
    "en": "Trophy Hunter’s Den",
    "group": "battle",
    "text": "После победы над охраной даёт обычные и редкие ресурсы.",
    "visit": "once",
    "icon": "Trophy_Hunters_Den.webp",
    "arena": "corners",
    "variants": [
      {
        "weight": 25,
        "guard": [["dragonslayer", 2], ["dragonslayer", 2]],
        "rewards": [{"resources": {"wood": 6, "ore": 6, "gemstones": 3}}]
      },
      {
        "weight": 25,
        "guard": [["dragonslayer", 2], ["dragonslayer", 2]],
        "rewards": [{"resources": {"wood": 6, "ore": 6, "mercury": 3}}]
      },
      {
        "weight": 25,
        "guard": [["dragonslayer", 2], ["dragonslayer", 2]],
        "rewards": [{"resources": {"wood": 6, "ore": 6, "crystals": 3}}]
      },
      {
        "weight": 25,
        "guard": [["dragonslayer", 2], ["dragonslayer", 2]],
        "rewards": [{"resources": {"wood": 6, "ore": 6, "gold": 1500}}]
      }
    ],
    "fixedGuard": true
  },
  {
    "id": "blacktower",
    "ru": "Чёрная башня",
    "en": "Black Tower",
    "group": "battle",
    "text": "После победы над охраной даёт ценный артефакт, немного золота или ресурсы.",
    "visit": "once",
    "icon": "Black_Tower.webp",
    "arena": "line",
    "variants": [
      {"weight": 25, "guard": [["reddragon", 1]], "rewards": [{"resources": {"gold": 5000}}]},
      {
        "weight": 25,
        "guard": [["reddragon", 1]],
        "rewards": [{"resources": {"gold": 2500}, "artifacts": [1]}]
      },
      {
        "weight": 25,
        "guard": [["reddragon", 1]],
        "rewards": [{"resources": {"gemstones": 2, "mercury": 2, "crystals": 2}, "artifacts": [1]}]
      },
      {
        "weight": 25,
        "guard": [["reddragon", 1]],
        "rewards": [{"resources": {"wood": 6, "ore": 6}, "artifacts": [1]}]
      },
      {"weight": 10, "guard": [["reddragon", 1]], "rewards": [{"artifacts": [2]}]}
    ]
  },
  {
    "id": "meareasaltar",
    "ru": "Алтарь Меарии",
    "en": "Mearea’s Altar",
    "group": "battle",
    "text": "После победы над охраной даёт золото.",
    "visit": "once",
    "icon": "Meareas_Altar.webp",
    "arena": "line",
    "variants": [
      {
        "weight": 30,
        "guard": [["couatl", 1], ["couatl", 1], ["couatl", 1]],
        "rewards": [{"resources": {"gold": 2000}}]
      },
      {
        "weight": 30,
        "guard": [["couatl", 1], ["couatl", 2], ["couatl", 1]],
        "rewards": [{"resources": {"gold": 3000}}]
      },
      {
        "weight": 25,
        "guard": [["couatl", 2], ["couatl", 1], ["couatl", 2]],
        "rewards": [{"resources": {"gold": 4000}}]
      },
      {
        "weight": 15,
        "guard": [["couatl", 2], ["couatl", 2], ["couatl", 2]],
        "rewards": [{"resources": {"gold": 5000}}]
      }
    ]
  },
  {
    "id": "abandonedmansion",
    "ru": "Заброшенный особняк",
    "en": "Abandoned Mansion",
    "group": "battle",
    "text": "После победы над охраной даёт золото и, возможно, ценные артефакты.",
    "visit": "once",
    "icon": "Abandoned_Mansion.webp",
    "arena": "around",
    "variants": [
      {
        "weight": 30,
        "guard": [["skeleton", 40], ["ghoul", 15], ["skeleton", 40]],
        "rewards": [{"resources": {"gold": 2000}}]
      },
      {
        "weight": 30,
        "guard": [
          ["skeletonarcher", 40],
          ["skeleton", 50],
          ["ghoul", 15],
          ["skeleton", 50],
          ["skeletonarcher", 40]
        ],
        "rewards": [{"resources": {"gold": 4000}}]
      },
      {
        "weight": 25,
        "guard": [
          ["skeletonarcher", 60],
          ["skeleton", 75],
          ["ghoul", 15],
          ["ghoul", 15],
          ["skeleton", 75],
          ["skeletonarcher", 60]
        ],
        "rewards": [{"resources": {"gold": 2500}, "artifacts": [1]}]
      },
      {
        "weight": 15,
        "guard": [
          ["skeletonarcher", 60],
          ["skeletonwarrior", 75],
          ["ghoul", 15],
          ["vampirelord", 1],
          ["ghoul", 15],
          ["skeletonwarrior", 75],
          ["skeletonarcher", 60]
        ],
        "rewards": [{"resources": {"gold": 5000}, "artifacts": [1]}]
      }
    ]
  },
  {
    "id": "iridescentabbey",
    "ru": "Сверкающее аббатство",
    "en": "Iridescent Abbey",
    "group": "battle",
    "text": "После победы над охраной даёт золото и драгоценные камни.",
    "visit": "once",
    "icon": "Iridescent_Abbey.webp",
    "arena": "around",
    "variants": [
      {
        "weight": 30,
        "guard": [["lightweaver", 5], ["inquisitor", 2], ["sunherald", 5], ["hierophant", 5]],
        "rewards": [{"resources": {"gold": 3000, "gemstones": 4}}]
      },
      {
        "weight": 30,
        "guard": [["lightweaver", 6], ["inquisitor", 3], ["sunherald", 6], ["hierophant", 6]],
        "rewards": [{"resources": {"gold": 4000, "gemstones": 6}}]
      },
      {
        "weight": 25,
        "guard": [["lightweaver", 7], ["inquisitor", 4], ["sunherald", 7], ["hierophant", 7]],
        "rewards": [{"resources": {"gold": 5000, "gemstones": 8}}]
      },
      {
        "weight": 15,
        "guard": [["lightweaver", 8], ["inquisitor", 5], ["sunherald", 8], ["hierophant", 8]],
        "rewards": [{"resources": {"gold": 6000, "gemstones": 10}}]
      }
    ]
  },
  {
    "id": "uncannyrite",
    "ru": "Таинственный ритуал",
    "en": "Uncanny Rite",
    "group": "battle",
    "text": "После победы над охраной даёт золото и ртуть.",
    "visit": "once",
    "icon": "Uncanny_Rite.webp",
    "arena": "around",
    "variants": [
      {
        "weight": 30,
        "guard": [["lich", 3], ["cultist", 36], ["arbitrator", 1], ["concubus", 2]],
        "rewards": [{"resources": {"gold": 3000, "mercury": 4}}]
      },
      {
        "weight": 30,
        "guard": [["lich", 4], ["cultist", 36], ["arbitrator", 2], ["concubus", 3]],
        "rewards": [{"resources": {"gold": 4000, "mercury": 6}}]
      },
      {
        "weight": 25,
        "guard": [["lich", 5], ["cultist", 36], ["arbitrator", 3], ["concubus", 4]],
        "rewards": [{"resources": {"gold": 5000, "mercury": 8}}]
      },
      {
        "weight": 15,
        "guard": [["lich", 6], ["cultist", 36], ["arbitrator", 4], ["concubus", 5]],
        "rewards": [{"resources": {"gold": 6000, "mercury": 10}}]
      }
    ]
  },
  {
    "id": "circleoflife",
    "ru": "Круг жизни",
    "en": "Circle of Life",
    "group": "battle",
    "text": "После победы над охраной даёт золото и кристаллы.",
    "visit": "once",
    "icon": "Circle_of_Life.webp",
    "arena": "around",
    "variants": [
      {
        "weight": 30,
        "guard": [["hoplet", 10], ["locust", 10], ["locust", 10], ["locust", 10], ["hoplet", 10]],
        "rewards": [{"resources": {"gold": 3000, "crystals": 4}}]
      },
      {
        "weight": 30,
        "guard": [["hoplet", 13], ["locust", 13], ["locust", 13], ["locust", 13], ["hoplet", 13]],
        "rewards": [{"resources": {"gold": 4000, "crystals": 6}}]
      },
      {
        "weight": 25,
        "guard": [
          ["duskhoplet", 16],
          ["overgrownlocust", 16],
          ["locust", 16],
          ["harvesterlocust", 16],
          ["dawnhoplet", 16]
        ],
        "rewards": [{"resources": {"gold": 5000, "crystals": 8}}]
      },
      {
        "weight": 15,
        "guard": [
          ["duskhoplet", 19],
          ["overgrownlocust", 19],
          ["locust", 19],
          ["harvesterlocust", 19],
          ["dawnhoplet", 19]
        ],
        "rewards": [{"resources": {"gold": 6000, "crystals": 10}}]
      }
    ]
  },
  {
    "id": "raiderscamp",
    "ru": "Лагерь грабителей",
    "en": "Raiders’ Camp",
    "group": "battle",
    "text": "После победы над охраной даёт золото и, возможно, ценные артефакты.",
    "visit": "once",
    "icon": "Raiders_Camp.webp",
    "arena": "around",
    "variants": [
      {
        "weight": 30,
        "guard": [["halfling", 16], ["groll", 20], ["halfling", 16]],
        "rewards": [{"resources": {"gold": 5000}}]
      },
      {
        "weight": 30,
        "guard": [["halfling", 16], ["halfling", 16], ["groll", 24], ["halfling", 16]],
        "rewards": [{"resources": {"gold": 7500}}]
      },
      {
        "weight": 25,
        "guard": [["halfling", 16], ["halfling", 16], ["groll", 24], ["halfling", 16], ["halfling", 16]],
        "rewards": [{"resources": {"gold": 5000}, "artifacts": [1]}]
      },
      {
        "weight": 15,
        "guard": [
          ["halfling", 16],
          ["halfling", 16],
          ["groll", 32],
          ["halfling", 16],
          ["halfling", 16],
          ["halfling", 16]
        ],
        "rewards": [{"resources": {"gold": 7500}, "artifacts": [2]}]
      }
    ]
  },
  {
    "id": "legionsmemorial",
    "ru": "Памятник Легиону",
    "en": "Legion’s Memorial",
    "group": "battle",
    "text": "После победы над охраной даёт золото, дерево и руду.",
    "visit": "once",
    "icon": "Legions_Memorial.webp",
    "arena": "around",
    "variants": [
      {
        "weight": 30,
        "guard": [
          ["austringer", 16],
          ["guardcaptain", 16],
          ["marksman", 16],
          ["guardcaptain", 16],
          ["austringer", 16]
        ],
        "rewards": [{"resources": {"gold": 2000, "wood": 6, "ore": 6}}]
      },
      {
        "weight": 30,
        "guard": [
          ["austringer", 20],
          ["guardcaptain", 22],
          ["marksman", 20],
          ["guardcaptain", 22],
          ["austringer", 20]
        ],
        "rewards": [{"resources": {"gold": 3000, "wood": 8, "ore": 8}}]
      },
      {
        "weight": 25,
        "guard": [
          ["sunsaegis", 22],
          ["austringer", 20],
          ["guardcaptain", 22],
          ["marksman", 20],
          ["guardcaptain", 22],
          ["austringer", 20],
          ["sunsaegis", 22]
        ],
        "rewards": [{"resources": {"gold": 4000, "wood": 10, "ore": 10}}]
      },
      {
        "weight": 15,
        "guard": [
          ["sunsaegis", 28],
          ["austringer", 20],
          ["guardcaptain", 28],
          ["marksman", 20],
          ["guardcaptain", 28],
          ["austringer", 20],
          ["sunsaegis", 28]
        ],
        "rewards": [{"resources": {"gold": 5000, "wood": 12, "ore": 12}}]
      }
    ]
  },
  {
    "id": "alvaroutpost",
    "ru": "Альварский аванпост",
    "en": "Alvar Outpost",
    "group": "battle",
    "text": "После победы над охраной даёт обычные и редкие ресурсы.",
    "visit": "once",
    "icon": "Alvar_Outpost.webp",
    "arena": "around",
    "variants": [
      {
        "weight": 30,
        "guard": [
          ["infiltrator", 16],
          ["onyxdancer", 8],
          ["infiltrator", 16],
          ["onyxdancer", 8],
          ["infiltrator", 16]
        ],
        "rewards": [{"resources": {"wood": 4, "ore": 4, "gemstones": 2, "mercury": 2, "crystals": 2}}]
      },
      {
        "weight": 30,
        "guard": [
          ["guileinfiltrator", 16],
          ["onyxdancer", 12],
          ["infiltrator", 16],
          ["infiltrator", 16],
          ["onyxdancer", 12],
          ["bleakinfiltrator", 16]
        ],
        "rewards": [{"resources": {"wood": 6, "ore": 6, "gemstones": 3, "mercury": 3, "crystals": 3}}]
      },
      {
        "weight": 25,
        "guard": [
          ["aureatedancer", 12],
          ["guileinfiltrator", 24],
          ["infiltrator", 24],
          ["onyxdancer", 12],
          ["bleakinfiltrator", 24],
          ["jasperdancer", 12]
        ],
        "rewards": [{"resources": {"wood": 8, "ore": 8, "gemstones": 4, "mercury": 4, "crystals": 4}}]
      },
      {
        "weight": 15,
        "guard": [
          ["guileinfiltrator", 24],
          ["aureatedancer", 12],
          ["infiltrator", 24],
          ["onyxdancer", 12],
          ["infiltrator", 24],
          ["jasperdancer", 12],
          ["bleakinfiltrator", 24]
        ],
        "rewards": [{"resources": {"wood": 10, "ore": 10, "gemstones": 5, "mercury": 5, "crystals": 5}}]
      }
    ]
  },
  {
    "id": "prismaticnest",
    "ru": "Радужное гнездо",
    "en": "Prismatic Nest",
    "group": "battle",
    "text": "После победы над охраной даёт драгоценные камни, кристаллы и ртуть.",
    "visit": "once",
    "icon": "Prismatic_Nest.webp",
    "arena": "around",
    "variants": [
      {
        "weight": 30,
        "guard": [
          ["kittenhorn", 4],
          ["faeriedragon", 6],
          ["kittenhorn", 4],
          ["kittenhorn", 4],
          ["faeriedragon", 6],
          ["kittenhorn", 4]
        ],
        "rewards": [{"resources": {"gemstones": 3, "mercury": 3, "crystals": 3, "dust": 30}}]
      },
      {
        "weight": 30,
        "guard": [
          ["kittenhorn", 4],
          ["faeriedragon", 8],
          ["kittenhorn", 4],
          ["kittenhorn", 4],
          ["faeriedragon", 8],
          ["kittenhorn", 4]
        ],
        "rewards": [{"resources": {"gemstones": 4, "mercury": 4, "crystals": 4, "dust": 40}}]
      },
      {
        "weight": 25,
        "guard": [
          ["kittenhorn", 4],
          ["faeriedragon", 10],
          ["kittenhorn", 4],
          ["kittenhorn", 4],
          ["faeriedragon", 10],
          ["kittenhorn", 4]
        ],
        "rewards": [{"resources": {"gemstones": 5, "mercury": 5, "crystals": 5, "dust": 50}}]
      },
      {
        "weight": 15,
        "guard": [
          ["kittenhorn", 4],
          ["faeriedragon", 12],
          ["kittenhorn", 4],
          ["kittenhorn", 4],
          ["faeriedragon", 12],
          ["kittenhorn", 4]
        ],
        "rewards": [{"resources": {"gemstones": 6, "mercury": 6, "crystals": 6, "dust": 60}}]
      }
    ]
  },
  {
    "id": "cursedoldhouse",
    "ru": "Проклятый старый дом",
    "en": "Cursed Old House",
    "group": "battle",
    "text": "После победы над охраной даёт ценные артефакты.",
    "visit": "once",
    "icon": "Cursed_Old_House.webp",
    "arena": "around",
    "variants": [
      {
        "weight": 40,
        "guard": [
          ["wraith", 18],
          ["graverobber", 8],
          ["phantasm", 18],
          ["undeadpet", 12],
          ["wraith", 18],
          ["undeadpet", 12],
          ["phantasm", 18]
        ],
        "rewards": [{"artifacts": [2, 1]}]
      },
      {
        "weight": 40,
        "guard": [
          ["wraith", 24],
          ["graverobber", 12],
          ["phantasm", 24],
          ["undeadpet", 16],
          ["wraith", 24],
          ["undeadpet", 16],
          ["phantasm", 24]
        ],
        "rewards": [{"artifacts": [2, 2]}]
      },
      {
        "weight": 20,
        "guard": [
          ["wraith", 36],
          ["kennelmaster", 12],
          ["phantasm", 36],
          ["barghest", 16],
          ["wraith", 36],
          ["armoredhound", 16],
          ["phantasm", 36]
        ],
        "rewards": [{"artifacts": [2, 3]}]
      }
    ]
  },
  {
    "id": "abnormalstructure",
    "ru": "Аномальная структура",
    "en": "Abnormal Structure",
    "group": "battle",
    "text": "После победы над охраной даёт ценные артефакты.",
    "visit": "once",
    "icon": "Abnormal_Structure.webp",
    "arena": "around",
    "variants": [
      {
        "weight": 40,
        "guard": [
          ["ferociousrashoth", 13],
          ["abyssalenvoy", 1],
          ["unspeakableshoth", 8],
          ["stingingrashoth", 13],
          ["unthinkableshoth", 8]
        ],
        "rewards": [{"artifacts": [2, 2]}]
      },
      {
        "weight": 40,
        "guard": [
          ["ferociousrashoth", 26],
          ["abyssalenvoy", 2],
          ["unspeakableshoth", 12],
          ["stingingrashoth", 26],
          ["unthinkableshoth", 12]
        ],
        "rewards": [{"artifacts": [2, 3]}]
      },
      {
        "weight": 20,
        "guard": [
          ["ferociousrashoth", 39],
          ["abyssalenvoy", 3],
          ["unspeakableshoth", 16],
          ["stingingrashoth", 39],
          ["unthinkableshoth", 16]
        ],
        "rewards": [{"artifacts": [3, 3]}]
      }
    ]
  },
  {
    "id": "ancientcrypt",
    "ru": "Древняя крипта",
    "en": "Ancient Crypt",
    "group": "battle",
    "text": "После победы над охраной даёт золото и, возможно, ценные артефакты.",
    "visit": "once",
    "icon": "Ancient_Crypt.webp",
    "arena": "around",
    "variants": [
      {
        "weight": 30,
        "guard": [
          ["animatedarmor", 22],
          ["animatedarmor", 22],
          ["animatedarmor", 22],
          ["animatedarmor", 22]
        ],
        "rewards": [{"resources": {"gold": 3000}, "artifacts": [2]}]
      },
      {
        "weight": 30,
        "guard": [
          ["animatedarmor", 26],
          ["animatedarmor", 26],
          ["animatedarmor", 26],
          ["animatedarmor", 26]
        ],
        "rewards": [{"resources": {"gold": 6000}, "artifacts": [2]}]
      },
      {
        "weight": 25,
        "guard": [
          ["animatedarmor", 22],
          ["animatedarmor", 22],
          ["animatedarmor", 22],
          ["animatedarmor", 22],
          ["animatedarmor", 22],
          ["animatedarmor", 22]
        ],
        "rewards": [{"resources": {"gold": 3000}, "artifacts": [3]}]
      },
      {
        "weight": 15,
        "guard": [
          ["animatedarmor", 26],
          ["animatedarmor", 26],
          ["animatedarmor", 26],
          ["animatedarmor", 26],
          ["animatedarmor", 26],
          ["animatedarmor", 26]
        ],
        "rewards": [{"resources": {"gold": 6000}, "artifacts": [3]}]
      }
    ]
  },
  {
    "id": "twilightbloom",
    "ru": "Сумеречный цветок",
    "en": "Twilight Bloom",
    "group": "battle",
    "text": "После победы над охраной даёт золото и ценный артефакт.",
    "visit": "once",
    "icon": "Twilight_Bloom.webp",
    "arena": "around",
    "variants": [
      {
        "weight": 30,
        "guard": [["phoenix", 1], ["phoenix", 1], ["phoenix", 1], ["phoenix", 1]],
        "rewards": [{"resources": {"gold": 10000}, "artifacts": [1]}]
      },
      {
        "weight": 30,
        "guard": [["phoenix", 1], ["phoenix", 1], ["phoenix", 1], ["phoenix", 1], ["phoenix", 1]],
        "rewards": [{"resources": {"gold": 10000}, "artifacts": [2]}]
      },
      {
        "weight": 25,
        "guard": [["phoenix", 1], ["phoenix", 2], ["phoenix", 1], ["phoenix", 2], ["phoenix", 1]],
        "rewards": [{"resources": {"gold": 10000}, "artifacts": [3]}]
      },
      {
        "weight": 15,
        "guard": [["phoenix", 2], ["phoenix", 3], ["phoenix", 3], ["phoenix", 2]],
        "rewards": [{"resources": {"gold": 10000}, "artifacts": [4]}]
      }
    ]
  },
  {
    "id": "troglodytethrone",
    "ru": "Трон троглодита",
    "en": "Troglodyte Throne",
    "group": "battle",
    "text": "После победы над охраной даёт большое количество золота.",
    "visit": "once",
    "icon": "Troglodyte_Throne.webp",
    "arena": "around",
    "variants": [
      {
        "weight": 30,
        "guard": [["medusa", 8], ["medusa", 8], ["troglodyte", 1], ["medusa", 8], ["medusa", 8]],
        "rewards": [{"resources": {"gold": 8000}}]
      },
      {
        "weight": 30,
        "guard": [
          ["medusa", 8],
          ["minotaur", 12],
          ["medusa", 8],
          ["troglodyte", 1],
          ["medusa", 8],
          ["minotaur", 12],
          ["medusa", 8]
        ],
        "rewards": [{"resources": {"gold": 12000}}]
      },
      {
        "weight": 25,
        "guard": [
          ["medusa", 16],
          ["hydra", 2],
          ["minotaur", 12],
          ["troglodyte", 1],
          ["minotaur", 12],
          ["hydra", 2],
          ["medusa", 16]
        ],
        "rewards": [{"resources": {"gold": 15000}}]
      },
      {
        "weight": 15,
        "guard": [
          ["medusasculptor", 16],
          ["chthonichydra", 2],
          ["minotaurlord", 12],
          ["troglodyte", 1],
          ["minotaurvanguard", 12],
          ["infernalhydra", 2],
          ["medusaqueen", 16]
        ],
        "rewards": [{"resources": {"gold": 18000}}]
      }
    ]
  },
  {
    "id": "overgrownvoriruins",
    "ru": "Заросшие руины вори",
    "en": "Overgrown Vori Ruins",
    "group": "battle",
    "text": "После победы над охраной даёт большое количество золота и ресурсов.",
    "visit": "once",
    "icon": "Overgrown_Vori_Ruins.webp",
    "arena": "around",
    "variants": [
      {
        "weight": 30,
        "guard": [["sentinelofglory", 2], ["sentinelofglory", 2], ["sentinelofglory", 2]],
        "rewards": [
          {
            "resources": {
              "gold": 15000,
              "wood": 8,
              "ore": 8,
              "gemstones": 8,
              "mercury": 8,
              "crystals": 8,
              "dust": 60
            }
          }
        ]
      },
      {
        "weight": 30,
        "guard": [["sentinelofglory", 3], ["sentinelofglory", 3], ["sentinelofglory", 3]],
        "rewards": [
          {
            "resources": {
              "gold": 20000,
              "wood": 12,
              "ore": 12,
              "gemstones": 12,
              "mercury": 12,
              "crystals": 12,
              "dust": 90
            }
          }
        ]
      },
      {
        "weight": 25,
        "guard": [["sentinelofglory", 4], ["sentinelofglory", 4], ["sentinelofglory", 4]],
        "rewards": [
          {
            "resources": {
              "gold": 25000,
              "wood": 16,
              "ore": 16,
              "gemstones": 16,
              "mercury": 16,
              "crystals": 16,
              "dust": 120
            }
          }
        ]
      },
      {
        "weight": 15,
        "guard": [["sentinelofglory", 5], ["sentinelofglory", 5], ["sentinelofglory", 5]],
        "rewards": [
          {
            "resources": {
              "gold": 30000,
              "wood": 20,
              "ore": 20,
              "gemstones": 20,
              "mercury": 20,
              "crystals": 20,
              "dust": 150
            }
          }
        ]
      }
    ]
  },
  {
    "id": "researchlaboratory",
    "ru": "Исследовательская лаборатория",
    "en": "Research Laboratory",
    "group": "battle",
    "text": "После победы над охраной даёт большое количество золота и ценные артефакты.",
    "visit": "once",
    "icon": "Research_Laboratory.webp",
    "arena": "line",
    "variants": [
      {
        "weight": 30,
        "guard": [["lichdragon", 3]],
        "rewards": [{"resources": {"gold": 20000}, "artifacts": [3]}]
      },
      {
        "weight": 30,
        "guard": [["lichdragon", 4]],
        "rewards": [{"resources": {"gold": 30000}, "artifacts": [3, 3]}]
      },
      {
        "weight": 30,
        "guard": [["lichdragon", 5]],
        "rewards": [{"resources": {"gold": 40000}, "artifacts": [3, 4]}]
      },
      {
        "weight": 10,
        "guard": [["lichdragon", 6]],
        "rewards": [{"resources": {"gold": 50000}, "artifacts": [4, 4]}]
      }
    ]
  },
  {
    "id": "dragonutopia",
    "ru": "Утопия драконов",
    "en": "Dragon Utopia",
    "group": "battle",
    "text": "После победы над охраной даёт большое количество золота и ценные артефакты.",
    "visit": "once",
    "icon": "Dragon_Utopia.webp",
    "arena": "around",
    "variants": [
      {
        "weight": 30,
        "guard": [
          ["blackdragon", 2],
          ["cavedragon", 3],
          ["ashendragon", 2],
          ["blackdragon", 2],
          ["cavedragon", 3],
          ["ashendragon", 2]
        ],
        "rewards": [{"resources": {"gold": 25000}, "artifacts": [1, 2, 3, 4]}]
      },
      {
        "weight": 30,
        "guard": [
          ["blackdragon", 3],
          ["cavedragon", 3],
          ["ashendragon", 3],
          ["blackdragon", 3],
          ["cavedragon", 3],
          ["ashendragon", 3]
        ],
        "rewards": [{"resources": {"gold": 30000}, "artifacts": [4, 2, 3, 4]}]
      },
      {
        "weight": 25,
        "guard": [
          ["blackdragon", 4],
          ["cavedragon", 3],
          ["ashendragon", 4],
          ["blackdragon", 4],
          ["cavedragon", 3],
          ["ashendragon", 4]
        ],
        "rewards": [{"resources": {"gold": 35000}, "artifacts": [4, 4, 3, 4]}]
      },
      {
        "weight": 15,
        "guard": [
          ["blackdragon", 5],
          ["cavedragon", 3],
          ["ashendragon", 5],
          ["blackdragon", 5],
          ["cavedragon", 3],
          ["ashendragon", 5]
        ],
        "rewards": [{"resources": {"gold": 40000}, "artifacts": [4, 4, 4, 4]}]
      }
    ]
  },
  {
    "id": "petrifiedmemorial",
    "ru": "Памятник окаменевшим",
    "en": "Petrified Memorial",
    "group": "battle",
    "text": "После победы над охраной даёт отряд медуз.",
    "visit": "once",
    "icon": "Petrified_Memorial.webp",
    "arena": "around",
    "variants": [
      {
        "weight": 25,
        "guard": [["minotaur", 7], ["minotaur", 7], ["minotaur", 7], ["minotaur", 7]],
        "rewards": [{"creatures": [["medusa", 6]]}]
      },
      {
        "weight": 25,
        "guard": [["minotaur", 13], ["minotaur", 13], ["minotaur", 13], ["minotaur", 13]],
        "rewards": [{"creatures": [["medusa", 12]]}]
      },
      {
        "weight": 25,
        "guard": [["minotaur", 18], ["minotaurlord", 18], ["minotaur", 18], ["minotaurvanguard", 18]],
        "rewards": [{"creatures": [["medusa", 18]]}]
      },
      {
        "weight": 15,
        "guard": [
          ["minotaurvanguard", 22],
          ["minotaurlord", 22],
          ["minotaurlord", 22],
          ["minotaurvanguard", 22]
        ],
        "rewards": [{"creatures": [["medusa", 24]]}]
      }
    ]
  },
  {
    "id": "colosseum",
    "ru": "Колизей",
    "en": "Colosseum",
    "group": "battle",
    "text": "После победы над охраной даёт отряд кавалерии.",
    "visit": "once",
    "icon": "Colosseum.webp",
    "arena": "around",
    "variants": [
      {
        "weight": 25,
        "guard": [["griffin", 11], ["griffin", 11], ["griffin", 11], ["griffin", 11], ["griffin", 11]],
        "rewards": [{"creatures": [["cavalry", 4]]}]
      },
      {
        "weight": 25,
        "guard": [["griffin", 19], ["griffin", 19], ["griffin", 19], ["griffin", 19], ["griffin", 19]],
        "rewards": [{"creatures": [["cavalry", 8]]}]
      },
      {
        "weight": 25,
        "guard": [
          ["griffin", 26],
          ["templegriffin", 26],
          ["griffin", 26],
          ["guardiangriffin", 26],
          ["griffin", 26]
        ],
        "rewards": [{"creatures": [["cavalry", 12]]}]
      },
      {
        "weight": 15,
        "guard": [
          ["templegriffin", 31],
          ["guardiangriffin", 31],
          ["griffin", 31],
          ["guardiangriffin", 31],
          ["templegriffin", 31]
        ],
        "rewards": [{"creatures": [["cavalry", 16]]}]
      }
    ]
  },
  {
    "id": "tombofvigilance",
    "ru": "Гробница неупокоенных",
    "en": "Tomb of Vigilance",
    "group": "battle",
    "text": "После победы над охраной даёт отряд зловещих рыцарей.",
    "visit": "once",
    "icon": "Tomb_of_Vigilance.webp",
    "arena": "around",
    "variants": [
      {
        "weight": 25,
        "guard": [
          ["undeadpet", 20],
          ["undeadpet", 20],
          ["undeadpet", 20],
          ["undeadpet", 20],
          ["undeadpet", 20],
          ["undeadpet", 20]
        ],
        "rewards": [{"creatures": [["dreadknight", 4]]}]
      },
      {
        "weight": 25,
        "guard": [
          ["undeadpet", 35],
          ["undeadpet", 35],
          ["undeadpet", 35],
          ["undeadpet", 35],
          ["undeadpet", 35],
          ["undeadpet", 35]
        ],
        "rewards": [{"creatures": [["dreadknight", 8]]}]
      },
      {
        "weight": 25,
        "guard": [
          ["undeadpet", 47],
          ["armoredhound", 47],
          ["undeadpet", 47],
          ["undeadpet", 47],
          ["barghest", 47],
          ["undeadpet", 47]
        ],
        "rewards": [{"creatures": [["dreadknight", 12]]}]
      },
      {
        "weight": 15,
        "guard": [
          ["barghest", 56],
          ["undeadpet", 56],
          ["armoredhound", 56],
          ["armoredhound", 56],
          ["undeadpet", 56],
          ["barghest", 56]
        ],
        "rewards": [{"creatures": [["dreadknight", 16]]}]
      }
    ]
  },
  {
    "id": "borealcall",
    "ru": "Борейский призыв",
    "en": "Boreal Call",
    "group": "battle",
    "text": "После победы над охраной даёт отряд посланников Бездны.",
    "visit": "once",
    "icon": "Boreal_Call.webp",
    "arena": "around",
    "variants": [
      {
        "weight": 25,
        "guard": [
          ["agashothrider", 15],
          ["agashothrider", 15],
          ["agashothrider", 15],
          ["agashothrider", 15],
          ["agashothrider", 15]
        ],
        "rewards": [{"creatures": [["abyssalenvoy", 1]]}]
      },
      {
        "weight": 25,
        "guard": [
          ["agashothrider", 26],
          ["agashothrider", 26],
          ["agashothrider", 26],
          ["agashothrider", 26],
          ["agashothrider", 26]
        ],
        "rewards": [{"creatures": [["abyssalenvoy", 2]]}]
      },
      {
        "weight": 25,
        "guard": [
          ["agashothrider", 35],
          ["agashothtamer", 35],
          ["agashothrider", 35],
          ["agashothmatha", 35],
          ["agashothrider", 35]
        ],
        "rewards": [{"creatures": [["abyssalenvoy", 3]]}]
      },
      {
        "weight": 15,
        "guard": [
          ["agashothmatha", 42],
          ["agashothtamer", 42],
          ["agashothrider", 42],
          ["agashothtamer", 42],
          ["agashothmatha", 42]
        ],
        "rewards": [{"creatures": [["abyssalenvoy", 4]]}]
      }
    ]
  },
  {
    "id": "carrionpile",
    "ru": "Гора мяса",
    "en": "Carrion Pile",
    "group": "battle",
    "text": "После победы над охраной даёт отряд чревней.",
    "visit": "once",
    "icon": "Carrion_Pile.webp",
    "arena": "around",
    "variants": [
      {
        "weight": 25,
        "guard": [["locust", 34], ["locust", 34], ["locust", 34], ["locust", 34], ["locust", 34]],
        "rewards": [{"creatures": [["waurms", 3]]}]
      },
      {
        "weight": 25,
        "guard": [["locust", 54], ["locust", 54], ["locust", 54], ["locust", 54], ["locust", 54]],
        "rewards": [{"creatures": [["waurms", 6]]}]
      },
      {
        "weight": 25,
        "guard": [
          ["locust", 70],
          ["harvesterlocust", 70],
          ["locust", 70],
          ["overgrownlocust", 70],
          ["locust", 70]
        ],
        "rewards": [{"creatures": [["waurms", 9]]}]
      },
      {
        "weight": 15,
        "guard": [
          ["overgrownlocust", 82],
          ["harvesterlocust", 82],
          ["locust", 82],
          ["harvesterlocust", 82],
          ["overgrownlocust", 82]
        ],
        "rewards": [{"creatures": [["waurms", 12]]}]
      }
    ]
  },
  {
    "id": "ritualpyre",
    "ru": "Ритуальный костёр",
    "en": "Ritual Pyre",
    "group": "battle",
    "text": "После победы над охраной даёт отряд фениксов.",
    "visit": "once",
    "icon": "Ritual_Pyre.webp",
    "arena": "around",
    "variants": [
      {
        "weight": 25,
        "guard": [["herbomancer", 6], ["herbomancer", 6], ["herbomancer", 6], ["herbomancer", 6]],
        "rewards": [{"creatures": [["phoenix", 1]]}]
      },
      {
        "weight": 25,
        "guard": [["herbomancer", 11], ["herbomancer", 11], ["herbomancer", 11], ["herbomancer", 11]],
        "rewards": [{"creatures": [["phoenix", 2]]}]
      },
      {
        "weight": 25,
        "guard": [["herbomancer", 15], ["sporemancer", 15], ["murmurmancer", 15], ["herbomancer", 15]],
        "rewards": [{"creatures": [["phoenix", 3]]}]
      },
      {
        "weight": 15,
        "guard": [["sporemancer", 18], ["murmurmancer", 18], ["murmurmancer", 18], ["sporemancer", 18]],
        "rewards": [{"creatures": [["phoenix", 4]]}]
      }
    ]
  },
  {
    "id": "pointofbalance",
    "ru": "Точка равновесия",
    "en": "Point of Balance",
    "group": "battle",
    "text": "После победы над охраной даёт отряд стражей баланса.",
    "visit": "once",
    "icon": "Point_of_Balance.webp",
    "arena": "around",
    "variants": [
      {
        "weight": 25,
        "guard": [["worldwatcher", 6], ["worldwatcher", 6], ["worldwatcher", 6], ["worldwatcher", 6]],
        "rewards": [{"creatures": [["sentinelofglory", 1]]}]
      },
      {
        "weight": 25,
        "guard": [["worldwatcher", 11], ["worldwatcher", 11], ["worldwatcher", 11], ["worldwatcher", 11]],
        "rewards": [{"creatures": [["sentinelofglory", 2]]}]
      },
      {
        "weight": 25,
        "guard": [["worldwatcher", 15], ["worldwatcher", 15], ["worldwatcher", 15], ["worldwatcher", 15]],
        "rewards": [{"creatures": [["sentinelofglory", 3]]}]
      },
      {
        "weight": 15,
        "guard": [["worldwatcher", 18], ["worldwatcher", 18], ["worldwatcher", 18], ["worldwatcher", 18]],
        "rewards": [{"creatures": [["sentinelofglory", 4]]}]
      }
    ]
  },
  {
    "id": "undergroundlabyrinth",
    "ru": "Подземный лабиринт",
    "en": "Underground Labyrinth",
    "group": "battle",
    "text": "После победы над охраной даёт отряд василисков. Охрана и василиски возобновляются каждую неделю.",
    "visit": "weekly",
    "icon": "Underground_Labyrinth.webp",
    "variants": [{"weight": 30, "guard": [["locust", 3]], "rewards": [{"creatures": [["waurms", 3]]}]}],
    "note": "В файлах игры награда — чревни, а не василиски, как сказано в описании."
  },
  {
    "id": "mirage",
    "ru": "Мираж",
    "en": "Mirage",
    "group": "battle",
    "text": "После победы героя над лучшей версией себя иллюзия рассеивается и награждает его Граалем. Он позволяет возводить в городах уникальные и чрезвычайно могущественные строения.",
    "visit": "once",
    "icon": "Mirage.webp",
    "gives": {"graal": 1}
  },
  {
    "id": "sawmill",
    "ru": "Лесопилка",
    "en": "Sawmill",
    "group": "income",
    "text": "Ежедневно приносит дерево: {good:2}.",
    "visit": "owned",
    "icon": "Sawmill.webp",
    "gives": {"wood": 2}
  },
  {
    "id": "oremine",
    "ru": "Рудная шахта",
    "en": "Ore Mine",
    "group": "income",
    "text": "Ежедневно приносит руду: {good:2}.",
    "visit": "owned",
    "icon": "Ore_Mine.webp",
    "gives": {"ore": 2}
  },
  {
    "id": "goldmine",
    "ru": "Золотая шахта",
    "en": "Gold Mine",
    "group": "income",
    "text": "Ежедневно приносит золото: {good:1000}.",
    "visit": "owned",
    "icon": "Gold_Mine.webp",
    "gives": {"gold": 1000}
  },
  {
    "id": "gemmound",
    "ru": "Рудник драгоценных камней",
    "en": "Gem Mound",
    "group": "income",
    "text": "Ежедневно приносит драгоценные камни: {good:1}.",
    "visit": "owned",
    "icon": "Gem_Mound.webp",
    "gives": {"gemstones": 1}
  },
  {
    "id": "crystalvein",
    "ru": "Жила кристаллов",
    "en": "Crystal Vein",
    "group": "income",
    "text": "Ежедневно приносит кристаллы: {good:1}.",
    "visit": "owned",
    "icon": "Crystal_Vein.webp",
    "gives": {"crystals": 1}
  },
  {
    "id": "mercuryfissure",
    "ru": "Ртутная расселина",
    "en": "Mercury Fissure",
    "group": "income",
    "text": "Ежедневно приносит ртуть: {good:1}.",
    "visit": "owned",
    "icon": "Mercury_Fissure.webp",
    "gives": {"mercury": 1}
  },
  {
    "id": "woodstorage",
    "ru": "Хранилище дерева",
    "en": "Wood Storage",
    "group": "income",
    "text": "Каждую неделю даёт дерево ({good:8–12}) первому герою, посетившему здание.",
    "visit": "weekly",
    "icon": "Wood_Storage.webp",
    "gives": {"wood": [8, 12]}
  },
  {
    "id": "orestorage",
    "ru": "Хранилище руды",
    "en": "Ore Storage",
    "group": "income",
    "text": "Каждую неделю даёт руду ({good:8–12}) первому герою, посетившему здание.",
    "visit": "weekly",
    "icon": "Ore_Storage.webp",
    "gives": {"ore": [8, 12]}
  },
  {
    "id": "goldstorage",
    "ru": "Хранилище золота",
    "en": "Gold Storage",
    "group": "income",
    "text": "Каждую неделю даёт золото ({good:3000–4000}) первому герою, посетившему здание.",
    "visit": "weekly",
    "icon": "Gold_Storage.webp",
    "gives": {"gold": [3000, 4000]}
  },
  {
    "id": "gemstorage",
    "ru": "Хранилище драгоценных камней",
    "en": "Gem Storage",
    "group": "income",
    "text": "Каждую неделю даёт драгоценные камни ({good:4–6}) первому герою, посетившему здание.",
    "visit": "weekly",
    "icon": "Gem_Storage.webp",
    "gives": {"gemstones": [4, 6]}
  },
  {
    "id": "crystalstorage",
    "ru": "Хранилище кристаллов",
    "en": "Crystal Storage",
    "group": "income",
    "text": "Каждую неделю даёт кристаллы ({good:4–6}) первому герою, посетившему здание.",
    "visit": "weekly",
    "icon": "Crystal_Storage.webp",
    "gives": {"crystals": [4, 6]}
  },
  {
    "id": "mercurystorage",
    "ru": "Хранилище ртути",
    "en": "Mercury Storage",
    "group": "income",
    "text": "Каждую неделю даёт ртуть ({good:4–6}) первому герою, посетившему здание.",
    "visit": "weekly",
    "icon": "Mercury_Storage.webp",
    "gives": {"mercury": [4, 6]}
  },
  {
    "id": "alchemicalduststorage",
    "ru": "Хранилище алхимической пыли",
    "en": "Alchemical Dust Storage",
    "group": "income",
    "text": "Каждую неделю даёт алхимическую пыль ({good:20–40}) первому герою, посетившему здание.",
    "visit": "weekly",
    "icon": "Alchemical_Dust_Storage.webp",
    "gives": {"dust": [20, 40]}
  },
  {
    "id": "magicgarden",
    "ru": "Волшебный сад",
    "en": "Magic Garden",
    "group": "income",
    "text": "Каждую неделю даёт золото или редкие ресурсы первому герою, посетившему здание.",
    "visit": "weekly",
    "icon": "Magic_Garden.webp",
    "variants": [
      {"weight": 300, "rewards": [{"resources": {"gold": [750, 1250]}}]},
      {"weight": 50, "rewards": [{"resources": {"gemstones": [2, 3]}}]},
      {"weight": 50, "rewards": [{"resources": {"crystals": [2, 3]}}]},
      {"weight": 50, "rewards": [{"resources": {"mercury": [2, 3]}}]}
    ]
  },
  {
    "id": "village",
    "ru": "Деревня",
    "en": "Village",
    "group": "income",
    "text": "Каждую неделю даёт обычный ресурс на выбор первому герою, посетившему здание.",
    "visit": "weekly",
    "icon": "Village.webp",
    "variants": [
      {
        "weight": 300,
        "rewards": [{"resources": {"wood": [6, 8]}}, {"resources": {"ore": [6, 8]}}]
      }
    ]
  },
  {
    "id": "gingerbreadhouse",
    "ru": "Пряничный домик",
    "en": "Gingerbread House",
    "group": "income",
    "text": "Каждую неделю даёт редкий ресурс на выбор первому герою, посетившему здание.",
    "visit": "weekly",
    "icon": "Gingerbread_House.webp",
    "variants": [
      {
        "weight": 300,
        "rewards": [
          {"resources": {"gemstones": [3, 5]}},
          {"resources": {"mercury": [3, 5]}},
          {"resources": {"crystals": [3, 5]}}
        ]
      }
    ]
  },
  {
    "id": "windmill",
    "ru": "Мельница",
    "en": "Windmill",
    "group": "income",
    "text": "Каждую неделю даёт немного случайных ресурсов первому герою, посетившему здание.",
    "visit": "weekly",
    "icon": "Windmill.webp",
    "variants": [
      {"weight": 300, "rewards": [{"resources": {"wood": [6, 8]}}]},
      {"weight": 300, "rewards": [{"resources": {"ore": [6, 8]}}]},
      {"weight": 200, "rewards": [{"resources": {"gemstones": [3, 4]}}]},
      {"weight": 200, "rewards": [{"resources": {"mercury": [3, 4]}}]},
      {"weight": 200, "rewards": [{"resources": {"crystals": [3, 4]}}]}
    ]
  },
  {
    "id": "insaraseye",
    "ru": "Око Инсары",
    "en": "Insara’s Eye",
    "group": "income",
    "text": "Увеличивает получаемую информацию о противниках. Ежедневно приносит владельцу {good:250} очков законов.",
    "visit": "owned",
    "icon": "Insaras_Eye.webp"
  },
  {
    "id": "stingingsword",
    "ru": "Меч разящий",
    "en": "Stinging Sword",
    "group": "hero",
    "text": "Навсегда даёт каждому посетившему герою {good:+1} к атаке.",
    "visit": "hero",
    "icon": "Stinging_Sword.webp"
  },
  {
    "id": "summitautomaton",
    "ru": "Автоматон Конклава",
    "en": "Summit Automaton",
    "group": "hero",
    "text": "Навсегда даёт каждому посетившему герою {good:+1} к защите.",
    "visit": "hero",
    "icon": "Summit_Automaton.webp"
  },
  {
    "id": "magicwheel",
    "ru": "Магическое колесо",
    "en": "Magic Wheel",
    "group": "hero",
    "text": "Навсегда даёт каждому посетившему герою {good:+1} к силе магии.",
    "visit": "hero",
    "icon": "Magic_Wheel.webp"
  },
  {
    "id": "knowledgegarden",
    "ru": "Сад знаний",
    "en": "Knowledge Garden",
    "group": "hero",
    "text": "Навсегда даёт каждому посетившему герою {good:+1} к знаниям.",
    "visit": "hero",
    "icon": "Knowledge_Garden.webp"
  },
  {
    "id": "livingmaze",
    "ru": "Живой лабиринт",
    "en": "Living Maze",
    "group": "hero",
    "text": "Навсегда даёт посетившему герою {good:+2} к характеристике на выбор.",
    "visit": "hero",
    "icon": "Living_Maze.webp"
  },
  {
    "id": "scalesofworth",
    "ru": "Весы достойных сердец",
    "en": "Scales of Worth",
    "group": "hero",
    "text": "Навсегда даёт каждому посетившему герою {good:+4} к характеристике на выбор.",
    "visit": "hero",
    "icon": "Scales_of_Worth.webp"
  },
  {
    "id": "pauperknightorder",
    "ru": "Орден бедствующих рыцарей",
    "en": "Pauper Knight Order",
    "group": "hero",
    "text": "Навсегда даёт посетившему герою {good:+2} к атаке или защите на выбор за 1000 золота.",
    "visit": "hero",
    "icon": "Pauper_Knight_Order.webp",
    "cost": {"gold": 1000}
  },
  {
    "id": "fourscholarsobservatory",
    "ru": "Обсерватория четырёх мудрецов",
    "en": "Four Scholars Observatory",
    "group": "hero",
    "text": "Навсегда даёт посетившему герою {good:+2} к силе магии или знаниям на выбор за 1000 золота.",
    "visit": "hero",
    "icon": "Four_Scholars_Observatory.webp",
    "cost": {"gold": 1000}
  },
  {
    "id": "mountainmonastery",
    "ru": "Монастырь в горах",
    "en": "Mountain Monastery",
    "group": "hero",
    "text": "Навсегда даёт посетившему герою {good:+2} к атаке, защите, силе магии и знаниям за 5000 золота.",
    "visit": "hero",
    "icon": "Mountain_Monastery.webp",
    "cost": {"gold": 5000}
  },
  {
    "id": "learningstone",
    "ru": "Камень знаний",
    "en": "Learning Stone",
    "group": "hero",
    "text": "Даёт каждому посетившему герою {good:1000} опыта.",
    "visit": "hero",
    "icon": "Learning_Stone.webp"
  },
  {
    "id": "lostlibrary",
    "ru": "Затерянная библиотека",
    "en": "Lost Library",
    "group": "hero",
    "text": "Даёт {good:6000–10000} опыта первому герою, посетившему здание.",
    "visit": "once",
    "icon": "Lost_Library.webp"
  },
  {
    "id": "treeofknowledge",
    "ru": "Древо познания",
    "en": "Tree of Knowledge",
    "group": "hero",
    "text": "Повышает уровень каждого посетившего героя.",
    "visit": "hero",
    "icon": "Tree_of_Knowledge.webp"
  },
  {
    "id": "wiseowl",
    "ru": "Мудрый сыч",
    "en": "Wise Owl",
    "group": "hero",
    "text": "Даёт каждому посетившему герою случайный навык. Если у него уже есть этот навык, его уровень повышается.",
    "visit": "hero",
    "icon": "Wise_Owl.webp",
    "skills": [
      "offense",
      "defense",
      "leadership",
      "luck",
      "economy",
      "logistics",
      "insight",
      "sorcery",
      "daylightmagic",
      "nightshademagic",
      "arcanemagic",
      "primalmagic",
      "battlemagic",
      "resistance",
      "diplomacy",
      "wisdom",
      "scouting",
      "battlecraft",
      "summonavatar",
      "tactics",
      "recruitment"
    ]
  },
  {
    "id": "travellingcircus",
    "ru": "Странствующий цирк",
    "en": "Travelling Circus",
    "group": "hero",
    "text": "Позволяет посетившему герою повысить уровень случайного навыка.",
    "visit": "hero",
    "icon": "Travelling_Circus.webp"
  },
  {
    "id": "university",
    "ru": "Университет",
    "en": "University",
    "group": "hero",
    "text": "Позволяет посетившему герою выучить до 4 случайных навыков за 2500 золота каждый.",
    "visit": "always",
    "icon": "University.webp",
    "cost": {"gold": 2500},
    "costPer": "skill"
  },
  {
    "id": "infernalcirque",
    "ru": "Зловещий театр",
    "en": "Infernal Cirque",
    "group": "hero",
    "text": "Позволяет посетившему герою выучить до 1 случайных навыков экспертного уровня или повысить их уровень.",
    "visit": "always",
    "icon": "Infernal_Cirque.webp",
    "cost": {"gold": 5000},
    "costPer": "skill",
    "note": "По файлам игры театр предлагает четыре навыка, как «Университет»: «до 1» в описании, похоже, ошибка."
  },
  {
    "id": "daylightshrine",
    "ru": "Алтарь дня",
    "en": "Daylight Shrine",
    "group": "magic",
    "text": "Позволяет посетившему герою выучить 1 из 3 случайных заклинаний дня на выбор.",
    "visit": "hero",
    "icon": "Daylight_Shrine.webp",
    "spellRanks": [[[1, 60], [2, 40]], [[2, 60], [3, 30], [4, 10]], [[3, 60], [4, 30], [5, 10]]]
  },
  {
    "id": "nightshadeshrine",
    "ru": "Алтарь ночи",
    "en": "Nightshade Shrine",
    "group": "magic",
    "text": "Позволяет посетившему герою выучить 1 из 3 случайных заклинаний ночи на выбор.",
    "visit": "hero",
    "icon": "Nightshade_Shrine.webp",
    "spellRanks": [[[1, 60], [2, 40]], [[2, 60], [3, 30], [4, 10]], [[3, 60], [4, 30], [5, 10]]]
  },
  {
    "id": "arcaneshrine",
    "ru": "Арканный алтарь",
    "en": "Arcane Shrine",
    "group": "magic",
    "text": "Позволяет посетившему герою выучить 1 из 3 случайных арканных заклинаний на выбор.",
    "visit": "hero",
    "icon": "Arcane_Shrine.webp",
    "spellRanks": [[[1, 60], [2, 40]], [[2, 60], [3, 30], [4, 10]], [[3, 60], [4, 30], [5, 10]]]
  },
  {
    "id": "primalshrine",
    "ru": "Первородный алтарь",
    "en": "Primal Shrine",
    "group": "magic",
    "text": "Позволяет посетившему герою выучить 1 из 3 случайных первородных заклинаний на выбор.",
    "visit": "hero",
    "icon": "Primal_Shrine.webp",
    "spellRanks": [[[1, 60], [2, 40]], [[2, 60], [3, 30], [4, 10]], [[3, 60], [4, 30], [5, 10]]]
  },
  {
    "id": "altarofinsight",
    "ru": "Алтарь озарения",
    "en": "Altar of Insight",
    "group": "magic",
    "text": "Даёт озарения первому посетившему герою: {good:1}. Их, как обычно, можно использовать для изучения или улучшения походных заклинаний.",
    "visit": "once",
    "icon": "Altar_of_Insight.webp"
  },
  {
    "id": "celestialspire",
    "ru": "Шпиль небесный",
    "en": "Celestial Spire",
    "group": "magic",
    "text": "Позволяет изучить все доступные заклинания содержащиеся в магической обсерватории.",
    "visit": "always",
    "icon": "Celestial_Spire.webp",
    "cost": {"gold": 2500}
  },
  {
    "id": "endlessscrollofgold",
    "ru": "Бесконечный золотой свиток",
    "en": "Endless Scroll of Gold",
    "group": "magic",
    "text": "Находясь под контролем игрока, повышает уровень всех его заклинаний дня в магической обсерватории.",
    "visit": "owned",
    "icon": "Endless_Scroll_of_Gold.webp"
  },
  {
    "id": "endlessscrollofsilver",
    "ru": "Бесконечный серебряный свиток",
    "en": "Endless Scroll of Silver",
    "group": "magic",
    "text": "Находясь под контролем игрока, повышает уровень всех его заклинаний ночи в магической обсерватории.",
    "visit": "owned",
    "icon": "Endless_Scroll_of_Silver.webp"
  },
  {
    "id": "endlessscrollofplatinum",
    "ru": "Бесконечный платиновый свиток",
    "en": "Endless Scroll of Platinum",
    "group": "magic",
    "text": "Находясь под контролем игрока, повышает уровень всех его арканных заклинаний в магической обсерватории.",
    "visit": "owned",
    "icon": "Endless_Scroll_of_Platinum.webp"
  },
  {
    "id": "endlessscrollofbronze",
    "ru": "Бесконечный бронзовый свиток",
    "en": "Endless Scroll of Bronze",
    "group": "magic",
    "text": "Находясь под контролем игрока, повышает уровень всех его первородных заклинаний в магической обсерватории.",
    "visit": "owned",
    "icon": "Endless_Scroll_of_Bronze.webp"
  },
  {
    "id": "well",
    "ru": "Колодец",
    "en": "Well",
    "group": "magic",
    "text": "Полностью восстанавливает ману каждого посетившего героя.",
    "visit": "always",
    "icon": "Well.webp"
  },
  {
    "id": "dragonstep",
    "ru": "След дракона",
    "en": "Dragon Step",
    "group": "magic",
    "text": "Раз в неделю полностью восстанавливает и удваивает текущий запас маны каждого посетившего героя.",
    "visit": "heroWeekly",
    "icon": "Dragon_Step.webp"
  },
  {
    "id": "quixsaltar",
    "ru": "Алтарь Кииха",
    "en": "Quix’s Altar",
    "group": "bonus",
    "text": "Даёт каждому посетившему герою {good:+3} к боевому духу до конца недели.",
    "visit": "heroWeekly",
    "icon": "Quixs_Altar.webp"
  },
  {
    "id": "beerfountain",
    "ru": "Пивной фонтанчик",
    "en": "Beer Fountain",
    "group": "bonus",
    "text": "Даёт каждому посетившему герою {good:+3} к удаче до конца недели.",
    "visit": "heroDaily",
    "icon": "Beer_Fountain.webp"
  },
  {
    "id": "pileofbooks",
    "ru": "Груда книг",
    "en": "Pile of Books",
    "group": "bonus",
    "text": "Повышает опыт, получаемый каждым посетившим героем, на {good:25%} до конца недели.",
    "visit": "heroWeekly",
    "icon": "Pile_of_Books.webp"
  },
  {
    "id": "whisperingstones",
    "ru": "Шепчущие камни",
    "en": "Whispering Stones",
    "group": "bonus",
    "text": "Даёт каждому посетившему герою {good:+50%} к максимальной мане до конца недели.",
    "visit": "heroWeekly",
    "icon": "Whispering_Stones.webp"
  },
  {
    "id": "stables",
    "ru": "Конюшни",
    "en": "Stables",
    "group": "bonus",
    "text": "Восстанавливает {good:20%} очков движения посетившего героя и даёт {good:+20%} к их запасу до конца недели.",
    "visit": "heroWeekly",
    "icon": "Stables.webp"
  },
  {
    "id": "explorerscamp",
    "ru": "Лагерь охотника",
    "en": "Explorer’s Camp",
    "group": "bonus",
    "text": "Восстанавливает {good:50%} очков движения посетившего героя и {good:50%} от его максимальной маны.",
    "visit": "heroDaily",
    "icon": "Explorers_Camp.webp"
  },
  {
    "id": "fountain",
    "ru": "Фонтан",
    "en": "Fountain",
    "group": "bonus",
    "text": "Даёт {good:+40} очков движения на этот день.",
    "visit": "heroDaily",
    "icon": "Fountain.webp"
  },
  {
    "id": "tearoftruth",
    "ru": "Слеза истины",
    "en": "Tear of Truth",
    "group": "bonus",
    "text": "Раз в неделю полностью восстанавливает очки движения каждого посетившего героя.",
    "visit": "heroWeekly",
    "icon": "Tear_of_Truth.webp"
  },
  {
    "id": "forgottenremains",
    "ru": "Брошенные останки",
    "en": "Forgotten Remains",
    "group": "find",
    "text": "Один раз за игру даёт небольшую случайную награду.",
    "visit": "once",
    "icon": "Forgotten_Remains.webp",
    "variants": [
      {"weight": 600, "rewards": [{"resources": {"gold": [500, 1000]}}]},
      {"weight": 50, "rewards": [{"artifacts": [1]}]},
      {"weight": 10, "rewards": [{"artifacts": [2]}]}
    ]
  },
  {
    "id": "abandonedcart",
    "ru": "Забытая телега",
    "en": "Abandoned Cart",
    "group": "find",
    "text": "Один раз за игру даёт небольшую случайную награду.",
    "visit": "once",
    "icon": "Abandoned_Cart.webp",
    "variants": [
      {"weight": 900, "rewards": [{"resources": {"wood": [3, 5], "ore": [3, 5]}}]},
      {"weight": 100, "rewards": [{"artifacts": [1]}]}
    ]
  },
  {
    "id": "goblincache",
    "ru": "Гоблинский схрон",
    "en": "Goblin Cache",
    "group": "find",
    "text": "Один раз за игру даёт небольшую случайную награду.",
    "visit": "once",
    "icon": "Goblin_Cache.webp",
    "variants": [
      {"weight": 300, "rewards": [{"resources": {"gold": [500, 1500], "wood": 2, "ore": 2}}]},
      {
        "weight": 300,
        "rewards": [{"resources": {"gold": [500, 1500], "gemstones": 1, "mercury": 1, "crystals": 1}}]
      },
      {
        "weight": 100,
        "rewards": [{"resources": {"wood": 1, "ore": 1, "gemstones": 1, "mercury": 1, "crystals": 1}}]
      },
      {
        "weight": 200,
        "rewards": [
          {
            "resources": {
              "gold": [500, 1000],
              "wood": 1,
              "ore": 1,
              "gemstones": 1,
              "mercury": 1,
              "crystals": 1
            }
          }
        ]
      },
      {"weight": 25, "rewards": [{"artifacts": [2]}]}
    ]
  },
  {
    "id": "crownest",
    "ru": "Воронье гнездо",
    "en": "Crow Nest",
    "group": "find",
    "text": "Один раз за игру даёт небольшую случайную награду.",
    "visit": "once",
    "icon": "Crow_Nest.webp",
    "variants": [
      {"weight": 300, "rewards": [{"resources": {"gemstones": [4, 6]}}]},
      {"weight": 300, "rewards": [{"resources": {"mercury": [4, 6]}}]},
      {"weight": 300, "rewards": [{"resources": {"crystals": [4, 6]}}]},
      {
        "weight": 2700,
        "rewards": [{"resources": {"gemstones": [2, 4], "mercury": [2, 4], "crystals": [2, 4]}}]
      },
      {"weight": 1000, "rewards": [{"artifacts": [1]}]},
      {"weight": 250, "rewards": [{"artifacts": [2]}]}
    ]
  },
  {
    "id": "themontyhall",
    "ru": "Монти-Холл",
    "en": "The Monty Hall",
    "group": "find",
    "text": "Один раз за игру предлагает выбрать 1 из 3 случайных артефактов.",
    "visit": "once",
    "icon": "The_Monty_Hall.webp",
    "variants": [
      {"weight": 40, "rewards": [{"artifacts": [1]}, {"artifacts": [1]}, {"artifacts": [1]}]},
      {"weight": 30, "rewards": [{"artifacts": [2]}, {"artifacts": [2]}, {"artifacts": [2]}]},
      {"weight": 20, "rewards": [{"artifacts": [3]}, {"artifacts": [3]}, {"artifacts": [3]}]},
      {"weight": 10, "rewards": [{"artifacts": [4]}, {"artifacts": [4]}, {"artifacts": [4]}]}
    ]
  },
  {
    "id": "tombofanamelesshero",
    "ru": "Могила безымянного героя",
    "en": "Tomb of a Nameless Hero",
    "group": "find",
    "text": "Один раз за игру даёт случайный артефакт. Расхитителя настигает проклятие.",
    "visit": "once",
    "icon": "Tomb_of_a_Nameless_Hero.webp",
    "variants": [
      {
        "weight": 450,
        "rewards": [
          {
            "artifacts": [1],
            "curses": [
              "{bad:–1} к атаке и защите.",
              "{bad:–1} к силе магии и знаниям.",
              "{bad:–1} к боевому духу героя.",
              "{bad:–1} к удаче героя."
            ]
          }
        ]
      },
      {
        "weight": 350,
        "rewards": [
          {
            "artifacts": [2],
            "curses": [
              "{bad:–1} к атаке, защите, силе магии и знаниям.",
              "{bad:–5%} к мане, восстанавливаемой в начале дня.",
              "{bad:–1} к радиусу обзора.",
              "{bad:–1} к боевому духу и удаче героя.",
              "{bad:–2} к атаке и защите.",
              "{bad:–2} к силе магии и знаниям."
            ]
          }
        ]
      },
      {
        "weight": 250,
        "rewards": [
          {
            "artifacts": [3],
            "curses": [
              "{bad:–3} к атаке и защите.",
              "{bad:–3} к силе магии и знаниям.",
              "{bad:–2} к радиусу обзора.",
              "{bad:–5%} к очкам движения.",
              "{bad:–2} к боевому духу и удаче.",
              "{bad:–10%} к мане, восстанавливаемой в начале дня.",
              "{bad:–1} к уровню всех заклинаний героя."
            ]
          }
        ]
      },
      {
        "weight": 150,
        "rewards": [
          {
            "artifacts": [4],
            "curses": [
              "{bad:–4} к атаке и защите.",
              "{bad:–4} к силе магии и знаниям.",
              "{bad:–2} к атаке, защите, силе магии и знаниям.",
              "{bad:–3} к радиусу обзора.",
              "{bad:–10%} к очкам движения.",
              "{bad:–3} к боевому духу и удаче.",
              "{bad:–20%} к мане, восстанавливаемой в начале дня.",
              "{bad:–2} к уровню всех заклинаний героя."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "pandorasbox",
    "ru": "Ящик Пандоры",
    "en": "Pandora’s Box",
    "group": "find",
    "text": "Даёт случайную, но ценную награду.",
    "visit": "once",
    "icon": "Pandoras_Box.webp",
    "variants": [
      {
        "weight": 120,
        "rewards": [
          {"text": "5 000–20 000 опыта герою"},
          {"text": "2 000–8 000 очков законов"},
          {"text": "2 000–8 000 очков астрологии"}
        ]
      },
      {"weight": 84, "rewards": [{"text": "отряд существ случайного ранга, I–VII"}]},
      {
        "weight": 60,
        "rewards": [
          {"resources": {"gold": [5000, 20000]}},
          {
            "resources": {
              "wood": [3, 12],
              "ore": [3, 12],
              "gemstones": [3, 12],
              "crystals": [3, 12],
              "mercury": [3, 12]
            }
          },
          {"resources": {"dust": [40, 160]}}
        ]
      },
      {
        "weight": 40,
        "rewards": [
          {"text": "все заклинания одного ранга (I–V) одной школы, школа на выбор"},
          {"text": "прибавка к запасу маны"}
        ]
      },
      {
        "weight": 20,
        "rewards": [{"text": "+4–6 к одной характеристике"}, {"text": "по +2–3 к двум характеристикам"}]
      }
    ]
  },
  {
    "id": "herocage",
    "ru": "Клетка с героем",
    "en": "Hero Cage",
    "group": "find",
    "text": "Отоприте её, чтобы получить дружественного героя.",
    "visit": "once",
    "icon": "Hero_Cage.webp",
    "variants": [
      {"weight": 60, "rewards": [{"text": "герой 1-го уровня"}]},
      {"weight": 50, "rewards": [{"text": "герой 5-го уровня"}]},
      {"weight": 40, "rewards": [{"text": "герой 10-го уровня"}]},
      {"weight": 30, "rewards": [{"text": "герой 15-го уровня"}]},
      {"weight": 20, "rewards": [{"text": "герой 20-го уровня"}]},
      {"weight": 10, "rewards": [{"text": "герой 25-го уровня"}]}
    ],
    "note": "Герой приходит со стартовой армией. Нужно свободное место в списке героев."
  },
  {
    "id": "garrison",
    "ru": "Гарнизон",
    "en": "Garrison",
    "group": "dwelling",
    "text": "Позволяет нанимать мечников и повышает их еженедельный прирост на {good:4}.",
    "visit": "owned",
    "icon": "Garrison.webp",
    "dwelling": {"creature": "swordsman", "weekly": 18, "growth": 4, "guard": []}
  },
  {
    "id": "mews",
    "ru": "Ястребятня",
    "en": "Mews",
    "group": "dwelling",
    "text": "Позволяет нанимать арбалетчиков и повышает их еженедельный прирост на {good:3}.",
    "visit": "owned",
    "icon": "Mews.webp",
    "dwelling": {"creature": "crossbowman", "weekly": 14, "growth": 3, "guard": []}
  },
  {
    "id": "griffinrookery",
    "ru": "Питомник грифонов",
    "en": "Griffin Rookery",
    "group": "dwelling",
    "text": "Позволяет нанимать грифонов и повышает их еженедельный прирост на {good:2}.",
    "visit": "owned",
    "icon": "Griffin_Rookery.webp",
    "dwelling": {"creature": "griffin", "weekly": 7, "growth": 2, "guard": []}
  },
  {
    "id": "sundropchapel",
    "ru": "Часовня рассвета",
    "en": "Sundrop Chapel",
    "group": "dwelling",
    "text": "Позволяет нанимать жриц Солнца и повышает их еженедельный прирост на {good:2}.",
    "visit": "owned",
    "icon": "Sundrop_Chapel.webp",
    "dwelling": {
      "creature": "lightweaver",
      "weekly": 6,
      "growth": 2,
      "guard": [["lightweaver", 12], ["lightweaver", 12]]
    }
  },
  {
    "id": "hippodrome",
    "ru": "Ипподром",
    "en": "Hippodrome",
    "group": "dwelling",
    "text": "Позволяет нанимать кавалерию и повышает её еженедельный прирост на {good:1}.",
    "visit": "owned",
    "icon": "Hippodrome.webp",
    "dwelling": {"creature": "cavalry", "weekly": 3, "growth": 1, "guard": [["cavalry", 6], ["cavalry", 6]]}
  },
  {
    "id": "thresholdbasilica",
    "ru": "Базилика Предела",
    "en": "Threshold Basilica",
    "group": "dwelling",
    "text": "Позволяет нанимать инквизиторов и повышает их еженедельный прирост на {good:1}.",
    "visit": "owned",
    "icon": "Threshold_Basilica.webp",
    "dwelling": {
      "creature": "inquisitor",
      "weekly": 2,
      "growth": 1,
      "guard": [["inquisitor", 4], ["inquisitor", 4]]
    }
  },
  {
    "id": "radiantforge",
    "ru": "Лучезарная кузница",
    "en": "Radiant Forge",
    "group": "dwelling",
    "text": "Позволяет нанимать ангелов и повышает их еженедельный прирост на {good:1}.",
    "visit": "owned",
    "icon": "Radiant_Forge.webp",
    "dwelling": {"creature": "angel", "weekly": 1, "growth": 1, "guard": [["angel", 2], ["angel", 2]]}
  },
  {
    "id": "cryptsandgraves",
    "ru": "Могилы и склепы",
    "en": "Crypts and Graves",
    "group": "dwelling",
    "text": "Позволяет нанимать скелетов и повышает их еженедельный прирост на {good:4}.",
    "visit": "owned",
    "icon": "Crypts_and_Graves.webp",
    "dwelling": {"creature": "skeleton", "weekly": 30, "growth": 4, "guard": []}
  },
  {
    "id": "quietpavilion",
    "ru": "Тихая беседка",
    "en": "Quiet Pavilion",
    "group": "dwelling",
    "text": "Позволяет нанимать призраков и повышает их еженедельный прирост на {good:3}.",
    "visit": "owned",
    "icon": "Quiet_Pavilion.webp",
    "dwelling": {"creature": "wight", "weekly": 18, "growth": 3, "guard": []}
  },
  {
    "id": "kennel",
    "ru": "Псарня",
    "en": "Kennel",
    "group": "dwelling",
    "text": "Позволяет нанимать оживших питомцев и повышает их еженедельный прирост на {good:2}.",
    "visit": "owned",
    "icon": "Kennel.webp",
    "dwelling": {"creature": "undeadpet", "weekly": 13, "growth": 2, "guard": []}
  },
  {
    "id": "boneexchange",
    "ru": "Биржа костей",
    "en": "Bone Exchange",
    "group": "dwelling",
    "text": "Позволяет нанимать гробокопателей и повышает их еженедельный прирост на {good:2}.",
    "visit": "owned",
    "icon": "Bone_Exchange.webp",
    "dwelling": {
      "creature": "graverobber",
      "weekly": 9,
      "growth": 2,
      "guard": [["graverobber", 20], ["graverobber", 20]]
    }
  },
  {
    "id": "timelessmansion",
    "ru": "Дом безвременья",
    "en": "Timeless Mansion",
    "group": "dwelling",
    "text": "Позволяет нанимать личей и повышает их еженедельный прирост на {good:1}.",
    "visit": "owned",
    "icon": "Timeless_Mansion.webp",
    "dwelling": {"creature": "lich", "weekly": 5, "growth": 1, "guard": [["lich", 10], ["lich", 10]]}
  },
  {
    "id": "tombofwarriors",
    "ru": "Гробница воинов",
    "en": "Tomb of Warriors",
    "group": "dwelling",
    "text": "Позволяет нанимать зловещих рыцарей и повышает их еженедельный прирост на {good:1}.",
    "visit": "owned",
    "icon": "Tomb_of_Warriors.webp",
    "dwelling": {
      "creature": "dreadknight",
      "weekly": 3,
      "growth": 1,
      "guard": [["dreadknight", 6], ["dreadknight", 6]]
    }
  },
  {
    "id": "chateauoffeasts",
    "ru": "Замок пиршеств",
    "en": "Chateau of Feasts",
    "group": "dwelling",
    "text": "Позволяет нанимать вампиров и повышает их еженедельный прирост на {good:1}.",
    "visit": "owned",
    "icon": "Chateau_of_Feasts.webp",
    "dwelling": {"creature": "vampire", "weekly": 2, "growth": 1, "guard": [["vampire", 4], ["vampire", 4]]}
  },
  {
    "id": "faunhuts",
    "ru": "Домики фавнов",
    "en": "Faun Huts",
    "group": "dwelling",
    "text": "Позволяет нанимать фавнов и повышает их еженедельный прирост на {good:4}.",
    "visit": "owned",
    "icon": "Faun_Huts.webp",
    "dwelling": {"creature": "faun", "weekly": 14, "growth": 4, "guard": []}
  },
  {
    "id": "hoppatch",
    "ru": "Полянка хмеля",
    "en": "Hop Patch",
    "group": "dwelling",
    "text": "Позволяет нанимать хмельков и повышает их еженедельный прирост на {good:3}.",
    "visit": "owned",
    "icon": "Hop_Patch.webp",
    "dwelling": {"creature": "hoplet", "weekly": 10, "growth": 3, "guard": []}
  },
  {
    "id": "menhircircle",
    "ru": "Менгир",
    "en": "Menhir Circle",
    "group": "dwelling",
    "text": "Позволяет нанимать корневых ириадов и повышает их еженедельный прирост на {good:2}.",
    "visit": "owned",
    "icon": "Menhir_Circle.webp",
    "dwelling": {"creature": "vineiriyad", "weekly": 6, "growth": 2, "guard": []}
  },
  {
    "id": "bloomingpond",
    "ru": "Цветущий пруд",
    "en": "Blooming Pond",
    "group": "dwelling",
    "text": "Позволяет нанимать наяд и повышает их еженедельный прирост на {good:2}.",
    "visit": "owned",
    "icon": "Blooming_Pond.webp",
    "dwelling": {"creature": "naiad", "weekly": 4, "growth": 2, "guard": [["naiad", 8], ["naiad", 8]]}
  },
  {
    "id": "shroomwoodshack",
    "ru": "Грибная хижина",
    "en": "Shroomwood Shack",
    "group": "dwelling",
    "text": "Позволяет нанимать заклинателей трав и повышает их еженедельный прирост на {good:1}.",
    "visit": "owned",
    "icon": "Shroomwood_Shack.webp",
    "dwelling": {
      "creature": "herbomancer",
      "weekly": 3,
      "growth": 1,
      "guard": [["herbomancer", 6], ["herbomancer", 6]]
    }
  },
  {
    "id": "thunderlair",
    "ru": "Логово бурь",
    "en": "Thunder Lair",
    "group": "dwelling",
    "text": "Позволяет нанимать киринов и повышает их еженедельный прирост на {good:1}.",
    "visit": "owned",
    "icon": "Thunder_Lair.webp",
    "dwelling": {"creature": "qilin", "weekly": 2, "growth": 1, "guard": [["qilin", 4], ["qilin", 4]]}
  },
  {
    "id": "pyre",
    "ru": "Костровище",
    "en": "Pyre",
    "group": "dwelling",
    "text": "Позволяет нанимать фениксов и повышает их еженедельный прирост на {good:1}.",
    "visit": "owned",
    "icon": "Pyre.webp",
    "dwelling": {"creature": "phoenix", "weekly": 1, "growth": 1, "guard": [["phoenix", 2], ["phoenix", 2]]}
  },
  {
    "id": "neglectedhousing",
    "ru": "Покинутое обиталище",
    "en": "Neglected Housing",
    "group": "dwelling",
    "text": "Позволяет нанимать паразитов и повышает их еженедельный прирост на {good:4}.",
    "visit": "owned",
    "icon": "Neglected_Housing.webp",
    "dwelling": {"creature": "parasite", "weekly": 22, "growth": 4, "guard": []}
  },
  {
    "id": "carrionlair",
    "ru": "Логово падальщиков",
    "en": "Carrion Lair",
    "group": "dwelling",
    "text": "Позволяет нанимать саранчу и повышает её еженедельный прирост на {good:3}.",
    "visit": "owned",
    "icon": "Carrion_Lair.webp",
    "dwelling": {"creature": "locust", "weekly": 14, "growth": 3, "guard": []}
  },
  {
    "id": "papernest",
    "ru": "Бумажное гнездо",
    "en": "Paper Nest",
    "group": "dwelling",
    "text": "Позволяет нанимать шершней и повышает их еженедельный прирост на {good:2}.",
    "visit": "owned",
    "icon": "Paper_Nest.webp",
    "dwelling": {"creature": "hornet", "weekly": 7, "growth": 2, "guard": []}
  },
  {
    "id": "chitinousziggurat",
    "ru": "Хитиновый зиккурат",
    "en": "Chitinous Ziggurat",
    "group": "dwelling",
    "text": "Позволяет нанимать скорпионов и повышает их еженедельный прирост на {good:2}.",
    "visit": "owned",
    "icon": "Chitinous_Ziggurat.webp",
    "dwelling": {
      "creature": "scorpion",
      "weekly": 5,
      "growth": 2,
      "guard": [["scorpion", 12], ["scorpion", 12]]
    }
  },
  {
    "id": "apex",
    "ru": "Пик",
    "en": "Apex",
    "group": "dwelling",
    "text": "Позволяет нанимать разорителей и повышает их еженедельный прирост на {good:1}.",
    "visit": "owned",
    "icon": "Apex.webp",
    "dwelling": {"creature": "reaver", "weekly": 3, "growth": 1, "guard": [["reaver", 6], ["reaver", 6]]}
  },
  {
    "id": "burningsoulburrows",
    "ru": "Норы горящих душ",
    "en": "Burning Soul Burrows",
    "group": "dwelling",
    "text": "Позволяет нанимать чревней и повышает их еженедельный прирост на {good:1}.",
    "visit": "owned",
    "icon": "Burning_Soul_Burrows.webp",
    "dwelling": {"creature": "waurms", "weekly": 2, "growth": 1, "guard": [["waurms", 4], ["waurms", 4]]}
  },
  {
    "id": "toweroflove",
    "ru": "Башня любви",
    "en": "Tower of Love",
    "group": "dwelling",
    "text": "Позволяет нанимать королев роя и повышает их еженедельный прирост на {good:1}.",
    "visit": "owned",
    "icon": "Tower_of_Love.webp",
    "dwelling": {
      "creature": "hivequeen",
      "weekly": 1,
      "growth": 1,
      "guard": [["hivequeen", 2], ["hivequeen", 2]]
    }
  },
  {
    "id": "lessersummoningrite",
    "ru": "Малый портал призыва",
    "en": "Lesser Summoning Rite",
    "group": "dwelling",
    "text": "Позволяет нанимать ра’шотхов и повышает их еженедельный прирост на {good:4}.",
    "visit": "owned",
    "icon": "Lesser_Summoning_Rite.webp",
    "dwelling": {"creature": "rashoth", "weekly": 20, "growth": 4, "guard": []}
  },
  {
    "id": "cultistspire",
    "ru": "Шпиль культистов",
    "en": "Cultist Spire",
    "group": "dwelling",
    "text": "Позволяет нанимать культистов и повышает их еженедельный прирост на {good:3}.",
    "visit": "owned",
    "icon": "Cultist_Spire.webp",
    "dwelling": {"creature": "cultist", "weekly": 12, "growth": 3, "guard": []}
  },
  {
    "id": "agashothstables",
    "ru": "Загон ага’шотхов",
    "en": "Aga’Shoth Stables",
    "group": "dwelling",
    "text": "Позволяет нанимать наездников на ага’шотхах и повышает их еженедельный прирост на {good:2}.",
    "visit": "owned",
    "icon": "AgaShoth_Stables.webp",
    "dwelling": {"creature": "agashothrider", "weekly": 8, "growth": 2, "guard": []}
  },
  {
    "id": "disturbingsummoningrite",
    "ru": "Портал призыва",
    "en": "Disturbing Summoning Rite",
    "group": "dwelling",
    "text": "Позволяет нанимать великих шотхов и повышает их еженедельный прирост на {good:2}.",
    "visit": "owned",
    "icon": "Disturbing_Summoning_Rite.webp",
    "dwelling": {
      "creature": "grandshoth",
      "weekly": 4,
      "growth": 2,
      "guard": [["grandshoth", 8], ["grandshoth", 8]]
    }
  },
  {
    "id": "houseofchains",
    "ru": "Дом цепей",
    "en": "House of Chains",
    "group": "dwelling",
    "text": "Позволяет нанимать конкубин и повышает их еженедельный прирост на {good:1}.",
    "visit": "owned",
    "icon": "House_of_Chains.webp",
    "dwelling": {
      "creature": "concubus",
      "weekly": 3,
      "growth": 1,
      "guard": [["concubus", 6], ["concubus", 6]]
    }
  },
  {
    "id": "bloatedmansion",
    "ru": "Вздутый особняк",
    "en": "Bloated Mansion",
    "group": "dwelling",
    "text": "Позволяет нанимать арбитров и повышает их еженедельный прирост на {good:1}.",
    "visit": "owned",
    "icon": "Bloated_Mansion.webp",
    "dwelling": {
      "creature": "arbitrator",
      "weekly": 2,
      "growth": 1,
      "guard": [["arbitrator", 4], ["arbitrator", 4]]
    }
  },
  {
    "id": "eeriesummoningrite",
    "ru": "Великий портал призыва",
    "en": "Eerie Summoning Rite",
    "group": "dwelling",
    "text": "Позволяет нанимать посланников Бездны и повышает их еженедельный прирост на {good:1}.",
    "visit": "owned",
    "icon": "Eerie_Summoning_Rite.webp",
    "dwelling": {
      "creature": "abyssalenvoy",
      "weekly": 1,
      "growth": 1,
      "guard": [["abyssalenvoy", 2], ["abyssalenvoy", 2]]
    }
  },
  {
    "id": "warren",
    "ru": "Норы",
    "en": "Warren",
    "group": "dwelling",
    "text": "Позволяет нанимать троглодитов и повышает их еженедельный прирост на {good:4}.",
    "visit": "owned",
    "icon": "Warren.webp",
    "dwelling": {"creature": "troglodyte", "weekly": 27, "growth": 4, "guard": []}
  },
  {
    "id": "safehouse",
    "ru": "Укрытие",
    "en": "Safe House",
    "group": "dwelling",
    "text": "Позволяет нанимать лазутчиков и повышает их еженедельный прирост на {good:3}.",
    "visit": "owned",
    "icon": "Safe_House.webp",
    "dwelling": {"creature": "infiltrator", "weekly": 13, "growth": 3, "guard": []}
  },
  {
    "id": "amphitheater",
    "ru": "Амфитеатр",
    "en": "Amphitheater",
    "group": "dwelling",
    "text": "Позволяет нанимать ониксовых танцовщиц и повышает их еженедельный прирост на {good:2}.",
    "visit": "owned",
    "icon": "Amphitheater.webp",
    "dwelling": {"creature": "onyxdancer", "weekly": 7, "growth": 2, "guard": []}
  },
  {
    "id": "labyrinth",
    "ru": "Лабиринт",
    "en": "Labyrinth",
    "group": "dwelling",
    "text": "Позволяет нанимать минотавров и повышает их еженедельный прирост на {good:2}.",
    "visit": "owned",
    "icon": "Labyrinth.webp",
    "dwelling": {
      "creature": "minotaur",
      "weekly": 5,
      "growth": 2,
      "guard": [["minotaur", 10], ["minotaur", 10]]
    }
  },
  {
    "id": "stilledvoices",
    "ru": "Храм безмолвия",
    "en": "Stilled Voices",
    "group": "dwelling",
    "text": "Позволяет нанимать медуз и повышает их еженедельный прирост на {good:1}.",
    "visit": "owned",
    "icon": "Stilled_Voices.webp",
    "dwelling": {"creature": "medusa", "weekly": 3, "growth": 1, "guard": [["medusa", 6], ["medusa", 6]]}
  },
  {
    "id": "chthonichome",
    "ru": "Хтонический дом",
    "en": "Chthonic Home",
    "group": "dwelling",
    "text": "Позволяет нанимать гидр и повышает их еженедельный прирост на {good:1}.",
    "visit": "owned",
    "icon": "Chthonic_Home.webp",
    "dwelling": {"creature": "hydra", "weekly": 2, "growth": 1, "guard": [["hydra", 4], ["hydra", 4]]}
  },
  {
    "id": "cavepalace",
    "ru": "Подземный дворец",
    "en": "Cave Palace",
    "group": "dwelling",
    "text": "Позволяет нанимать пещерных драконов и повышает их еженедельный прирост на {good:1}.",
    "visit": "owned",
    "icon": "Cave_Palace.webp",
    "dwelling": {
      "creature": "cavedragon",
      "weekly": 1,
      "growth": 1,
      "guard": [["cavedragon", 2], ["cavedragon", 2]]
    }
  },
  {
    "id": "templeofthefourscholars",
    "ru": "Храм четырёх мудрецов",
    "en": "Temple of the Four Scholars",
    "group": "dwelling",
    "text": "Позволяет нанимать стражей баланса.",
    "visit": "owned",
    "icon": "Temple_of_the_Four_Scholars.webp",
    "dwelling": {
      "creature": "sentinelofglory",
      "weekly": 2,
      "growth": 0,
      "guard": [["sentinelofglory", 4], ["sentinelofglory", 4]]
    }
  },
  {
    "id": "watcherplatform",
    "ru": "Площадка наблюдателей",
    "en": "Watcher Platform",
    "group": "dwelling",
    "text": "Позволяет нанимать наблюдателей.",
    "visit": "owned",
    "icon": "Watcher_Platform.webp",
    "dwelling": {
      "creature": "worldwatcher",
      "weekly": 4,
      "growth": 0,
      "guard": [["worldwatcher", 8], ["worldwatcher", 8]]
    }
  },
  {
    "id": "pyramid",
    "ru": "Пирамида",
    "en": "Pyramid",
    "group": "dwelling",
    "text": "Позволяет нанимать коатлей.",
    "visit": "owned",
    "icon": "Pyramid.webp",
    "dwelling": {"creature": "couatl", "weekly": 4, "growth": 0, "guard": [["couatl", 8], ["couatl", 8]]}
  },
  {
    "id": "dragoneggshells",
    "ru": "Драконья скорлупа",
    "en": "Dragon Eggshells",
    "group": "dwelling",
    "text": "Позволяет нанимать волшебных дракончиков.",
    "visit": "owned",
    "icon": "Dragon_Eggshells.webp",
    "dwelling": {
      "creature": "faeriedragon",
      "weekly": 8,
      "growth": 0,
      "guard": [["faeriedragon", 16], ["faeriedragon", 16]]
    }
  },
  {
    "id": "bloomingmarsh",
    "ru": "Цветущее болото",
    "en": "Blooming Marsh",
    "group": "dwelling",
    "text": "Позволяет нанимать жабищ.",
    "visit": "owned",
    "icon": "Blooming_Marsh.webp",
    "dwelling": {
      "creature": "gianttoad",
      "weekly": 8,
      "growth": 0,
      "guard": [["gianttoad", 16], ["gianttoad", 16]]
    }
  },
  {
    "id": "unicornvale",
    "ru": "Долина единорогов",
    "en": "Unicorn Vale",
    "group": "dwelling",
    "text": "Позволяет нанимать единорогов.",
    "visit": "owned",
    "icon": "Unicorn_Vale.webp",
    "dwelling": {
      "creature": "unicorn",
      "weekly": 8,
      "growth": 0,
      "guard": [["unicorn", 16], ["unicorn", 16]]
    }
  },
  {
    "id": "dragonslayerbase",
    "ru": "База драконоборцев",
    "en": "Dragonslayer Base",
    "group": "dwelling",
    "text": "Позволяет нанимать драконоборцев.",
    "visit": "owned",
    "icon": "Dragonslayer_Base.webp",
    "dwelling": {
      "creature": "dragonslayer",
      "weekly": 8,
      "growth": 0,
      "guard": [["dragonslayer", 16], ["dragonslayer", 16]]
    }
  },
  {
    "id": "crystalnest",
    "ru": "Кристаллическое гнездо",
    "en": "Crystal Nest",
    "group": "dwelling",
    "text": "Позволяет нанимать котярогов.",
    "visit": "owned",
    "icon": "Crystal_Nest.webp",
    "dwelling": {
      "creature": "kittenhorn",
      "weekly": 16,
      "growth": 0,
      "guard": [["kittenhorn", 32], ["kittenhorn", 32]]
    }
  },
  {
    "id": "starshard",
    "ru": "Осколок звезды",
    "en": "Starshard",
    "group": "dwelling",
    "text": "Позволяет нанимать детей звёзд.",
    "visit": "owned",
    "icon": "Starshard.webp",
    "dwelling": {
      "creature": "starchild",
      "weekly": 16,
      "growth": 0,
      "guard": [["starchild", 32], ["starchild", 32]]
    }
  },
  {
    "id": "sundewthicket",
    "ru": "Заросли росянок",
    "en": "Sundew Thicket",
    "group": "dwelling",
    "text": "Позволяет нанимать первородных существ.",
    "visit": "owned",
    "icon": "Sundew_Thicket.webp",
    "dwelling": {
      "creature": "primalremnant",
      "weekly": 16,
      "growth": 0,
      "guard": [["primalremnant", 32], ["primalremnant", 32]]
    }
  },
  {
    "id": "battlefield",
    "ru": "Поле боя",
    "en": "Battlefield",
    "group": "dwelling",
    "text": "Позволяет нанимать живых доспехов.",
    "visit": "owned",
    "icon": "Battlefield.webp",
    "dwelling": {
      "creature": "animatedarmor",
      "weekly": 32,
      "growth": 0,
      "guard": [["animatedarmor", 64], ["animatedarmor", 64]]
    }
  },
  {
    "id": "terrorwood",
    "ru": "Жутколесье",
    "en": "Terror Wood",
    "group": "dwelling",
    "text": "Позволяет нанимать гроллов.",
    "visit": "owned",
    "icon": "Terror_Wood.webp",
    "dwelling": {"creature": "groll", "weekly": 32, "growth": 0, "guard": [["groll", 64], ["groll", 64]]}
  },
  {
    "id": "burrow",
    "ru": "Землянка",
    "en": "Burrow",
    "group": "dwelling",
    "text": "Позволяет нанимать полуросликов.",
    "visit": "owned",
    "icon": "Burrow.webp",
    "dwelling": {
      "creature": "halfling",
      "weekly": 60,
      "growth": 0,
      "guard": [["halfling", 120], ["halfling", 120]]
    }
  },
  {
    "id": "villagehut",
    "ru": "Деревенская хижина",
    "en": "Village Hut",
    "group": "dwelling",
    "text": "Позволяет нанимать крестьян.",
    "visit": "owned",
    "icon": "Village_Hut.webp",
    "dwelling": {
      "creature": "peasant",
      "weekly": 60,
      "growth": 0,
      "guard": [["peasant", 120], ["peasant", 120]]
    }
  },
  {
    "id": "pixietower",
    "ru": "Башня пикси",
    "en": "Pixie Tower",
    "group": "dwelling",
    "text": "Позволяет нанимать пикси.",
    "visit": "owned",
    "icon": "Pixie_Tower.webp",
    "dwelling": {"creature": "pixie", "weekly": 100, "growth": 0, "guard": [["pixie", 200], ["pixie", 200]]}
  },
  {
    "id": "kitsuneden",
    "ru": "Логово кицунэ",
    "en": "Kitsune Den",
    "group": "dwelling",
    "text": "Позволяет нанимать кицунэ.",
    "visit": "owned",
    "icon": "Kitsune_Den.webp",
    "dwelling": {"creature": "kitsune", "weekly": 2, "growth": 0, "guard": [["kitsune", 4], ["kitsune", 4]]}
  },
  {
    "id": "ancientburialsite",
    "ru": "Древнее захоронение",
    "en": "Ancient Burial Site",
    "group": "dwelling",
    "text": "Позволяет нанимать мумий.",
    "visit": "owned",
    "icon": "Ancient_Burial_Site.webp",
    "dwelling": {"creature": "mummy", "weekly": 16, "growth": 0, "guard": [["mummy", 32], ["mummy", 32]]}
  },
  {
    "id": "valeofwrath",
    "ru": "Долина гнева",
    "en": "Vale of Wrath",
    "group": "dwelling",
    "text": "После победы над охраной позволяет нанять дракона ледяной ярости.\nНа новой неделе сражение можно провести повторно, однако сила охраны с каждым разом увеличивается.",
    "visit": "lair",
    "icon": "Vale_of_Wrath.webp",
    "dwelling": {"creature": "frostdragon", "weekly": 1, "growth": 0, "guard": [["frostdragon", 2]]}
  },
  {
    "id": "cavernofillusions",
    "ru": "Каверна иллюзий",
    "en": "Cavern of Illusions",
    "group": "dwelling",
    "text": "После победы над охраной позволяет нанять фата-моргану.\nНа новой неделе сражение можно провести повторно, однако сила охраны с каждым разом увеличивается.",
    "visit": "lair",
    "icon": "Cavern_of_Illusions.webp",
    "dwelling": {"creature": "fatamorgana", "weekly": 1, "growth": 0, "guard": [["fatamorgana", 2]]}
  },
  {
    "id": "temporalrift",
    "ru": "Временной разлом",
    "en": "Temporal Rift",
    "group": "dwelling",
    "text": "После победы над охраной позволяет нанять хроно-дракона.\nНа новой неделе сражение можно провести повторно, однако сила охраны с каждым разом увеличивается.",
    "visit": "lair",
    "icon": "Temporal_Rift.webp",
    "dwelling": {"creature": "temporaldragon", "weekly": 1, "growth": 0, "guard": [["temporaldragon", 2]]}
  },
  {
    "id": "elementalcave",
    "ru": "Элементальная пещера",
    "en": "Elemental Cave",
    "group": "dwelling",
    "text": "После победы над охраной позволяет нанять мистического дракона.\nНа новой неделе сражение можно провести повторно, однако сила охраны с каждым разом увеличивается.",
    "visit": "lair",
    "icon": "Elemental_Cave.webp",
    "dwelling": {"creature": "mysticdragon", "weekly": 1, "growth": 0, "guard": [["mysticdragon", 2]]}
  },
  {
    "id": "mercenaryguild",
    "ru": "Гильдия наёмников",
    "en": "Mercenary Guild",
    "group": "dwelling",
    "text": "Позволяет нанять до 3 случайных существ. Обновляется каждую неделю.",
    "visit": "restocked",
    "icon": "Mercenary_Guild.webp",
    "tiers": {"kind": "chance", "values": [19, 18, 16, 15, 13, 11, 8]}
  },
  {
    "id": "arborcopia",
    "ru": "Древо изобилия",
    "en": "Arborcopia",
    "group": "dwelling",
    "text": "Один раз за игру добавляет во всех ваших городах существ для найма в объёме одного недельного прироста.",
    "visit": "once",
    "icon": "Arborcopia.webp"
  },
  {
    "id": "marketplace",
    "ru": "Рынок",
    "en": "Marketplace",
    "group": "trade",
    "text": "Позволяет посетившим героям обменять одни ресурсы на другие.",
    "visit": null,
    "icon": "Marketplace.webp"
  },
  {
    "id": "alchemicallab",
    "ru": "Лаборатория алхимиков",
    "en": "Alchemical Lab",
    "group": "trade",
    "text": "Позволяет преобразовать драгоценные камни, кристаллы и ртуть в алхимическую пыль.",
    "visit": null,
    "icon": "Alchemical_Lab.webp",
    "exchange": {"from": ["gemstones", "crystals", "mercury"], "to": {"dust": 15}}
  },
  {
    "id": "forgeofthesecondman",
    "ru": "Кузня Второго человека",
    "en": "Forge of the Second Man",
    "group": "trade",
    "text": "Позволяет посетившим героям обменять ресурсы на артефакты.",
    "visit": null,
    "icon": "Forge_of_the_Second_Man.webp",
    "sells": [1, 1, 2, 2, 3, 4],
    "note": "Купить артефакт стоит вдвое дороже его цены, при продаже дают половину."
  },
  {
    "id": "tavern",
    "ru": "Таверна",
    "en": "Tavern",
    "group": "trade",
    "text": "Позволяет посетившим героям нанять дополнительных героев.",
    "visit": null,
    "icon": "Tavern.webp"
  },
  {
    "id": "pitofglory",
    "ru": "Арена славы",
    "en": "Pit of Glory",
    "group": "trade",
    "text": "Позволяет посетившим героям улучшать существ за золото.",
    "visit": null,
    "icon": "Pit_of_Glory.webp",
    "tiers": {"kind": "upgrade", "values": [0, 50, 100, 150, 200, 250, 300]}
  },
  {
    "id": "chimerologist",
    "ru": "Химеролог",
    "en": "Chimerologist",
    "group": "trade",
    "text": "Позволяет посетившим героям обменять существ на других случайных существ.",
    "visit": null,
    "icon": "Chimerologist.webp",
    "cost": {"gold": 2500},
    "costPer": "conversion",
    "note": "Результат подбирается по ценности отряда. В обмене не участвуют аватары, красные драконы, драконы-личи, гули и огненные личинки."
  },
  {
    "id": "eternaldragon",
    "ru": "Предвечный дракон",
    "en": "Eternal Dragon",
    "group": "trade",
    "text": "Позволяет преобразовать драконов в могущественных драконов-личей.",
    "visit": null,
    "icon": "Eternal_Dragon.webp",
    "cost": {"crystals": 15, "gemstones": 15, "mercury": 15},
    "costPer": "conversion",
    "converts": {
      "to": "lichdragon",
      "from": [
        ["reddragon", 2],
        ["cavedragon", 3],
        ["blackdragon", 2],
        ["ashendragon", 2],
        ["faeriedragon", 15],
        ["gianttoad", 15],
        ["mysticdragon", 1],
        ["fatamorgana", 1],
        ["frostdragon", 1],
        ["temporaldragon", 1]
      ]
    }
  },
  {
    "id": "sacrificialshrine",
    "ru": "Жертвенный алтарь",
    "en": "Sacrificial Shrine",
    "group": "trade",
    "text": "Позволяет посетившим героям обменять артефакты и существ на опыт.",
    "visit": null,
    "icon": "Sacrificial_Shrine.webp",
    "note": "За артефакт дают опыт в половину его цены, за существ — впятеро больше, чем за победу над ними."
  }
]

// Английская страница: модуль дожидается своих английских текстов — см. en/overlay.ts
if (globalThis.document?.documentElement.lang === 'en') {
  const [{ applyEnglish }, { EN }] = await Promise.all([
    import('./en/overlay'),
    import('./en/objects'),
  ])
  applyEnglish('objects', { OBJECTS }, EN)
}
