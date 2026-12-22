// Артефакты и наборы. Ведутся вручную; первая версия выгружена из таблицы игровых данных.
import type { Artifact, ArtifactSet, Group } from './types'

export const ARTIFACT_SLOTS: Group[] = [
  {
    "id": "mainhand",
    "name": "Основное оружие"
  },
  {
    "id": "offhand",
    "name": "Вспомогательное оружие"
  },
  {
    "id": "armor",
    "name": "Доспехи"
  },
  {
    "id": "head",
    "name": "Шлем"
  },
  {
    "id": "boots",
    "name": "Обувь"
  },
  {
    "id": "belt",
    "name": "Пояс"
  },
  {
    "id": "back",
    "name": "Плащ"
  },
  {
    "id": "ring",
    "name": "Кольцо"
  },
  {
    "id": "item",
    "name": "Предмет"
  },
  {
    "id": "relic",
    "name": "Реликвия"
  }
]

export const ARTIFACT_SETS: ArtifactSet[] = [
  {
    "id": "angelicalliance",
    "ru": "Альянс ангелов",
    "en": "Angelic Alliance",
    "members": [
      "swordofjudgement",
      "lionsshieldofcourage",
      "armorofwonder",
      "helmofheavenlyenlightenment",
      "sandalsofthesaint",
      "celestialsashofbliss"
    ],
    "bonuses": [
      {
        "count": 3,
        "text": "Существа из разных фракций в армии героя не снижают боевой дух друг друга."
      },
      {
        "count": 6,
        "text": "{good:+3} к скорости и инициативе дружественных существ."
      }
    ]
  },
  {
    "id": "anesthesia",
    "ru": "Анестезия",
    "en": "Anesthesia",
    "members": [
      "flaskofoblivion",
      "ringoflife",
      "lifebloodfae"
    ],
    "bonuses": [
      {
        "count": 2,
        "text": "Дружественные отряды восстанавливают {good:2,5%} от стартового запаса здоровья в начале каждого раунда. Воскрешает павших существ."
      },
      {
        "count": 3,
        "text": "{good:+25%} к максимальному здоровью всех дружественных существ."
      }
    ]
  },
  {
    "id": "herooftales",
    "ru": "Герой сказаний",
    "en": "Hero of Tales",
    "members": [
      "excalibur",
      "caduceus",
      "orbofdestruction"
    ],
    "bonuses": [
      {
        "count": 3,
        "text": "При использовании удара героя его эффект применяется дважды."
      }
    ]
  },
  {
    "id": "duelistspride",
    "ru": "Гордость дуэлянта",
    "en": "Duelist's Pride",
    "members": [
      "rapier",
      "buckler",
      "brassknuckles"
    ],
    "bonuses": [
      {
        "count": 2,
        "text": "{good:+3} к атаке и защите."
      },
      {
        "count": 3,
        "text": "Дружественные отряды получают неограниченное количество контратак."
      }
    ]
  },
  {
    "id": "paupersglory",
    "ru": "Доблесть бедняка",
    "en": "Pauper's Glory",
    "members": [
      "fishtotheface",
      "rags",
      "strawhat",
      "ropebelt",
      "woodenring",
      "lastcoin"
    ],
    "bonuses": [
      {
        "count": 2,
        "text": "{good:+1} к атаке, защите, силе магии, знаниям, боевому духу и удаче."
      },
      {
        "count": 4,
        "text": "Ещё {good:+1} к атаке, защите, силе магии, знаниям, боевому духу и удаче."
      },
      {
        "count": 6,
        "text": "Ещё {good:+1} к атаке, защите, силе магии, знаниям, боевому духу и удаче."
      }
    ]
  },
  {
    "id": "shamanicsoul",
    "ru": "Дух шамана",
    "en": "Shamanic Soul",
    "members": [
      "shamanstaff",
      "iridescentcloak",
      "sirinmask",
      "clenchingring"
    ],
    "bonuses": [
      {
        "count": 2,
        "text": "{good:+25%} к максимальной мане."
      },
      {
        "count": 4,
        "text": "Все заклинания в книге магии героя получают максимальный уровень. Если на героя действует эффект, снижающий их уровень до минимального, оба эффекта нивелируются."
      }
    ]
  },
  {
    "id": "shadowofdeath",
    "ru": "Дыхание смерти",
    "en": "Shadow of Death",
    "members": [
      "darkhatchet",
      "ribcagearmor",
      "boneboots",
      "secondshade"
    ],
    "bonuses": [
      {
        "count": 2,
        "text": "{good:–1} к боевому духу и удаче существ противника."
      },
      {
        "count": 3,
        "text": "{good:–1} к скорости и инициативе существ противника."
      },
      {
        "count": 4,
        "text": "Все существа противника всегда наносят минимальный урон. Если на них действует эффект, повышающий их урон до максимального, оба эффекта нивелируются."
      }
    ]
  },
  {
    "id": "livingarrows",
    "ru": "Живые стрелы",
    "en": "Living Arrows",
    "members": [
      "shroomwoodbow",
      "elvenblade",
      "lightandshadecloak",
      "quiveringquiver",
      "ripeapple"
    ],
    "bonuses": [
      {
        "count": 3,
        "text": "{good:+1} к инициативе дружественных существ."
      },
      {
        "count": 5,
        "text": "Все стрелки получают «Двойной выстрел»."
      }
    ]
  },
  {
    "id": "etherealknowledge",
    "ru": "Запредельное знание",
    "en": "Ethereal Knowledge",
    "members": [
      "crescentdagger",
      "vortexrobe",
      "seveneyes",
      "magicslippers"
    ],
    "bonuses": [
      {
        "count": 2,
        "text": "{good:+3} к силе магии и знаниям."
      },
      {
        "count": 4,
        "text": "Повышает длительность эффектов, накладываемых героем и дружественными существами, на несколько раундов: {good:+8}."
      }
    ]
  },
  {
    "id": "ukhtabarsignet",
    "ru": "Знак «Укхтабар»",
    "en": "Ukhtabar Signet",
    "members": [
      "tabarsignetring",
      "ukhsignet"
    ],
    "bonuses": [
      {
        "count": 2,
        "text": "{good:+50%} получаемого опыта."
      }
    ]
  },
  {
    "id": "beelzebubschosen",
    "ru": "Избранник Вельзевула",
    "en": "Beelzebub's Chosen",
    "members": [
      "demonclaw",
      "chitinousshield",
      "heartbeat",
      "beelzebubsboon"
    ],
    "bonuses": [
      {
        "count": 2,
        "text": "{good:+1} к скорости дружественных существ."
      },
      {
        "count": 4,
        "text": "Дружественные существа всегда наносят максимальный урон. Если на них действует эффект, снижающий их урон до минимального, оба эффекта нивелируются."
      }
    ]
  },
  {
    "id": "wizardsmight",
    "ru": "Могущество волшебника",
    "en": "Wizard's Might",
    "members": [
      "wizardscloak",
      "wizardsamulet"
    ],
    "bonuses": [
      {
        "count": 2,
        "text": "{good:+4} к силе магии."
      }
    ]
  },
  {
    "id": "powerofthedragonfather",
    "ru": "Мощь короля драконов",
    "en": "Power of the Dragon Father",
    "members": [
      "reddragonflametongue",
      "dragonscaleshield",
      "dragonscalearmor",
      "crownofdragontooth",
      "dragonbonegreaves",
      "slitheringsash",
      "dragonwingtabard",
      "quieteyeofadragon"
    ],
    "bonuses": [
      {
        "count": 3,
        "text": "{good:+2} ко всем характеристикам."
      },
      {
        "count": 5,
        "text": "Дружественные существа неуязвимы для всех отрицательных эффектов."
      },
      {
        "count": 8,
        "text": "Дружественные существа неуязвимы для магического урона."
      }
    ]
  },
  {
    "id": "scholarswisdom",
    "ru": "Мудрость ученого",
    "en": "Scholar's Wisdom",
    "members": [
      "scholarstiara",
      "scholarsamulet"
    ],
    "bonuses": [
      {
        "count": 2,
        "text": "{good:+4} к знаниям."
      }
    ]
  },
  {
    "id": "innersong",
    "ru": "Песнь души",
    "en": "Inner Song",
    "members": [
      "singingpanpipe",
      "fancymask",
      "musicsheet"
    ],
    "bonuses": [
      {
        "count": 3,
        "text": "Использование способностей дружественными существами не завершает их ход."
      }
    ]
  },
  {
    "id": "tranquilglass",
    "ru": "Покойное стекло",
    "en": "Tranquil Glass",
    "members": [
      "mirrortiara",
      "shardofserenity",
      "magicmirror"
    ],
    "bonuses": [
      {
        "count": 3,
        "text": "Полностью восстанавливает ману героя в начале каждого дня."
      }
    ]
  },
  {
    "id": "dominionofpuppeteers",
    "ru": "Правление кукловодов",
    "en": "Dominion of Puppeteers",
    "members": [
      "truthmaker",
      "truthseeker",
      "amelchiaslaw",
      "liquidsilence"
    ],
    "bonuses": [
      {
        "count": 2,
        "text": "Увеличивает время восстановления всех заклинаний героя противника на несколько раундов: {good:1}."
      },
      {
        "count": 4,
        "text": "Все заклинания в книге магии героя противника получают минимальный уровень. Если на него действует эффект, повышающий их уровень до максимального, оба эффекта нивелируются."
      }
    ]
  },
  {
    "id": "milosscurse",
    "ru": "Проклятие Милоса",
    "en": "Milos's Curse",
    "members": [
      "skullofmilos",
      "goldenmoth",
      "goldenpig"
    ],
    "bonuses": [
      {
        "count": 3,
        "text": "Ежедневно приносит золото: {good:4000}."
      }
    ]
  },
  {
    "id": "wanderersway",
    "ru": "Путь странника",
    "en": "Wanderer's Way",
    "members": [
      "bootsoftravel",
      "backpack"
    ],
    "bonuses": [
      {
        "count": 2,
        "text": "Убирает штраф при передвижении по пересечённой местности."
      }
    ]
  },
  {
    "id": "warriorsstrength",
    "ru": "Сила воителя",
    "en": "Warrior's Strength",
    "members": [
      "warriorsbelt",
      "warriorsamulet"
    ],
    "bonuses": [
      {
        "count": 2,
        "text": "{good:+4} к атаке."
      }
    ]
  },
  {
    "id": "ambassadorsword",
    "ru": "Слово дипломата",
    "en": "Ambassador's Word",
    "members": [
      "ambassadorssash",
      "diplomatsrobe",
      "diplomaticgifts"
    ],
    "bonuses": [
      {
        "count": 3,
        "text": "Нейтральные армии присоединяются к армии героя бесплатно."
      }
    ]
  },
  {
    "id": "dwarvenfortitude",
    "ru": "Стойкость гномов",
    "en": "Dwarven Fortitude",
    "members": [
      "protectivebelt",
      "automatedantimagicshield",
      "emeraldresonancecontroller",
      "crimsonresonancecontroller"
    ],
    "bonuses": [
      {
        "count": 3,
        "text": "{good:–1} к уровню всех заклинаний противника, принадлежащих к школам магии."
      },
      {
        "count": 4,
        "text": "Герой неуязвим для отрицательных эффектов в бою и на карте приключений."
      }
    ]
  },
  {
    "id": "keepersfortitude",
    "ru": "Стойкость хранителя",
    "en": "Keeper's Fortitude",
    "members": [
      "keepersring",
      "keepersamulet"
    ],
    "bonuses": [
      {
        "count": 2,
        "text": "{good:+4} к защите."
      }
    ]
  },
  {
    "id": "knightshonor",
    "ru": "Честь рыцаря",
    "en": "Knight's Honor",
    "members": [
      "lance",
      "misericorde",
      "platearmor",
      "armet",
      "drumofwar"
    ],
    "bonuses": [
      {
        "count": 3,
        "text": "{good:+1} к боевому духу и удаче."
      },
      {
        "count": 5,
        "text": "{good:+3%} к шансу срабатывания эффектов боевого духа и удачи за каждую единицу характеристики."
      }
    ]
  },
  {
    "id": "divinechosenone",
    "ru": "Избранник божеств",
    "en": "Divine Chosen One",
    "members": [
      "bladeofdivinity",
      "shieldofdivinity",
      "armorofdivinity",
      "bootsofdivinity"
    ],
    "bonuses": [
      {
        "count": 4,
        "text": "Атака всех дружественных существ повышается на {good:100%} от атаки и силы магии героя, а их защита — на {good:100%} от его защиты и знаний."
      }
    ]
  }
]

