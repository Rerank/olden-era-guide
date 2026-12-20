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
        "text": "Смешанная армия не теряет боевой дух из-за разных фракций."
      },
      {
        "count": 6,
        "text": "Инициатива и скорость союзников +3."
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
        "text": "В начале раунда союзные отряды восстанавливают 2,5% начального здоровья. Лечение может воскресить павших."
      },
      {
        "count": 3,
        "text": "Максимальное здоровье союзных существ +25%."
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
        "text": "Эффект удара героя срабатывает дважды."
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
        "text": "Атака и защита +3."
      },
      {
        "count": 3,
        "text": "Союзные отряды могут контратаковать без ограничений."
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
        "text": "Атака, защита, сила магии, знания, боевой дух и удача +1 каждый."
      },
      {
        "count": 4,
        "text": "Ещё +1 к каждому из этих показателей."
      },
      {
        "count": 6,
        "text": "Ещё +1 к каждому из этих показателей."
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
        "text": "Запас маны героя +25%."
      },
      {
        "count": 4,
        "text": "Заклинания в книге получают максимальный уровень. Эффекты максимального и минимального уровня взаимно отменяются."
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
        "text": "У врагов −1 к боевому духу и удаче."
      },
      {
        "count": 3,
        "text": "У врагов −1 к инициативе и скорости."
      },
      {
        "count": 4,
        "text": "Враги наносят минимальный урон. Эффект максимального урона и это ограничение взаимно отменяются."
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
        "text": "Инициатива союзных существ +1."
      },
      {
        "count": 5,
        "text": "Все стрелки получают способность «Двойной выстрел»."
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
        "text": "Знания и сила магии +3."
      },
      {
        "count": 4,
        "text": "Эффекты героя и его существ длятся на 8 раундов дольше."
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
        "text": "Герой получает на 50% больше опыта."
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
        "text": "Скорость союзников +1."
      },
      {
        "count": 4,
        "text": "Союзники наносят максимальный урон. Эффекты максимального и минимального урона взаимно отменяются."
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
        "text": "Сила магии +4."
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
        "text": "Все характеристики +2."
      },
      {
        "count": 5,
        "text": "Союзники невосприимчивы к отрицательным эффектам."
      },
      {
        "count": 8,
        "text": "Союзники не получают магический урон."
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
        "text": "Знания +4."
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
        "text": "После применения способности союзный отряд может продолжить ход."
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
        "text": "В начале дня герой восстанавливает весь запас маны."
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
        "text": "Заклинания врага восстанавливаются на 1 раунд дольше."
      },
      {
        "count": 4,
        "text": "Уровень всех заклинаний в книге врага падает до минимума. Бонус к максимальному уровню и это снижение взаимно отменяются."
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
        "text": "Ежедневный доход увеличивается на 4 000 золота."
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
        "text": "Сложный рельеф не увеличивает затраты на перемещение."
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
        "text": "Атака +4."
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
        "text": "Нейтральные отряды присоединяются к герою без платы."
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
        "text": "Уровень заклинаний вражеского героя во всех школах снижается на 1."
      },
      {
        "count": 4,
        "text": "Владелец получает иммунитет к отрицательным эффектам в бою и на карте приключений."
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
        "text": "Защита +4."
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
        "text": "Боевой дух и удача +1."
      },
      {
        "count": 5,
        "text": "Каждое очко боевого духа или удачи повышает шанс срабатывания соответствующего эффекта на 3%."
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
        "text": "Атака дружественных существ растёт на 100% атаки и силы магии героя, защита — на 100% его защиты и знаний."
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
    "effect": "+1 к атаке и силе магии героя",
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
    "effect": "+1 к атаке",
    "upgrade": "Ещё +1 к атаке",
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
    "effect": "Урон союзников в ближнем бою +10%",
    "upgrade": "Ещё +5% в ближнем бою",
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
    "effect": "+3 к атаке",
    "upgrade": "Ещё +2 к атаке",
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
    "effect": "+4 к атаке",
    "upgrade": "+2 к атаке за каждый уровень",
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
    "effect": "+2 к атаке и защите",
    "upgrade": "+1 к обеим характеристикам",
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
    "effect": "Скорость вражеских существ −1",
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
    "effect": "Союзники стреляют без штрафа",
    "upgrade": "Урон от выстрелов +5%",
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
    "effect": "Атака вражеских существ −10%",
    "upgrade": "Ещё −5% к атаке врагов",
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
    "effect": "+4 к атаке, затем ещё +10% к атаке",
    "upgrade": "Ещё +2 к атаке",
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
    "effect": "+6 к силе магии",
    "upgrade": "Ещё +3 к силе магии",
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
    "effect": "+2 к атаке, защите, силе магии и знаниям",
    "upgrade": "Ещё +1 к каждой характеристике",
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
    "effect": "+12 к атаке, но −4 к защите",
    "upgrade": "Ещё +4 к атаке",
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
    "effect": "Удар героя убивает ещё 1 существо в отряде до 7-го ранга включительно",
    "upgrade": "Ещё 1 существо за удар",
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
    "effect": "Союзники отвечают на атаку даже при «Быстром ударе» врага",
    "upgrade": "Урон в ближнем бою +5%",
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
    "effect": "Эффекты, которые накладывают союзные существа, длятся на 1 раунд дольше",
    "upgrade": "Ещё 1 раунд",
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
    "effect": "+2 к атаке",
    "upgrade": "Ещё +1 к атаке",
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
    "effect": "+2 к защите",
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
    "effect": "Каждый удар героя возвращает 4 маны",
    "upgrade": "Ещё 4 маны за удар",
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
    "effect": "Заклинания героя и способности существ обходят 40% сопротивления врага магии",
    "upgrade": "Игнорируют ещё 20% сопротивления",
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
    "effect": "Уровень всех заклинаний владельца +1",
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
    "effect": "Время восстановления всех заклинаний −1 раунд",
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
    "effect": "+2 к защите и силе магии героя",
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
    "effect": "+4 к защите",
    "upgrade": "+2 к защите за каждый уровень",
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
    "effect": "+3 к атаке и знаниям героя",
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
    "effect": "Союзные стрелки сражаются в ближнем бою без штрафа",
    "upgrade": "Урон от выстрелов +5%",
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
    "effect": "+3 к атаке и защите",
    "upgrade": "+1 к обеим характеристикам",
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
    "effect": "Защита вражеских существ −10%",
    "upgrade": "Ещё −5% к защите врагов",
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
    "effect": "+2 к атаке, защите, силе магии и знаниям",
    "upgrade": "Ещё +1 к каждой характеристике",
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
    "effect": "+12 к защите, но −4 к атаке",
    "upgrade": "Ещё +4 к защите",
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
    "effect": "+3 к защите",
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
    "effect": "+1 к защите и знаниям героя",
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
    "effect": "+1 к силе магии",
    "upgrade": "Ещё +1 к силе магии",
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
    "effect": "+2 к боевому духу и удаче",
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
    "effect": "Когда противник творит заклинание, владелец получает 40% его стоимости в виде временной маны",
    "upgrade": "Доля возрастает до 60%",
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
    "effect": "+3 к защите",
    "upgrade": "Ещё +2 к защите",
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
    "effect": "+4 к силе магии",
    "upgrade": "+2 к силе магии за каждый уровень",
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
    "effect": "Герою доступны все заклинания 3-го ранга",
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
    "effect": "+4 к защите, затем ещё +10% к защите",
    "upgrade": "Ещё +2 к защите",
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
    "effect": "+6 к знаниям",
    "upgrade": "Ещё +3 к знаниям",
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
    "effect": "+2 к атаке, защите, силе магии и знаниям",
    "upgrade": "Ещё +1 к каждой характеристике",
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
    "effect": "+12 к силе магии, но −4 к знаниям",
    "upgrade": "Ещё +4 к силе магии",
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
    "effect": "+4 к атаке и защите",
    "upgrade": "+1 к обеим характеристикам",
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
    "effect": "+1 к радиусу обзора",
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
    "effect": "В начале боя герой получает 2 очка концентрации",
    "upgrade": "Ещё 2 очка концентрации",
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
    "effect": "+2 к защите",
    "upgrade": "Ещё +1 к защите",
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
    "effect": "+1 к знаниям",
    "upgrade": "Ещё +1 к знаниям",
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
    "effect": "+4 к знаниям",
    "upgrade": "+2 к знаниям за каждый уровень",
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
    "effect": "+2 к знаниям",
    "upgrade": "Ещё +1 к знаниям",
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
    "effect": "+3 к защите и знаниям героя",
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
    "effect": "В начале дня герой восстанавливает 8 маны",
    "upgrade": "Ещё 8 маны в день",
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
    "effect": "+2 к атаке, защите, силе магии и знаниям",
    "upgrade": "Ещё +1 к каждой характеристике",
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
    "effect": "+12 к знаниям, но −4 к силе магии",
    "upgrade": "Ещё +4 к знаниям",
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
    "effect": "Уровень всех заклинаний владельца +1",
    "upgrade": "Ещё +1 уровень",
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
    "effect": "+4 к силе магии и знаниям",
    "upgrade": "+1 к обеим характеристикам",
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
    "effect": "Инициатива вражеских существ −1",
    "upgrade": "Ещё −1 к инициативе",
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
    "effect": "Время восстановления всех заклинаний −1 раунд",
    "upgrade": "Ещё −1 раунд",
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
    "effect": "Герою доступны все заклинания 5-го ранга",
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
    "effect": "В каждом раунде боя герой может применить книгу магии ещё 1 раз",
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
    "effect": "Расход маны на заклинания −2",
    "upgrade": "Расход снижается ещё на 1",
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
    "effect": "+1 к силе магии и знаниям",
    "upgrade": "+1 к обеим характеристикам",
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
    "effect": "+2 к защите и знаниям героя",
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
    "effect": "Запас очков движения +10",
    "upgrade": "Ещё 5 очков движения",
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
    "effect": "+3 к защите и силе магии героя",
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
    "effect": "Во всех городах игрока прирост существ увеличивается на 50%",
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
    "effect": "+4 к силе магии, затем ещё +10% к силе магии",
    "upgrade": "Ещё +2 к силе магии",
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
    "effect": "Пересечённая местность не замедляет героя",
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
    "effect": "+2 к атаке, защите, силе магии и знаниям",
    "upgrade": "Ещё +1 к каждой характеристике",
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
    "effect": "Запас очков движения +30",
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
    "effect": "Инициатива союзников +2",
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
    "effect": "+1 к защите",
    "upgrade": "Ещё +1 к защите",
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
    "effect": "Боевой дух вражеских существ −1",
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
    "effect": "+2 к атаке и знаниям героя",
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
    "effect": "Отрицательные эффекты на союзниках заканчиваются на 1 раунд раньше",
    "upgrade": "Ещё −1 раунд",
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
    "effect": "Каждый день герой получает 1 единицу ресурса. В зависимости от фракции это драгоценные камни, кристаллы или ртуть",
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
    "effect": "+2 к атаке",
    "upgrade": "Ещё +1 к атаке",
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
    "effect": "Союзники получают на 10% меньше магического урона и невосприимчивы ко «Сну»",
    "upgrade": "Ещё −5% магического урона",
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
    "effect": "+3 к атаке и силе магии героя",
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
    "effect": "Ежедневный доход +1000 золота",
    "upgrade": "Ещё 1000 золота в день",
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
    "effect": "+3 к силе магии и знаниям",
    "upgrade": "+1 к обеим характеристикам",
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
    "effect": "Сила убеждения в дипломатии +10%",
    "upgrade": "Ещё +5% к силе убеждения",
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
    "effect": "+2 к атаке, защите, силе магии и знаниям",
    "upgrade": "Ещё +1 к каждой характеристике",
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
    "effect": "В бою снимает запреты на расстановку войск, побег, капитуляцию, применение книги магии и способностей героя",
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
    "effect": "Герою доступны все заклинания 4-го ранга",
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
    "effect": "Удача вражеских существ −1",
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
    "effect": "+1 к защите и силе магии героя",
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
    "effect": "Союзники получают на 10% меньше магического урона и невосприимчивы к «Берсерку»",
    "upgrade": "Ещё −5% магического урона",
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
    "effect": "+2 к силе магии и знаниям",
    "upgrade": "+1 к обеим характеристикам",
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
    "effect": "Запас очков движения +10",
    "upgrade": "Ещё 5 очков движения",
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
    "effect": "+2 к силе магии",
    "upgrade": "Ещё +1 к силе магии",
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
    "effect": "Скорость союзников +1",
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
    "effect": "Стрелки могут вести огонь, даже когда враг занял соседний гекс",
    "upgrade": "Урон от выстрелов +5%",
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
    "effect": "Боевой дух всех отрядов в бою всегда равен 0",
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
    "effect": "+4 к знаниям, затем ещё +10% к знаниям",
    "upgrade": "Ещё +2 к знаниям",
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
    "effect": "Сила убеждения в дипломатии +10%",
    "upgrade": "Ещё +5% к силе убеждения",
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
    "effect": "Герой постоянно летает над местностью",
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
    "effect": "+1 к боевому духу",
    "upgrade": "Ещё +1 к боевому духу",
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
    "effect": "+1 к атаке и защите",
    "upgrade": "+1 к обеим характеристикам",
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
    "effect": "Эффекты героя действуют на 1 раунд дольше",
    "upgrade": "Ещё 1 раунд",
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
    "effect": "+1 к атаке и знаниям героя",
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
    "effect": "+2 к атаке и силе магии героя",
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
    "effect": "В бою оба героя лишаются заклинаний 1-го и 2-го рангов",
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
    "effect": "Положительные эффекты на союзниках действуют на 1 раунд дольше",
    "upgrade": "Ещё 1 раунд",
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
    "effect": "Сила магии врага −10%. Союзники защищены от эффектов, которые убивают дополнительных существ при атаке",
    "upgrade": "Ещё −5% к силе магии врага",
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
    "effect": "+2 к защите",
    "upgrade": "Ещё +1 к защите",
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
    "effect": "Боевой дух и удача вражеских существ −1",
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
    "effect": "В начале дня герой восстанавливает 6 маны",
    "upgrade": "Ещё 6 маны в день",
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
    "effect": "+1 к удаче",
    "upgrade": "Ещё +1 к удаче",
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
    "effect": "Союзники получают на 30% меньше урона при контратаке врага",
    "upgrade": "Ещё −15% урона от контратак",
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
    "effect": "Сила магии врага −10%. Союзники защищены от запрета на атаку",
    "upgrade": "Ещё −5% к силе магии врага",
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
    "effect": "Инициатива союзников +1",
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
    "effect": "Удача всех отрядов в бою всегда равна 0",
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
    "effect": "Заклинания противника восстанавливаются на 1 раунд дольше",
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
    "effect": "Уровень заклинаний противника во всех школах магии −1",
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
    "effect": "+1 к защите",
    "upgrade": "+1 к защите за каждый уровень",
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
    "effect": "+1 к атаке",
    "upgrade": "+1 к атаке за каждый уровень",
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
    "effect": "+1 к знаниям",
    "upgrade": "+1 к знаниям за каждый уровень",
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
    "effect": "+1 к силе магии",
    "upgrade": "+1 к силе магии за каждый уровень",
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
    "effect": "Урон от способностей союзных существ +40%",
    "upgrade": "Ещё +20% к урону способностей",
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
    "effect": "Ежедневный доход +250 золота",
    "upgrade": "Ещё 250 золота в день",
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
    "effect": "+1 к удаче",
    "upgrade": "Ещё +1 к удаче",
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
    "effect": "Способности вражеских существ восстанавливаются на 1 раунд дольше",
    "upgrade": "Ещё 1 раунд",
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
    "effect": "В начале дня герой восстанавливает 4 маны",
    "upgrade": "Ещё 4 маны в день",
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
    "effect": "Герой может повторно применить в бою ту же школу магии",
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
    "effect": "Герою доступны все заклинания 1-го ранга",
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
    "effect": "+2 к защите",
    "upgrade": "Ещё +1 к защите",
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
    "effect": "Урон союзников при стрельбе +10%",
    "upgrade": "Ещё +5% к урону при стрельбе",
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
    "effect": "Ежедневный доход +500 золота",
    "upgrade": "Ещё 500 золота в день",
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
    "effect": "+2 к знаниям",
    "upgrade": "Ещё +1 к знаниям",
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
    "effect": "+2 к радиусу обзора",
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
    "effect": "+1 к боевому духу",
    "upgrade": "Ещё +1 к боевому духу",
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
    "effect": "После поражения героя можно заново нанять в таверне",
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
    "effect": "+2 к атаке",
    "upgrade": "Ещё +1 к атаке",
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
    "effect": "+2 к силе магии",
    "upgrade": "Ещё +1 к силе магии",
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
    "effect": "При побеге герой сохраняет всю армию",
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
    "effect": "Герой получает случайную награду. Заранее неизвестно, сколько улучшений потребуется",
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
    "effect": "Урон союзных существ +1",
    "upgrade": "Ещё +1 к урону",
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
    "effect": "Урон союзников при стрельбе +10%",
    "upgrade": "Ещё +5% к урону при стрельбе",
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
    "effect": "Базовый урон от удара героя +10",
    "upgrade": "Ещё +10 к базовому урону удара героя",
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
    "effect": "Уровень заклинаний дня у владельца +1, у противника −1",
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
    "effect": "Уровень заклинаний арканной магии у владельца +1, у противника −1",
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
    "effect": "Уровень заклинаний ночи у владельца +1, у противника −1",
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
    "effect": "Уровень заклинаний первородной магии у владельца +1, у противника −1",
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
    "effect": "Герою доступны все заклинания 2-го ранга",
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
    "effect": "В бою оба героя теряют возможность отступить или сдаться",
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
    "effect": "Перед боем оба героя лишаются возможности расставить войска",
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
    "effect": "Сила убеждения в дипломатии +10%",
    "upgrade": "Ещё +5% к силе убеждения",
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
    "effect": "Герою доступны все заклинания дня",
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
    "effect": "Герою доступны все заклинания ночи",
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
    "effect": "Герою доступны все заклинания первородной магии",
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
    "effect": "Герою доступны все заклинания арканной магии",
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
    "effect": "Герой применяет искусную версию каждого заклинания, для которого она существует",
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
    "effect": "Здоровье союзных существ +2",
    "upgrade": "Ещё +1 к здоровью",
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
    "effect": "В течение первого раунда книга магии недоступна обоим героям",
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
    "effect": "В течение первого раунда оба героя лишены активных способностей",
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
    "effect": "Расход маны на походные заклинания равен 0",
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
    "effect": "Герой может использовать все высшие нейтральные заклинания",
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
    "effect": "Каждый отряд героя один раз за бой избегает гибели: в нём остаётся столько существ, сколько было до смертельного удара",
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
    "en": "Otherworldly Artifact",
    "slot": "item",
    "rarity": 5,
    "effect": "Инициатива всех существ в бою равна нулю, порядок ходов определяет скорость",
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
    "effect": "Все характеристики обоих героев в бою равны нулю",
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
    "effect": "В начале боя каждый отряд героя получает +20% временных существ",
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
    "effect": "В бою противник не видит текущее здоровье и численность дружественных отрядов",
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
    "effect": "Походные заклинания можно применять на 1 раз в день больше",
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
    "effect": "Активирует все неизученные поднавыки всех изученных навыков героя",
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
    "effect": "+6 к атаке, защите, силе магии и знаниям",
    "upgrade": "Ещё +2 к атаке, защите, силе магии и знаниям",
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
    "effect": "+6 к атаке, защите, силе магии и знаниям",
    "upgrade": "Ещё +2 к атаке, защите, силе магии и знаниям",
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
    "effect": "+6 к атаке, защите, силе магии и знаниям",
    "upgrade": "Ещё +2 к атаке, защите, силе магии и знаниям",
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
    "effect": "+6 к атаке, защите, силе магии и знаниям",
    "upgrade": "Ещё +2 к атаке, защите, силе магии и знаниям",
    "dust": 200,
    "set": "divinechosenone",
    "levels": null,
    "scrolls": null,
    "icon": "Boots/Boots_of_Divinity.webp"
  }
]
