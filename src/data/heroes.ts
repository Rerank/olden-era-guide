// Герои. Ведутся вручную; первая версия выгружена из таблицы игровых данных.
import type { Hero } from './types'

export const SPEC_CATEGORIES: string[] = [
  "Армия",
  "Существа",
  "Удар героя",
  "Искусное заклинание",
  "Магия",
  "Аватар",
  "Концентрация",
  "Защита",
  "Навыки",
  "Развитие",
  "Ресурсы",
  "Передвижение"
]

export const HEROES: Hero[] = [
  {
    "id": "ister",
    "ru": "Истр",
    "en": "Ister",
    "faction": "temple",
    "type": "might",
    "stats": [
      2,
      3,
      1,
      1
    ],
    "portrait": "Temple/Ister.webp",
    "spec": {
      "ru": "Путник",
      "en": "Wayfarer",
      "category": "Передвижение",
      "effect": "Значительно эффективнее передвигается по дорогам.",
      "growth": "Получает {good:+5%} очков движения за уровни героя: каждые 8.",
      "icon": "Temple/Specializations/Ister.webp"
    },
    "skills": [
      {
        "id": "righteousness",
        "level": "basic",
        "faction": true
      },
      {
        "id": "logistics",
        "level": "basic"
      }
    ],
    "spell": null,
    "extraSpells": [],
    "army": [
      {
        "creature": "swordsman",
        "count": "14–20"
      },
      {
        "creature": "crossbowman",
        "count": "10–14"
      },
      {
        "creature": "griffin",
        "count": "5–7"
      }
    ]
  },
  {
    "id": "leonstickyfingers",
    "ru": "Леон Ловкие Пальцы",
    "en": "Leon Sticky-Fingers",
    "faction": "temple",
    "type": "might",
    "stats": [
      2,
      3,
      1,
      1
    ],
    "portrait": "Temple/Leon_Sticky_Fingers.webp",
    "spec": {
      "ru": "Следопыт",
      "en": "Pathfinder",
      "category": "Передвижение",
      "effect": "Всегда передвигается по пересечённой местности без штрафа.",
      "growth": "Повышает радиус обзора на {good:1} и ещё на {good:1} за уровни героя: каждые 5.",
      "icon": "Temple/Specializations/Leon_Sticky_Fingers.webp"
    },
    "skills": [
      {
        "id": "righteousness",
        "level": "basic",
        "faction": true
      },
      {
        "id": "scouting",
        "level": "basic"
      }
    ],
    "spell": null,
    "extraSpells": [],
    "army": [
      {
        "creature": "swordsman",
        "count": "14–20"
      },
      {
        "creature": "crossbowman",
        "count": "10–14"
      },
      {
        "creature": "griffin",
        "count": "5–7"
      }
    ]
  },
  {
    "id": "johnjohnson",
    "ru": "Джон Джонсон",
    "en": "John Johnson",
    "faction": "temple",
    "type": "might",
    "stats": [
      2,
      3,
      1,
      1
    ],
    "portrait": "Temple/John_Johnson.webp",
    "spec": {
      "ru": "Соль земли",
      "en": "Salt of the Earth",
      "category": "Существа",
      "effect": "Повышает прирост мечников в ваших городах на {good:1}. В его армии они получают {good:+1} к скорости и инициативе, {good:+20%} к здоровью.",
      "growth": "Также они получают {good:+1} к атаке и защите за уровни героя: каждые 5. Мечники противника теряют такое же количество атаки и защиты.",
      "icon": "Temple/Specializations/John_Johnson.webp",
      "creature": "swordsman"
    },
    "skills": [
      {
        "id": "righteousness",
        "level": "basic",
        "faction": true
      },
      {
        "id": "defense",
        "level": "basic"
      }
    ],
    "spell": null,
    "extraSpells": [],
    "army": [
      {
        "creature": "swordsman",
        "count": "11–16"
      },
      {
        "creature": "swordsman",
        "count": "11–16"
      },
      {
        "creature": "swordsman",
        "count": "11–16"
      }
    ]
  },
  {
    "id": "kestrel",
    "ru": "Пустельга",
    "en": "Kestrel",
    "faction": "temple",
    "type": "might",
    "stats": [
      2,
      3,
      1,
      1
    ],
    "portrait": "Temple/Kestrel.webp",
    "spec": {
      "ru": "Егерь",
      "en": "Jaeger",
      "category": "Существа",
      "effect": "Повышает прирост арбалетчиков в ваших городах на {good:1}. В её армии они получают {good:+1} к скорости и инициативе, {good:+20%} к здоровью.",
      "growth": "Также они получают {good:+1} к атаке и защите за уровни героя: каждые 5. Арбалетчики противника теряют такое же количество атаки и защиты.",
      "icon": "Temple/Specializations/Kestrel.webp",
      "creature": "crossbowman"
    },
    "skills": [
      {
        "id": "righteousness",
        "level": "basic",
        "faction": true
      },
      {
        "id": "luck",
        "level": "basic"
      }
    ],
    "spell": null,
    "extraSpells": [],
    "army": [
      {
        "creature": "crossbowman",
        "count": "8–11"
      },
      {
        "creature": "crossbowman",
        "count": "8–11"
      },
      {
        "creature": "crossbowman",
        "count": "8–11"
      }
    ]
  },
  {
    "id": "aeostheexalted",
    "ru": "Эос Вознесённая",
    "en": "Aeos the Exalted",
    "faction": "temple",
    "type": "might",
    "stats": [
      2,
      3,
      1,
      1
    ],
    "portrait": "Temple/Aeos_the_Exalted.webp",
    "spec": {
      "ru": "Вдохновитель",
      "en": "Rousing Presence",
      "category": "Армия",
      "effect": "Повышает боевой дух дружественных существ на {good:1} и даёт за каждую единицу боевого духа {good:+2%} к вероятности выполнения дополнительного хода.",
      "growth": "Этот бонус повышается на {good:1%} за уровни героя: каждые 6.",
      "icon": "Temple/Specializations/Aeos_the_Exalted.webp"
    },
    "skills": [
      {
        "id": "righteousness",
        "level": "basic",
        "faction": true
      },
      {
        "id": "leadership",
        "level": "basic"
      }
    ],
    "spell": null,
    "extraSpells": [],
    "army": [
      {
        "creature": "swordsman",
        "count": "14–20"
      },
      {
        "creature": "crossbowman",
        "count": "10–14"
      },
      {
        "creature": "griffin",
        "count": "5–7"
      }
    ]
  },
  {
    "id": "hereticavis",
    "ru": "Еретик Авис",
    "en": "Heretic Avis",
    "faction": "temple",
    "type": "might",
    "stats": [
      2,
      3,
      1,
      1
    ],
    "portrait": "Temple/Heretic_Avis.webp",
    "spec": {
      "ru": "Ювелир",
      "en": "Gem Seeker",
      "category": "Ресурсы",
      "effect": "Повышает количество драгоценных камней, найденных на карте, на {good:100%}.",
      "growth": "Ежедневно приносит {good:+1} драгоценных камней и ещё {good:+1} за уровни героя: каждые 5.",
      "icon": "Temple/Specializations/Heretic_Avis.webp"
    },
    "skills": [
      {
        "id": "righteousness",
        "level": "basic",
        "faction": true
      },
      {
        "id": "recruitment",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "groundsight",
      "masterful": false
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "swordsman",
        "count": "14–20"
      },
      {
        "creature": "crossbowman",
        "count": "10–14"
      },
      {
        "creature": "griffin",
        "count": "5–7"
      }
    ]
  },
  {
    "id": "keandra",
    "ru": "Кеандра",
    "en": "Keandra",
    "faction": "temple",
    "type": "might",
    "stats": [
      2,
      3,
      1,
      1
    ],
    "portrait": "Temple/Keandra.webp",
    "spec": {
      "ru": "Кавалерист-девица",
      "en": "Jouster",
      "category": "Существа",
      "effect": "Повышает прирост кавалерии в ваших городах на {good:1}. В её армии они получают {good:+1} к скорости и инициативе, {good:+20%} к здоровью.",
      "growth": "Также они получают {good:+1} к атаке и защите за уровни героя: каждые 5. Кавалерия противника теряет такое же количество атаки и защиты.",
      "icon": "Temple/Specializations/Keandra.webp",
      "creature": "cavalry"
    },
    "skills": [
      {
        "id": "righteousness",
        "level": "basic",
        "faction": true
      },
      {
        "id": "offense",
        "level": "basic"
      }
    ],
    "spell": null,
    "extraSpells": [],
    "army": [
      {
        "creature": "swordsman",
        "count": "14–20"
      },
      {
        "creature": "cavalry",
        "count": "2–3"
      }
    ]
  },
  {
    "id": "lordedgar",
    "ru": "Лорд Эдгар",
    "en": "Lord Edgar",
    "faction": "temple",
    "type": "might",
    "stats": [
      2,
      3,
      1,
      1
    ],
    "portrait": "Temple/Lord_Edgar.webp",
    "spec": {
      "ru": "Истинный повелитель",
      "en": "True Lord",
      "category": "Армия",
      "effect": "Существа в его армии получают {good:10%} от его атаки и защиты и ещё {good:+5%} за уровни героя: каждые 6.",
      "growth": "",
      "icon": "Temple/Specializations/Lord_Edgar.webp"
    },
    "skills": [
      {
        "id": "righteousness",
        "level": "basic",
        "faction": true
      },
      {
        "id": "battlecraft",
        "level": "basic"
      }
    ],
    "spell": null,
    "extraSpells": [],
    "army": [
      {
        "creature": "swordsman",
        "count": "14–20"
      },
      {
        "creature": "crossbowman",
        "count": "10–14"
      },
      {
        "creature": "griffin",
        "count": "5–7"
      }
    ]
  },
  {
    "id": "oldlordmandall",
    "ru": "Старый лорд Мандалл",
    "en": "Old Lord Mandall",
    "faction": "temple",
    "type": "might",
    "stats": [
      2,
      3,
      1,
      1
    ],
    "portrait": "Temple/Old_Lord_Mandall.webp",
    "spec": {
      "ru": "Разящий удар",
      "en": "Heroic Smite",
      "category": "Удар героя",
      "effect": "Кроме того, повышает весь урон, получаемый целью, на {good:10%} до конца боя. Эффект суммируется.",
      "growth": "Его удар героя наносит {good:+10} базового урона и ещё {good:+5} за уровни героя: каждые 6.",
      "icon": "Temple/Specializations/Old_Lord_Mandall.webp"
    },
    "skills": [
      {
        "id": "righteousness",
        "level": "basic",
        "faction": true
      },
      {
        "id": "combat",
        "level": "basic"
      }
    ],
    "spell": null,
    "extraSpells": [],
    "army": [
      {
        "creature": "swordsman",
        "count": "14–20"
      },
      {
        "creature": "crossbowman",
        "count": "10–14"
      },
      {
        "creature": "griffin",
        "count": "5–7"
      }
    ]
  },
  {
    "id": "merryelias",
    "ru": "Весельчак Илай",
    "en": "Merry Elias",
    "faction": "temple",
    "type": "magic",
    "stats": [
      1,
      1,
      2,
      3
    ],
    "portrait": "Temple/Merry_Elias.webp",
    "spec": {
      "ru": "Духовная мощь",
      "en": "Spiritual Vigor",
      "category": "Магия",
      "effect": "Может использовать походные заклинания на {good:1} раз в день больше.",
      "growth": "Получает {good:+20%} к максимальному запасу маны и ещё {good:+5%} за уровни героя: каждые 4.",
      "icon": "Temple/Specializations/Merry_Elias.webp"
    },
    "skills": [
      {
        "id": "righteousness",
        "level": "basic",
        "faction": true
      },
      {
        "id": "diplomacy",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "reinforcements",
      "masterful": false
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "swordsman",
        "count": "12–17"
      },
      {
        "creature": "crossbowman",
        "count": "8–12"
      },
      {
        "creature": "griffin",
        "count": "4–6"
      }
    ]
  },
  {
    "id": "pip",
    "ru": "Пип",
    "en": "Pip",
    "faction": "temple",
    "type": "magic",
    "stats": [
      1,
      1,
      2,
      3
    ],
    "portrait": "Temple/Pip.webp",
    "spec": {
      "ru": "Тяга к знаниям",
      "en": "Wish to Learn",
      "category": "Развитие",
      "effect": "При повышении уровня получает дополнительные очки характеристик ({good:+1}) за уровни: каждые 2.",
      "growth": "Получает {good:+5%} опыта за уровни героя: каждые 2.",
      "icon": "Temple/Specializations/Pip.webp"
    },
    "skills": [
      {
        "id": "righteousness",
        "level": "basic",
        "faction": true
      },
      {
        "id": "insight",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "clearfog",
      "masterful": false
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "swordsman",
        "count": "12–17"
      },
      {
        "creature": "crossbowman",
        "count": "8–12"
      },
      {
        "creature": "griffin",
        "count": "4–6"
      }
    ]
  },
  {
    "id": "zenith",
    "ru": "Зенит",
    "en": "Zenith",
    "faction": "temple",
    "type": "magic",
    "stats": [
      1,
      1,
      2,
      3
    ],
    "portrait": "Temple/Zenith.webp",
    "spec": {
      "ru": "Жрица Солнца",
      "en": "Weaving the Light",
      "category": "Существа",
      "effect": "Повышает прирост жриц Солнца в ваших городах на {good:1}. В её армии они получают {good:+1} к скорости и инициативе, {good:+20%} к здоровью.",
      "growth": "Также они получают {good:+1} к атаке и защите за уровни героя: каждые 5. Жрицы Солнца противника теряют такое же количество атаки и защиты.",
      "icon": "Temple/Specializations/Zenith.webp",
      "creature": "lightweaver"
    },
    "skills": [
      {
        "id": "righteousness",
        "level": "basic",
        "faction": true
      },
      {
        "id": "summonavatar",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "heavenlyblades",
      "masterful": false
    },
    "extraSpells": [
      "basicsummonavatar"
    ],
    "army": [
      {
        "creature": "swordsman",
        "count": "12–17"
      },
      {
        "creature": "lightweaver",
        "count": "3–5"
      },
      {
        "creature": "lightweaver",
        "count": "3–5"
      }
    ]
  },
  {
    "id": "liatheuntetheredone",
    "ru": "Лия Запредельная",
    "en": "Lia the Untethered One",
    "faction": "temple",
    "type": "magic",
    "stats": [
      1,
      1,
      2,
      3
    ],
    "portrait": "Temple/Lia_the_Untethered_One.webp",
    "spec": {
      "ru": "Сиятельное знание",
      "en": "Radiating Knowledge",
      "category": "Магия",
      "effect": "Использование заклинаний дня не блокирует другие заклинания этой школы. Герой противника не может применять заклинания дня.",
      "growth": "Получает дополнительные уровни ко всем заклинаниям дня: {good:+1} и ещё {good:+1} за уровни героя: каждые 8.",
      "icon": "Temple/Specializations/Lia_the_Untethered_One.webp"
    },
    "skills": [
      {
        "id": "righteousness",
        "level": "basic",
        "faction": true
      },
      {
        "id": "daylightmagic",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "judgement",
      "masterful": false
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "swordsman",
        "count": "12–17"
      },
      {
        "creature": "crossbowman",
        "count": "8–12"
      },
      {
        "creature": "griffin",
        "count": "4–6"
      }
    ]
  },
  {
    "id": "julius",
    "ru": "Юлий",
    "en": "Julius",
    "faction": "temple",
    "type": "magic",
    "stats": [
      1,
      1,
      2,
      3
    ],
    "portrait": "Temple/Julius.webp",
    "spec": {
      "ru": "Врачеватель",
      "en": "Compassionate Healer",
      "category": "Искусное заклинание",
      "effect": "Владеет заклинанием «Искусная целебная вода». Эта версия заклинания снимает все отрицательные эффекты c дружественных существ.",
      "growth": "На время использования этого заклинания герой получает {good:+1} к силе магии за уровни героя: каждые 2.",
      "icon": "Temple/Specializations/Julius.webp"
    },
    "skills": [
      {
        "id": "righteousness",
        "level": "basic",
        "faction": true
      },
      {
        "id": "firstaid",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "healingwater",
      "masterful": true
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "swordsman",
        "count": "12–17"
      },
      {
        "creature": "crossbowman",
        "count": "8–12"
      },
      {
        "creature": "griffin",
        "count": "4–6"
      }
    ]
  },
  {
    "id": "vesper",
    "ru": "Веспер",
    "en": "Vesper",
    "faction": "temple",
    "type": "magic",
    "stats": [
      1,
      1,
      2,
      3
    ],
    "portrait": "Temple/Vesper.webp",
    "spec": {
      "ru": "Благословение",
      "en": "Blessing",
      "category": "Искусное заклинание",
      "effect": "Владеет заклинанием «Искусное благословение». Под этой версией заклинания цель всегда наносит максимальный урон.",
      "growth": "На время использования этого заклинания герой получает {good:+1} к силе магии за уровни героя: каждые 2.",
      "icon": "Temple/Specializations/Vesper.webp"
    },
    "skills": [
      {
        "id": "righteousness",
        "level": "basic",
        "faction": true
      },
      {
        "id": "daylightmagic",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "blessing",
      "masterful": true
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "swordsman",
        "count": "12–17"
      },
      {
        "creature": "crossbowman",
        "count": "8–12"
      },
      {
        "creature": "griffin",
        "count": "4–6"
      }
    ]
  },
  {
    "id": "anastasiathemeek",
    "ru": "Смиренная Анастасия",
    "en": "Anastasia the Meek",
    "faction": "temple",
    "type": "magic",
    "stats": [
      1,
      1,
      2,
      3
    ],
    "portrait": "Temple/Anastasia_the_Meek.webp",
    "spec": {
      "ru": "Ода Арине",
      "en": "Hymn to Arina",
      "category": "Искусное заклинание",
      "effect": "Владеет заклинанием «Искусное прикосновение Арины». Эта версия заклинания также повышает скорость цели на {good:1}.",
      "growth": "На время использования этого заклинания герой получает {good:+1} к силе магии за уровни героя: каждые 2.",
      "icon": "Temple/Specializations/Anastasia_the_Meek.webp"
    },
    "skills": [
      {
        "id": "righteousness",
        "level": "basic",
        "faction": true
      },
      {
        "id": "thaumaturgy",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "arinastouch",
      "masterful": true
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "swordsman",
        "count": "12–17"
      },
      {
        "creature": "crossbowman",
        "count": "8–12"
      },
      {
        "creature": "griffin",
        "count": "4–6"
      }
    ]
  },
  {
    "id": "nadir",
    "ru": "Надир",
    "en": "Nadir",
    "faction": "temple",
    "type": "magic",
    "stats": [
      1,
      1,
      2,
      3
    ],
    "portrait": "Temple/Nadir.webp",
    "spec": {
      "ru": "Глубины души",
      "en": "Heart of Hearts",
      "category": "Искусное заклинание",
      "effect": "Владеет заклинанием «Искусная уязвимость». Эффект этой версии заклинания может суммироваться.",
      "growth": "На время использования этого заклинания герой получает {good:+1} к силе магии за уровни героя: каждые 2.",
      "icon": "Temple/Specializations/Nadir.webp"
    },
    "skills": [
      {
        "id": "righteousness",
        "level": "basic",
        "faction": true
      },
      {
        "id": "nightshademagic",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "vulnerability",
      "masterful": true
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "swordsman",
        "count": "12–17"
      },
      {
        "creature": "crossbowman",
        "count": "8–12"
      },
      {
        "creature": "griffin",
        "count": "4–6"
      }
    ]
  },
  {
    "id": "clarissa",
    "ru": "Кларисса",
    "en": "Clarissa",
    "faction": "temple",
    "type": "magic",
    "stats": [
      1,
      1,
      2,
      3
    ],
    "portrait": "Temple/Clarissa.webp",
    "spec": {
      "ru": "Счетовод",
      "en": "Wealthy",
      "category": "Ресурсы",
      "effect": "Повышает количество золота, найденного на карте, на {good:25%}.",
      "growth": "Ежедневно приносит {good:+500} золота и ещё {good:+100} за уровни героя: каждые 3.",
      "icon": "Temple/Specializations/Clarissa.webp"
    },
    "skills": [
      {
        "id": "righteousness",
        "level": "basic",
        "faction": true
      },
      {
        "id": "economy",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "fromabirdseye",
      "masterful": false
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "swordsman",
        "count": "12–17"
      },
      {
        "creature": "crossbowman",
        "count": "8–12"
      },
      {
        "creature": "griffin",
        "count": "4–6"
      }
    ]
  },
  {
    "id": "bulwark",
    "ru": "Больверк",
    "en": "Bulwark",
    "faction": "necropolis",
    "type": "might",
    "stats": [
      3,
      1,
      1,
      2
    ],
    "portrait": "Necropolis/Bulwark.webp",
    "spec": {
      "ru": "Устроен иначе",
      "en": "Built Different",
      "category": "Армия",
      "effect": "Существа в его армии получают {good:–10%} урона от обычных атак и ещё {good:–1%} за уровни героя: каждые 4. Кроме того, они получают {good:–1%} урона от выстрелов и на расстоянии за уровни героя: каждые 4.",
      "growth": "",
      "icon": "Necropolis/Specializations/Bulwark.webp"
    },
    "skills": [
      {
        "id": "necromancy",
        "level": "basic",
        "faction": true
      },
      {
        "id": "defense",
        "level": "basic"
      }
    ],
    "spell": null,
    "extraSpells": [
      "necromancerwill"
    ],
    "army": [
      {
        "creature": "skeleton",
        "count": "24–33"
      },
      {
        "creature": "wight",
        "count": "13–18"
      },
      {
        "creature": "undeadpet",
        "count": "10–13"
      }
    ]
  },
  {
    "id": "kingofkings",
    "ru": "Царь Царей",
    "en": "King-of-Kings",
    "faction": "necropolis",
    "type": "might",
    "stats": [
      3,
      1,
      1,
      2
    ],
    "portrait": "Necropolis/King_of_Kings.webp",
    "spec": {
      "ru": "Харизма",
      "en": "Charismatic",
      "category": "Навыки",
      "effect": "Полностью сохраняет армию, сбегая из боя с нейтральной армией.",
      "growth": "Получает {good:+10%} к силе убеждения при использовании дипломатии и ещё {good:+1%} за уровни героя: каждые 3.",
      "icon": "Necropolis/Specializations/King_of_Kings.webp"
    },
    "skills": [
      {
        "id": "necromancy",
        "level": "basic",
        "faction": true
      },
      {
        "id": "diplomacy",
        "level": "basic"
      }
    ],
    "spell": null,
    "extraSpells": [
      "necromancerwill"
    ],
    "army": [
      {
        "creature": "skeleton",
        "count": "24–33"
      },
      {
        "creature": "wight",
        "count": "13–18"
      },
      {
        "creature": "undeadpet",
        "count": "10–13"
      }
    ]
  },
  {
    "id": "onkos",
    "ru": "Онкос",
    "en": "Onkos",
    "faction": "necropolis",
    "type": "might",
    "stats": [
      3,
      1,
      1,
      2
    ],
    "portrait": "Necropolis/Onkos.webp",
    "spec": {
      "ru": "Идеальные марионетки",
      "en": "Perfect Puppets",
      "category": "Существа",
      "effect": "Повышает прирост скелетов в ваших городах на {good:1}. В его армии они получают {good:+1} к скорости и инициативе, {good:+20%} к здоровью.",
      "growth": "Также они получают {good:+1} к атаке и защите за уровни героя: каждые 5. Скелеты в армии противника теряют такое же количество атаки и защиты.",
      "icon": "Necropolis/Specializations/Onkos.webp",
      "creature": "skeleton"
    },
    "skills": [
      {
        "id": "necromancy",
        "level": "basic",
        "faction": true
      },
      {
        "id": "offense",
        "level": "basic"
      }
    ],
    "spell": null,
    "extraSpells": [
      "necromancerwill"
    ],
    "army": [
      {
        "creature": "skeleton",
        "count": "19–26"
      },
      {
        "creature": "skeleton",
        "count": "19–26"
      },
      {
        "creature": "skeleton",
        "count": "19–26"
      }
    ]
  },
  {
    "id": "kelghul",
    "ru": "Кель-Гуль",
    "en": "Kel'Ghul",
    "faction": "necropolis",
    "type": "might",
    "stats": [
      3,
      1,
      1,
      2
    ],
    "portrait": "Necropolis/KelGhul.webp",
    "spec": {
      "ru": "Вечная война",
      "en": "Dreadful War",
      "category": "Существа",
      "effect": "Повышает прирост зловещих рыцарей в ваших городах на {good:1}. В его армии они получают {good:+1} к скорости и инициативе, {good:+20%} к здоровью.",
      "growth": "Также они получают {good:+1} к атаке и защите за уровни героя: каждые 5. Зловещие рыцари противника теряют такое же количество атаки и защиты.",
      "icon": "Necropolis/Specializations/KelGhul.webp",
      "creature": "dreadknight"
    },
    "skills": [
      {
        "id": "necromancy",
        "level": "basic",
        "faction": true
      },
      {
        "id": "tactics",
        "level": "basic"
      }
    ],
    "spell": null,
    "extraSpells": [
      "necromancerwill"
    ],
    "army": [
      {
        "creature": "dreadknight",
        "count": "3"
      }
    ]
  },
  {
    "id": "natalida",
    "ru": "Наталида",
    "en": "Natalida",
    "faction": "necropolis",
    "type": "might",
    "stats": [
      3,
      1,
      1,
      2
    ],
    "portrait": "Necropolis/Natalida.webp",
    "spec": {
      "ru": "Часть стаи",
      "en": "Part of a Pack",
      "category": "Существа",
      "effect": "Повышает прирост оживших питомцев в ваших городах на {good:1}. В её армии они получают {good:+1} к скорости и инициативе, {good:+20%} к здоровью.",
      "growth": "Также они получают {good:+1} к атаке и защите за уровни героя: каждые 5. Ожившие питомцы противника теряют такое же количество атаки и защиты.",
      "icon": "Necropolis/Specializations/Natalida.webp",
      "creature": "undeadpet"
    },
    "skills": [
      {
        "id": "necromancy",
        "level": "basic",
        "faction": true
      },
      {
        "id": "scouting",
        "level": "basic"
      }
    ],
    "spell": null,
    "extraSpells": [
      "necromancerwill"
    ],
    "army": [
      {
        "creature": "undeadpet",
        "count": "8–10"
      },
      {
        "creature": "undeadpet",
        "count": "8–10"
      },
      {
        "creature": "undeadpet",
        "count": "8–10"
      }
    ]
  },
  {
    "id": "artoriusveritas",
    "ru": "Арторий Веритас",
    "en": "Artorius Veritas",
    "faction": "necropolis",
    "type": "might",
    "stats": [
      3,
      1,
      1,
      2
    ],
    "portrait": "Necropolis/Artorius_Veritas.webp",
    "spec": {
      "ru": "Сводит с ума!",
      "en": "Drive 'em Crazy",
      "category": "Искусное заклинание",
      "effect": "Владеет заклинанием «Искусный берсерк». Эта версия заклинания действует на всех существ рядом с целью.",
      "growth": "Стоимость использования этого заклинания снижена на {good:-1} маны за уровни героя: каждые 3.",
      "icon": "Necropolis/Specializations/Artorius_Veritas.webp"
    },
    "skills": [
      {
        "id": "necromancy",
        "level": "basic",
        "faction": true
      },
      {
        "id": "resistance",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "berserk",
      "masterful": true
    },
    "extraSpells": [
      "necromancerwill"
    ],
    "army": [
      {
        "creature": "skeleton",
        "count": "24–33"
      },
      {
        "creature": "wight",
        "count": "13–18"
      },
      {
        "creature": "undeadpet",
        "count": "10–13"
      }
    ]
  },
  {
    "id": "marl",
    "ru": "Марл",
    "en": "Marl",
    "faction": "necropolis",
    "type": "might",
    "stats": [
      3,
      1,
      1,
      2
    ],
    "portrait": "Necropolis/Marl.webp",
    "spec": {
      "ru": "Покой земли",
      "en": "Languid Soil",
      "category": "Искусное заклинание",
      "effect": "Владеет заклинанием «Искусная паутина». Эта версия заклинания действует на всех существ противника.",
      "growth": "На время использования этого заклинания герой получает {good:+1} к силе магии за уровни героя: каждые 2.",
      "icon": "Necropolis/Specializations/Marl.webp"
    },
    "skills": [
      {
        "id": "necromancy",
        "level": "basic",
        "faction": true
      },
      {
        "id": "logistics",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "web",
      "masterful": true
    },
    "extraSpells": [
      "necromancerwill"
    ],
    "army": [
      {
        "creature": "skeleton",
        "count": "24–33"
      },
      {
        "creature": "wight",
        "count": "13–18"
      },
      {
        "creature": "undeadpet",
        "count": "10–13"
      }
    ]
  },
  {
    "id": "tarius",
    "ru": "Тариус",
    "en": "Tarius",
    "faction": "necropolis",
    "type": "might",
    "stats": [
      3,
      1,
      1,
      2
    ],
    "portrait": "Necropolis/Tarius.webp",
    "spec": {
      "ru": "Бессмертный легион",
      "en": "Undead Legion",
      "category": "Навыки",
      "effect": "Получает {good:+5%} к силе некромантии и ещё {good:+2%} за уровни героя: каждые 5.",
      "growth": "",
      "icon": "Necropolis/Specializations/Tarius.webp"
    },
    "skills": [
      {
        "id": "necromancy",
        "level": "advanced",
        "faction": true
      }
    ],
    "spell": null,
    "extraSpells": [
      "necromancerwill"
    ],
    "army": [
      {
        "creature": "skeleton",
        "count": "24–33"
      },
      {
        "creature": "wight",
        "count": "13–18"
      },
      {
        "creature": "undeadpet",
        "count": "10–13"
      }
    ]
  },
  {
    "id": "zam",
    "ru": "Зам",
    "en": "Zam",
    "faction": "necropolis",
    "type": "might",
    "stats": [
      3,
      1,
      1,
      2
    ],
    "portrait": "Necropolis/Zam.webp",
    "spec": {
      "ru": "Алхимик",
      "en": "Alchemist",
      "category": "Ресурсы",
      "effect": "Повышает количество ртути, найденной на карте, на {good:100%}.",
      "growth": "Ежедневно приносит {good:+1} ртути и ещё {good:+1} за уровни героя: каждые 5.",
      "icon": "Necropolis/Specializations/Zam.webp"
    },
    "skills": [
      {
        "id": "necromancy",
        "level": "basic",
        "faction": true
      },
      {
        "id": "recruitment",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "primordialchaos",
      "masterful": false
    },
    "extraSpells": [
      "necromancerwill"
    ],
    "army": [
      {
        "creature": "skeleton",
        "count": "24–33"
      },
      {
        "creature": "wight",
        "count": "13–18"
      },
      {
        "creature": "undeadpet",
        "count": "10–13"
      }
    ]
  },
  {
    "id": "mag",
    "ru": "Маг",
    "en": "Mag",
    "faction": "necropolis",
    "type": "magic",
    "stats": [
      1,
      0,
      2,
      4
    ],
    "portrait": "Necropolis/Mag.webp",
    "spec": {
      "ru": "Арканное превосходство",
      "en": "Arcane Dominion",
      "category": "Магия",
      "effect": "Использование арканных заклинаний не блокирует другие заклинания этой школы. Герой противника не может применять арканные заклинания.",
      "growth": "Получает дополнительные уровни ко всем арканным заклинаниям: {good:+1} и ещё {good:+1} за уровни героя: каждые 8.",
      "icon": "Necropolis/Specializations/Mag.webp"
    },
    "skills": [
      {
        "id": "necromancy",
        "level": "basic",
        "faction": true
      },
      {
        "id": "arcanemagic",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "impendingfate",
      "masterful": false
    },
    "extraSpells": [
      "necromancerwill"
    ],
    "army": [
      {
        "creature": "skeleton",
        "count": "20–27"
      },
      {
        "creature": "wight",
        "count": "11–15"
      },
      {
        "creature": "undeadpet",
        "count": "8–10"
      }
    ]
  },
  {
    "id": "adahn",
    "ru": "Адан",
    "en": "Adahn",
    "faction": "necropolis",
    "type": "magic",
    "stats": [
      1,
      0,
      2,
      4
    ],
    "portrait": "Necropolis/Adahn.webp",
    "spec": {
      "ru": "Амнезия",
      "en": "Amnesiac",
      "category": "Существа",
      "effect": "Повышает прирост призраков в ваших городах на {good:1}. В его армии они получают {good:+1} к скорости и инициативе, {good:+20%} к здоровью.",
      "growth": "Также они получают {good:+1} к атаке и защите за уровни героя: каждые 5. Призраки противника теряют такое же количество атаки и защиты.",
      "icon": "Necropolis/Specializations/Adahn.webp",
      "creature": "wight"
    },
    "skills": [
      {
        "id": "necromancy",
        "level": "basic",
        "faction": true
      },
      {
        "id": "battlecraft",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "shadecloak",
      "masterful": false
    },
    "extraSpells": [
      "necromancerwill"
    ],
    "army": [
      {
        "creature": "wight",
        "count": "9–12"
      },
      {
        "creature": "wight",
        "count": "9–12"
      },
      {
        "creature": "wight",
        "count": "9–12"
      }
    ]
  },
  {
    "id": "ethric",
    "ru": "Этрик",
    "en": "Ethric",
    "faction": "necropolis",
    "type": "magic",
    "stats": [
      1,
      0,
      2,
      4
    ],
    "portrait": "Necropolis/Ethric.webp",
    "spec": {
      "ru": "Посмертная воля",
      "en": "Tomb-bound Will",
      "category": "Существа",
      "effect": "Повышает прирост личей в ваших городах на {good:1}. В его армии они получают {good:+1} к скорости и инициативе, {good:+20%} к здоровью.",
      "growth": "Также они получают {good:+1} к атаке и защите за уровни героя: каждые 5. Личи противника теряют такое же количество атаки и защиты.",
      "icon": "Necropolis/Specializations/Ethric.webp",
      "creature": "lich"
    },
    "skills": [
      {
        "id": "necromancy",
        "level": "basic",
        "faction": true
      },
      {
        "id": "wisdom",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "songofpower",
      "masterful": false
    },
    "extraSpells": [
      "necromancerwill"
    ],
    "army": [
      {
        "creature": "skeleton",
        "count": "20–27"
      },
      {
        "creature": "lich",
        "count": "4–6"
      }
    ]
  },
  {
    "id": "guildmasterklastor",
    "ru": "Мастер Кластор",
    "en": "Guildmaster Klastor",
    "faction": "necropolis",
    "type": "magic",
    "stats": [
      1,
      0,
      2,
      4
    ],
    "portrait": "Necropolis/Guildmaster_Klastor.webp",
    "spec": {
      "ru": "Гильдия костей",
      "en": "Bones Guild",
      "category": "Существа",
      "effect": "Повышает прирост гробокопателей в ваших городах на {good:1}. В его армии они получают {good:+1} к скорости и инициативе, {good:+20%} к здоровью.",
      "growth": "Также они получают {good:+1} к атаке и защите за уровни героя: каждые 5. Гробокопатели противника теряют такое же количество атаки и защиты.",
      "icon": "Necropolis/Specializations/Guildmaster_Klastor.webp",
      "creature": "graverobber"
    },
    "skills": [
      {
        "id": "necromancy",
        "level": "basic",
        "faction": true
      },
      {
        "id": "luck",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "nairasveil",
      "masterful": false
    },
    "extraSpells": [
      "necromancerwill"
    ],
    "army": [
      {
        "creature": "skeleton",
        "count": "20–27"
      },
      {
        "creature": "graverobber",
        "count": "5–7"
      },
      {
        "creature": "graverobber",
        "count": "5–7"
      }
    ]
  },
  {
    "id": "shadespinneroona",
    "ru": "Пряха теней Уна",
    "en": "Shadespinner Oona",
    "faction": "necropolis",
    "type": "magic",
    "stats": [
      1,
      0,
      2,
      4
    ],
    "portrait": "Necropolis/Shadespinner_Oona.webp",
    "spec": {
      "ru": "Хитросплетение теней",
      "en": "Shadowmastery",
      "category": "Магия",
      "effect": "Использование заклинаний ночи не блокирует другие заклинания этой школы. Герой противника не может применять заклинания ночи.",
      "growth": "Получает дополнительные уровни ко всем заклинаниям ночи: {good:+1} и ещё {good:+1} за уровни героя: каждые 8.",
      "icon": "Necropolis/Specializations/Shadespinner_Oona.webp"
    },
    "skills": [
      {
        "id": "necromancy",
        "level": "basic",
        "faction": true
      },
      {
        "id": "nightshademagic",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "umbralgrip",
      "masterful": false
    },
    "extraSpells": [
      "necromancerwill"
    ],
    "army": [
      {
        "creature": "skeleton",
        "count": "20–27"
      },
      {
        "creature": "wight",
        "count": "11–15"
      },
      {
        "creature": "undeadpet",
        "count": "8–10"
      }
    ]
  },
  {
    "id": "laura",
    "ru": "Лаура",
    "en": "Laura",
    "faction": "necropolis",
    "type": "magic",
    "stats": [
      1,
      0,
      2,
      4
    ],
    "portrait": "Necropolis/Laura.webp",
    "spec": {
      "ru": "Гниение",
      "en": "Moldering",
      "category": "Искусное заклинание",
      "effect": "Владеет заклинанием «Искусное отчаяние». Эта версия заклинания действует на все виды противников.",
      "growth": "На время использования этого заклинания герой получает {good:+1} к силе магии за уровни героя: каждые 2.",
      "icon": "Necropolis/Specializations/Laura.webp"
    },
    "skills": [
      {
        "id": "necromancy",
        "level": "basic",
        "faction": true
      },
      {
        "id": "sorcery",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "despair",
      "masterful": true
    },
    "extraSpells": [
      "necromancerwill"
    ],
    "army": [
      {
        "creature": "skeleton",
        "count": "20–27"
      },
      {
        "creature": "wight",
        "count": "11–15"
      },
      {
        "creature": "undeadpet",
        "count": "8–10"
      }
    ]
  },
  {
    "id": "lordrufus",
    "ru": "Лорд Руфус",
    "en": "Lord Rufus",
    "faction": "necropolis",
    "type": "magic",
    "stats": [
      1,
      0,
      2,
      4
    ],
    "portrait": "Necropolis/Lord_Rufus.webp",
    "spec": {
      "ru": "Мучительная ностальгия",
      "en": "Wistful Nostalgia",
      "category": "Искусное заклинание",
      "effect": "Владеет заклинанием «Искусная перемотка жизни». Эта версия заклинания может воскрешать существ сверх стартовой численности.",
      "growth": "На время использования этого заклинания герой получает {good:+1} к силе магии за уровни героя: каждые 2.",
      "icon": "Necropolis/Specializations/Lord_Rufus.webp"
    },
    "skills": [
      {
        "id": "necromancy",
        "level": "basic",
        "faction": true
      },
      {
        "id": "thaumaturgy",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "rewindlife",
      "masterful": true
    },
    "extraSpells": [
      "necromancerwill"
    ],
    "army": [
      {
        "creature": "skeleton",
        "count": "20–27"
      },
      {
        "creature": "wight",
        "count": "11–15"
      },
      {
        "creature": "undeadpet",
        "count": "8–10"
      }
    ]
  },
  {
    "id": "funerella",
    "ru": "Погребелла",
    "en": "Funerella",
    "faction": "necropolis",
    "type": "magic",
    "stats": [
      1,
      0,
      2,
      4
    ],
    "portrait": "Necropolis/Funerella.webp",
    "spec": {
      "ru": "Бессмертный легион",
      "en": "Undead Legion",
      "category": "Навыки",
      "effect": "Получает {good:+5%} к силе некромантии и ещё {good:+2%} за уровни героя: каждые 5.",
      "growth": "",
      "icon": "Necropolis/Specializations/Funerella.webp"
    },
    "skills": [
      {
        "id": "necromancy",
        "level": "basic",
        "faction": true
      },
      {
        "id": "summonavatar",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "readminds",
      "masterful": false
    },
    "extraSpells": [
      "basicsummonavatar",
      "necromancerwill"
    ],
    "army": [
      {
        "creature": "skeleton",
        "count": "20–27"
      },
      {
        "creature": "wight",
        "count": "11–15"
      },
      {
        "creature": "undeadpet",
        "count": "8–10"
      }
    ]
  },
  {
    "id": "milossathegolden",
    "ru": "Милосса Золотая",
    "en": "Milossa the Golden",
    "faction": "necropolis",
    "type": "magic",
    "stats": [
      1,
      0,
      2,
      4
    ],
    "portrait": "Necropolis/Milossa_the_Golden.webp",
    "spec": {
      "ru": "Счетовод",
      "en": "Wealthy",
      "category": "Ресурсы",
      "effect": "Повышает количество золота, найденного на карте, на {good:25%}.",
      "growth": "Ежедневно приносит {good:+500} золота и ещё {good:+100} за уровни героя: каждые 3.",
      "icon": "Necropolis/Specializations/Milossa_the_Golden.webp"
    },
    "skills": [
      {
        "id": "necromancy",
        "level": "basic",
        "faction": true
      },
      {
        "id": "battlemagic",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "fataldecay",
      "masterful": false
    },
    "extraSpells": [
      "necromancerwill"
    ],
    "army": [
      {
        "creature": "skeleton",
        "count": "20–27"
      },
      {
        "creature": "wight",
        "count": "11–15"
      },
      {
        "creature": "undeadpet",
        "count": "8–10"
      }
    ]
  },
  {
    "id": "eith",
    "ru": "Эйф",
    "en": "Eith",
    "faction": "grove",
    "type": "might",
    "stats": [
      2,
      1,
      2,
      2
    ],
    "portrait": "Grove/Eith.webp",
    "spec": {
      "ru": "Следопыт",
      "en": "Pathfinder",
      "category": "Передвижение",
      "effect": "Всегда передвигается по пересечённой местности без штрафа.",
      "growth": "Повышает радиус обзора на {good:1} и ещё на {good:1} за уровни героя: каждые 5.",
      "icon": "Grove/Specializations/Eith.webp"
    },
    "skills": [
      {
        "id": "murmuring",
        "level": "basic",
        "faction": true
      },
      {
        "id": "scouting",
        "level": "basic"
      }
    ],
    "spell": null,
    "extraSpells": [],
    "army": [
      {
        "creature": "faun",
        "count": "11–16"
      },
      {
        "creature": "hoplet",
        "count": "7–10"
      },
      {
        "creature": "vineiriyad",
        "count": "4–6"
      }
    ]
  },
  {
    "id": "gorelspearhead",
    "ru": "Горрел Копьеносец",
    "en": "Gorel Spearhead",
    "faction": "grove",
    "type": "might",
    "stats": [
      2,
      1,
      2,
      2
    ],
    "portrait": "Grove/Gorel_Spearhead.webp",
    "spec": {
      "ru": "Стрелок",
      "en": "Shooter",
      "category": "Армия",
      "effect": "Существа в его армии наносят {good:+10%} урона обычными атаками и ещё {good:+1%} за уровни героя: каждые 4. Кроме того, они наносят {good:+1%} урона в дальнем бою и на расстоянии за уровни героя: каждые 4.",
      "growth": "",
      "icon": "Grove/Specializations/Gorel_Spearhead.webp"
    },
    "skills": [
      {
        "id": "murmuring",
        "level": "basic",
        "faction": true
      },
      {
        "id": "offense",
        "level": "basic"
      }
    ],
    "spell": null,
    "extraSpells": [],
    "army": [
      {
        "creature": "faun",
        "count": "11–16"
      },
      {
        "creature": "hoplet",
        "count": "7–10"
      },
      {
        "creature": "vineiriyad",
        "count": "4–6"
      }
    ]
  },
  {
    "id": "gingertail",
    "ru": "Рыжехвостка",
    "en": "Gingertail",
    "faction": "grove",
    "type": "might",
    "stats": [
      2,
      1,
      2,
      2
    ],
    "portrait": "Grove/Gingertail.webp",
    "spec": {
      "ru": "Песнь фавнов",
      "en": "Faunsong",
      "category": "Существа",
      "effect": "Повышает прирост фавнов в ваших городах на {good:1}. В её армии они получают {good:+1} к скорости и инициативе, {good:+20%} к здоровью.",
      "growth": "Также они получают {good:+1} к атаке и защите за уровни героя: каждые 5. Фавны противника теряют такое же количество атаки и защиты.",
      "icon": "Grove/Specializations/Gingertail.webp",
      "creature": "faun"
    },
    "skills": [
      {
        "id": "murmuring",
        "level": "basic",
        "faction": true
      },
      {
        "id": "leadership",
        "level": "basic"
      }
    ],
    "spell": null,
    "extraSpells": [],
    "army": [
      {
        "creature": "faun",
        "count": "9–13"
      },
      {
        "creature": "faun",
        "count": "9–13"
      },
      {
        "creature": "faun",
        "count": "9–13"
      }
    ]
  },
  {
    "id": "oldpilgrim",
    "ru": "Старый пилигрим",
    "en": "Old Pilgrim",
    "faction": "grove",
    "type": "might",
    "stats": [
      2,
      1,
      2,
      2
    ],
    "portrait": "Grove/Old_Pilgrim.webp",
    "spec": {
      "ru": "Естественный отбор",
      "en": "Natural Selection",
      "category": "Искусное заклинание",
      "effect": "Владеет заклинанием «Искусная гильотина». Эта версия заклинания вдвое быстрее повышает урон, когда бьёт в одну цель.",
      "growth": "На время использования этого заклинания герой получает {good:+1} к силе магии за уровни героя: каждые 2.",
      "icon": "Grove/Specializations/Old_Pilgrim.webp"
    },
    "skills": [
      {
        "id": "murmuring",
        "level": "basic",
        "faction": true
      },
      {
        "id": "tactics",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "guillotine",
      "masterful": true
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "faun",
        "count": "11–16"
      },
      {
        "creature": "hoplet",
        "count": "7–10"
      },
      {
        "creature": "vineiriyad",
        "count": "4–6"
      }
    ]
  },
  {
    "id": "octavia",
    "ru": "Октавия",
    "en": "Octavia",
    "faction": "grove",
    "type": "might",
    "stats": [
      2,
      1,
      2,
      2
    ],
    "portrait": "Grove/Octavia.webp",
    "spec": {
      "ru": "Четырёхлистная подкова",
      "en": "Four-Leaf Horseshoe",
      "category": "Армия",
      "effect": "Получает {good:+1} к удаче и {good:+3%} к вероятности удачного удара за каждую единицу удачи.",
      "growth": "Этот бонус повышается на {good:1%} за уровни героя: каждые 4.",
      "icon": "Grove/Specializations/Octavia.webp"
    },
    "skills": [
      {
        "id": "murmuring",
        "level": "basic",
        "faction": true
      },
      {
        "id": "luck",
        "level": "basic"
      }
    ],
    "spell": null,
    "extraSpells": [],
    "army": [
      {
        "creature": "faun",
        "count": "11–16"
      },
      {
        "creature": "hoplet",
        "count": "7–10"
      },
      {
        "creature": "vineiriyad",
        "count": "4–6"
      }
    ]
  },
  {
    "id": "mreowa",
    "ru": "Мрява",
    "en": "Mreowa",
    "faction": "grove",
    "type": "might",
    "stats": [
      2,
      1,
      2,
      2
    ],
    "portrait": "Grove/Mreowa.webp",
    "spec": {
      "ru": "Блеск кристаллов",
      "en": "Charming Shine",
      "category": "Ресурсы",
      "effect": "Повышает количество кристаллов, найденных на карте, на {good:100%}.",
      "growth": "Ежедневно приносит {good:+1} кристаллов и ещё {good:+1} за уровни героя: каждые 5.",
      "icon": "Grove/Specializations/Mreowa.webp"
    },
    "skills": [
      {
        "id": "murmuring",
        "level": "basic",
        "faction": true
      },
      {
        "id": "combat",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "berserk",
      "masterful": false
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "faun",
        "count": "11–16"
      },
      {
        "creature": "hoplet",
        "count": "7–10"
      },
      {
        "creature": "vineiriyad",
        "count": "4–6"
      }
    ]
  },
  {
    "id": "faleor",
    "ru": "Фалеор",
    "en": "Faleor",
    "faction": "grove",
    "type": "might",
    "stats": [
      2,
      1,
      2,
      2
    ],
    "portrait": "Grove/Faleor.webp",
    "spec": {
      "ru": "След Кшмильи",
      "en": "Hksmilla's Step",
      "category": "Искусное заклинание",
      "effect": "Владеет заклинанием «Искусный огненный шар». Эта версия заклинания поражает большую площадь.",
      "growth": "На время использования этого заклинания герой получает {good:+1} к силе магии за уровни героя: каждые 2.",
      "icon": "Grove/Specializations/Faleor.webp"
    },
    "skills": [
      {
        "id": "murmuring",
        "level": "advanced",
        "faction": true
      }
    ],
    "spell": {
      "id": "fireball",
      "masterful": true
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "faun",
        "count": "11–16"
      },
      {
        "creature": "hoplet",
        "count": "7–10"
      },
      {
        "creature": "vineiriyad",
        "count": "4–6"
      }
    ]
  },
  {
    "id": "alluringsha",
    "ru": "Манящая Ш’а",
    "en": "Alluring Sh'a",
    "faction": "grove",
    "type": "might",
    "stats": [
      2,
      1,
      2,
      2
    ],
    "portrait": "Grove/Alluring_Sha.webp",
    "spec": {
      "ru": "Харизма",
      "en": "Charismatic",
      "category": "Навыки",
      "effect": "Полностью сохраняет армию, сбегая из боя с нейтральной армией.",
      "growth": "Получает {good:+10%} к силе убеждения при использовании дипломатии и ещё {good:+1%} за уровни героя: каждые 3.",
      "icon": "Grove/Specializations/Alluring_Sha.webp"
    },
    "skills": [
      {
        "id": "murmuring",
        "level": "basic",
        "faction": true
      },
      {
        "id": "diplomacy",
        "level": "basic"
      }
    ],
    "spell": null,
    "extraSpells": [],
    "army": [
      {
        "creature": "faun",
        "count": "11–16"
      },
      {
        "creature": "hoplet",
        "count": "7–10"
      },
      {
        "creature": "vineiriyad",
        "count": "4–6"
      }
    ]
  },
  {
    "id": "auntdaliar",
    "ru": "Тётушка Далиар",
    "en": "Aunt Daliar",
    "faction": "grove",
    "type": "might",
    "stats": [
      2,
      1,
      2,
      2
    ],
    "portrait": "Grove/Aunt_Daliar.webp",
    "spec": {
      "ru": "Тяга к знаниям",
      "en": "Wish to Learn",
      "category": "Развитие",
      "effect": "При повышении уровня получает дополнительные очки характеристик ({good:+1}) за уровни: каждые 2.",
      "growth": "Получает {good:+5%} опыта за уровни героя: каждые 2.",
      "icon": "Grove/Specializations/Aunt_Daliar.webp"
    },
    "skills": [
      {
        "id": "murmuring",
        "level": "basic",
        "faction": true
      },
      {
        "id": "insight",
        "level": "basic"
      }
    ],
    "spell": null,
    "extraSpells": [],
    "army": [
      {
        "creature": "faun",
        "count": "11–16"
      },
      {
        "creature": "hoplet",
        "count": "7–10"
      },
      {
        "creature": "vineiriyad",
        "count": "4–6"
      }
    ]
  },
  {
    "id": "vatawna",
    "ru": "Ватавна",
    "en": "Vatawna",
    "faction": "grove",
    "type": "magic",
    "stats": [
      1,
      2,
      2,
      2
    ],
    "portrait": "Grove/Vatawna.webp",
    "spec": {
      "ru": "Духовная мощь",
      "en": "Spiritual Vigor",
      "category": "Магия",
      "effect": "Может использовать походные заклинания на {good:1} раз в день больше.",
      "growth": "Получает {good:+20%} к максимальному запасу маны и ещё {good:+5%} за уровни героя: каждые 4.",
      "icon": "Grove/Specializations/Vatawna.webp"
    },
    "skills": [
      {
        "id": "murmuring",
        "level": "basic",
        "faction": true
      },
      {
        "id": "wisdom",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "primordialchaos",
      "masterful": false
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "faun",
        "count": "9–13"
      },
      {
        "creature": "hoplet",
        "count": "6–9"
      },
      {
        "creature": "vineiriyad",
        "count": "3–5"
      }
    ]
  },
  {
    "id": "eldertsskish",
    "ru": "Старейшина Тсс’киш",
    "en": "Elder Tss'kish",
    "faction": "grove",
    "type": "magic",
    "stats": [
      1,
      2,
      2,
      2
    ],
    "portrait": "Grove/Elder_Tsskish.webp",
    "spec": {
      "ru": "Старейшее дерево",
      "en": "Oldest Known Tree",
      "category": "Существа",
      "effect": "Повышает прирост заклинателей трав в ваших городах на {good:1}. В его армии они получают {good:+1} к скорости и инициативе, {good:+20%} к здоровью.",
      "growth": "Также они получают {good:+1} к атаке и защите за уровни героя: каждые 5. Заклинатели трав противника теряют такое же количество атаки и защиты.",
      "icon": "Grove/Specializations/Elder_Tsskish.webp",
      "creature": "herbomancer"
    },
    "skills": [
      {
        "id": "murmuring",
        "level": "basic",
        "faction": true
      },
      {
        "id": "thaumaturgy",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "energize",
      "masterful": false
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "faun",
        "count": "9–13"
      },
      {
        "creature": "herbomancer",
        "count": "3–4"
      }
    ]
  },
  {
    "id": "aeliniel",
    "ru": "Элиниэль",
    "en": "Aeliniel",
    "faction": "grove",
    "type": "magic",
    "stats": [
      1,
      2,
      2,
      2
    ],
    "portrait": "Grove/Aeliniel.webp",
    "spec": {
      "ru": "Тлеющие угли",
      "en": "Tempered Embers",
      "category": "Искусное заклинание",
      "effect": "Владеет заклинанием «Искусная стена огня». Под этой версией заклинания поджигаемые героем гексы горят больше раундов: {good:+2}.",
      "growth": "На время использования этого заклинания герой получает {good:+1} к силе магии за каждые 2 уровня героя.",
      "icon": "Grove/Specializations/Aeliniel.webp"
    },
    "skills": [
      {
        "id": "murmuring",
        "level": "basic",
        "faction": true
      },
      {
        "id": "primalmagic",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "firewall",
      "masterful": true
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "faun",
        "count": "9–13"
      },
      {
        "creature": "hoplet",
        "count": "6–9"
      },
      {
        "creature": "vineiriyad",
        "count": "3–5"
      }
    ]
  },
  {
    "id": "glacia",
    "ru": "Гласия",
    "en": "Glacia",
    "faction": "grove",
    "type": "magic",
    "stats": [
      1,
      2,
      2,
      2
    ],
    "portrait": "Grove/Glacia.webp",
    "spec": {
      "ru": "Ледяная стрела",
      "en": "Ice Bolt",
      "category": "Искусное заклинание",
      "effect": "Владеет заклинанием «Искусная ледяная стрела». Эта версия заклинания в два раза сильнее снижает инициативу цели.",
      "growth": "На время использования этого заклинания герой получает {good:+1} к силе магии за уровни героя: каждые 2.",
      "icon": "Grove/Specializations/Glacia.webp"
    },
    "skills": [
      {
        "id": "murmuring",
        "level": "basic",
        "faction": true
      },
      {
        "id": "primalmagic",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "icebolt",
      "masterful": true
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "faun",
        "count": "9–13"
      },
      {
        "creature": "hoplet",
        "count": "6–9"
      },
      {
        "creature": "vineiriyad",
        "count": "3–5"
      }
    ]
  },
  {
    "id": "vim",
    "ru": "Вим",
    "en": "Vim",
    "faction": "grove",
    "type": "magic",
    "stats": [
      1,
      2,
      2,
      2
    ],
    "portrait": "Grove/Vim.webp",
    "spec": {
      "ru": "Камнепад!",
      "en": "Rock It up!",
      "category": "Искусное заклинание",
      "effect": "Владеет заклинанием «Искусный завал». Для разрушения создаваемых этой версией заклинания преград по ним нужно нанести урон больше раз: {good:+1}.",
      "growth": "На время использования этого заклинания герой получает {good:+1} к силе магии за уровни героя: каждые 2.",
      "icon": "Grove/Specializations/Vim.webp"
    },
    "skills": [
      {
        "id": "murmuring",
        "level": "basic",
        "faction": true
      },
      {
        "id": "primalmagic",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "cavein",
      "masterful": true
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "faun",
        "count": "9–13"
      },
      {
        "creature": "hoplet",
        "count": "6–9"
      },
      {
        "creature": "vineiriyad",
        "count": "3–5"
      }
    ]
  },
  {
    "id": "halon",
    "ru": "Халон",
    "en": "Halon",
    "faction": "grove",
    "type": "magic",
    "stats": [
      1,
      2,
      2,
      2
    ],
    "portrait": "Grove/Halon.webp",
    "spec": {
      "ru": "Гром и молния",
      "en": "Thunder and Lightning",
      "category": "Искусное заклинание",
      "effect": "Владеет заклинанием «Искусная цепная молния». Эта версия заклинания теряет вдвое меньше урона от цели к цели.",
      "growth": "На время использования этого заклинания герой получает {good:+1} к силе магии за уровни героя: каждые 2.",
      "icon": "Grove/Specializations/Halon.webp"
    },
    "skills": [
      {
        "id": "murmuring",
        "level": "basic",
        "faction": true
      },
      {
        "id": "primalmagic",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "chainlightning",
      "masterful": true
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "faun",
        "count": "9–13"
      },
      {
        "creature": "hoplet",
        "count": "6–9"
      },
      {
        "creature": "vineiriyad",
        "count": "3–5"
      }
    ]
  },
  {
    "id": "echolily",
    "ru": "Эхолилия",
    "en": "Echolily",
    "faction": "grove",
    "type": "magic",
    "stats": [
      1,
      2,
      2,
      2
    ],
    "portrait": "Grove/Echolily.webp",
    "spec": {
      "ru": "Шепчущая копия",
      "en": "Murmuring Copy",
      "category": "Искусное заклинание",
      "effect": "Владеет заклинанием «Искусная зеркальная копия». Эту версию заклинания можно применять на существ противника.",
      "growth": "На время использования этого заклинания герой получает {good:+1} к силе магии за уровни героя: каждые 2.",
      "icon": "Grove/Specializations/Echolily.webp"
    },
    "skills": [
      {
        "id": "murmuring",
        "level": "basic",
        "faction": true
      },
      {
        "id": "arcanemagic",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "mirrorcopy",
      "masterful": true
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "faun",
        "count": "9–13"
      },
      {
        "creature": "hoplet",
        "count": "6–9"
      },
      {
        "creature": "vineiriyad",
        "count": "3–5"
      }
    ]
  },
  {
    "id": "sullie",
    "ru": "Сулли",
    "en": "Sullie",
    "faction": "grove",
    "type": "magic",
    "stats": [
      1,
      2,
      2,
      2
    ],
    "portrait": "Grove/Sullie.webp",
    "spec": {
      "ru": "Рождённая среди шёпотов",
      "en": "Murmurwood Native",
      "category": "Аватар",
      "effect": "Призываемый ею аватар неуязвим для магического урона.",
      "growth": "При расчёте его характеристик учитывается {good:+1} СМ за уровни героя: каждые 2.",
      "icon": "Grove/Specializations/Sullie.webp"
    },
    "skills": [
      {
        "id": "murmuring",
        "level": "basic",
        "faction": true
      },
      {
        "id": "summonavatar",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "weakeningray",
      "masterful": false
    },
    "extraSpells": [
      "basicsummonavatar"
    ],
    "army": [
      {
        "creature": "faun",
        "count": "9–13"
      },
      {
        "creature": "hoplet",
        "count": "6–9"
      },
      {
        "creature": "vineiriyad",
        "count": "3–5"
      }
    ]
  },
  {
    "id": "theminstrel",
    "ru": "Менестрель",
    "en": "The Minstrel",
    "faction": "grove",
    "type": "magic",
    "stats": [
      1,
      2,
      2,
      2
    ],
    "portrait": "Grove/The_Minstrel.webp",
    "spec": {
      "ru": "Бродячий музыкант",
      "en": "Wandering Musician",
      "category": "Концентрация",
      "effect": "Противник теряет столько же очков концентрации.",
      "growth": "В начале каждого раунда боя, кроме первого, генерирует дополнительные очки концентрации ({good:+2}) и ещё {good:+1} за уровни героя: каждые 3.",
      "icon": "Grove/Specializations/The_Minstrel.webp"
    },
    "skills": [
      {
        "id": "murmuring",
        "level": "basic",
        "faction": true
      },
      {
        "id": "battlemagic",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "energyexplosion",
      "masterful": false
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "faun",
        "count": "9–13"
      },
      {
        "creature": "hoplet",
        "count": "6–9"
      },
      {
        "creature": "vineiriyad",
        "count": "3–5"
      }
    ]
  },
  {
    "id": "niev",
    "ru": "Нив",
    "en": "Niev",
    "faction": "hive",
    "type": "might",
    "stats": [
      4,
      0,
      2,
      1
    ],
    "portrait": "Hive/Niev.webp",
    "spec": {
      "ru": "Стрелок",
      "en": "Shooter",
      "category": "Армия",
      "effect": "Существа в её армии наносят {good:+10%} урона обычными атаками и ещё {good:+1%} за уровни героя: каждые 4. Кроме того, они наносят {good:+1%} урона в дальнем бою и на расстоянии за уровни героя: каждые 4.",
      "growth": "",
      "icon": "Hive/Specializations/Niev.webp"
    },
    "skills": [
      {
        "id": "summonswarm",
        "level": "basic",
        "faction": true
      },
      {
        "id": "offense",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "favorablewind",
      "masterful": false
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "parasite",
        "count": "18–25"
      },
      {
        "creature": "locust",
        "count": "10–14"
      },
      {
        "creature": "hornet",
        "count": "5–7"
      }
    ]
  },
  {
    "id": "pauper",
    "ru": "Нищенка",
    "en": "Pauper",
    "faction": "hive",
    "type": "might",
    "stats": [
      4,
      0,
      2,
      1
    ],
    "portrait": "Hive/Pauper.webp",
    "spec": {
      "ru": "Кусачие блохи",
      "en": "Flea Bites",
      "category": "Армия",
      "effect": "Даёт {good:+1} к скорости всех дружественных существ и ещё {good:+1} за уровни героя: каждые 8.",
      "growth": "",
      "icon": "Hive/Specializations/Pauper.webp"
    },
    "skills": [
      {
        "id": "summonswarm",
        "level": "basic",
        "faction": true
      },
      {
        "id": "battlecraft",
        "level": "basic"
      }
    ],
    "spell": null,
    "extraSpells": [],
    "army": [
      {
        "creature": "parasite",
        "count": "18–25"
      },
      {
        "creature": "locust",
        "count": "10–14"
      },
      {
        "creature": "hornet",
        "count": "5–7"
      }
    ]
  },
  {
    "id": "maelstrom",
    "ru": "Вихрь",
    "en": "Maelstrom",
    "faction": "hive",
    "type": "might",
    "stats": [
      4,
      0,
      2,
      1
    ],
    "portrait": "Hive/Maelstrom.webp",
    "spec": {
      "ru": "Разорительная мощь",
      "en": "Reave Away",
      "category": "Существа",
      "effect": "Повышает прирост разорителей в ваших городах на {good:1}. В его армии они получают {good:+1} к скорости и инициативе, {good:+20%} к здоровью.",
      "growth": "Также они получают {good:+1} к атаке и защите за уровни героя: каждые 5. Разорители противника теряют такое же количество атаки и защиты.",
      "icon": "Hive/Specializations/Maelstrom.webp",
      "creature": "reaver"
    },
    "skills": [
      {
        "id": "summonswarm",
        "level": "basic",
        "faction": true
      },
      {
        "id": "luck",
        "level": "basic"
      }
    ],
    "spell": null,
    "extraSpells": [],
    "army": [
      {
        "creature": "parasite",
        "count": "18–25"
      },
      {
        "creature": "reaver",
        "count": "3–4"
      }
    ]
  },
  {
    "id": "nor",
    "ru": "Нор",
    "en": "Nor",
    "faction": "hive",
    "type": "might",
    "stats": [
      4,
      0,
      2,
      1
    ],
    "portrait": "Hive/Nor.webp",
    "spec": {
      "ru": "Тяга к знаниям",
      "en": "Wish to Learn",
      "category": "Развитие",
      "effect": "При повышении уровня получает дополнительные очки характеристик ({good:+1}) за уровни: каждые 2.",
      "growth": "Получает {good:+5%} опыта за уровни героя: каждые 2.",
      "icon": "Hive/Specializations/Nor.webp"
    },
    "skills": [
      {
        "id": "summonswarm",
        "level": "basic",
        "faction": true
      },
      {
        "id": "insight",
        "level": "basic"
      }
    ],
    "spell": null,
    "extraSpells": [],
    "army": [
      {
        "creature": "parasite",
        "count": "18–25"
      },
      {
        "creature": "locust",
        "count": "10–14"
      },
      {
        "creature": "hornet",
        "count": "5–7"
      }
    ]
  },
  {
    "id": "zorantheselffounded",
    "ru": "Зоран Самосотворённый",
    "en": "Zoran, the Self-Founded",
    "faction": "hive",
    "type": "might",
    "stats": [
      4,
      0,
      2,
      1
    ],
    "portrait": "Hive/Zoran_the_Self_Founded.webp",
    "spec": {
      "ru": "Чревнефикация",
      "en": "Waurmification",
      "category": "Существа",
      "effect": "Повышает прирост чревней в ваших городах на {good:1}. В его армии они получают {good:+1} к скорости и инициативе, {good:+20%} к здоровью.",
      "growth": "Также они получают {good:+1} к атаке и защите за уровни героя: каждые 5. Чревни противника теряют такое же количество атаки и защиты.",
      "icon": "Hive/Specializations/Zoran_the_Self_Founded.webp",
      "creature": "waurms"
    },
    "skills": [
      {
        "id": "summonswarm",
        "level": "basic",
        "faction": true
      },
      {
        "id": "defense",
        "level": "basic"
      }
    ],
    "spell": null,
    "extraSpells": [],
    "army": [
      {
        "creature": "waurms",
        "count": "2"
      }
    ]
  },
  {
    "id": "cursondukeofrage",
    "ru": "Курсон, герцог гнева",
    "en": "Curson, Duke of Rage",
    "faction": "hive",
    "type": "might",
    "stats": [
      4,
      0,
      2,
      1
    ],
    "portrait": "Hive/Curson_Duke_of_Rage.webp",
    "spec": {
      "ru": "Устрашающий удар",
      "en": "Intimidating Strike",
      "category": "Удар героя",
      "effect": "Дополнительно снижает инициативу цели на {good:1} до конца боя. Эффект суммируется.",
      "growth": "Его удар героя наносит {good:+10} базового урона и ещё {good:+5} за уровни героя: каждые 6.",
      "icon": "Hive/Specializations/Curson_Duke_of_Rage.webp"
    },
    "skills": [
      {
        "id": "summonswarm",
        "level": "basic",
        "faction": true
      },
      {
        "id": "combat",
        "level": "basic"
      }
    ],
    "spell": null,
    "extraSpells": [],
    "army": [
      {
        "creature": "parasite",
        "count": "18–25"
      },
      {
        "creature": "locust",
        "count": "10–14"
      },
      {
        "creature": "hornet",
        "count": "5–7"
      }
    ]
  },
  {
    "id": "lo",
    "ru": "Ло",
    "en": "Lo",
    "faction": "hive",
    "type": "might",
    "stats": [
      4,
      0,
      2,
      1
    ],
    "portrait": "Hive/Lo.webp",
    "spec": {
      "ru": "Падальщица",
      "en": "Scavenger",
      "category": "Существа",
      "effect": "Повышает прирост саранчи в ваших городах на {good:1}. В её армии она получает {good:+1} к скорости и инициативе, {good:+20%} к здоровью.",
      "growth": "Также она получает {good:+1} к атаке и защите за уровни героя: каждые 5. Саранча противника теряет такое же количество атаки и защиты.",
      "icon": "Hive/Specializations/Lo.webp",
      "creature": "locust"
    },
    "skills": [
      {
        "id": "summonswarm",
        "level": "basic",
        "faction": true
      },
      {
        "id": "recruitment",
        "level": "basic"
      }
    ],
    "spell": null,
    "extraSpells": [],
    "army": [
      {
        "creature": "locust",
        "count": "8–12"
      },
      {
        "creature": "locust",
        "count": "8–12"
      },
      {
        "creature": "locust",
        "count": "8–12"
      }
    ]
  },
  {
    "id": "goldentongue",
    "ru": "Златоуст",
    "en": "Goldentongue",
    "faction": "hive",
    "type": "might",
    "stats": [
      4,
      0,
      2,
      1
    ],
    "portrait": "Hive/Goldentongue.webp",
    "spec": {
      "ru": "Вдохновитель",
      "en": "Rousing Presence",
      "category": "Армия",
      "effect": "Повышает боевой дух дружественных существ на {good:1} и даёт за каждую единицу боевого духа {good:+2%} к вероятности выполнения дополнительного хода.",
      "growth": "Этот бонус повышается на {good:1%} за уровни героя: каждые 6.",
      "icon": "Hive/Specializations/Goldentongue.webp"
    },
    "skills": [
      {
        "id": "summonswarm",
        "level": "basic",
        "faction": true
      },
      {
        "id": "leadership",
        "level": "basic"
      }
    ],
    "spell": null,
    "extraSpells": [],
    "army": [
      {
        "creature": "parasite",
        "count": "18–25"
      },
      {
        "creature": "locust",
        "count": "10–14"
      },
      {
        "creature": "hornet",
        "count": "5–7"
      }
    ]
  },
  {
    "id": "abigordukeofbattle",
    "ru": "Абигор, герцог битвы",
    "en": "Abigor, Duke of Battle",
    "faction": "hive",
    "type": "might",
    "stats": [
      4,
      0,
      2,
      1
    ],
    "portrait": "Hive/Abigor_Duke_of_Battle.webp",
    "spec": {
      "ru": "Гроссмейстер",
      "en": "Chessmaster",
      "category": "Армия",
      "effect": "Получает {good:+1} гекс к радиусу расстановки существ в тактической фазе и может видеть расстановку нейтральных противников.",
      "growth": "Существа в его армии получают {good:+1} к инициативе за уровни героя: каждые 6.",
      "icon": "Hive/Specializations/Abigor_Duke_of_Battle.webp"
    },
    "skills": [
      {
        "id": "summonswarm",
        "level": "basic",
        "faction": true
      },
      {
        "id": "tactics",
        "level": "basic"
      }
    ],
    "spell": null,
    "extraSpells": [],
    "army": [
      {
        "creature": "parasite",
        "count": "18–25"
      },
      {
        "creature": "locust",
        "count": "10–14"
      },
      {
        "creature": "hornet",
        "count": "5–7"
      }
    ]
  },
  {
    "id": "fleu",
    "ru": "Флё",
    "en": "Fleu",
    "faction": "hive",
    "type": "magic",
    "stats": [
      1,
      0,
      4,
      2
    ],
    "portrait": "Hive/Fleu.webp",
    "spec": {
      "ru": "Путник",
      "en": "Wayfarer",
      "category": "Передвижение",
      "effect": "Значительно эффективнее передвигается по дорогам.",
      "growth": "Получает {good:+5%} очков движения за уровни героя: каждые 8.",
      "icon": "Hive/Specializations/Fleu.webp"
    },
    "skills": [
      {
        "id": "summonswarm",
        "level": "basic",
        "faction": true
      },
      {
        "id": "logistics",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "doreathstide",
      "masterful": false
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "parasite",
        "count": "14–20"
      },
      {
        "creature": "locust",
        "count": "8–12"
      },
      {
        "creature": "hornet",
        "count": "4–6"
      }
    ]
  },
  {
    "id": "xirr",
    "ru": "Зирр",
    "en": "Xirr",
    "faction": "hive",
    "type": "magic",
    "stats": [
      1,
      0,
      4,
      2
    ],
    "portrait": "Hive/Xirr.webp",
    "spec": {
      "ru": "Сопротивляется стихиям",
      "en": "Resistant to Elements",
      "category": "Защита",
      "effect": "Неуязвим для отрицательных эффектов в бою и на карте приключений.",
      "growth": "Существа в его армии получают {good:–10%} магического урона и ещё {good:–2%} за уровни героя: каждые 3.",
      "icon": "Hive/Specializations/Xirr.webp"
    },
    "skills": [
      {
        "id": "summonswarm",
        "level": "basic",
        "faction": true
      },
      {
        "id": "resistance",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "vengeance",
      "masterful": false
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "parasite",
        "count": "14–20"
      },
      {
        "creature": "locust",
        "count": "8–12"
      },
      {
        "creature": "hornet",
        "count": "4–6"
      }
    ]
  },
  {
    "id": "bathymdukeofjewels",
    "ru": "Базим, герцог рубинов",
    "en": "Bathym, Duke of Jewels",
    "faction": "hive",
    "type": "magic",
    "stats": [
      1,
      0,
      4,
      2
    ],
    "portrait": "Hive/Bathym_Duke_of_Jewels.webp",
    "spec": {
      "ru": "Блеск кристаллов",
      "en": "Charming Shine",
      "category": "Ресурсы",
      "effect": "Повышает количество кристаллов, найденных на карте, на {good:100%}.",
      "growth": "Ежедневно приносит {good:+1} кристаллов и ещё {good:+1} за уровни героя: каждые 5.",
      "icon": "Hive/Specializations/Bathym_Duke_of_Jewels.webp"
    },
    "skills": [
      {
        "id": "summonswarm",
        "level": "basic",
        "faction": true
      },
      {
        "id": "economy",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "groundsight",
      "masterful": false
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "parasite",
        "count": "14–20"
      },
      {
        "creature": "locust",
        "count": "8–12"
      },
      {
        "creature": "hornet",
        "count": "4–6"
      }
    ]
  },
  {
    "id": "leira",
    "ru": "Лейра",
    "en": "Leira",
    "faction": "hive",
    "type": "magic",
    "stats": [
      1,
      0,
      4,
      2
    ],
    "portrait": "Hive/Leira.webp",
    "spec": {
      "ru": "Жало",
      "en": "Stinging",
      "category": "Существа",
      "effect": "Повышает прирост шершней в ваших городах на {good:1}. В её армии они получают {good:+1} к скорости и инициативе, {good:+20%} к здоровью.",
      "growth": "Также они получают {good:+1} к атаке и защите за уровни героя: каждые 5. Шершни противника теряют такое же количество атаки и защиты.",
      "icon": "Hive/Specializations/Leira.webp",
      "creature": "hornet"
    },
    "skills": [
      {
        "id": "summonswarm",
        "level": "basic",
        "faction": true
      },
      {
        "id": "firstaid",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "wean",
      "masterful": false
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "hornet",
        "count": "3–5"
      },
      {
        "creature": "hornet",
        "count": "3–5"
      },
      {
        "creature": "hornet",
        "count": "3–5"
      }
    ]
  },
  {
    "id": "groo",
    "ru": "Гру",
    "en": "Groo",
    "faction": "hive",
    "type": "magic",
    "stats": [
      1,
      0,
      4,
      2
    ],
    "portrait": "Hive/Groo.webp",
    "spec": {
      "ru": "Сын всех матерей",
      "en": "Son of All Mothers",
      "category": "Существа",
      "effect": "Повышает прирост королев роя в ваших городах на {good:1}. В его армии они получают {good:+1} к скорости и инициативе, {good:+20%} к здоровью.",
      "growth": "Также они получают {good:+1} к атаке и защите за уровни героя: каждые 5. Королевы роя противника теряют такое же количество атаки и защиты.",
      "icon": "Hive/Specializations/Groo.webp",
      "creature": "hivequeen"
    },
    "skills": [
      {
        "id": "summonswarm",
        "level": "basic",
        "faction": true
      },
      {
        "id": "wisdom",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "sleep",
      "masterful": false
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "parasite",
        "count": "14–20"
      },
      {
        "creature": "locust",
        "count": "8–12"
      },
      {
        "creature": "hornet",
        "count": "4–6"
      }
    ]
  },
  {
    "id": "mila",
    "ru": "Мила",
    "en": "Mila",
    "faction": "hive",
    "type": "magic",
    "stats": [
      1,
      0,
      4,
      2
    ],
    "portrait": "Hive/Mila.webp",
    "spec": {
      "ru": "Взмах крыла",
      "en": "Wingflap",
      "category": "Искусное заклинание",
      "effect": "Владеет заклинанием «Искусное ускорение». Эта версия заклинания действует на всех дружественных существ.",
      "growth": "На время использования этого заклинания герой получает {good:+1} к силе магии за уровни героя: каждые 2.",
      "icon": "Hive/Specializations/Mila.webp"
    },
    "skills": [
      {
        "id": "summonswarm",
        "level": "basic",
        "faction": true
      },
      {
        "id": "daylightmagic",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "haste",
      "masterful": true
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "parasite",
        "count": "14–20"
      },
      {
        "creature": "locust",
        "count": "8–12"
      },
      {
        "creature": "hornet",
        "count": "4–6"
      }
    ]
  },
  {
    "id": "oriax",
    "ru": "Ориакс",
    "en": "Oriax",
    "faction": "hive",
    "type": "magic",
    "stats": [
      1,
      0,
      4,
      2
    ],
    "portrait": "Hive/Oriax.webp",
    "spec": {
      "ru": "И тут, и там",
      "en": "Here and There",
      "category": "Искусное заклинание",
      "effect": "Владеет заклинанием «Искусный скачок». Эту версию заклинания можно применять на существ противника.",
      "growth": "Стоимость использования этого заклинания снижена на {good:-1} маны за уровни героя: каждые 3.",
      "icon": "Hive/Specializations/Oriax.webp"
    },
    "skills": [
      {
        "id": "summonswarm",
        "level": "basic",
        "faction": true
      },
      {
        "id": "battlemagic",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "blink",
      "masterful": true
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "parasite",
        "count": "14–20"
      },
      {
        "creature": "locust",
        "count": "8–12"
      },
      {
        "creature": "hornet",
        "count": "4–6"
      }
    ]
  },
  {
    "id": "khariseth",
    "ru": "Харисет",
    "en": "Khariseth",
    "faction": "hive",
    "type": "magic",
    "stats": [
      1,
      0,
      4,
      2
    ],
    "portrait": "Hive/Khariseth.webp",
    "spec": {
      "ru": "Первородная материя",
      "en": "Primal Weaving",
      "category": "Магия",
      "effect": "Использование первородных заклинаний не блокирует другие заклинания этой школы. Герой противника не может применять первородные заклинания.",
      "growth": "Получает дополнительные уровни ко всем первородным заклинаниям: {good:+1} и ещё {good:+1} за уровни героя: каждые 8.",
      "icon": "Hive/Specializations/Khariseth.webp"
    },
    "skills": [
      {
        "id": "summonswarm",
        "level": "basic",
        "faction": true
      },
      {
        "id": "primalmagic",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "fireball",
      "masterful": false
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "parasite",
        "count": "14–20"
      },
      {
        "creature": "locust",
        "count": "8–12"
      },
      {
        "creature": "hornet",
        "count": "4–6"
      }
    ]
  },
  {
    "id": "tavi",
    "ru": "Тави",
    "en": "Tavi",
    "faction": "hive",
    "type": "magic",
    "stats": [
      1,
      0,
      4,
      2
    ],
    "portrait": "Hive/Tavi.webp",
    "spec": {
      "ru": "Размножение",
      "en": "Proliferation",
      "category": "Навыки",
      "effect": "Призванные ею огненные личинки получают {good:+4%} здоровья и ещё {good:+2%} за уровни героя: каждые 3.",
      "growth": "",
      "icon": "Hive/Specializations/Tavi.webp"
    },
    "skills": [
      {
        "id": "summonswarm",
        "level": "advanced",
        "faction": true
      }
    ],
    "spell": {
      "id": "antimagic",
      "masterful": false
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "parasite",
        "count": "14–20"
      },
      {
        "creature": "locust",
        "count": "8–12"
      },
      {
        "creature": "hornet",
        "count": "4–6"
      }
    ]
  },
  {
    "id": "nihil",
    "ru": "Нигиль",
    "en": "Nihil",
    "faction": "schism",
    "type": "might",
    "stats": [
      3,
      1,
      1,
      2
    ],
    "portrait": "Schism/Nihil.webp",
    "spec": {
      "ru": "Путник",
      "en": "Wayfarer",
      "category": "Передвижение",
      "effect": "Значительно эффективнее передвигается по дорогам.",
      "growth": "Получает {good:+5%} очков движения за уровни героя: каждые 8.",
      "icon": "Schism/Specializations/Nihil.webp"
    },
    "skills": [
      {
        "id": "abyssalcommunion",
        "level": "basic",
        "faction": true
      },
      {
        "id": "logistics",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "energize",
      "masterful": false
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "rashoth",
        "count": "15–20"
      },
      {
        "creature": "cultist",
        "count": "8–11"
      },
      {
        "creature": "agashothrider",
        "count": "5–7"
      }
    ]
  },
  {
    "id": "blackhorn",
    "ru": "Чернорог",
    "en": "Blackhorn",
    "faction": "schism",
    "type": "might",
    "stats": [
      3,
      1,
      1,
      2
    ],
    "portrait": "Schism/Blackhorn.webp",
    "spec": {
      "ru": "Заклинатель",
      "en": "Spellweaver",
      "category": "Магия",
      "effect": "Наносит {good:+15%} урона заклинаниями и ещё {good:+5%} за уровни героя: каждые 3. Урон от заклинаний героя противника снижается на такое же значение.",
      "growth": "",
      "icon": "Schism/Specializations/Blackhorn.webp"
    },
    "skills": [
      {
        "id": "abyssalcommunion",
        "level": "basic",
        "faction": true
      },
      {
        "id": "sorcery",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "icebolt",
      "masterful": false
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "rashoth",
        "count": "15–20"
      },
      {
        "creature": "cultist",
        "count": "8–11"
      },
      {
        "creature": "agashothrider",
        "count": "5–7"
      }
    ]
  },
  {
    "id": "matastalathewhite",
    "ru": "Матастала Белая",
    "en": "Matastala the White",
    "faction": "schism",
    "type": "might",
    "stats": [
      3,
      1,
      1,
      2
    ],
    "portrait": "Schism/Matastala_the_White.webp",
    "spec": {
      "ru": "Гроссмейстер",
      "en": "Chessmaster",
      "category": "Армия",
      "effect": "Получает {good:+1} гекс к радиусу расстановки существ в тактической фазе и может видеть расстановку нейтральных противников.",
      "growth": "Существа в её армии получают {good:+1} к инициативе за уровни героя: каждые 6.",
      "icon": "Schism/Specializations/Matastala_the_White.webp"
    },
    "skills": [
      {
        "id": "abyssalcommunion",
        "level": "basic",
        "faction": true
      },
      {
        "id": "tactics",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "opticalillusion",
      "masterful": false
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "rashoth",
        "count": "15–20"
      },
      {
        "creature": "cultist",
        "count": "8–11"
      },
      {
        "creature": "agashothrider",
        "count": "5–7"
      }
    ]
  },
  {
    "id": "janhei",
    "ru": "Янхей",
    "en": "Jänhei",
    "faction": "schism",
    "type": "might",
    "stats": [
      3,
      1,
      1,
      2
    ],
    "portrait": "Schism/Janhei.webp",
    "spec": {
      "ru": "Ловкач",
      "en": "Roguish",
      "category": "Существа",
      "effect": "Повышает прирост культистов в ваших городах на {good:1}. В его армии они получают {good:+1} к скорости и инициативе, {good:+20%} к здоровью.",
      "growth": "Также они получают {good:+1} к атаке и защите за уровни героя: каждые 5. Культисты противника теряют такое же количество атаки и защиты.",
      "icon": "Schism/Specializations/Janhei.webp",
      "creature": "cultist"
    },
    "skills": [
      {
        "id": "abyssalcommunion",
        "level": "basic",
        "faction": true
      },
      {
        "id": "battlecraft",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "earlystart",
      "masterful": false
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "cultist",
        "count": "8–11"
      },
      {
        "creature": "cultist",
        "count": "8–11"
      },
      {
        "creature": "cultist",
        "count": "8–11"
      }
    ]
  },
  {
    "id": "maramatha",
    "ru": "Мара Матха",
    "en": "Mara Mat'ha",
    "faction": "schism",
    "type": "might",
    "stats": [
      3,
      1,
      1,
      2
    ],
    "portrait": "Schism/Mara_Matha.webp",
    "spec": {
      "ru": "Собратья в холодной крови",
      "en": "Coldblood Siblings",
      "category": "Существа",
      "effect": "Повышает прирост наездников на ага’шотхах в ваших городах на {good:1}. В его армии они получают {good:+1} к скорости и инициативе, {good:+20%} к здоровью.",
      "growth": "Также они получают {good:+1} к атаке и защите за уровни героя: каждые 5. Наездники на ага’шотхах противника теряют такое же количество атаки и защиты.",
      "icon": "Schism/Specializations/Mara_Matha.webp",
      "creature": "agashothrider"
    },
    "skills": [
      {
        "id": "abyssalcommunion",
        "level": "advanced",
        "faction": true
      }
    ],
    "spell": {
      "id": "unnaturalcalm",
      "masterful": false
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "agashothrider",
        "count": "4–6"
      },
      {
        "creature": "agashothrider",
        "count": "4–6"
      },
      {
        "creature": "agashothrider",
        "count": "4–6"
      }
    ]
  },
  {
    "id": "theironmaster",
    "ru": "Железный Господин",
    "en": "The Iron Master",
    "faction": "schism",
    "type": "might",
    "stats": [
      3,
      1,
      1,
      2
    ],
    "portrait": "Schism/The_Iron_Master.webp",
    "spec": {
      "ru": "Сковывающие цепи",
      "en": "Leash of Chains",
      "category": "Существа",
      "effect": "Повышает прирост конкубин в ваших городах на {good:1}. В его армии они получают {good:+1} к скорости и инициативе, {good:+20%} к здоровью.",
      "growth": "Также они получают {good:+1} к атаке и защите за уровни героя: каждые 5. Конкубины противника теряют такое же количество атаки и защиты.",
      "icon": "Schism/Specializations/The_Iron_Master.webp",
      "creature": "concubus"
    },
    "skills": [
      {
        "id": "abyssalcommunion",
        "level": "basic",
        "faction": true
      },
      {
        "id": "firstaid",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "silence",
      "masterful": false
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "rashoth",
        "count": "15–20"
      },
      {
        "creature": "concubus",
        "count": "3–4"
      }
    ]
  },
  {
    "id": "walkha",
    "ru": "Вальха",
    "en": "Wal'kha",
    "faction": "schism",
    "type": "might",
    "stats": [
      3,
      1,
      1,
      2
    ],
    "portrait": "Schism/Walkha.webp",
    "spec": {
      "ru": "Первородная материя",
      "en": "Primal Weaving",
      "category": "Магия",
      "effect": "Использование первородных заклинаний не блокирует другие заклинания этой школы. Герой противника не может применять первородные заклинания.",
      "growth": "Получает дополнительные уровни ко всем первородным заклинаниям: {good:+1} и ещё {good:+1} за уровни героя: каждые 8.",
      "icon": "Schism/Specializations/Walkha.webp"
    },
    "skills": [
      {
        "id": "abyssalcommunion",
        "level": "basic",
        "faction": true
      },
      {
        "id": "primalmagic",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "lightningbolt",
      "masterful": false
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "rashoth",
        "count": "15–20"
      },
      {
        "creature": "cultist",
        "count": "8–11"
      },
      {
        "creature": "agashothrider",
        "count": "5–7"
      }
    ]
  },
  {
    "id": "changelingurgo",
    "ru": "Урго-подменыш",
    "en": "Changeling Urgo",
    "faction": "schism",
    "type": "might",
    "stats": [
      3,
      1,
      1,
      2
    ],
    "portrait": "Schism/Changeling_Urgo.webp",
    "spec": {
      "ru": "Переменчивая сущность",
      "en": "Everchanging Essence",
      "category": "Аватар",
      "effect": "Призываемый Урго аватар в начале своего хода получает барьер, который один раз поглощает любой получаемый им урон.",
      "growth": "При расчёте характеристик аватара учитывается {good:+1} СМ за уровни героя: каждые 2.",
      "icon": "Schism/Specializations/Changeling_Urgo.webp"
    },
    "skills": [
      {
        "id": "abyssalcommunion",
        "level": "basic",
        "faction": true
      },
      {
        "id": "summonavatar",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "shackles",
      "masterful": false
    },
    "extraSpells": [
      "basicsummonavatar"
    ],
    "army": [
      {
        "creature": "rashoth",
        "count": "15–20"
      },
      {
        "creature": "cultist",
        "count": "8–11"
      },
      {
        "creature": "agashothrider",
        "count": "5–7"
      }
    ]
  },
  {
    "id": "martyrtho",
    "ru": "Мученик Тхо",
    "en": "Martyr Tho",
    "faction": "schism",
    "type": "might",
    "stats": [
      3,
      1,
      1,
      2
    ],
    "portrait": "Schism/Martyr_Tho.webp",
    "spec": {
      "ru": "Алхимик",
      "en": "Alchemist",
      "category": "Ресурсы",
      "effect": "Повышает количество ртути, найденной на карте, на {good:100%}.",
      "growth": "Ежедневно приносит {good:+1} ртути и ещё {good:+1} за уровни героя: каждые 5.",
      "icon": "Schism/Specializations/Martyr_Tho.webp"
    },
    "skills": [
      {
        "id": "abyssalcommunion",
        "level": "basic",
        "faction": true
      },
      {
        "id": "arcanemagic",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "assemble",
      "masterful": false
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "rashoth",
        "count": "15–20"
      },
      {
        "creature": "cultist",
        "count": "8–11"
      },
      {
        "creature": "agashothrider",
        "count": "5–7"
      }
    ]
  },
  {
    "id": "grellekhthebetrayer",
    "ru": "Предатель Греллех",
    "en": "Grellekh the Betrayer",
    "faction": "schism",
    "type": "magic",
    "stats": [
      1,
      1,
      3,
      2
    ],
    "portrait": "Schism/Grellekh_the_Betrayer.webp",
    "spec": {
      "ru": "Боец",
      "en": "Fighter",
      "category": "Армия",
      "effect": "Существа в его армии наносят {good:+10%} урона обычными атаками и ещё {good:+1%} за уровни героя: каждые 4. Кроме того, они наносят {good:+1%} урона в ближнем бою за уровни героя: каждые 4.",
      "growth": "",
      "icon": "Schism/Specializations/Grellekh_the_Betrayer.webp"
    },
    "skills": [
      {
        "id": "abyssalcommunion",
        "level": "basic",
        "faction": true
      },
      {
        "id": "offense",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "enlargeshadow",
      "masterful": false
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "rashoth",
        "count": "15–20"
      },
      {
        "creature": "cultist",
        "count": "8–11"
      },
      {
        "creature": "agashothrider",
        "count": "5–7"
      }
    ]
  },
  {
    "id": "icequeenhelghat",
    "ru": "Хель’Гхат, снежная королева",
    "en": "Icequeen Hel'Ghat",
    "faction": "schism",
    "type": "magic",
    "stats": [
      1,
      1,
      3,
      2
    ],
    "portrait": "Schism/Icequeen_HelGhat.webp",
    "spec": {
      "ru": "Ледяное сердце",
      "en": "Heart of Ice",
      "category": "Армия",
      "effect": "Существа в её армии получают {good:–10%} урона от обычных атак и ещё {good:–1%} за уровни героя: каждые 4. Кроме того, они получают {good:–1%} урона в ближнем бою за уровни героя: каждые 4.",
      "growth": "",
      "icon": "Schism/Specializations/Icequeen_HelGhat.webp"
    },
    "skills": [
      {
        "id": "abyssalcommunion",
        "level": "basic",
        "faction": true
      },
      {
        "id": "defense",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "shortenshadow",
      "masterful": false
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "rashoth",
        "count": "15–20"
      },
      {
        "creature": "cultist",
        "count": "8–11"
      },
      {
        "creature": "agashothrider",
        "count": "5–7"
      }
    ]
  },
  {
    "id": "kwinri",
    "ru": "Квинри",
    "en": "Kwinri",
    "faction": "schism",
    "type": "magic",
    "stats": [
      1,
      1,
      3,
      2
    ],
    "portrait": "Schism/Kwinri.webp",
    "spec": {
      "ru": "Простенький призыв",
      "en": "Low Summoning",
      "category": "Существа",
      "effect": "Повышает прирост ра’шотхов в ваших городах на {good:1}. В её армии они получают {good:+1} к скорости и инициативе, {good:+20%} к здоровью.",
      "growth": "Также они получают {good:+1} к атаке и защите за уровни героя: каждые 5. Ра’шотхи противника теряют такое же количество атаки и защиты.",
      "icon": "Schism/Specializations/Kwinri.webp",
      "creature": "rashoth"
    },
    "skills": [
      {
        "id": "abyssalcommunion",
        "level": "basic",
        "faction": true
      },
      {
        "id": "recruitment",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "riposte",
      "masterful": false
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "rashoth",
        "count": "12–16"
      },
      {
        "creature": "rashoth",
        "count": "12–16"
      },
      {
        "creature": "rashoth",
        "count": "12–16"
      }
    ]
  },
  {
    "id": "theeyecollective",
    "ru": "Сонм Очей",
    "en": "The Eye Collective",
    "faction": "schism",
    "type": "magic",
    "stats": [
      1,
      1,
      3,
      2
    ],
    "portrait": "Schism/The_Eye_Collective.webp",
    "spec": {
      "ru": "Посланник Бездны",
      "en": "Rift's Envoy",
      "category": "Существа",
      "effect": "Повышает прирост великих шотхов в ваших городах на {good:1}. В его армии они получают {good:+1} к скорости и инициативе, {good:+20%} к здоровью.",
      "growth": "Также они получают {good:+1} к атаке и защите за уровни героя: каждые 5. Великие шотхи противника теряют такое же количество атаки и защиты.",
      "icon": "Schism/Specializations/The_Eye_Collective.webp",
      "creature": "grandshoth"
    },
    "skills": [
      {
        "id": "abyssalcommunion",
        "level": "basic",
        "faction": true
      },
      {
        "id": "leadership",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "reinforcements",
      "masterful": false
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "rashoth",
        "count": "15–20"
      },
      {
        "creature": "grandshoth",
        "count": "2–3"
      },
      {
        "creature": "grandshoth",
        "count": "2–3"
      }
    ]
  },
  {
    "id": "tolketh",
    "ru": "Тёлхет",
    "en": "Tölketh",
    "faction": "schism",
    "type": "magic",
    "stats": [
      1,
      1,
      3,
      2
    ],
    "portrait": "Schism/Tolketh.webp",
    "spec": {
      "ru": "Звёздное замедление",
      "en": "Stellar Dilation",
      "category": "Удар героя",
      "effect": "Дополнительно снижает скорость цели на {good:1} до конца боя. Эффект суммируется.",
      "growth": "Его удар героя наносит {good:+10} базового урона и ещё {good:+5} за уровни героя: каждые 6.",
      "icon": "Schism/Specializations/Tolketh.webp"
    },
    "skills": [
      {
        "id": "abyssalcommunion",
        "level": "basic",
        "faction": true
      },
      {
        "id": "logistics",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "circleofwinter",
      "masterful": false
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "rashoth",
        "count": "15–20"
      },
      {
        "creature": "cultist",
        "count": "8–11"
      },
      {
        "creature": "agashothrider",
        "count": "5–7"
      }
    ]
  },
  {
    "id": "ulkuth",
    "ru": "Улькутх",
    "en": "Ulkuth",
    "faction": "schism",
    "type": "magic",
    "stats": [
      1,
      1,
      3,
      2
    ],
    "portrait": "Schism/Ulkuth.webp",
    "spec": {
      "ru": "Следопыт",
      "en": "Pathfinder",
      "category": "Передвижение",
      "effect": "Всегда передвигается по пересечённой местности без штрафа.",
      "growth": "Повышает радиус обзора на {good:1} и ещё на {good:1} за уровни героя: каждые 5.",
      "icon": "Schism/Specializations/Ulkuth.webp"
    },
    "skills": [
      {
        "id": "abyssalcommunion",
        "level": "basic",
        "faction": true
      },
      {
        "id": "scouting",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "fromabirdseye",
      "masterful": false
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "rashoth",
        "count": "15–20"
      },
      {
        "creature": "cultist",
        "count": "8–11"
      },
      {
        "creature": "agashothrider",
        "count": "5–7"
      }
    ]
  },
  {
    "id": "radavok",
    "ru": "Ра’Давок",
    "en": "Ra'Davok",
    "faction": "schism",
    "type": "magic",
    "stats": [
      1,
      1,
      3,
      2
    ],
    "portrait": "Schism/RaDavok.webp",
    "spec": {
      "ru": "Магическая крепость",
      "en": "Magic Fortress",
      "category": "Искусное заклинание",
      "effect": "Владеет заклинанием «Искусный панцирь». Эта версия заклинания защищает цель от отрицательных эффектов и снятия эффектов.",
      "growth": "На время использования этого заклинания герой получает {good:+1} к силе магии за уровни героя: каждые 2.",
      "icon": "Schism/Specializations/RaDavok.webp"
    },
    "skills": [
      {
        "id": "abyssalcommunion",
        "level": "basic",
        "faction": true
      },
      {
        "id": "arcanemagic",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "carapace",
      "masterful": true
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "rashoth",
        "count": "15–20"
      },
      {
        "creature": "cultist",
        "count": "8–11"
      },
      {
        "creature": "agashothrider",
        "count": "5–7"
      }
    ]
  },
  {
    "id": "sisterkeiri",
    "ru": "Сестра Кейри",
    "en": "Sister Keiri",
    "faction": "schism",
    "type": "magic",
    "stats": [
      1,
      1,
      3,
      2
    ],
    "portrait": "Schism/Sister_Keiri.webp",
    "spec": {
      "ru": "Маска Луны",
      "en": "Mask of the Moon",
      "category": "Искусное заклинание",
      "effect": "Владеет заклинанием «Искусная хватка теней». Эта версия заклинания также действует на всех противников рядом с целью.",
      "growth": "На время использования этого заклинания герой получает {good:+1} к силе магии за уровни героя: каждые 2.",
      "icon": "Schism/Specializations/Sister_Keiri.webp"
    },
    "skills": [
      {
        "id": "abyssalcommunion",
        "level": "basic",
        "faction": true
      },
      {
        "id": "nightshademagic",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "umbralgrip",
      "masterful": true
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "rashoth",
        "count": "15–20"
      },
      {
        "creature": "cultist",
        "count": "8–11"
      },
      {
        "creature": "agashothrider",
        "count": "5–7"
      }
    ]
  },
  {
    "id": "dhuvri",
    "ru": "Дхюври",
    "en": "Dhüvri",
    "faction": "schism",
    "type": "magic",
    "stats": [
      1,
      1,
      3,
      2
    ],
    "portrait": "Schism/Dhuvri.webp",
    "spec": {
      "ru": "Истинно верующая",
      "en": "True Believer",
      "category": "Навыки",
      "effect": "Получает {good:+1} к уровню Причастия при победе в бою.",
      "growth": "Повышает максимальный уровень Причастия на {good:1} за уровни героя: каждые 8.",
      "icon": "Schism/Specializations/Dhuvri.webp"
    },
    "skills": [
      {
        "id": "abyssalcommunion",
        "level": "advanced",
        "faction": true
      }
    ],
    "spell": {
      "id": "thickhide",
      "masterful": false
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "rashoth",
        "count": "15–20"
      },
      {
        "creature": "cultist",
        "count": "8–11"
      },
      {
        "creature": "agashothrider",
        "count": "5–7"
      }
    ]
  },
  {
    "id": "enatee",
    "ru": "Энати",
    "en": "Enatee",
    "faction": "dungeon",
    "type": "might",
    "stats": [
      2,
      2,
      1,
      2
    ],
    "portrait": "Dungeon/Enatee.webp",
    "spec": {
      "ru": "Скользящая угроза",
      "en": "Slithering Menace",
      "category": "Существа",
      "effect": "Повышает прирост медуз в ваших городах на {good:1}. В её армии они получают {good:+1} к скорости и инициативе, {good:+20%} к здоровью.",
      "growth": "Также они получают {good:+1} к атаке и защите за уровни героя: каждые 5. Медузы противника теряют такое же количество атаки и защиты.",
      "icon": "Dungeon/Specializations/Enatee.webp",
      "creature": "medusa"
    },
    "skills": [
      {
        "id": "triumviratesstrength",
        "level": "basic",
        "faction": true
      },
      {
        "id": "defense",
        "level": "basic"
      }
    ],
    "spell": null,
    "extraSpells": [],
    "army": [
      {
        "creature": "troglodyte",
        "count": "22–30"
      },
      {
        "creature": "medusa",
        "count": "3–4"
      }
    ]
  },
  {
    "id": "tellaristhebetrayed",
    "ru": "Телларис Преданный",
    "en": "Tellaris the Betrayed",
    "faction": "dungeon",
    "type": "might",
    "stats": [
      2,
      2,
      1,
      2
    ],
    "portrait": "Dungeon/Tellaris_the_Betrayed.webp",
    "spec": {
      "ru": "Всегда начеку",
      "en": "With One Eye Open",
      "category": "Искусное заклинание",
      "effect": "Владеет заклинанием «Искусный ранний старт». Эта версия заклинания действует на всех дружественных существ.",
      "growth": "На время использования этого заклинания герой получает {good:+1} к силе магии за уровни героя: каждые 2.",
      "icon": "Dungeon/Specializations/Tellaris_the_Betrayed.webp"
    },
    "skills": [
      {
        "id": "triumviratesstrength",
        "level": "basic",
        "faction": true
      },
      {
        "id": "battlecraft",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "earlystart",
      "masterful": true
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "troglodyte",
        "count": "22–30"
      },
      {
        "creature": "infiltrator",
        "count": "10–13"
      },
      {
        "creature": "onyxdancer",
        "count": "6–8"
      }
    ]
  },
  {
    "id": "stinger",
    "ru": "Язва",
    "en": "Stinger",
    "faction": "dungeon",
    "type": "might",
    "stats": [
      2,
      2,
      1,
      2
    ],
    "portrait": "Dungeon/Stinger.webp",
    "spec": {
      "ru": "Ядовитый удар",
      "en": "Venomous Strike",
      "category": "Удар героя",
      "effect": "Он также отравляет цель до конца боя, нанося ей каждый раунд {good:20 + 10% × (уровень героя – 1)} магического урона. Эффект суммируется.",
      "growth": "Её удар героя наносит {good:+10} базового урона и ещё {good:+5} за уровни героя: каждые 6.",
      "icon": "Dungeon/Specializations/Stinger.webp"
    },
    "skills": [
      {
        "id": "triumviratesstrength",
        "level": "basic",
        "faction": true
      },
      {
        "id": "combat",
        "level": "basic"
      }
    ],
    "spell": null,
    "extraSpells": [],
    "army": [
      {
        "creature": "troglodyte",
        "count": "22–30"
      },
      {
        "creature": "infiltrator",
        "count": "10–13"
      },
      {
        "creature": "onyxdancer",
        "count": "6–8"
      }
    ]
  },
  {
    "id": "kieran",
    "ru": "Киран",
    "en": "Kieran",
    "faction": "dungeon",
    "type": "might",
    "stats": [
      2,
      2,
      1,
      2
    ],
    "portrait": "Dungeon/Kieran.webp",
    "spec": {
      "ru": "Слепой народец",
      "en": "The Blind Folk",
      "category": "Существа",
      "effect": "Повышает прирост троглодитов в ваших городах на {good:1}. В его армии они получают {good:+1} к скорости и инициативе, {good:+20%} к здоровью.",
      "growth": "Также они получают {good:+1} к атаке и защите за уровни героя: каждые 5. Троглодиты противника теряют такое же количество атаки и защиты.",
      "icon": "Dungeon/Specializations/Kieran.webp",
      "creature": "troglodyte"
    },
    "skills": [
      {
        "id": "triumviratesstrength",
        "level": "basic",
        "faction": true
      },
      {
        "id": "tactics",
        "level": "basic"
      }
    ],
    "spell": null,
    "extraSpells": [],
    "army": [
      {
        "creature": "troglodyte",
        "count": "18–24"
      },
      {
        "creature": "troglodyte",
        "count": "18–24"
      },
      {
        "creature": "troglodyte",
        "count": "18–24"
      }
    ]
  },
  {
    "id": "mouaren",
    "ru": "Муарен",
    "en": "Mouaren",
    "faction": "dungeon",
    "type": "might",
    "stats": [
      2,
      2,
      1,
      2
    ],
    "portrait": "Dungeon/Mouaren.webp",
    "spec": {
      "ru": "Шпион",
      "en": "Spy",
      "category": "Существа",
      "effect": "Повышает прирост лазутчиков в ваших городах на {good:1}. В его армии они получают {good:+1} к скорости и инициативе, {good:+20%} к здоровью.",
      "growth": "Также они получают {good:+1} к атаке и защите за уровни героя: каждые 5. Лазутчики противника теряют такое же количество атаки и защиты.",
      "icon": "Dungeon/Specializations/Mouaren.webp",
      "creature": "infiltrator"
    },
    "skills": [
      {
        "id": "triumviratesstrength",
        "level": "basic",
        "faction": true
      },
      {
        "id": "scouting",
        "level": "basic"
      }
    ],
    "spell": null,
    "extraSpells": [],
    "army": [
      {
        "creature": "infiltrator",
        "count": "8–10"
      },
      {
        "creature": "infiltrator",
        "count": "8–10"
      },
      {
        "creature": "infiltrator",
        "count": "8–10"
      }
    ]
  },
  {
    "id": "devirsonofdevir",
    "ru": "Девир, сын Девира",
    "en": "Devir, son of Devir",
    "faction": "dungeon",
    "type": "might",
    "stats": [
      2,
      2,
      1,
      2
    ],
    "portrait": "Dungeon/Devir_son_of_Devir.webp",
    "spec": {
      "ru": "Логово Бальтазара",
      "en": "Balthazar's Lair",
      "category": "Существа",
      "effect": "Повышает прирост минотавров в ваших городах на {good:1}. В его армии они получают {good:+1} к скорости и инициативе, {good:+20%} к здоровью.",
      "growth": "Также они получают {good:+1} к атаке и защите за уровни героя: каждые 5. Минотавры противника теряют такое же количество атаки и защиты.",
      "icon": "Dungeon/Specializations/Devir_son_of_Devir.webp",
      "creature": "minotaur"
    },
    "skills": [
      {
        "id": "triumviratesstrength",
        "level": "basic",
        "faction": true
      },
      {
        "id": "leadership",
        "level": "basic"
      }
    ],
    "spell": null,
    "extraSpells": [],
    "army": [
      {
        "creature": "troglodyte",
        "count": "22–30"
      },
      {
        "creature": "minotaur",
        "count": "3–5"
      },
      {
        "creature": "minotaur",
        "count": "3–5"
      }
    ]
  },
  {
    "id": "cretadaughterofnavarr",
    "ru": "Крета, дочь Наварра",
    "en": "Creta, daughter of Navarr",
    "faction": "dungeon",
    "type": "might",
    "stats": [
      2,
      2,
      1,
      2
    ],
    "portrait": "Dungeon/Creta_daughter_of_Navarr.webp",
    "spec": {
      "ru": "Ювелир",
      "en": "Gem Seeker",
      "category": "Ресурсы",
      "effect": "Повышает количество драгоценных камней, найденных на карте, на {good:100%}.",
      "growth": "Ежедневно приносит {good:+1} драгоценных камней и ещё {good:+1} за уровни героя: каждые 5.",
      "icon": "Dungeon/Specializations/Creta_daughter_of_Navarr.webp"
    },
    "skills": [
      {
        "id": "triumviratesstrength",
        "level": "basic",
        "faction": true
      },
      {
        "id": "economy",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "readminds",
      "masterful": false
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "troglodyte",
        "count": "22–30"
      },
      {
        "creature": "infiltrator",
        "count": "10–13"
      },
      {
        "creature": "onyxdancer",
        "count": "6–8"
      }
    ]
  },
  {
    "id": "rhea",
    "ru": "Рея",
    "en": "Rhea",
    "faction": "dungeon",
    "type": "might",
    "stats": [
      2,
      2,
      1,
      2
    ],
    "portrait": "Dungeon/Rhea.webp",
    "spec": {
      "ru": "Четырёхлистная подкова",
      "en": "Four-Leaf Horseshoe",
      "category": "Армия",
      "effect": "Получает {good:+1} к удаче и {good:+3%} к вероятности удачного удара за каждую единицу удачи.",
      "growth": "Этот бонус повышается на {good:1%} за уровни героя: каждые 4.",
      "icon": "Dungeon/Specializations/Rhea.webp"
    },
    "skills": [
      {
        "id": "triumviratesstrength",
        "level": "basic",
        "faction": true
      },
      {
        "id": "luck",
        "level": "basic"
      }
    ],
    "spell": null,
    "extraSpells": [],
    "army": [
      {
        "creature": "troglodyte",
        "count": "22–30"
      },
      {
        "creature": "infiltrator",
        "count": "10–13"
      },
      {
        "creature": "onyxdancer",
        "count": "6–8"
      }
    ]
  },
  {
    "id": "gleardthegrey",
    "ru": "Глиард Серый",
    "en": "Gleard the Grey",
    "faction": "dungeon",
    "type": "might",
    "stats": [
      2,
      2,
      1,
      2
    ],
    "portrait": "Dungeon/Gleard_the_Grey.webp",
    "spec": {
      "ru": "Арканное превосходство",
      "en": "Arcane Dominion",
      "category": "Магия",
      "effect": "Использование арканных заклинаний не блокирует другие заклинания этой школы. Герой противника не может применять арканные заклинания.",
      "growth": "Получает дополнительные уровни ко всем арканным заклинаниям: {good:+1} и ещё {good:+1} за уровни героя: каждые 8.",
      "icon": "Dungeon/Specializations/Gleard_the_Grey.webp"
    },
    "skills": [
      {
        "id": "triumviratesstrength",
        "level": "basic",
        "faction": true
      },
      {
        "id": "arcanemagic",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "temporalspheres",
      "masterful": false
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "troglodyte",
        "count": "22–30"
      },
      {
        "creature": "infiltrator",
        "count": "10–13"
      },
      {
        "creature": "onyxdancer",
        "count": "6–8"
      }
    ]
  },
  {
    "id": "kelarrsonofnavarr",
    "ru": "Келарр, сын Наварра",
    "en": "Kelarr, son of Navarr",
    "faction": "dungeon",
    "type": "magic",
    "stats": [
      0,
      2,
      2,
      3
    ],
    "portrait": "Dungeon/Kelarr_son_of_Navarr.webp",
    "spec": {
      "ru": "Тяга к знаниям",
      "en": "Wish to Learn",
      "category": "Развитие",
      "effect": "При повышении уровня получает дополнительные очки характеристик ({good:+1}) за уровни: каждые 2.",
      "growth": "Получает {good:+5%} опыта за уровни героя: каждые 2.",
      "icon": "Dungeon/Specializations/Kelarr_son_of_Navarr.webp"
    },
    "skills": [
      {
        "id": "triumviratesstrength",
        "level": "basic",
        "faction": true
      },
      {
        "id": "insight",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "stonefangs",
      "masterful": false
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "troglodyte",
        "count": "18–25"
      },
      {
        "creature": "infiltrator",
        "count": "8–11"
      },
      {
        "creature": "onyxdancer",
        "count": "5–7"
      }
    ]
  },
  {
    "id": "zakronthegreat",
    "ru": "Закрон Великий",
    "en": "Zakron the Great",
    "faction": "dungeon",
    "type": "magic",
    "stats": [
      0,
      2,
      2,
      3
    ],
    "portrait": "Dungeon/Zakron_the_Great.webp",
    "spec": {
      "ru": "Заклинатель",
      "en": "Spellweaver",
      "category": "Магия",
      "effect": "Наносит {good:+15%} урона заклинаниями и ещё {good:+5%} за уровни героя: каждые 3. Урон от заклинаний героя противника снижается на такое же значение.",
      "growth": "",
      "icon": "Dungeon/Specializations/Zakron_the_Great.webp"
    },
    "skills": [
      {
        "id": "triumviratesstrength",
        "level": "basic",
        "faction": true
      },
      {
        "id": "sorcery",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "firewall",
      "masterful": false
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "troglodyte",
        "count": "18–25"
      },
      {
        "creature": "infiltrator",
        "count": "8–11"
      },
      {
        "creature": "onyxdancer",
        "count": "5–7"
      }
    ]
  },
  {
    "id": "sisterdeira",
    "ru": "Сестра Дейра",
    "en": "Sister Deira",
    "faction": "dungeon",
    "type": "magic",
    "stats": [
      0,
      2,
      2,
      3
    ],
    "portrait": "Dungeon/Sister_Deira.webp",
    "spec": {
      "ru": "Маска Солнца",
      "en": "Mask of the Sun",
      "category": "Искусное заклинание",
      "effect": "Владеет заклинанием «Искусный избранник Арины». Под этой версией заклинания цель получает дополнительные ходы: {good:+1}.",
      "growth": "На время использования этого заклинания герой получает {good:+1} к силе магии за уровни героя: каждые 2.",
      "icon": "Dungeon/Specializations/Sister_Deira.webp"
    },
    "skills": [
      {
        "id": "triumviratesstrength",
        "level": "basic",
        "faction": true
      },
      {
        "id": "thaumaturgy",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "arinaschosen",
      "masterful": true
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "troglodyte",
        "count": "18–25"
      },
      {
        "creature": "infiltrator",
        "count": "8–11"
      },
      {
        "creature": "onyxdancer",
        "count": "5–7"
      }
    ]
  },
  {
    "id": "motley",
    "ru": "Мотли",
    "en": "Motley",
    "faction": "dungeon",
    "type": "magic",
    "stats": [
      0,
      2,
      2,
      3
    ],
    "portrait": "Dungeon/Motley.webp",
    "spec": {
      "ru": "Пляска смерти",
      "en": "Danse Macabre",
      "category": "Существа",
      "effect": "Повышает прирост ониксовых танцовщиц в ваших городах на {good:1}. В её армии они получают {good:+1} к скорости и инициативе, {good:+20%} к здоровью.",
      "growth": "Также они получают {good:+1} к атаке и защите за уровни героя: каждые 5. Ониксовые танцовщицы противника теряют такое же количество атаки и защиты.",
      "icon": "Dungeon/Specializations/Motley.webp",
      "creature": "onyxdancer"
    },
    "skills": [
      {
        "id": "triumviratesstrength",
        "level": "basic",
        "faction": true
      },
      {
        "id": "recruitment",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "twilight",
      "masterful": false
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "onyxdancer",
        "count": "4–6"
      },
      {
        "creature": "onyxdancer",
        "count": "4–6"
      },
      {
        "creature": "onyxdancer",
        "count": "4–6"
      }
    ]
  },
  {
    "id": "ylwari",
    "ru": "Ильвари",
    "en": "Ylwari",
    "faction": "dungeon",
    "type": "magic",
    "stats": [
      0,
      2,
      2,
      3
    ],
    "portrait": "Dungeon/Ylwari.webp",
    "spec": {
      "ru": "Харизма",
      "en": "Charismatic",
      "category": "Навыки",
      "effect": "Полностью сохраняет армию, сбегая из боя с нейтральной армией.",
      "growth": "Получает {good:+10%} к силе убеждения при использовании дипломатии и ещё {good:+1%} за уровни героя: каждые 3.",
      "icon": "Dungeon/Specializations/Ylwari.webp"
    },
    "skills": [
      {
        "id": "triumviratesstrength",
        "level": "basic",
        "faction": true
      },
      {
        "id": "diplomacy",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "assemble",
      "masterful": false
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "troglodyte",
        "count": "18–25"
      },
      {
        "creature": "infiltrator",
        "count": "8–11"
      },
      {
        "creature": "onyxdancer",
        "count": "5–7"
      }
    ]
  },
  {
    "id": "glastor",
    "ru": "Гластор",
    "en": "Glastor",
    "faction": "dungeon",
    "type": "magic",
    "stats": [
      0,
      2,
      2,
      3
    ],
    "portrait": "Dungeon/Glastor.webp",
    "spec": {
      "ru": "Счетовод",
      "en": "Wealthy",
      "category": "Ресурсы",
      "effect": "Повышает количество золота, найденного на карте, на {good:25%}.",
      "growth": "Ежедневно приносит {good:+500} золота и ещё {good:+100} за уровни героя: каждые 3.",
      "icon": "Dungeon/Specializations/Glastor.webp"
    },
    "skills": [
      {
        "id": "triumviratesstrength",
        "level": "basic",
        "faction": true
      },
      {
        "id": "economy",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "clearfog",
      "masterful": false
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "troglodyte",
        "count": "18–25"
      },
      {
        "creature": "infiltrator",
        "count": "8–11"
      },
      {
        "creature": "onyxdancer",
        "count": "5–7"
      }
    ]
  },
  {
    "id": "typhona",
    "ru": "Тифона",
    "en": "Typhona",
    "faction": "dungeon",
    "type": "magic",
    "stats": [
      0,
      2,
      2,
      3
    ],
    "portrait": "Dungeon/Typhona.webp",
    "spec": {
      "ru": "Альварская гидра",
      "en": "Alvarian Hydra",
      "category": "Существа",
      "effect": "Повышает прирост гидр в ваших городах на {good:1}. В её армии они получают {good:+1} к скорости и инициативе, {good:+20%} к здоровью.",
      "growth": "Также они получают {good:+1} к атаке и защите за уровни героя: каждые 5. Гидры противника теряют такое же количество атаки и защиты.",
      "icon": "Dungeon/Specializations/Typhona.webp",
      "creature": "hydra"
    },
    "skills": [
      {
        "id": "triumviratesstrength",
        "level": "advanced",
        "faction": true
      }
    ],
    "spell": {
      "id": "taunt",
      "masterful": false
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "hydra",
        "count": "2"
      }
    ]
  },
  {
    "id": "sunnyrauktol",
    "ru": "Солнечный Рауктоль",
    "en": "Sunny Rauktol",
    "faction": "dungeon",
    "type": "magic",
    "stats": [
      0,
      2,
      2,
      3
    ],
    "portrait": "Dungeon/Sunny_Rauktol.webp",
    "spec": {
      "ru": "Сиятельное знание",
      "en": "Radiating Knowledge",
      "category": "Магия",
      "effect": "Использование заклинаний дня не блокирует другие заклинания этой школы. Герой противника не может применять заклинания дня.",
      "growth": "Получает дополнительные уровни ко всем заклинаниям дня: {good:+1} и ещё {good:+1} за уровни героя: каждые 8.",
      "icon": "Dungeon/Specializations/Sunny_Rauktol.webp"
    },
    "skills": [
      {
        "id": "triumviratesstrength",
        "level": "basic",
        "faction": true
      },
      {
        "id": "daylightmagic",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "innerlight",
      "masterful": false
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "troglodyte",
        "count": "18–25"
      },
      {
        "creature": "infiltrator",
        "count": "8–11"
      },
      {
        "creature": "onyxdancer",
        "count": "5–7"
      }
    ]
  },
  {
    "id": "lodos",
    "ru": "Лодос",
    "en": "Lodos",
    "faction": "dungeon",
    "type": "magic",
    "stats": [
      0,
      2,
      2,
      3
    ],
    "portrait": "Dungeon/Lodos.webp",
    "spec": {
      "ru": "Хитросплетение теней",
      "en": "Shadowmastery",
      "category": "Магия",
      "effect": "Использование заклинаний ночи не блокирует другие заклинания этой школы. Герой противника не может применять заклинания ночи.",
      "growth": "Получает дополнительные уровни ко всем заклинаниям ночи: {good:+1} и ещё {good:+1} за уровни героя: каждые 8.",
      "icon": "Dungeon/Specializations/Lodos.webp"
    },
    "skills": [
      {
        "id": "triumviratesstrength",
        "level": "basic",
        "faction": true
      },
      {
        "id": "nightshademagic",
        "level": "basic"
      }
    ],
    "spell": {
      "id": "sleep",
      "masterful": false
    },
    "extraSpells": [],
    "army": [
      {
        "creature": "troglodyte",
        "count": "18–25"
      },
      {
        "creature": "infiltrator",
        "count": "8–11"
      },
      {
        "creature": "onyxdancer",
        "count": "5–7"
      }
    ]
  }
]

// Английская страница: модуль дожидается своих английских текстов — см. en/overlay.ts
if (globalThis.document?.documentElement.lang === 'en') {
  const [{ applyEnglish }, { EN }] = await Promise.all([
    import('./en/overlay'),
    import('./en/heroes'),
  ])
  applyEnglish('heroes', { SPEC_CATEGORIES, HEROES }, EN)
}