export const ARTIFACTS: Artifact[] = [
  {
    "id": "soldierssword",
    "ru": "Солдатский меч",
    "en": "Soldier's Sword",
    "slot": "mainhand",
    "rarity": 1,
    "effect": "{good:+1} к атаке и силе магии.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Main_Hand/Soldiers_Sword.webp"
  },
  {
    "id": "fishtotheface",
    "ru": "Добротный лещ",
    "en": "Fish-to-the-Face",
    "slot": "mainhand",
    "rarity": 1,
    "effect": "{good:+1} к атаке.",
    "upgrade": "При улучшении: ещё {good:+1} к атаке.",
    "dust": 25,
    "set": "paupersglory",
    "levels": null,
    "scrolls": null,
    "icon": "Main_Hand/Fish_to_the_Face.webp"
  },
  {
    "id": "rapier",
    "ru": "Рапира",
    "en": "Rapier",
    "slot": "mainhand",
    "rarity": 2,
    "effect": "Дружественные существа наносят {good:+10%} урона в ближнем бою.",
    "upgrade": "При улучшении: ещё {good:+5%} урона в ближнем бою.",
    "dust": 50,
    "set": "duelistspride",
    "levels": null,
    "scrolls": null,
    "icon": "Main_Hand/Rapier.webp"
  },
  {
    "id": "lance",
    "ru": "Пика",
    "en": "Lance",
    "slot": "mainhand",
    "rarity": 2,
    "effect": "{good:+3} к атаке.",
    "upgrade": "При улучшении: ещё {good:+2} к атаке.",
    "dust": 50,
    "set": "knightshonor",
    "levels": null,
    "scrolls": null,
    "icon": "Main_Hand/Lance.webp"
  },
  {
    "id": "ogresclubofhavoc",
    "ru": "Карающая дубина огра",
    "en": "Ogre's Club of Havoc",
    "slot": "mainhand",
    "rarity": 2,
    "effect": "{good:+4} к атаке.",
    "upgrade": "При улучшении: ещё {good:+2} к атаке. Можно улучшать сколько угодно раз.",
    "dust": 120,
    "set": null,
    "levels": [
      {
        "level": 2,
        "cost": 120,
        "total": 120
      },
      {
        "level": 3,
        "cost": 240,
        "total": 360
      },
      {
        "level": 4,
        "cost": 360,
        "total": 720
      },
      {
        "level": 5,
        "cost": 480,
        "total": 1200
      },
      {
        "level": 6,
        "cost": 600,
        "total": 1800
      },
      {
        "level": 7,
        "cost": 720,
        "total": 2520
      },
      {
        "level": 8,
        "cost": 840,
        "total": 3360
      },
      {
        "level": 9,
        "cost": 960,
        "total": 4320
      },
      {
        "level": 10,
        "cost": 1080,
        "total": 5400
      }
    ],
    "scrolls": null,
    "icon": "Main_Hand/Ogres_Club_of_Havoc.webp"
  },
  {
    "id": "reddragonflametongue",
    "ru": "Огненное жало красного дракона",
    "en": "Red Dragon Flame Tongue",
    "slot": "mainhand",
    "rarity": 2,
    "effect": "{good:+2} к атаке и защите.",
    "upgrade": "При улучшении: ещё {good:+1} к обеим характеристикам.",
    "dust": 50,
    "set": "powerofthedragonfather",
    "levels": null,
    "scrolls": null,
    "icon": "Main_Hand/Red_Dragon_Flame_Tongue.webp"
  },
  {
    "id": "garotte",
    "ru": "Удавка",
    "en": "Garotte",
    "slot": "mainhand",
    "rarity": 3,
    "effect": "{good:–1} к скорости всех существ противника.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Main_Hand/Garotte.webp"
  },
  {
    "id": "shroomwoodbow",
    "ru": "Лук из грибодрева",
    "en": "Shroomwood Bow",
    "slot": "mainhand",
    "rarity": 3,
    "effect": "Убирает для дружественных существ штраф при стрельбе в бою.",
    "upgrade": "При улучшении: дружественные существа наносят {good:+5%} урона выстрелами.",
    "dust": 75,
    "set": "livingarrows",
    "levels": null,
    "scrolls": null,
    "icon": "Main_Hand/Shroomwood_Bow.webp"
  },
  {
    "id": "truthmaker",
    "ru": "Создатель правды",
    "en": "Truthmaker",
    "slot": "mainhand",
    "rarity": 3,
    "effect": "{good:–10%} к атаке существ противника.",
    "upgrade": "При улучшении: ещё {good:–5%} к атаке.",
    "dust": 75,
    "set": "dominionofpuppeteers",
    "levels": null,
    "scrolls": null,
    "icon": "Main_Hand/Truthmaker.webp"
  },
  {
    "id": "darkhatchet",
    "ru": "Секира тьмы",
    "en": "Dark Hatchet",
    "slot": "mainhand",
    "rarity": 3,
    "effect": "{good:+4} к атаке, затем ещё {good:+10%} к атаке.",
    "upgrade": "При улучшении: ещё {good:+2} к атаке.",
    "dust": 75,
    "set": "shadowofdeath",
    "levels": null,
    "scrolls": null,
    "icon": "Main_Hand/Dark_Hatchet.webp"
  },
  {
    "id": "shamanstaff",
    "ru": "Посох шамана",
    "en": "Shaman Staff",
    "slot": "mainhand",
    "rarity": 3,
    "effect": "{good:+6} к силе магии.",
    "upgrade": "При улучшении: ещё {good:+3} к силе магии.",
    "dust": 75,
    "set": "shamanicsoul",
    "levels": null,
    "scrolls": null,
    "icon": "Main_Hand/Shaman_Staff.webp"
  },
  {
    "id": "swordofjudgement",
    "ru": "Меч правосудия",
    "en": "Sword of Judgement",
    "slot": "mainhand",
    "rarity": 4,
    "effect": "{good:+2} к атаке, защите, силе магии и знаниям.",
    "upgrade": "При улучшении: ещё {good:+1} к характеристикам.",
    "dust": 100,
    "set": "angelicalliance",
    "levels": null,
    "scrolls": null,
    "icon": "Main_Hand/Sword_of_Judgement.webp"
  },
  {
    "id": "demonclaw",
    "ru": "Коготь демона",
    "en": "Demon Claw",
    "slot": "mainhand",
    "rarity": 4,
    "effect": "{good:+12} к атаке, но {bad:–4} к защите.",
    "upgrade": "При улучшении: ещё {good:+4} к атаке.",
    "dust": 100,
    "set": "beelzebubschosen",
    "levels": null,
    "scrolls": null,
    "icon": "Main_Hand/Demon_Claw.webp"
  },
  {
    "id": "excalibur",
    "ru": "Экскалибур",
    "en": "Excalibur",
    "slot": "mainhand",
    "rarity": 4,
    "effect": "Удар героя дополнительно убивает существ: +1. Действует на существ не выше 7-го ранга.",
    "upgrade": "При улучшении: ещё {good:+1}.",
    "dust": 100,
    "set": "herooftales",
    "levels": null,
    "scrolls": null,
    "icon": "Main_Hand/Excalibur.webp"
  },
  {
    "id": "buckler",
    "ru": "Баклер",
    "en": "Buckler",
    "slot": "offhand",
    "rarity": 1,
    "effect": "Дружественные существа контратакуют даже противников, у которых есть «Быстрый удар».",
    "upgrade": "При улучшении: дружественные существа наносят {good:+5%} урона в ближнем бою.",
    "dust": 25,
    "set": "duelistspride",
    "levels": null,
    "scrolls": null,
    "icon": "Off_Hand/Buckler.webp"
  },
  {
    "id": "singingpanpipe",
    "ru": "Певучая свирель",
    "en": "Singing Pan-Pipe",
    "slot": "offhand",
    "rarity": 1,
    "effect": "Повышает длительность эффектов, накладываемых дружественными существами, на несколько раундов: {good:+1}.",
    "upgrade": "При улучшении: ещё {good:+1} раунд.",
    "dust": 25,
    "set": "innersong",
    "levels": null,
    "scrolls": null,
    "icon": "Off_Hand/Singing_Pan_Pipe.webp"
  },
  {
    "id": "misericorde",
    "ru": "Мизерикорд",
    "en": "Misericorde",
    "slot": "offhand",
    "rarity": 1,
    "effect": "{good:+2} к атаке.",
    "upgrade": "При улучшении: ещё {good:+1} к атаке.",
    "dust": 25,
    "set": "knightshonor",
    "levels": null,
    "scrolls": null,
    "icon": "Off_Hand/Misericorde.webp"
  },
  {
    "id": "shoddyshield",
    "ru": "Хлипкий щит",
    "en": "Shoddy Shield",
    "slot": "offhand",
    "rarity": 1,
    "effect": "{good:+2} к защите.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Off_Hand/Shoddy_Shield.webp"
  },
  {
    "id": "caduceus",
    "ru": "Кадуцей",
    "en": "Caduceus",
    "slot": "offhand",
    "rarity": 2,
    "effect": "Удар героя восстанавливает {good:4} маны.",
    "upgrade": "При улучшении: ещё {good:+4} маны.",
    "dust": 50,
    "set": "herooftales",
    "levels": null,
    "scrolls": null,
    "icon": "Off_Hand/Caduceus.webp"
  },
  {
    "id": "crescentdagger",
    "ru": "Кинжал-полумесяц",
    "en": "Crescent Dagger",
    "slot": "offhand",
    "rarity": 2,
    "effect": "Заклинания героя и способности существ игнорируют {good:-40%} магического сопротивления противника.",
    "upgrade": "При улучшении: игнорируют ещё {good:+-20%} магического сопротивления.",
    "dust": 50,
    "set": "etherealknowledge",
    "levels": null,
    "scrolls": null,
    "icon": "Off_Hand/Crescent_Dagger.webp"
  },
  {
    "id": "finewand",
    "ru": "Волшебная палочка",
    "en": "Fine Wand",
    "slot": "offhand",
    "rarity": 2,
    "effect": "{good:+1} к уровню всех заклинаний героя, принадлежащих к школам магии.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Off_Hand/Fine_Wand.webp"
  },
  {
    "id": "pelagichourglass",
    "ru": "Часы морских пучин",
    "en": "Pelagic Hourglass",
    "slot": "offhand",
    "rarity": 2,
    "effect": "Снижает время восстановления всех заклинаний на несколько раундов: {good:–1}.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Off_Hand/Pelagic_Hourglass.webp"
  },
  {
    "id": "ritualshield",
    "ru": "Ритуальный щит",
    "en": "Ritual Shield",
    "slot": "offhand",
    "rarity": 2,
    "effect": "{good:+2} к защите и силе магии.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Off_Hand/Ritual_Shield.webp"
  },
  {
    "id": "shieldoftherampagingogre",
    "ru": "Щит яростного огра",
    "en": "Shield of the Rampaging Ogre",
    "slot": "offhand",
    "rarity": 2,
    "effect": "{good:+4} к защите.",
    "upgrade": "При улучшении: ещё {good:+2} к защите. Можно улучшать сколько угодно раз.",
    "dust": 120,
    "set": null,
    "levels": [
      {
        "level": 2,
        "cost": 120,
        "total": 120
      },
      {
        "level": 3,
        "cost": 240,
        "total": 360
      },
      {
        "level": 4,
        "cost": 360,
        "total": 720
      },
      {
        "level": 5,
        "cost": 480,
        "total": 1200
      },
      {
        "level": 6,
        "cost": 600,
        "total": 1800
      },
      {
        "level": 7,
        "cost": 720,
        "total": 2520
      },
      {
        "level": 8,
        "cost": 840,
        "total": 3360
      },
      {
        "level": 9,
        "cost": 960,
        "total": 4320
      },
      {
        "level": 10,
        "cost": 1080,
        "total": 5400
      }
    ],
    "scrolls": null,
    "icon": "Off_Hand/Shield_of_the_Rampaging_Ogre.webp"
  },
  {
    "id": "greaterdjinnsbracers",
    "ru": "Наручи великого джинна",
    "en": "Greater Djinn's Bracers",
    "slot": "offhand",
    "rarity": 3,
    "effect": "{good:+3} к атаке и знаниям.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Off_Hand/Greater_Djinns_Bracers.webp"
  },
  {
    "id": "elvenblade",
    "ru": "Эльфийский клинок",
    "en": "Elven Blade",
    "slot": "offhand",
    "rarity": 3,
    "effect": "Убирает для дружественных стрелков штраф при атаке в ближнем бою.",
    "upgrade": "При улучшении: дружественные существа наносят {good:+5%} урона выстрелами.",
    "dust": 75,
    "set": "livingarrows",
    "levels": null,
    "scrolls": null,
    "icon": "Off_Hand/Elven_Blade.webp"
  },
  {
    "id": "dragonscaleshield",
    "ru": "Щит из чешуи дракона",
    "en": "Dragon Scale Shield",
    "slot": "offhand",
    "rarity": 3,
    "effect": "{good:+3} к атаке и защите.",
    "upgrade": "При улучшении: ещё {good:+1} к обеим характеристикам.",
    "dust": 75,
    "set": "powerofthedragonfather",
    "levels": null,
    "scrolls": null,
    "icon": "Off_Hand/Dragon_Scale_Shield.webp"
  },
  {
    "id": "truthseeker",
    "ru": "Искатель правды",
    "en": "Truthseeker",
    "slot": "offhand",
    "rarity": 3,
    "effect": "{good:–10%} к защите существ противника.",
    "upgrade": "При улучшении: ещё {good:–5%} к защите.",
    "dust": 75,
    "set": "dominionofpuppeteers",
    "levels": null,
    "scrolls": null,
    "icon": "Off_Hand/Truthseeker.webp"
  },
  {
    "id": "lionsshieldofcourage",
    "ru": "Щит львиной храбрости",
    "en": "Lion's Shield of Courage",
    "slot": "offhand",
    "rarity": 4,
    "effect": "{good:+2} к атаке, защите, силе магии и знаниям.",
    "upgrade": "При улучшении: ещё {good:+1} к характеристикам.",
    "dust": 100,
    "set": "angelicalliance",
    "levels": null,
    "scrolls": null,
    "icon": "Off_Hand/Lions_Shield_of_Courage.webp"
  },
  {
    "id": "chitinousshield",
    "ru": "Хитиновый щит",
    "en": "Chitinous Shield",
    "slot": "offhand",
    "rarity": 4,
    "effect": "{good:+12} к защите, но {bad:–4} к атаке.",
    "upgrade": "При улучшении: ещё {good:+4} к защите.",
    "dust": 100,
    "set": "beelzebubschosen",
    "levels": null,
    "scrolls": null,
    "icon": "Off_Hand/Chitinous_Shield.webp"
  },
  {
    "id": "chainmail",
    "ru": "Кольчуга",
    "en": "Chain Mail",
    "slot": "armor",
    "rarity": 1,
    "effect": "{good:+3} к защите.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Armor/Chain_Mail.webp"
  },
  {
    "id": "leatherarmor",
    "ru": "Кожаный доспех",
    "en": "Leather Armor",
    "slot": "armor",
    "rarity": 1,
    "effect": "{good:+1} к защите и знаниям.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Armor/Leather_Armor.webp"
  },
  {
    "id": "rags",
    "ru": "Лохмотья",
    "en": "Rags",
    "slot": "armor",
    "rarity": 1,
    "effect": "{good:+1} к силе магии.",
    "upgrade": "При улучшении: ещё {good:+1} к силе магии.",
    "dust": 25,
    "set": "paupersglory",
    "levels": null,
    "scrolls": null,
    "icon": "Armor/Rags.webp"
  },
  {
    "id": "eaglearmor",
    "ru": "Нагрудник орла",
    "en": "Eagle Armor",
    "slot": "armor",
    "rarity": 2,
    "effect": "{good:+2} к боевому духу и удаче.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Armor/Eagle_Armor.webp"
  },
  {
    "id": "vortexrobe",
    "ru": "Спиральная мантия",
    "en": "Vortex Robe",
    "slot": "armor",
    "rarity": 2,
    "effect": "Когда противник применяет заклинание, герой с этим артефактом восстанавливает временную ману в размере {good:40%} его стоимости.",
    "upgrade": "При улучшении: восстанавливает {good:60%} от стоимости заклинания.",
    "dust": 50,
    "set": "etherealknowledge",
    "levels": null,
    "scrolls": null,
    "icon": "Armor/Vortex_Robe.webp"
  },
  {
    "id": "platearmor",
    "ru": "Латный доспех",
    "en": "Plate Armor",
    "slot": "armor",
    "rarity": 2,
    "effect": "{good:+3} к защите.",
    "upgrade": "При улучшении: ещё {good:+2} к защите.",
    "dust": 50,
    "set": "knightshonor",
    "levels": null,
    "scrolls": null,
    "icon": "Armor/Plate_Armor.webp"
  },
  {
    "id": "tunicofthecyclopsking",
    "ru": "Доспех короля циклопов",
    "en": "Tunic of the Cyclops King",
    "slot": "armor",
    "rarity": 2,
    "effect": "{good:+4} к силе магии.",
    "upgrade": "При улучшении: ещё {good:+2} к силе магии. Можно улучшать сколько угодно раз.",
    "dust": 120,
    "set": null,
    "levels": [
      {
        "level": 2,
        "cost": 120,
        "total": 120
      },
      {
        "level": 3,
        "cost": 240,
        "total": 360
      },
      {
        "level": 4,
        "cost": 360,
        "total": 720
      },
      {
        "level": 5,
        "cost": 480,
        "total": 1200
      },
      {
        "level": 6,
        "cost": 600,
        "total": 1800
      },
      {
        "level": 7,
        "cost": 720,
        "total": 2520
      },
      {
        "level": 8,
        "cost": 840,
        "total": 3360
      },
      {
        "level": 9,
        "cost": 960,
        "total": 4320
      },
      {
        "level": 10,
        "cost": 1080,
        "total": 5400
      }
    ],
    "scrolls": null,
    "icon": "Armor/Tunic_of_the_Cyclops_King.webp"
  },
  {
    "id": "robeofenlightenment",
    "ru": "Одежды просвещённости",
    "en": "Robe of Enlightenment",
    "slot": "armor",
    "rarity": 3,
    "effect": "Позволяет герою использовать все заклинания 3-го ранга.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Armor/Robe_of_Enlightenment.webp"
  },
  {
    "id": "ribcagearmor",
    "ru": "Рёбра",
    "en": "Ribcage Armor",
    "slot": "armor",
    "rarity": 3,
    "effect": "{good:+4} к защите, затем ещё {good:+10%} к защите.",
    "upgrade": "При улучшении: ещё {good:+2} к защите.",
    "dust": 75,
    "set": "shadowofdeath",
    "levels": null,
    "scrolls": null,
    "icon": "Armor/Ribcage_Armor.webp"
  },
  {
    "id": "iridescentcloak",
    "ru": "Пёстрая мантия",
    "en": "Iridescent Cloak",
    "slot": "armor",
    "rarity": 3,
    "effect": "{good:+6} к знаниям.",
    "upgrade": "При улучшении: ещё {good:+3} к знаниям.",
    "dust": 75,
    "set": "shamanicsoul",
    "levels": null,
    "scrolls": null,
    "icon": "Armor/Iridescent_Cloak.webp"
  },
  {
    "id": "armorofwonder",
    "ru": "Дивный доспех",
    "en": "Armor of Wonder",
    "slot": "armor",
    "rarity": 4,
    "effect": "{good:+2} к атаке, защите, силе магии и знаниям.",
    "upgrade": "При улучшении: ещё {good:+1} к характеристикам.",
    "dust": 100,
    "set": "angelicalliance",
    "levels": null,
    "scrolls": null,
    "icon": "Armor/Armor_of_Wonder.webp"
  },
  {
    "id": "heartbeat",
    "ru": "Сердцебиение",
    "en": "Heartbeat",
    "slot": "armor",
    "rarity": 4,
    "effect": "{good:+12} к силе магии, но {bad:–4} к знаниям.",
    "upgrade": "При улучшении: ещё {good:+4} к силе магии.",
    "dust": 100,
    "set": "beelzebubschosen",
    "levels": null,
    "scrolls": null,
    "icon": "Armor/Heartbeat.webp"
  },
  {
    "id": "dragonscalearmor",
    "ru": "Доспех из чешуи дракона",
    "en": "Dragon Scale Armor",
    "slot": "armor",
    "rarity": 4,
    "effect": "{good:+4} к атаке и защите.",
    "upgrade": "При улучшении: ещё {good:+1} к обеим характеристикам.",
    "dust": 100,
    "set": "powerofthedragonfather",
    "levels": null,
    "scrolls": null,
    "icon": "Armor/Dragon_Scale_Armor.webp"
  },
  {
    "id": "headtorch",
    "ru": "Шахтёрский фонарь",
    "en": "Head Torch",
    "slot": "head",
    "rarity": 1,
    "effect": "{good:+1} к радиусу обзора.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Head/Head_Torch.webp"
  },
  {
    "id": "fancymask",
    "ru": "Карнавальная маска",
    "en": "Fancy Mask",
    "slot": "head",
    "rarity": 1,
    "effect": "Генерирует очки концентрации в начале боя: {good:2}.",
    "upgrade": "При улучшении: ещё {good:+2} очков концентрации.",
    "dust": 25,
    "set": "innersong",
    "levels": null,
    "scrolls": null,
    "icon": "Head/Fancy_Mask.webp"
  },
  {
    "id": "armet",
    "ru": "Армет",
    "en": "Armet",
    "slot": "head",
    "rarity": 1,
    "effect": "{good:+2} к защите.",
    "upgrade": "При улучшении: ещё {good:+1} к защите.",
    "dust": 25,
    "set": "knightshonor",
    "levels": null,
    "scrolls": null,
    "icon": "Head/Armet.webp"
  },
  {
    "id": "strawhat",
    "ru": "Соломенная шляпа",
    "en": "Straw Hat",
    "slot": "head",
    "rarity": 1,
    "effect": "{good:+1} к знаниям.",
    "upgrade": "При улучшении: ещё {good:+1} к знаниям.",
    "dust": 25,
    "set": "paupersglory",
    "levels": null,
    "scrolls": null,
    "icon": "Head/Straw_Hat.webp"
  },
  {
    "id": "crownofthesuprememagi",
    "ru": "Корона великих магов",
    "en": "Crown of the Supreme Magi",
    "slot": "head",
    "rarity": 2,
    "effect": "{good:+4} к знаниям.",
    "upgrade": "При улучшении: ещё {good:+2} к знаниям. Можно улучшать сколько угодно раз.",
    "dust": 120,
    "set": null,
    "levels": [
      {
        "level": 2,
        "cost": 120,
        "total": 120
      },
      {
        "level": 3,
        "cost": 240,
        "total": 360
      },
      {
        "level": 4,
        "cost": 360,
        "total": 720
      },
      {
        "level": 5,
        "cost": 480,
        "total": 1200
      },
      {
        "level": 6,
        "cost": 600,
        "total": 1800
      },
      {
        "level": 7,
        "cost": 720,
        "total": 2520
      },
      {
        "level": 8,
        "cost": 840,
        "total": 3360
      },
      {
        "level": 9,
        "cost": 960,
        "total": 4320
      },
      {
        "level": 10,
        "cost": 1080,
        "total": 5400
      }
    ],
    "scrolls": null,
    "icon": "Head/Crown_of_the_Supreme_Magi.webp"
  },
  {
    "id": "scholarstiara",
    "ru": "Диадема учёного",
    "en": "Scholar's Tiara",
    "slot": "head",
    "rarity": 2,
    "effect": "{good:+2} к знаниям.",
    "upgrade": "При улучшении: ещё {good:+1} к знаниям.",
    "dust": 50,
    "set": "scholarswisdom",
    "levels": null,
    "scrolls": null,
    "icon": "Head/Scholars_Tiara.webp"
  },
  {
    "id": "archmageshood",
    "ru": "Капюшон архимага",
    "en": "Archmage's Hood",
    "slot": "head",
    "rarity": 3,
    "effect": "{good:+3} к защите и знаниям.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Head/Archmages_Hood.webp"
  },
  {
    "id": "mirrortiara",
    "ru": "Зеркальная тиара",
    "en": "Mirror Tiara",
    "slot": "head",
    "rarity": 3,
    "effect": "В начале каждого дня восстанавливает герою {good:8} маны.",
    "upgrade": "При улучшении: ещё {good:+8} маны.",
    "dust": 75,
    "set": "tranquilglass",
    "levels": null,
    "scrolls": null,
    "icon": "Head/Mirror_Tiara.webp"
  },
  {
    "id": "helmofheavenlyenlightenment",
    "ru": "Шлем небесного просветления",
    "en": "Helm of Heavenly Enlightenment",
    "slot": "head",
    "rarity": 4,
    "effect": "{good:+2} к атаке, защите, силе магии и знаниям.",
    "upgrade": "При улучшении: ещё {good:+1} к характеристикам.",
    "dust": 100,
    "set": "angelicalliance",
    "levels": null,
    "scrolls": null,
    "icon": "Head/Helm_of_Heavenly_Enlightenment.webp"
  },
  {
    "id": "beelzebubsboon",
    "ru": "Благословение Вельзевула",
    "en": "Beelzebub's Boon",
    "slot": "head",
    "rarity": 4,
    "effect": "{good:+12} к знаниям, но {bad:–4} к силе магии.",
    "upgrade": "При улучшении: ещё {good:+4} к знаниям.",
    "dust": 100,
    "set": "beelzebubschosen",
    "levels": null,
    "scrolls": null,
    "icon": "Head/Beelzebubs_Boon.webp"
  },
  {
    "id": "seveneyes",
    "ru": "Семь глаз",
    "en": "Seven Eyes",
    "slot": "head",
    "rarity": 4,
    "effect": "{good:+1} к уровню всех заклинаний героя.",
    "upgrade": "При улучшении: ещё {good:+1} к уровню.",
    "dust": 100,
    "set": "etherealknowledge",
    "levels": null,
    "scrolls": null,
    "icon": "Head/Seven_Eyes.webp"
  },
  {
    "id": "crownofdragontooth",
    "ru": "Корона из зубов дракона",
    "en": "Crown of Dragontooth",
    "slot": "head",
    "rarity": 4,
    "effect": "{good:+4} к силе магии и знаниям.",
    "upgrade": "При улучшении: ещё {good:+1} к обеим характеристикам.",
    "dust": 100,
    "set": "powerofthedragonfather",
    "levels": null,
    "scrolls": null,
    "icon": "Head/Crown_of_Dragontooth.webp"
  },
  {
    "id": "amelchiaslaw",
    "ru": "Слово Амельхии",
    "en": "Amelchia's Law",
    "slot": "head",
    "rarity": 4,
    "effect": "{good:–1} к инициативе существ противника.",
    "upgrade": "При улучшении: ещё {good:–1} к инициативе.",
    "dust": 100,
    "set": "dominionofpuppeteers",
    "levels": null,
    "scrolls": null,
    "icon": "Head/Amelchias_Law.webp"
  },
  {
    "id": "sirinmask",
    "ru": "Маска сирина",
    "en": "Sirin Mask",
    "slot": "head",
    "rarity": 4,
    "effect": "Снижает время восстановления всех заклинаний на несколько раундов: {good:–1}.",
    "upgrade": "При улучшении: ещё {good:–1} раунд.",
    "dust": 100,
    "set": "shamanicsoul",
    "levels": null,
    "scrolls": null,
    "icon": "Head/Sirin_Mask.webp"
  },
  {
    "id": "spellbindershat",
    "ru": "Шляпа волшебника",
    "en": "Spellbinder's Hat",
    "slot": "head",
    "rarity": 4,
    "effect": "Позволяет герою использовать все заклинания 5-го ранга.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Head/Spellbinders_Hat.webp"
  },
  {
    "id": "twofacedmask",
    "ru": "Маска двуликого",
    "en": "Two-faced Mask",
    "slot": "head",
    "rarity": 5,
    "effect": "Герой может использовать книгу магии в бою ещё 1 раз.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Head/Two_faced_Mask.webp"
  },
  {
    "id": "magicslippers",
    "ru": "Волшебные туфельки",
    "en": "Magic Slippers",
    "slot": "boots",
    "rarity": 1,
    "effect": "Заклинания стоят на {good:-2} меньше маны.",
    "upgrade": "При улучшении: ещё на {good:-1} меньше маны.",
    "dust": 25,
    "set": "etherealknowledge",
    "levels": null,
    "scrolls": null,
    "icon": "Boots/Magic_Slippers.webp"
  },
  {
    "id": "dragonbonegreaves",
    "ru": "Поножи из драконьих костей",
    "en": "Dragonbone Greaves",
    "slot": "boots",
    "rarity": 1,
    "effect": "{good:+1} к силе магии и знаниям.",
    "upgrade": "При улучшении: ещё {good:+1} к обеим характеристикам.",
    "dust": 25,
    "set": "powerofthedragonfather",
    "levels": null,
    "scrolls": null,
    "icon": "Boots/Dragonbone_Greaves.webp"
  },
  {
    "id": "enchantedjackboots",
    "ru": "Зачарованные ботфорты",
    "en": "Enchanted Jackboots",
    "slot": "boots",
    "rarity": 2,
    "effect": "{good:+2} к защите и знаниям.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Boots/Enchanted_Jackboots.webp"
  },
  {
    "id": "bootsoftravel",
    "ru": "Походные сапоги",
    "en": "Boots of Travel",
    "slot": "boots",
    "rarity": 2,
    "effect": "{good:+10} к очкам движения.",
    "upgrade": "При улучшении: ещё {good:+5} к очкам движения.",
    "dust": 50,
    "set": "wanderersway",
    "levels": null,
    "scrolls": null,
    "icon": "Boots/Boots_of_Travel.webp"
  },
  {
    "id": "bootsofdreams",
    "ru": "Странники грёз",
    "en": "Boots of Dreams",
    "slot": "boots",
    "rarity": 3,
    "effect": "{good:+3} к защите и силе магии.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Boots/Boots_of_Dreams.webp"
  },
  {
    "id": "legionsleg",
    "ru": "Нога Легиона",
    "en": "Legion's Leg",
    "slot": "boots",
    "rarity": 3,
    "effect": "{good:+50%} к приросту всех существ во всех ваших городах.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Boots/Legions_Leg.webp"
  },
  {
    "id": "boneboots",
    "ru": "Костяные сапоги",
    "en": "Bone Boots",
    "slot": "boots",
    "rarity": 3,
    "effect": "{good:+4} к силе магии, затем ещё {good:+10%} к силе магии.",
    "upgrade": "При улучшении: ещё {good:+2} к силе магии.",
    "dust": 75,
    "set": "shadowofdeath",
    "levels": null,
    "scrolls": null,
    "icon": "Boots/Bone_Boots.webp"
  },
  {
    "id": "swampboots",
    "ru": "Болотники",
    "en": "Swamp Boots",
    "slot": "boots",
    "rarity": 3,
    "effect": "Убирает штраф при передвижении по пересечённой местности.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Boots/Swamp_Boots.webp"
  },
  {
    "id": "sandalsofthesaint",
    "ru": "Сандалии святого",
    "en": "Sandals of the Saint",
    "slot": "boots",
    "rarity": 4,
    "effect": "{good:+2} к атаке, защите, силе магии и знаниям.",
    "upgrade": "При улучшении: ещё {good:+1} к характеристикам.",
    "dust": 100,
    "set": "angelicalliance",
    "levels": null,
    "scrolls": null,
    "icon": "Boots/Sandals_of_the_Saint.webp"
  },
  {
    "id": "sevenleagueboots",
    "ru": "Сапоги-скороходы",
    "en": "Seven-League Boots",
    "slot": "boots",
    "rarity": 4,
    "effect": "{good:+30} к очкам движения.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Boots/Seven_League_Boots.webp"
  },
  {
    "id": "warlordboots",
    "ru": "Сапоги воеводы",
    "en": "Warlord Boots",
    "slot": "boots",
    "rarity": 4,
    "effect": "{good:+2} к инициативе дружественных существ.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Boots/Warlord_Boots.webp"
  },
  {
    "id": "ropebelt",
    "ru": "Пояс из верёвки",
    "en": "Rope Belt",
    "slot": "belt",
    "rarity": 1,
    "effect": "{good:+1} к защите.",
    "upgrade": "При улучшении: ещё {good:+1} к защите.",
    "dust": 25,
    "set": "paupersglory",
    "levels": null,
    "scrolls": null,
    "icon": "Belt/Rope_Belt.webp"
  },
  {
    "id": "soullesssash",
    "ru": "Бездушный пояс",
    "en": "Soulless Sash",
    "slot": "belt",
    "rarity": 1,
    "effect": "{good:–1} к боевому духу существ противника.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Belt/Soulless_Sash.webp"
  },
  {
    "id": "battlemagesbelt",
    "ru": "Пояс боевого мага",
    "en": "Battle Mage's Belt",
    "slot": "belt",
    "rarity": 2,
    "effect": "{good:+2} к атаке и знаниям.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Belt/Battle_Mages_Belt.webp"
  },
  {
    "id": "flaskofoblivion",
    "ru": "Фляга забвения",
    "en": "Flask of Oblivion",
    "slot": "belt",
    "rarity": 2,
    "effect": "Снижает длительность отрицательных эффектов на дружественных существах на несколько раундов: {good:–1}.",
    "upgrade": "При улучшении: ещё {good:–1} раунд.",
    "dust": 50,
    "set": "anesthesia",
    "levels": null,
    "scrolls": null,
    "icon": "Belt/Flask_of_Oblivion.webp"
  },
  {
    "id": "endlessbag",
    "ru": "Бездонная сумка",
    "en": "Endless Bag",
    "slot": "belt",
    "rarity": 2,
    "effect": "Ежедневно приносит драгоценные камни, кристаллы или ртуть (зависит от фракции героя): {good:1}.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Belt/Endless_Bag.webp"
  },
  {
    "id": "warriorsbelt",
    "ru": "Пояс воителя",
    "en": "Warrior's Belt",
    "slot": "belt",
    "rarity": 2,
    "effect": "{good:+2} к атаке.",
    "upgrade": "При улучшении: ещё {good:+1} к атаке.",
    "dust": 50,
    "set": "warriorsstrength",
    "levels": null,
    "scrolls": null,
    "icon": "Belt/Warriors_Belt.webp"
  },
  {
    "id": "protectivebelt",
    "ru": "Защитный пояс",
    "en": "Protective Belt",
    "slot": "belt",
    "rarity": 3,
    "effect": "{good:–10%} получаемого магического урона. Дружественные существа неуязвимы для «Сна».",
    "upgrade": "При улучшении: ещё {good:–5%} получаемого магического урона.",
    "dust": 75,
    "set": "dwarvenfortitude",
    "levels": null,
    "scrolls": null,
    "icon": "Belt/Protective_Belt.webp"
  },
  {
    "id": "kergarbuckle",
    "ru": "Кергаровая пряжка",
    "en": "Kergar buckle",
    "slot": "belt",
    "rarity": 3,
    "effect": "{good:+3} к атаке и силе магии.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Belt/Kergar_buckle.webp"
  },
  {
    "id": "skullofmilos",
    "ru": "Череп Милоса",
    "en": "Skull of Milos",
    "slot": "belt",
    "rarity": 3,
    "effect": "Ежедневно приносит золото: {good:1000}.",
    "upgrade": "При улучшении: ещё {good:+1000} золота.",
    "dust": 75,
    "set": "milosscurse",
    "levels": null,
    "scrolls": null,
    "icon": "Belt/Skull_of_Milos.webp"
  },
  {
    "id": "slitheringsash",
    "ru": "Пояс-полоз",
    "en": "Slithering Sash",
    "slot": "belt",
    "rarity": 3,
    "effect": "{good:+3} к силе магии и знаниям.",
    "upgrade": "При улучшении: ещё {good:+1} к обеим характеристикам.",
    "dust": 75,
    "set": "powerofthedragonfather",
    "levels": null,
    "scrolls": null,
    "icon": "Belt/Slithering_Sash.webp"
  },
  {
    "id": "ambassadorssash",
    "ru": "Лента дипломата",
    "en": "Ambassador's Sash",
    "slot": "belt",
    "rarity": 4,
    "effect": "{good:+10%} к силе убеждения героя.",
    "upgrade": "При улучшении: ещё {good:+5%} к силе убеждения.",
    "dust": 100,
    "set": "ambassadorsword",
    "levels": null,
    "scrolls": null,
    "icon": "Belt/Ambassadors_Sash.webp"
  },
  {
    "id": "celestialsashofbliss",
    "ru": "Пояс небесной благодати",
    "en": "Celestial Sash of Bliss",
    "slot": "belt",
    "rarity": 4,
    "effect": "{good:+2} к атаке, защите, силе магии и знаниям.",
    "upgrade": "При улучшении: ещё {good:+1} к характеристикам.",
    "dust": 100,
    "set": "angelicalliance",
    "levels": null,
    "scrolls": null,
    "icon": "Belt/Celestial_Sash_of_Bliss.webp"
  },
  {
    "id": "magickeyring",
    "ru": "Связка зачарованных ключей",
    "en": "Magic Key Ring",
    "slot": "belt",
    "rarity": 4,
    "effect": "Отменяет эффекты, запрещающие расставлять войска, сбегать, капитулировать, использовать книгу магии и способности героев в бою.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Belt/Magic_Key_Ring.webp"
  },
  {
    "id": "spellsinbottles",
    "ru": "Заклинания в бутыльках",
    "en": "Spells in Bottles",
    "slot": "belt",
    "rarity": 4,
    "effect": "Позволяет герою использовать все заклинания 4-го ранга.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Belt/Spells_in_Bottles.webp"
  },
  {
    "id": "omencaller",
    "ru": "Талисман на несчастье",
    "en": "Omencaller",
    "slot": "back",
    "rarity": 1,
    "effect": "{good:–1} к удаче существ противника.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Back/Omencaller.webp"
  },
  {
    "id": "satchel",
    "ru": "Котомка",
    "en": "Satchel",
    "slot": "back",
    "rarity": 1,
    "effect": "{good:+1} к защите и силе магии.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Back/Satchel.webp"
  },
  {
    "id": "automatedantimagicshield",
    "ru": "Антимагический щит",
    "en": "Automated Antimagic Shield",
    "slot": "back",
    "rarity": 2,
    "effect": "{good:–10%} получаемого магического урона. Дружественные существа неуязвимы для «Берсерка».",
    "upgrade": "При улучшении: ещё {good:–5%} получаемого магического урона.",
    "dust": 50,
    "set": "dwarvenfortitude",
    "levels": null,
    "scrolls": null,
    "icon": "Back/Automated_Antimagic_Shield.webp"
  },
  {
    "id": "dragonwingtabard",
    "ru": "Плащ из крыльев дракона",
    "en": "Dragon Wing Tabard",
    "slot": "back",
    "rarity": 2,
    "effect": "{good:+2} к силе магии и знаниям.",
    "upgrade": "При улучшении: ещё {good:+1} к обеим характеристикам.",
    "dust": 50,
    "set": "powerofthedragonfather",
    "levels": null,
    "scrolls": null,
    "icon": "Back/Dragon_Wing_Tabard.webp"
  },
  {
    "id": "backpack",
    "ru": "Рюкзак",
    "en": "Backpack",
    "slot": "back",
    "rarity": 2,
    "effect": "{good:+10} к очкам движения.",
    "upgrade": "При улучшении: ещё {good:+5} к очкам движения.",
    "dust": 50,
    "set": "wanderersway",
    "levels": null,
    "scrolls": null,
    "icon": "Back/Backpack.webp"
  },
  {
    "id": "wizardscloak",
    "ru": "Мантия волшебника",
    "en": "Wizard's Cloak",
    "slot": "back",
    "rarity": 2,
    "effect": "{good:+2} к силе магии.",
    "upgrade": "При улучшении: ещё {good:+1} к силе магии.",
    "dust": 50,
    "set": "wizardsmight",
    "levels": null,
    "scrolls": null,
    "icon": "Back/Wizards_Cloak.webp"
  },
  {
    "id": "bannerofsixwinds",
    "ru": "Стяг шести ветров",
    "en": "Banner of Six Winds",
    "slot": "back",
    "rarity": 3,
    "effect": "{good:+1} к скорости дружественных существ.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Back/Banner_of_Six_Winds.webp"
  },
  {
    "id": "lightandshadecloak",
    "ru": "Накидка светотени",
    "en": "Light-and-Shade Cloak",
    "slot": "back",
    "rarity": 3,
    "effect": "Дружественные существа могут стрелять, даже если на соседнем гексе есть отряд противника.",
    "upgrade": "При улучшении: дружественные существа наносят {good:+5%} урона выстрелами.",
    "dust": 75,
    "set": "livingarrows",
    "levels": null,
    "scrolls": null,
    "icon": "Back/Light_and_Shade_Cloak.webp"
  },
  {
    "id": "monsterhead",
    "ru": "Голова чудовища",
    "en": "Monster Head",
    "slot": "back",
    "rarity": 3,
    "effect": "Боевой дух всех отрядов в бою всегда равен 0.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Back/Monster_Head.webp"
  },
  {
    "id": "secondshade",
    "ru": "Вторая тень",
    "en": "Second Shade",
    "slot": "back",
    "rarity": 3,
    "effect": "{good:+4} к знаниям, затем ещё {good:+10%} к знаниям.",
    "upgrade": "При улучшении: ещё {good:+2} к знаниям.",
    "dust": 75,
    "set": "shadowofdeath",
    "levels": null,
    "scrolls": null,
    "icon": "Back/Second_Shade.webp"
  },
  {
    "id": "diplomatsrobe",
    "ru": "Мантия дипломата",
    "en": "Diplomat's Robe",
    "slot": "back",
    "rarity": 4,
    "effect": "{good:+10%} к силе убеждения героя.",
    "upgrade": "При улучшении: ещё {good:+5%} к силе убеждения.",
    "dust": 100,
    "set": "ambassadorsword",
    "levels": null,
    "scrolls": null,
    "icon": "Back/Diplomats_Robe.webp"
  },
  {
    "id": "fallenangelwings",
    "ru": "Крылья падшего ангела",
    "en": "Fallen Angel Wings",
    "slot": "back",
    "rarity": 4,
    "effect": "Герой постоянно летает.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Back/Fallen_Angel_Wings.webp"
  },
  {
    "id": "woodenring",
    "ru": "Деревянное кольцо",
    "en": "Wooden Ring",
    "slot": "ring",
    "rarity": 1,
    "effect": "{good:+1} к боевому духу.",
    "upgrade": "При улучшении: ещё {good:+1} к боевому духу.",
    "dust": 25,
    "set": "paupersglory",
    "levels": null,
    "scrolls": null,
    "icon": "Rings/Wooden_Ring.webp"
  },
  {
    "id": "quieteyeofadragon",
    "ru": "Неподвижный глаз дракона",
    "en": "Quiet Eye of a Dragon",
    "slot": "ring",
    "rarity": 1,
    "effect": "{good:+1} к атаке и защите.",
    "upgrade": "При улучшении: ещё {good:+1} к обеим характеристикам.",
    "dust": 25,
    "set": "powerofthedragonfather",
    "levels": null,
    "scrolls": null,
    "icon": "Rings/Quiet_Eye_of_a_Dragon.webp"
  },
  {
    "id": "clenchingring",
    "ru": "Хваткое кольцо",
    "en": "Clenching Ring",
    "slot": "ring",
    "rarity": 1,
    "effect": "Повышает длительность эффектов, накладываемых героем, на несколько раундов: {good:+1}.",
    "upgrade": "При улучшении: ещё {good:+1} раунд.",
    "dust": 25,
    "set": "shamanicsoul",
    "levels": null,
    "scrolls": null,
    "icon": "Rings/Clenching_Ring.webp"
  },
  {
    "id": "commonersward",
    "ru": "Оберег простолюдина",
    "en": "Commoner's Ward",
    "slot": "ring",
    "rarity": 1,
    "effect": "{good:+1} к атаке и знаниям.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Rings/Commoners_Ward.webp"
  },
  {
    "id": "alchemistssignetring",
    "ru": "Перстень алхимика",
    "en": "Alchemist's Signet-Ring",
    "slot": "ring",
    "rarity": 2,
    "effect": "{good:+2} к атаке и силе магии.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Rings/Alchemists_Signet_Ring.webp"
  },
  {
    "id": "chainlink",
    "ru": "Звено цепи",
    "en": "Chain Link",
    "slot": "ring",
    "rarity": 2,
    "effect": "Запрещает обоим героям использовать заклинания 1-го и 2-го рангов в бою.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Rings/Chain_Link.webp"
  },
  {
    "id": "ringoflife",
    "ru": "Кольцо жизни",
    "en": "Ring of Life",
    "slot": "ring",
    "rarity": 2,
    "effect": "Повышает длительность положительных эффектов на дружественных существах на несколько раундов: {good:+1}.",
    "upgrade": "При улучшении: ещё {good:+1}.",
    "dust": 50,
    "set": "anesthesia",
    "levels": null,
    "scrolls": null,
    "icon": "Rings/Ring_of_Life.webp"
  },
  {
    "id": "emeraldresonancecontroller",
    "ru": "Изумрудный контроллер резонанса",
    "en": "Emerald Resonance Controller",
    "slot": "ring",
    "rarity": 2,
    "effect": "{good:–10%} к силе магии героя противника. Дружественные существа неуязвимы для эффектов, убивающих дополнительных существ.",
    "upgrade": "При улучшении: ещё {good:–5%} к силе магии героя противника.",
    "dust": 50,
    "set": "dwarvenfortitude",
    "levels": null,
    "scrolls": null,
    "icon": "Rings/Emerald_Resonance_Controller.webp"
  },
  {
    "id": "keepersring",
    "ru": "Кольцо хранителя",
    "en": "Keeper's Ring",
    "slot": "ring",
    "rarity": 2,
    "effect": "{good:+2} к защите.",
    "upgrade": "При улучшении: ещё {good:+1} к защите.",
    "dust": 50,
    "set": "keepersfortitude",
    "levels": null,
    "scrolls": null,
    "icon": "Rings/Keepers_Ring.webp"
  },
  {
    "id": "sixthfinger",
    "ru": "Шестой палец",
    "en": "Sixth Finger",
    "slot": "ring",
    "rarity": 2,
    "effect": "{good:–1} к боевому духу и удаче существ противника.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Rings/Sixth_Finger.webp"
  },
  {
    "id": "shardofserenity",
    "ru": "Осколок безмятежности",
    "en": "Shard of Serenity",
    "slot": "ring",
    "rarity": 2,
    "effect": "В начале каждого дня восстанавливает герою {good:6} маны.",
    "upgrade": "При улучшении: ещё {good:+6} маны.",
    "dust": 50,
    "set": "tranquilglass",
    "levels": null,
    "scrolls": null,
    "icon": "Rings/Shard_of_Serenity.webp"
  },
  {
    "id": "tabarsignetring",
    "ru": "Перстень-печатка «Табар»",
    "en": "Tabar Signet-Ring",
    "slot": "ring",
    "rarity": 2,
    "effect": "{good:+1} к удаче.",
    "upgrade": "При улучшении: ещё {good:+1} к удаче.",
    "dust": 50,
    "set": "ukhtabarsignet",
    "levels": null,
    "scrolls": null,
    "icon": "Rings/Tabar_Signet_Ring.webp"
  },
  {
    "id": "brassknuckles",
    "ru": "Кастет",
    "en": "Brass Knuckles",
    "slot": "ring",
    "rarity": 3,
    "effect": "Дружественные существа получают {good:–30%} урона от контратак.",
    "upgrade": "При улучшении: ещё {good:–15%} урона от контратак.",
    "dust": 75,
    "set": "duelistspride",
    "levels": null,
    "scrolls": null,
    "icon": "Rings/Brass_Knuckles.webp"
  },
  {
    "id": "crimsonresonancecontroller",
    "ru": "Алый контроллер резонанса",
    "en": "Crimson Resonance Controller",
    "slot": "ring",
    "rarity": 3,
    "effect": "{good:–10%} к силе магии героя противника. Дружественные существа неуязвимы для эффектов, запрещающих атаковать.",
    "upgrade": "При улучшении: ещё {good:–5%} к силе магии героя противника.",
    "dust": 75,
    "set": "dwarvenfortitude",
    "levels": null,
    "scrolls": null,
    "icon": "Rings/Crimson_Resonance_Controller.webp"
  },
  {
    "id": "lordsring",
    "ru": "Кольцо лорда",
    "en": "Lord's Ring",
    "slot": "ring",
    "rarity": 3,
    "effect": "{good:+1} к инициативе дружественных существ.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Rings/Lords_Ring.webp"
  },
  {
    "id": "ringofneutrality",
    "ru": "Кольцо нейтралитета",
    "en": "Ring of Neutrality",
    "slot": "ring",
    "rarity": 3,
    "effect": "Удача всех отрядов в бою всегда равна 0.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Rings/Ring_of_Neutrality.webp"
  },
  {
    "id": "sealofsilence",
    "ru": "Печатка молчания",
    "en": "Seal of Silence",
    "slot": "ring",
    "rarity": 3,
    "effect": "Повышает время восстановления всех заклинаний героя противника на несколько раундов: {good:+1}.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Rings/Seal_of_Silence.webp"
  },
  {
    "id": "soulcallerring",
    "ru": "Кольцо душ",
    "en": "Soulcaller Ring",
    "slot": "ring",
    "rarity": 4,
    "effect": "{good:–1} к уровню всех заклинаний противника, принадлежащих к школам магии.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Rings/Soulcaller_Ring.webp"
  },
  {
    "id": "boreolothstail",
    "ru": "Хвост Бореолоса",
    "en": "Boreoloth's Tail",
    "slot": "item",
    "rarity": 1,
    "effect": "{good:+1} к защите.",
    "upgrade": "При улучшении: ещё {good:+1} к защите. Можно улучшать сколько угодно раз.",
    "dust": 30,
    "set": null,
    "levels": [
      {
        "level": 2,
        "cost": 30,
        "total": 30
      },
      {
        "level": 3,
        "cost": 60,
        "total": 90
      },
      {
        "level": 4,
        "cost": 90,
        "total": 180
      },
      {
        "level": 5,
        "cost": 120,
        "total": 300
      },
      {
        "level": 6,
        "cost": 150,
        "total": 450
      },
      {
        "level": 7,
        "cost": 180,
        "total": 630
      },
      {
        "level": 8,
        "cost": 210,
        "total": 840
      },
      {
        "level": 9,
        "cost": 240,
        "total": 1080
      },
      {
        "level": 10,
        "cost": 270,
        "total": 1350
      }
    ],
    "scrolls": null,
    "icon": "Item/Boreoloths_Tail.webp"
  },
  {
    "id": "boreolothshand",
    "ru": "Лапа Бореолоса",
    "en": "Boreoloth's Hand",
    "slot": "item",
    "rarity": 1,
    "effect": "{good:+1} к атаке.",
    "upgrade": "При улучшении: ещё {good:+1} к атаке. Можно улучшать сколько угодно раз.",
    "dust": 30,
    "set": null,
    "levels": [
      {
        "level": 2,
        "cost": 30,
        "total": 30
      },
      {
        "level": 3,
        "cost": 60,
        "total": 90
      },
      {
        "level": 4,
        "cost": 90,
        "total": 180
      },
      {
        "level": 5,
        "cost": 120,
        "total": 300
      },
      {
        "level": 6,
        "cost": 150,
        "total": 450
      },
      {
        "level": 7,
        "cost": 180,
        "total": 630
      },
      {
        "level": 8,
        "cost": 210,
        "total": 840
      },
      {
        "level": 9,
        "cost": 240,
        "total": 1080
      },
      {
        "level": 10,
        "cost": 270,
        "total": 1350
      }
    ],
    "scrolls": null,
    "icon": "Item/Boreoloths_Hand.webp"
  },
  {
    "id": "boreolothshead",
    "ru": "Голова Бореолоса",
    "en": "Boreoloth's Head",
    "slot": "item",
    "rarity": 1,
    "effect": "{good:+1} к знаниям.",
    "upgrade": "При улучшении: ещё {good:+1} к знаниям. Можно улучшать сколько угодно раз.",
    "dust": 30,
    "set": null,
    "levels": [
      {
        "level": 2,
        "cost": 30,
        "total": 30
      },
      {
        "level": 3,
        "cost": 60,
        "total": 90
      },
      {
        "level": 4,
        "cost": 90,
        "total": 180
      },
      {
        "level": 5,
        "cost": 120,
        "total": 300
      },
      {
        "level": 6,
        "cost": 150,
        "total": 450
      },
      {
        "level": 7,
        "cost": 180,
        "total": 630
      },
      {
        "level": 8,
        "cost": 210,
        "total": 840
      },
      {
        "level": 9,
        "cost": 240,
        "total": 1080
      },
      {
        "level": 10,
        "cost": 270,
        "total": 1350
      }
    ],
    "scrolls": null,
    "icon": "Item/Boreoloths_Head.webp"
  },
  {
    "id": "boreolothsheart",
    "ru": "Сердце Бореолоса",
    "en": "Boreoloth's Heart",
    "slot": "item",
    "rarity": 1,
    "effect": "{good:+1} к силе магии.",
    "upgrade": "При улучшении: ещё {good:+1} к силе магии. Можно улучшать сколько угодно раз.",
    "dust": 30,
    "set": null,
    "levels": [
      {
        "level": 2,
        "cost": 30,
        "total": 30
      },
      {
        "level": 3,
        "cost": 60,
        "total": 90
      },
      {
        "level": 4,
        "cost": 90,
        "total": 180
      },
      {
        "level": 5,
        "cost": 120,
        "total": 300
      },
      {
        "level": 6,
        "cost": 150,
        "total": 450
      },
      {
        "level": 7,
        "cost": 180,
        "total": 630
      },
      {
        "level": 8,
        "cost": 210,
        "total": 840
      },
      {
        "level": 9,
        "cost": 240,
        "total": 1080
      },
      {
        "level": 10,
        "cost": 270,
        "total": 1350
      }
    ],
    "scrolls": null,
    "icon": "Item/Boreoloths_Heart.webp"
  },
  {
    "id": "musicsheet",
    "ru": "Нотный лист",
    "en": "Music Sheet",
    "slot": "item",
    "rarity": 1,
    "effect": "Способности дружественных существ наносят {good:+40%} урона.",
    "upgrade": "При улучшении: ещё {good:+20%} урона.",
    "dust": 25,
    "set": "innersong",
    "levels": null,
    "scrolls": null,
    "icon": "Item/Music_Sheet.webp"
  },
  {
    "id": "magicscroll",
    "ru": "Магический свиток",
    "en": "Magic Scroll",
    "slot": "item",
    "rarity": 1,
    "effect": "Герой получает в книгу 1 из 72 заклинаний четырёх школ магии",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": [
      "healingwater",
      "blessing",
      "haste",
      "shortenshadow",
      "fromabirdseye",
      "favorablewind",
      "weakeningray",
      "innerlight",
      "songofpower",
      "riposte",
      "taunt",
      "arinastouch",
      "radiantarmor",
      "heavenlyblades",
      "vengeance",
      "clearfog",
      "judgement",
      "arinaschosen",
      "unnaturalcalm",
      "enlargeshadow",
      "despair",
      "fataldecay",
      "readminds",
      "web",
      "shadecloak",
      "umbralgrip",
      "silence",
      "nairasveil",
      "sleep",
      "twilight",
      "vulnerability",
      "summonstarchild",
      "berserk",
      "nairaskiss",
      "coupdegrace",
      "shadowarmy",
      "guillotine",
      "earlystart",
      "energize",
      "opticalillusion",
      "reinforcements",
      "energyexplosion",
      "blink",
      "carapace",
      "assemble",
      "temporalspheres",
      "shackles",
      "impendingfate",
      "mirrorcopy",
      "rewindlife",
      "spatialsnare",
      "blackhole",
      "doreathstide",
      "realitydistortion",
      "groundsight",
      "lightningbolt",
      "thickhide",
      "wean",
      "fireball",
      "crystalcrown",
      "icebolt",
      "stonefangs",
      "firewall",
      "cavein",
      "earthsrage",
      "antimagic",
      "chainlightning",
      "circleofwinter",
      "primordialchaos",
      "armageddon",
      "hksmillasrampage",
      "summonprimalremnant"
    ],
    "icon": "Item/Magic_Scroll/Magic_Scroll_Healing_Water.webp"
  },
  {
    "id": "goldenmoth",
    "ru": "Золотой мотылёк",
    "en": "Golden Moth",
    "slot": "item",
    "rarity": 1,
    "effect": "Ежедневно приносит золото: {good:250}.",
    "upgrade": "При улучшении: ещё {good:+250} золота.",
    "dust": 25,
    "set": "milosscurse",
    "levels": null,
    "scrolls": null,
    "icon": "Item/Golden_Moth.webp"
  },
  {
    "id": "lastcoin",
    "ru": "Последняя монетка",
    "en": "Last Coin",
    "slot": "item",
    "rarity": 1,
    "effect": "{good:+1} к удаче.",
    "upgrade": "При улучшении: ещё {good:+1} к удаче.",
    "dust": 25,
    "set": "paupersglory",
    "levels": null,
    "scrolls": null,
    "icon": "Item/Last_Coin.webp"
  },
  {
    "id": "liquidsilence",
    "ru": "Молчание в бутылке",
    "en": "Liquid Silence",
    "slot": "item",
    "rarity": 1,
    "effect": "Повышает время восстановления всех способностей существ противника на несколько раундов: {good:+1}.",
    "upgrade": "При улучшении: ещё {good:+1} раунд.",
    "dust": 25,
    "set": "dominionofpuppeteers",
    "levels": null,
    "scrolls": null,
    "icon": "Item/Liquid_Silence.webp"
  },
  {
    "id": "magicmirror",
    "ru": "Зачарованное зеркальце",
    "en": "Magic Mirror",
    "slot": "item",
    "rarity": 1,
    "effect": "В начале каждого дня восстанавливает герою {good:4} маны.",
    "upgrade": "При улучшении: ещё {good:+4} маны.",
    "dust": 25,
    "set": "tranquilglass",
    "levels": null,
    "scrolls": null,
    "icon": "Item/Magic_Mirror.webp"
  },
  {
    "id": "ancientidol",
    "ru": "Древний идол",
    "en": "Ancient Idol",
    "slot": "item",
    "rarity": 2,
    "effect": "Снимает ограничение на повторное использование школы магии в бою.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Item/Ancient_Idol.webp"
  },
  {
    "id": "deckofspells",
    "ru": "Колода заклинаний",
    "en": "Deck of Spells",
    "slot": "item",
    "rarity": 2,
    "effect": "Позволяет герою использовать все заклинания 1-го ранга.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Item/Deck_of_Spells.webp"
  },
  {
    "id": "enchantedmagicscroll",
    "ru": "Зачарованный магический свиток",
    "en": "Enchanted Magic Scroll",
    "slot": "item",
    "rarity": 2,
    "effect": "Герой получает в книгу 1 из 72 заклинаний четырёх школ сразу на максимальном уровне",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": [
      "healingwater",
      "blessing",
      "haste",
      "shortenshadow",
      "fromabirdseye",
      "favorablewind",
      "weakeningray",
      "innerlight",
      "songofpower",
      "riposte",
      "taunt",
      "arinastouch",
      "radiantarmor",
      "heavenlyblades",
      "vengeance",
      "clearfog",
      "judgement",
      "arinaschosen",
      "unnaturalcalm",
      "enlargeshadow",
      "despair",
      "fataldecay",
      "readminds",
      "web",
      "shadecloak",
      "umbralgrip",
      "silence",
      "nairasveil",
      "sleep",
      "twilight",
      "vulnerability",
      "summonstarchild",
      "berserk",
      "nairaskiss",
      "coupdegrace",
      "shadowarmy",
      "guillotine",
      "earlystart",
      "energize",
      "opticalillusion",
      "reinforcements",
      "energyexplosion",
      "blink",
      "carapace",
      "assemble",
      "temporalspheres",
      "shackles",
      "impendingfate",
      "mirrorcopy",
      "rewindlife",
      "spatialsnare",
      "blackhole",
      "doreathstide",
      "realitydistortion",
      "groundsight",
      "lightningbolt",
      "thickhide",
      "wean",
      "fireball",
      "crystalcrown",
      "icebolt",
      "stonefangs",
      "firewall",
      "cavein",
      "earthsrage",
      "antimagic",
      "chainlightning",
      "circleofwinter",
      "primordialchaos",
      "armageddon",
      "hksmillasrampage",
      "summonprimalremnant"
    ],
    "icon": "Item/Enchanted_Magic_Scroll/Enchanted_Magic_Scroll_Healing_Water.webp"
  },
  {
    "id": "keepersamulet",
    "ru": "Оберег хранителя",
    "en": "Keeper's Amulet",
    "slot": "item",
    "rarity": 2,
    "effect": "{good:+2} к защите.",
    "upgrade": "При улучшении: ещё {good:+1} к защите.",
    "dust": 50,
    "set": "keepersfortitude",
    "levels": null,
    "scrolls": null,
    "icon": "Item/Keepers_Amulet.webp"
  },
  {
    "id": "quiveringquiver",
    "ru": "Чуткий колчан",
    "en": "Quivering Quiver",
    "slot": "item",
    "rarity": 2,
    "effect": "Дружественные существа наносят {good:+10%} урона выстрелами.",
    "upgrade": "При улучшении: ещё {good:+5%} урона выстрелами.",
    "dust": 50,
    "set": "livingarrows",
    "levels": null,
    "scrolls": null,
    "icon": "Item/Quivering_Quiver.webp"
  },
  {
    "id": "goldenpig",
    "ru": "Золотая свинья",
    "en": "Golden Pig",
    "slot": "item",
    "rarity": 2,
    "effect": "Ежедневно приносит золото: {good:500}.",
    "upgrade": "При улучшении: ещё {good:+500} золота.",
    "dust": 50,
    "set": "milosscurse",
    "levels": null,
    "scrolls": null,
    "icon": "Item/Golden_Pig.webp"
  },
  {
    "id": "scholarsamulet",
    "ru": "Оберег учёного",
    "en": "Scholar's Amulet",
    "slot": "item",
    "rarity": 2,
    "effect": "{good:+2} к знаниям.",
    "upgrade": "При улучшении: ещё {good:+1} к знаниям.",
    "dust": 50,
    "set": "scholarswisdom",
    "levels": null,
    "scrolls": null,
    "icon": "Item/Scholars_Amulet.webp"
  },
  {
    "id": "spyglass",
    "ru": "Подзорная труба",
    "en": "Spyglass",
    "slot": "item",
    "rarity": 2,
    "effect": "{good:+2} к радиусу обзора.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Item/Spyglass.webp"
  },
  {
    "id": "ukhsignet",
    "ru": "Печать «Укх»",
    "en": "Ukh Signet",
    "slot": "item",
    "rarity": 2,
    "effect": "{good:+1} к боевому духу.",
    "upgrade": "При улучшении: ещё {good:+1} к боевому духу.",
    "dust": 50,
    "set": "ukhtabarsignet",
    "levels": null,
    "scrolls": null,
    "icon": "Item/Ukh_Signet.webp"
  },
  {
    "id": "voodoodoll",
    "ru": "Кукла вуду",
    "en": "Voodoo Doll",
    "slot": "item",
    "rarity": 2,
    "effect": "Когда герой проигрывает в бою, его можно снова нанять в таверне.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Item/Voodoo_Doll.webp"
  },
  {
    "id": "warriorsamulet",
    "ru": "Оберег воителя",
    "en": "Warrior's Amulet",
    "slot": "item",
    "rarity": 2,
    "effect": "{good:+2} к атаке.",
    "upgrade": "При улучшении: ещё {good:+1} к атаке.",
    "dust": 50,
    "set": "warriorsstrength",
    "levels": null,
    "scrolls": null,
    "icon": "Item/Warriors_Amulet.webp"
  },
  {
    "id": "wizardsamulet",
    "ru": "Оберег волшебника",
    "en": "Wizard's Amulet",
    "slot": "item",
    "rarity": 2,
    "effect": "{good:+2} к силе магии.",
    "upgrade": "При улучшении: ещё {good:+1} к силе магии.",
    "dust": 50,
    "set": "wizardsmight",
    "levels": null,
    "scrolls": null,
    "icon": "Item/Wizards_Amulet.webp"
  },
  {
    "id": "flagoftruce",
    "ru": "Белый флаг",
    "en": "Flag of Truce",
    "slot": "item",
    "rarity": 3,
    "effect": "Полностью сохраняет армию героя при побеге из боя.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Item/Flag_of_Truce.webp"
  },
  {
    "id": "goldengooseegg",
    "ru": "Яйцо золотого гуся",
    "en": "Golden Goose Egg",
    "slot": "item",
    "rarity": 3,
    "effect": "После случайного количества улучшений даёт герою случайную и удивительную награду.",
    "upgrade": "Каждая попытка стоит 60 пыли до получения награды",
    "dust": 60,
    "set": null,
    "levels": [
      {
        "level": 2,
        "cost": 60,
        "total": 60
      },
      {
        "level": 3,
        "cost": 60,
        "total": 120
      },
      {
        "level": 4,
        "cost": 60,
        "total": 180
      },
      {
        "level": 5,
        "cost": 60,
        "total": 240
      },
      {
        "level": 6,
        "cost": 60,
        "total": 300
      },
      {
        "level": 7,
        "cost": 60,
        "total": 360
      },
      {
        "level": 8,
        "cost": 60,
        "total": 420
      },
      {
        "level": 9,
        "cost": 60,
        "total": 480
      },
      {
        "level": 10,
        "cost": 60,
        "total": 540
      }
    ],
    "scrolls": null,
    "icon": "Item/Golden_Goose_Egg.webp"
  },
  {
    "id": "drumofwar",
    "ru": "Барабан войны",
    "en": "Drum of War",
    "slot": "item",
    "rarity": 3,
    "effect": "Дружественные существа наносят {good:+1} урона.",
    "upgrade": "При улучшении: ещё {good:+1} урона.",
    "dust": 50,
    "set": "knightshonor",
    "levels": null,
    "scrolls": null,
    "icon": "Item/Drum_of_War.webp"
  },
  {
    "id": "ripeapple",
    "ru": "Спелое яблоко",
    "en": "Ripe Apple",
    "slot": "item",
    "rarity": 3,
    "effect": "Дружественные существа наносят {good:+10%} урона выстрелами.",
    "upgrade": "При улучшении: ещё {good:+5%} урона выстрелами.",
    "dust": 75,
    "set": "livingarrows",
    "levels": null,
    "scrolls": null,
    "icon": "Item/Ripe_Apple.webp"
  },
  {
    "id": "mythicmagicscroll",
    "ru": "Мифический магический свиток",
    "en": "Mythic Magic Scroll",
    "slot": "item",
    "rarity": 3,
    "effect": "Герой получает в книгу 1 из 6 нейтральных походных заклинаний",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": [
      "secondwind",
      "shadowflight",
      "gateoflight",
      "townportal",
      "dimensiondoor",
      "pocketdimension"
    ],
    "icon": "Item/Mythic_Magic_Scroll/Mythic_Magic_Scroll_Second_Wind.webp"
  },
  {
    "id": "orbofdestruction",
    "ru": "Сфера разрушения",
    "en": "Orb of Destruction",
    "slot": "item",
    "rarity": 3,
    "effect": "Удар героя наносит {good:+10} базового урона.",
    "upgrade": "При улучшении: ещё {good:+10} базового урона.",
    "dust": 75,
    "set": "herooftales",
    "levels": null,
    "scrolls": null,
    "icon": "Item/Orb_of_Destruction.webp"
  },
  {
    "id": "orbofdawn",
    "ru": "Рассветная сфера",
    "en": "Orb of Dawn",
    "slot": "item",
    "rarity": 3,
    "effect": "{good:+1} к уровню всех известных герою заклинаний дня. Герой противника получает {good:–1} к уровню всех заклинаний дня.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Item/Orb_of_Dawn.webp"
  },
  {
    "id": "orbofeternity",
    "ru": "Сфера вечности",
    "en": "Orb of Eternity",
    "slot": "item",
    "rarity": 3,
    "effect": "{good:+1} к уровню всех известных герою арканных заклинаний. Герой противника получает {good:–1} к уровню всех арканных заклинаний.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Item/Orb_of_Eternity.webp"
  },
  {
    "id": "orboftwilight",
    "ru": "Сумеречная сфера",
    "en": "Orb of Twilight",
    "slot": "item",
    "rarity": 3,
    "effect": "{good:+1} к уровню всех известных герою заклинаний ночи. Герой противника получает {good:–1} к уровню всех заклинаний ночи.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Item/Orb_of_Twilight.webp"
  },
  {
    "id": "primordialorb",
    "ru": "Первородная сфера",
    "en": "Primordial Orb",
    "slot": "item",
    "rarity": 3,
    "effect": "{good:+1} к уровню всех известных герою первородных заклинаний. Герой противника получает {good:–1} к уровню всех первородных заклинаний.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Item/Primordial_Orb.webp"
  },
  {
    "id": "runestoneshards",
    "ru": "Осколки рун",
    "en": "Runestone Shards",
    "slot": "item",
    "rarity": 3,
    "effect": "Позволяет герою использовать все заклинания 2-го ранга.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Item/Runestone_Shards.webp"
  },
  {
    "id": "shacklesofwar",
    "ru": "Оковы войны",
    "en": "Shackles of War",
    "slot": "item",
    "rarity": 3,
    "effect": "Запрещает обоим героям сбегать из боя и капитулировать.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Item/Shackles_of_War.webp"
  },
  {
    "id": "tacticalguide",
    "ru": "Руководство по тактике",
    "en": "Tactical Guide",
    "slot": "item",
    "rarity": 3,
    "effect": "Герои не могут расставлять отряды перед началом боя.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Item/Tactical_Guide.webp"
  },
  {
    "id": "diplomaticgifts",
    "ru": "Дипломатические дары",
    "en": "Diplomatic Gifts",
    "slot": "item",
    "rarity": 4,
    "effect": "{good:+10%} к силе убеждения героя.",
    "upgrade": "При улучшении: ещё {good:+5%} к силе убеждения.",
    "dust": 100,
    "set": "ambassadorsword",
    "levels": null,
    "scrolls": null,
    "icon": "Item/Diplomatic_Gifts.webp"
  },
  {
    "id": "daylighttome",
    "ru": "Фолиант магии дня",
    "en": "Daylight Tome",
    "slot": "item",
    "rarity": 4,
    "effect": "Позволяет герою использовать все заклинания дня.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Item/Daylight_Tome.webp"
  },
  {
    "id": "nightshadetome",
    "ru": "Фолиант магии ночи",
    "en": "Nightshade Tome",
    "slot": "item",
    "rarity": 4,
    "effect": "Позволяет герою использовать все заклинания ночи.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Item/Nightshade_Tome.webp"
  },
  {
    "id": "primaltome",
    "ru": "Фолиант первородной магии",
    "en": "Primal Tome",
    "slot": "item",
    "rarity": 4,
    "effect": "Позволяет герою использовать все первородные заклинания.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Item/Primal_Tome.webp"
  },
  {
    "id": "arcanetome",
    "ru": "Фолиант арканной магии",
    "en": "Arcane Tome",
    "slot": "item",
    "rarity": 4,
    "effect": "Позволяет герою использовать все арканные заклинания.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Item/Arcane_Tome.webp"
  },
  {
    "id": "demonicheart",
    "ru": "Демоническое сердце",
    "en": "Demonic Heart",
    "slot": "item",
    "rarity": 5,
    "effect": "Заменяет все заклинания героя на их искусные версии (если они существуют).",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Item/Demonic_Heart.webp"
  },
  {
    "id": "lifebloodfae",
    "ru": "Кровавая фея",
    "en": "Lifeblood Fae",
    "slot": "item",
    "rarity": 4,
    "effect": "{good:+2} к здоровью дружественных существ.",
    "upgrade": "При улучшении: ещё {good:+1} к здоровью.",
    "dust": 75,
    "set": "anesthesia",
    "levels": null,
    "scrolls": null,
    "icon": "Item/Lifeblood_Fae.webp"
  },
  {
    "id": "orbofinhibition",
    "ru": "Сфера запретов",
    "en": "Orb of Inhibition",
    "slot": "item",
    "rarity": 4,
    "effect": "В первом раунде боя герои не могут использовать книгу магии.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Item/Orb_of_Inhibition.webp"
  },
  {
    "id": "orbofpoison",
    "ru": "Сфера ядов",
    "en": "Orb of Poison",
    "slot": "item",
    "rarity": 4,
    "effect": "В первом раунде боя герои не могут использовать активные способности.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Item/Orb_of_Poison.webp"
  },
  {
    "id": "polestar",
    "ru": "Путеводная звезда",
    "en": "Pole Star",
    "slot": "item",
    "rarity": 4,
    "effect": "Походные заклинания героя стоят {good:0} маны.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Item/Pole_Star.webp"
  },
  {
    "id": "holysigiloferidore",
    "ru": "Святой знак Эридорэ",
    "en": "Holy Sigil of Eridore",
    "slot": "relic",
    "rarity": 3,
    "effect": "Знак открывает неизученные поднавыки перечисленных навыков, пока герой его носит, — но только с тех уровней навыка, которые герой уже изучил: с продвинутым навыком три поднавыка, с экспертным все шесть. «Логистика», «Боевая магия» и «Мудрость»",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Relic/Holy_Sigil_of_Eridore.webp"
  },
  {
    "id": "holysigilofinsara",
    "ru": "Святой знак Инсары",
    "en": "Holy Sigil of Insara",
    "slot": "relic",
    "rarity": 3,
    "effect": "Знак открывает неизученные поднавыки перечисленных навыков, пока герой его носит, — но только с тех уровней навыка, которые герой уже изучил: с продвинутым навыком три поднавыка, с экспертным все шесть. «Лидерство», «Проницательность», «Дипломатия» и «Тактика»",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Relic/Holy_Sigil_of_Insara.webp"
  },
  {
    "id": "holysigilofmearea",
    "ru": "Святой знак Меарии",
    "en": "Holy Sigil of Mearea",
    "slot": "relic",
    "rarity": 3,
    "effect": "Знак открывает неизученные поднавыки перечисленных навыков, пока герой его носит, — но только с тех уровней навыка, которые герой уже изучил: с продвинутым навыком три поднавыка, с экспертным все шесть. «Удача», «Экономика» и «Магия дня»",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Relic/Holy_Sigil_of_Mearea.webp"
  },
  {
    "id": "holysigilofquix",
    "ru": "Святой знак Кииха",
    "en": "Holy Sigil of Quix",
    "slot": "relic",
    "rarity": 3,
    "effect": "Знак открывает неизученные поднавыки перечисленных навыков, пока герой его носит, — но только с тех уровней навыка, которые герой уже изучил: с продвинутым навыком три поднавыка, с экспертным все шесть. «Арканная магия», «Разведка», «Боевой порядок» и «Чародейство»",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Relic/Holy_Sigil_of_Quix.webp"
  },
  {
    "id": "holysigilofroph",
    "ru": "Святой знак Рофа",
    "en": "Holy Sigil of Roph",
    "slot": "relic",
    "rarity": 3,
    "effect": "Знак открывает неизученные поднавыки перечисленных навыков, пока герой его носит, — но только с тех уровней навыка, которые герой уже изучил: с продвинутым навыком три поднавыка, с экспертным все шесть. «Праведность», «Некромантия», «Шёпот стихий», «Сила Триумвирата», «Причастие к Бездне» и «Призыв роя»",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Relic/Holy_Sigil_of_Roph.webp"
  },
  {
    "id": "holysigilofthesecondman",
    "ru": "Святой знак Второго человека",
    "en": "Holy Sigil of The Second Man",
    "slot": "relic",
    "rarity": 3,
    "effect": "Знак открывает неизученные поднавыки перечисленных навыков, пока герой его носит, — но только с тех уровней навыка, которые герой уже изучил: с продвинутым навыком три поднавыка, с экспертным все шесть. «Нападение», «Призыв аватара», «Осадное дело» и «Ратное дело»",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Relic/Holy_Sigil_of_The_Second_Man.webp"
  },
  {
    "id": "holysigilofthesevenmagi",
    "ru": "Святой знак семи волхвов",
    "en": "Holy Sigil of The Seven Magi",
    "slot": "relic",
    "rarity": 3,
    "effect": "Знак открывает неизученные поднавыки перечисленных навыков, пока герой его носит, — но только с тех уровней навыка, которые герой уже изучил: с продвинутым навыком три поднавыка, с экспертным все шесть. «Волшебство», «Магия ночи» и «Сопротивление»",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Relic/Holy_Sigil_of_The_Seven_Magi.webp"
  },
  {
    "id": "holysigilofuurdt",
    "ru": "Святой знак Уурдта",
    "en": "Holy Sigil of Uurdt",
    "slot": "relic",
    "rarity": 3,
    "effect": "Знак открывает неизученные поднавыки перечисленных навыков, пока герой его носит, — но только с тех уровней навыка, которые герой уже изучил: с продвинутым навыком три поднавыка, с экспертным все шесть. «Оборона», «Первородная магия», «Вербовка» и «Первая помощь»",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Relic/Holy_Sigil_of_Uurdt.webp"
  },
  {
    "id": "celestialtome",
    "ru": "Звёздный фолиант",
    "en": "Celestial Tome",
    "slot": "item",
    "rarity": 5,
    "effect": "Позволяет герою использовать все высшие нейтральные заклинания.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Item/Celestial_Tome.webp"
  },
  {
    "id": "greatoldblood",
    "ru": "Кровь древнего",
    "en": "Great Old Blood",
    "slot": "item",
    "rarity": 5,
    "effect": "Каждый отряд героя один раз за бой избегает смерти. В отряде при этом остаётся столько же существ, сколько было до смертельного удара.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Item/Great_Old_Blood.webp"
  },
  {
    "id": "otherworldlyartifact",
    "ru": "Потусторонний артефакт",
    "en": "Otherwordly Artifact",
    "slot": "item",
    "rarity": 5,
    "effect": "Инициатива всех существ в бою всегда равна нулю. Порядок их хода определяется скоростью.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Item/Otherworldly_Artifact.webp"
  },
  {
    "id": "ringofpower",
    "ru": "Кольцо власти",
    "en": "Ring of Power",
    "slot": "ring",
    "rarity": 5,
    "effect": "Все характеристики обоих героев в бою равны нулю.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Rings/Ring_of_Power.webp"
  },
  {
    "id": "illusionistsring",
    "ru": "Перстень иллюзиониста",
    "en": "Illusionist’s Ring",
    "slot": "ring",
    "rarity": 5,
    "effect": "Все отряды героя получают {good:+20%} временных существ в начале боя.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Rings/Illusionists_Ring.webp"
  },
  {
    "id": "cloakofinvisibility",
    "ru": "Мантия невидимости",
    "en": "Cloak of Invisibility",
    "slot": "back",
    "rarity": 5,
    "effect": "В бою скрывает от противника текущее здоровье и численность всех дружественных существ.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Back/Cloak_of_Invisibility.webp"
  },
  {
    "id": "scrollsofsecretmagic",
    "ru": "Свитки тайной магии",
    "en": "Scrolls of Secret Magic",
    "slot": "belt",
    "rarity": 5,
    "effect": "Герой может использовать походные заклинания на {good:1} раз в день больше.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Belt/Scrolls_of_Secret_Magic.webp"
  },
  {
    "id": "holysigilofbeelzebub",
    "ru": "Святой знак Вельзевула",
    "en": "Holy Sigil of Beelzebub",
    "slot": "relic",
    "rarity": 5,
    "effect": "Активирует все неизученные поднавыки всех изученных навыков героя.",
    "upgrade": null,
    "dust": null,
    "set": null,
    "levels": null,
    "scrolls": null,
    "icon": "Relic/Holy_Sigil_of_Beelzebub.webp"
  },
  {
    "id": "bladeofdivinity",
    "ru": "Клинок божественности",
    "en": "Blade of Divinity",
    "slot": "mainhand",
    "rarity": 5,
    "effect": "{good:+6} к атаке, защите, силе магии и знаниям.",
    "upgrade": "При улучшении: ещё {good:+2} к характеристикам.",
    "dust": 200,
    "set": "divinechosenone",
    "levels": null,
    "scrolls": null,
    "icon": "Main_Hand/Blade_of_Divinity.webp"
  },
  {
    "id": "shieldofdivinity",
    "ru": "Щит божественности",
    "en": "Shield of Divinity",
    "slot": "offhand",
    "rarity": 5,
    "effect": "{good:+6} к атаке, защите, силы магии и знаниям.",
    "upgrade": "При улучшении: ещё {good:+2} к характеристикам.",
    "dust": 200,
    "set": "divinechosenone",
    "levels": null,
    "scrolls": null,
    "icon": "Off_Hand/Shield_of_Divinity.webp"
  },
  {
    "id": "armorofdivinity",
    "ru": "Доспехи божественности",
    "en": "Armor of Divinity",
    "slot": "armor",
    "rarity": 5,
    "effect": "{good:+6} к атаке, защите, силе магии и знаниям.",
    "upgrade": "При улучшении: ещё {good:+2} к характеристикам.",
    "dust": 200,
    "set": "divinechosenone",
    "levels": null,
    "scrolls": null,
    "icon": "Armor/Armor_of_Divinity.webp"
  },
  {
    "id": "bootsofdivinity",
    "ru": "Сапоги божественности",
    "en": "Boots of Divinity",
    "slot": "boots",
    "rarity": 5,
    "effect": "{good:+6} к атаке, защите, силе магии и знаниям.",
    "upgrade": "При улучшении: ещё {good:+2} к характеристикам.",
    "dust": 200,
    "set": "divinechosenone",
    "levels": null,
    "scrolls": null,
    "icon": "Boots/Boots_of_Divinity.webp"
  }
]

// Английская страница: модуль дожидается своих английских текстов — см. en/overlay.ts
if (globalThis.document?.documentElement.lang === 'en') {
  const [{ applyEnglish }, { EN }] = await Promise.all([
    import('./en/overlay'),
    import('./en/artifacts'),
  ])
  applyEnglish('artifacts', { ARTIFACT_SLOTS, ARTIFACT_SETS, ARTIFACTS }, EN)
}
