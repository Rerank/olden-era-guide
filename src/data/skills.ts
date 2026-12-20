// Навыки и поднавыки. Ведутся вручную; первая версия выгружена из таблицы игровых данных.
import type { Group, Skill, SkillCategoryId } from './types'

export const SKILL_CATEGORIES: Group<SkillCategoryId>[] = [
  {
    "id": "might",
    "name": "Боевые"
  },
  {
    "id": "magic",
    "name": "Магические"
  },
  {
    "id": "general",
    "name": "Общие"
  },
  {
    "id": "faction",
    "name": "Фракционные"
  }
]

export const SKILLS: Skill[] = [
  {
    "id": "offense",
    "ru": "Нападение",
    "en": "Offense",
    "category": "might",
    "access": "all",
    "summary": "Урон обычных атак своих войск",
    "levels": [
      {
        "level": "basic",
        "name": "Основы нападения",
        "effect": "Обычные атаки ваших войск наносят на 10% больше урона.",
        "icon": "Might/Offense/Basic_Offense.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутое нападение",
        "effect": "Обычные атаки ваших войск наносят на 15% больше урона.",
        "icon": "Might/Offense/Advanced_Offense.webp"
      },
      {
        "level": "expert",
        "name": "Экспертное нападение",
        "effect": "Обычные атаки ваших войск наносят на 20% больше урона.",
        "icon": "Might/Offense/Expert_Offense.webp"
      }
    ],
    "subskills": [
      {
        "id": "archery",
        "ru": "Стрельба",
        "en": "Archery",
        "level": "advanced",
        "effect": "Урон от выстрелов и ударов на расстоянии +15%.",
        "icon": "Might/Offense/Archery.webp",
        "doubledBy": null
      },
      {
        "id": "battlemarch",
        "ru": "Боевой марш",
        "en": "Battle March",
        "level": "advanced",
        "effect": "За каждую атаку отряд приносит ещё 1 очко концентрации.",
        "icon": "Might/Offense/Battle_March.webp",
        "doubledBy": "luck"
      },
      {
        "id": "battlefrenzy",
        "ru": "Боевой раж",
        "en": "Battle Frenzy",
        "level": "advanced",
        "effect": "Атака отряда растёт на 1 за каждое очко его боевого духа.",
        "icon": "Might/Offense/Battle_Frenzy.webp",
        "doubledBy": null
      },
      {
        "id": "shadowblades",
        "ru": "Теневые клинки",
        "en": "Shadow Blades",
        "level": "expert",
        "effect": "Урон ваших существ +1.",
        "icon": "Might/Offense/Shadow_Blades.webp",
        "doubledBy": null
      },
      {
        "id": "realitywardens",
        "ru": "Защитники реальности",
        "en": "Reality Wardens",
        "level": "expert",
        "effect": "Сила магии вражеского героя снижается на 10%.",
        "icon": "Might/Offense/Reality_Wardens.webp",
        "doubledBy": "nightshademagic"
      },
      {
        "id": "unstoppableforce",
        "ru": "Неостановимая сила",
        "en": "Unstoppable Force",
        "level": "expert",
        "effect": "Защита вражеских отрядов снижается на 10%.",
        "icon": "Might/Offense/Unstoppable_Force.webp",
        "doubledBy": null
      }
    ]
  },
  {
    "id": "defense",
    "ru": "Оборона",
    "en": "Defense",
    "category": "might",
    "access": "all",
    "summary": "Защита от обычных атак",
    "levels": [
      {
        "level": "basic",
        "name": "Основы обороны",
        "effect": "Ваши войска получают на 10% меньше урона от обычных атак.",
        "icon": "Might/Defense/Basic_Defense.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутая оборона",
        "effect": "Ваши войска получают на 15% меньше урона от обычных атак.",
        "icon": "Might/Defense/Advanced_Defense.webp"
      },
      {
        "level": "expert",
        "name": "Экспертная оборона",
        "effect": "Ваши войска получают на 20% меньше урона от обычных атак.",
        "icon": "Might/Defense/Expert_Defense.webp"
      }
    ],
    "subskills": [
      {
        "id": "cover",
        "ru": "Укрытие",
        "en": "Cover",
        "level": "advanced",
        "effect": "Урон по вашим отрядам от выстрелов и ударов на расстоянии снижается на 20%.",
        "icon": "Might/Defense/Cover.webp",
        "doubledBy": null
      },
      {
        "id": "hymntothemartyrs",
        "ru": "Гимн мученикам",
        "en": "Hymn to the Martyrs",
        "level": "advanced",
        "effect": "Получив урон, отряд приносит ещё 1 очко концентрации.",
        "icon": "Might/Defense/Hymn_to_the_Martyrs.webp",
        "doubledBy": "recruitment"
      },
      {
        "id": "asluckwouldhaveit",
        "ru": "Волею судеб",
        "en": "As Luck Would Have It",
        "level": "advanced",
        "effect": "За каждое очко удачи отряд получает +1 к защите.",
        "icon": "Might/Defense/As_Luck_Would_Have_It.webp",
        "doubledBy": null
      },
      {
        "id": "shieldsandshells",
        "ru": "Щиты и панцири",
        "en": "Shields and Shells",
        "level": "expert",
        "effect": "Урон вражеских отрядов снижается на 1.",
        "icon": "Might/Defense/Shields_and_Shells.webp",
        "doubledBy": null
      },
      {
        "id": "wizardcontract",
        "ru": "Договор с волшебниками",
        "en": "Wizard Contract",
        "level": "expert",
        "effect": "Ваши отряды получают на 10% меньше урона от магии.",
        "icon": "Might/Defense/Wizard_Contract.webp",
        "doubledBy": "diplomacy"
      },
      {
        "id": "firmness",
        "ru": "Непоколебимость",
        "en": "Firmness",
        "level": "expert",
        "effect": "Атака вражеских отрядов снижается на 10%.",
        "icon": "Might/Defense/Firmness.webp",
        "doubledBy": null
      }
    ]
  },
  {
    "id": "leadership",
    "ru": "Лидерство",
    "en": "Leadership",
    "category": "might",
    "access": "all",
    "summary": "Боевой дух героя",
    "levels": [
      {
        "level": "basic",
        "name": "Основы лидерства",
        "effect": "Боевой дух героя +1.",
        "icon": "Might/Leadership/Basic_Leadership.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутое лидерство",
        "effect": "Боевой дух героя +2.",
        "icon": "Might/Leadership/Advanced_Leadership.webp"
      },
      {
        "level": "expert",
        "name": "Экспертное лидерство",
        "effect": "Боевой дух героя +3.",
        "icon": "Might/Leadership/Expert_Leadership.webp"
      }
    ],
    "subskills": [
      {
        "id": "resolve",
        "ru": "Решимость",
        "en": "Resolve",
        "level": "advanced",
        "effect": "За очко боевого духа отряд получает ещё 1% к шансу дополнительного хода.",
        "icon": "Might/Leadership/Resolve.webp",
        "doubledBy": "battlecraft"
      },
      {
        "id": "wherethesunneversets",
        "ru": "Где не садится солнце",
        "en": "Where the Sun Never Sets",
        "level": "advanced",
        "effect": "Вне ваших земель герой получает +2 к атаке, защите, силе магии и радиусу обзора.",
        "icon": "Might/Leadership/Where_the_Sun_Never_Sets.webp",
        "doubledBy": "daylightmagic"
      },
      {
        "id": "herooflegends",
        "ru": "Легендарный герой",
        "en": "Hero of Legends",
        "level": "advanced",
        "effect": "В бою боевой дух вражеских отрядов падает на 1.",
        "icon": "Might/Leadership/Hero_of_Legends.webp",
        "doubledBy": null
      },
      {
        "id": "inspiringstrike",
        "ru": "Вдохновляющий удар",
        "en": "Inspiring Strike",
        "level": "expert",
        "effect": "При ударе героя каждое очко его боевого духа даёт 5% шанса сразу восстановить удар.",
        "icon": "Might/Leadership/Inspiring_Strike.webp",
        "doubledBy": null
      },
      {
        "id": "march",
        "ru": "Шагом марш!",
        "en": "March",
        "level": "expert",
        "effect": "Инициатива ваших отрядов +1.",
        "icon": "Might/Leadership/March.webp",
        "doubledBy": null
      },
      {
        "id": "enthusiasm",
        "ru": "Воодушевление",
        "en": "Enthusiasm",
        "level": "expert",
        "effect": "Когда у вашего отряда срабатывает высокий боевой дух, вся армия получает +1 к боевому духу до конца следующего раунда.",
        "icon": "Might/Leadership/Enthusiasm.webp",
        "doubledBy": null
      }
    ]
  },
  {
    "id": "luck",
    "ru": "Удача",
    "en": "Luck",
    "category": "might",
    "access": "all",
    "summary": "Удача героя",
    "levels": [
      {
        "level": "basic",
        "name": "Основы удачи",
        "effect": "Удача героя +1.",
        "icon": "Might/Luck/Basic_Luck.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутая удача",
        "effect": "Удача героя +2.",
        "icon": "Might/Luck/Advanced_Luck.webp"
      },
      {
        "level": "expert",
        "name": "Экспертная удача",
        "effect": "Удача героя +3.",
        "icon": "Might/Luck/Expert_Luck.webp"
      }
    ],
    "subskills": [
      {
        "id": "beastlyconfidence",
        "ru": "Животная уверенность",
        "en": "Beastly Confidence",
        "level": "advanced",
        "effect": "Каждое очко удачи даёт отряду ещё 1% к шансу удачного удара.",
        "icon": "Might/Luck/Beastly_Confidence.webp",
        "doubledBy": "primalmagic"
      },
      {
        "id": "alwaysheads",
        "ru": "Всегда аверс",
        "en": "Always Heads",
        "level": "advanced",
        "effect": "На карте герой собирает на 10% больше золота и других ресурсов.",
        "icon": "Might/Luck/Always_Heads.webp",
        "doubledBy": "economy"
      },
      {
        "id": "meareaschosen",
        "ru": "Избранник Меарии",
        "en": "Meareas Chosen",
        "level": "advanced",
        "effect": "Удача вражеских отрядов в бою снижается на 1.",
        "icon": "Might/Luck/Meareas_Chosen.webp",
        "doubledBy": null
      },
      {
        "id": "luckyhit",
        "ru": "Безупречный удар",
        "en": "Lucky Hit",
        "level": "expert",
        "effect": "После удачного удара вашего отряда враг не может ответить.",
        "icon": "Might/Luck/Lucky_Hit.webp",
        "doubledBy": null
      },
      {
        "id": "lightningstrikestwice",
        "ru": "Молния попадает дважды",
        "en": "Lightning Strikes Twice",
        "level": "expert",
        "effect": "Заклинания могут нанести 200% базового урона. Каждое очко удачи прибавляет 5% к шансу срабатывания.",
        "icon": "Might/Luck/Lightning_Strikes_Twice.webp",
        "doubledBy": null
      },
      {
        "id": "luckyday",
        "ru": "Счастливый день",
        "en": "Lucky Day",
        "level": "expert",
        "effect": "Удачный удар вашего отряда даёт всей армии +1 к удаче до конца следующего раунда.",
        "icon": "Might/Luck/Lucky_Day.webp",
        "doubledBy": null
      }
    ]
  },
  {
    "id": "resistance",
    "ru": "Сопротивление",
    "en": "Resistance",
    "category": "might",
    "access": "all",
    "summary": "Снижение магического урона",
    "levels": [
      {
        "level": "basic",
        "name": "Основы сопротивления",
        "effect": "Урон от магии по вашим отрядам снижается на 15%.",
        "icon": "Might/Resistance/Basic_Resistance.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутое сопротивление",
        "effect": "Урон от магии по вашим отрядам снижается на 25%.",
        "icon": "Might/Resistance/Advanced_Resistance.webp"
      },
      {
        "level": "expert",
        "name": "Экспертное сопротивление",
        "effect": "Урон от магии по вашим отрядам снижается на 35%.",
        "icon": "Might/Resistance/Expert_Resistance.webp"
      }
    ],
    "subskills": [
      {
        "id": "obstruction",
        "ru": "Закупорка",
        "en": "Obstruction",
        "level": "advanced",
        "effect": "Враг тратит на заклинания на 20% больше маны. Для школ, которыми владеет ваш герой, надбавка растёт ещё на 20%.",
        "icon": "Might/Resistance/Obstruction.webp",
        "doubledBy": null
      },
      {
        "id": "protectivesorcery",
        "ru": "Защитное волшебство",
        "en": "Protective Sorcery",
        "level": "advanced",
        "effect": "Ваши войска получают на 20% меньше урона от удара героя.",
        "icon": "Might/Resistance/Protective_Sorcery.webp",
        "doubledBy": "firstaid"
      },
      {
        "id": "timeshift",
        "ru": "Сдвиг времени",
        "en": "Time Shift",
        "level": "advanced",
        "effect": "Заклинания вражеского героя восстанавливаются на 1 раунд дольше.",
        "icon": "Might/Resistance/Time_Shift.webp",
        "doubledBy": null
      },
      {
        "id": "magicsuppression",
        "ru": "Подавление магии",
        "en": "Magic Suppression",
        "level": "expert",
        "effect": "Новая способность наносит призванному существу магический урон: 300 + 50% за каждый уровень героя.",
        "icon": "Might/Resistance/Magic_Suppression.webp",
        "doubledBy": null
      },
      {
        "id": "fastmetabolism",
        "ru": "Быстрый метаболизм",
        "en": "Fast Metabolism",
        "level": "expert",
        "effect": "Вредные эффекты на ваших войсках заканчиваются на 2 раунда раньше. Минимальная длительность — 1 раунд.",
        "icon": "Might/Resistance/Fast_Metabolism.webp",
        "doubledBy": null
      },
      {
        "id": "draining",
        "ru": "Иссушение",
        "en": "Draining",
        "level": "expert",
        "effect": "Заклинания врага из всех школ магии теряют 1 уровень.",
        "icon": "Might/Resistance/Draining.webp",
        "doubledBy": null
      }
    ]
  },
  {
    "id": "tactics",
    "ru": "Тактика",
    "en": "Tactics",
    "category": "might",
    "access": "all",
    "summary": "Расстановка армий перед боем",
    "levels": [
      {
        "level": "basic",
        "name": "Основы тактики",
        "effect": "Для расстановки доступно 3 ряда. Если враг тоже знает «Тактику», его зона сокращается на 1 ряд.",
        "icon": "Might/Tactics/Basic_Tactics.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутая тактика",
        "effect": "Для расстановки доступно 4 ряда. Если враг тоже знает «Тактику», его зона сокращается на 2 ряда.",
        "icon": "Might/Tactics/Advanced_Tactics.webp"
      },
      {
        "level": "expert",
        "name": "Экспертная тактика",
        "effect": "Для расстановки доступно 5 рядов. Если враг тоже знает «Тактику», его зона сокращается на 3 ряда.",
        "icon": "Might/Tactics/Expert_Tactics.webp"
      }
    ],
    "subskills": [
      {
        "id": "oneforall",
        "ru": "Один за всех",
        "en": "One for All",
        "level": "advanced",
        "effect": "Каждый соседний отряд врага даёт вашему отряду +1 к атаке.",
        "icon": "Might/Tactics/One_for_All.webp",
        "doubledBy": "offense"
      },
      {
        "id": "easyprey",
        "ru": "Лёгкая добыча",
        "en": "Easy Prey",
        "level": "advanced",
        "effect": "Когда враг выбирает ожидание, ваши войска получают +2 к инициативе до конца раунда. Срабатывает раз за раунд и не складывается.",
        "icon": "Might/Tactics/Easy_Prey.webp",
        "doubledBy": null
      },
      {
        "id": "energizingmana",
        "ru": "Бодрящая мана",
        "en": "Energizing Mana",
        "level": "advanced",
        "effect": "За каждое заклинание противника вы получаете 1 заряд концентрации.",
        "icon": "Might/Tactics/Energizing_Mana.webp",
        "doubledBy": null
      },
      {
        "id": "allforone",
        "ru": "Все за одного",
        "en": "All for One",
        "level": "expert",
        "effect": "Каждый соседний союзный отряд даёт вашему отряду +1 к защите.",
        "icon": "Might/Tactics/All_for_One.webp",
        "doubledBy": "defense"
      },
      {
        "id": "ripostemastery",
        "ru": "Мастерство ответного удара",
        "en": "Riposte Mastery",
        "level": "expert",
        "effect": "Уничтожив врага контратакой, отряд восстанавливает все контратаки текущего раунда.",
        "icon": "Might/Tactics/Riposte_Mastery.webp",
        "doubledBy": null
      },
      {
        "id": "spellcastertactics",
        "ru": "Тактика заклинателей",
        "en": "Spellcaster Tactics",
        "level": "expert",
        "effect": "Когда герой или его войска расходуют концентрацию, герой получает 4 единицы временной маны.",
        "icon": "Might/Tactics/Spellcaster_Tactics.webp",
        "doubledBy": null
      }
    ]
  },
  {
    "id": "battlecraft",
    "ru": "Боевой порядок",
    "en": "Battlecraft",
    "category": "might",
    "access": "all",
    "summary": "Атака при ожидании и защита при пропуске хода",
    "levels": [
      {
        "level": "basic",
        "name": "Основы боевого порядка",
        "effect": "До конца раунда ожидание даёт отряду +10% к атаке, а пропуск хода — +10% к защите.",
        "icon": "Might/Battlecraft/Basic_Battlecraft.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутый боевой порядок",
        "effect": "До конца раунда ожидание даёт отряду +15% к атаке, а пропуск хода — +15% к защите.",
        "icon": "Might/Battlecraft/Advanced_Battlecraft.webp"
      },
      {
        "level": "expert",
        "name": "Экспертный боевой порядок",
        "effect": "До конца раунда ожидание даёт отряду +20% к атаке, а пропуск хода — +20% к защите.",
        "icon": "Might/Battlecraft/Expert_Battlecraft.webp"
      }
    ],
    "subskills": [
      {
        "id": "manacraft",
        "ru": "Магический порядок",
        "en": "Manacraft",
        "level": "advanced",
        "effect": "Каждое очко атаки и защиты героя увеличивает его запас маны на 2.",
        "icon": "Might/Battlecraft/Manacraft.webp",
        "doubledBy": "recruitment"
      },
      {
        "id": "fortifying",
        "ru": "Укрепление",
        "en": "Fortifying",
        "level": "advanced",
        "effect": "Пропуск хода даёт отряду +20% к защите до конца раунда.",
        "icon": "Might/Battlecraft/Fortifying.webp",
        "doubledBy": null
      },
      {
        "id": "overwatch",
        "ru": "Наблюдение",
        "en": "Overwatch",
        "level": "advanced",
        "effect": "Ожидающий отряд бьёт противника, который уходит или улетает с клетки в пределах досягаемости ближней атаки.",
        "icon": "Might/Battlecraft/Overwatch.webp",
        "doubledBy": null
      },
      {
        "id": "battlefocus",
        "ru": "Боевая концентрация",
        "en": "Battle Focus",
        "level": "expert",
        "effect": "Со второго раунда вы получаете 1 заряд концентрации в начале каждого раунда.",
        "icon": "Might/Battlecraft/Battle_Focus.webp",
        "doubledBy": "battlemagic"
      },
      {
        "id": "preemptivestrike",
        "ru": "Упреждающий удар",
        "en": "Preemptive Strike",
        "level": "expert",
        "effect": "Пропустив ход, отряд проводит контратаку до первого удара нападающего.",
        "icon": "Might/Battlecraft/Preemptive_Strike.webp",
        "doubledBy": null
      },
      {
        "id": "attheready",
        "ru": "На изготовку",
        "en": "At the ready",
        "level": "expert",
        "effect": "Ожидание даёт отряду +1 к скорости до конца раунда.",
        "icon": "Might/Battlecraft/At_the_ready.webp",
        "doubledBy": null
      }
    ]
  },
  {
    "id": "siegecraft",
    "ru": "Осадное дело",
    "en": "Siegecraft",
    "category": "might",
    "access": "all",
    "summary": "Урон катапульты",
    "levels": [
      {
        "level": "basic",
        "name": "Основы осадного дела",
        "effect": "Урон залпа катапульты +50.",
        "icon": "Might/Siegecraft/Basic_Siegecraft.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутое осадное дело",
        "effect": "Урон залпа катапульты +100.",
        "icon": "Might/Siegecraft/Advanced_Siegecraft.webp"
      },
      {
        "level": "expert",
        "name": "Экспертное осадное дело",
        "effect": "Урон залпа катапульты +150.",
        "icon": "Might/Siegecraft/Expert_Siegecraft.webp"
      }
    ],
    "subskills": [
      {
        "id": "relentlessassault",
        "ru": "Взять в клещи",
        "en": "Relentless Assault",
        "level": "advanced",
        "effect": "При штурме города скорость и инициатива ваших отрядов растут на 1.",
        "icon": "Might/Siegecraft/Relentless_Assault.webp",
        "doubledBy": null
      },
      {
        "id": "forwardobservers",
        "ru": "Наводчики",
        "en": "Forward Observers",
        "level": "advanced",
        "effect": "Ваши стрелки игнорируют штраф к урону за крепостные стены.",
        "icon": "Might/Siegecraft/Forward_Observers.webp",
        "doubledBy": null
      },
      {
        "id": "barrage",
        "ru": "Заградительный огонь",
        "en": "Barrage",
        "level": "advanced",
        "effect": "Раз за раунд осады можно нанести урон всем существам на выбранной клетке и вокруг неё.",
        "icon": "Might/Siegecraft/Barrage.webp",
        "doubledBy": null
      },
      {
        "id": "phalanx",
        "ru": "Фаланга",
        "en": "Phalanx",
        "level": "expert",
        "effect": "При штурме города башни наносят вашим войскам на 50% меньше урона.",
        "icon": "Might/Siegecraft/Phalanx.webp",
        "doubledBy": null
      },
      {
        "id": "tunnelling",
        "ru": "Подкоп",
        "en": "Tunnelling",
        "level": "expert",
        "effect": "Раз за раунд осады можно перенести свой отряд на расстояние до 3 клеток.",
        "icon": "Might/Siegecraft/Tunnelling.webp",
        "doubledBy": null
      },
      {
        "id": "sabotage",
        "ru": "Диверсия",
        "en": "Sabotage",
        "level": "expert",
        "effect": "Во время штурма вражеские ворота остаются открытыми.",
        "icon": "Might/Siegecraft/Sabotage.webp",
        "doubledBy": null
      }
    ]
  },
  {
    "id": "recruitment",
    "ru": "Вербовка",
    "en": "Recruitment",
    "category": "might",
    "access": "all",
    "summary": "Прирост войск в городах",
    "levels": [
      {
        "level": "basic",
        "name": "Основы вербовки",
        "effect": "Прирост во всех городах — +4 существа 1-го ранга.",
        "icon": "Might/Recruitment/Basic_Recruitment.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутая вербовка",
        "effect": "Прирост во всех городах — +4 существа 1-го и +3 существа 2-го ранга.",
        "icon": "Might/Recruitment/Advanced_Recruitment.webp"
      },
      {
        "level": "expert",
        "name": "Экспертная вербовка",
        "effect": "Прирост во всех городах — +4 существа 1-го, +3 существа 2-го и +2 существа 3-го ранга.",
        "icon": "Might/Recruitment/Expert_Recruitment.webp"
      }
    ],
    "subskills": [
      {
        "id": "directsupervision",
        "ru": "Личный надзор",
        "en": "Direct Supervision",
        "level": "advanced",
        "effect": "Если герой встречает начало недели в городе, прирост всех войск в нём увеличивается ещё на 50%.",
        "icon": "Might/Recruitment/Direct_Supervision.webp",
        "doubledBy": null
      },
      {
        "id": "strenuoustraining",
        "ru": "Изнурительные тренировки",
        "en": "Strenuous Training",
        "level": "advanced",
        "effect": "Способности ваших войск восстанавливаются на 1 раунд быстрее.",
        "icon": "Might/Recruitment/Strenuous_Training.webp",
        "doubledBy": null
      },
      {
        "id": "veterans",
        "ru": "Ветераны",
        "en": "Veterans",
        "level": "advanced",
        "effect": "Прирост существ 4-го ранга во всех ваших городах +2.",
        "icon": "Might/Recruitment/Veterans.webp",
        "doubledBy": "diplomacy"
      },
      {
        "id": "relocation",
        "ru": "Переброска сил",
        "en": "Relocation",
        "level": "expert",
        "effect": "Раз в день походное заклинание позволяет обменяться войсками с любым своим городом.",
        "icon": "Might/Recruitment/Relocation.webp",
        "doubledBy": null
      },
      {
        "id": "militia",
        "ru": "Ополчение",
        "en": "Militia",
        "level": "expert",
        "effect": "В начале сражения отряды 1–3-го рангов получают 5% временных существ.",
        "icon": "Might/Recruitment/Militia.webp",
        "doubledBy": "tactics"
      },
      {
        "id": "eliteguards",
        "ru": "Элитная гвардия",
        "en": "Elite Guards",
        "level": "expert",
        "effect": "Герой может менять ветку улучшения своих существ в пути, без города или специального объекта.",
        "icon": "Might/Recruitment/Elite_Guards.webp",
        "doubledBy": null
      }
    ]
  },
  {
    "id": "combat",
    "ru": "Ратное дело",
    "en": "Combat",
    "category": "might",
    "access": "warrior",
    "summary": "Базовый урон от удара героя",
    "levels": [
      {
        "level": "basic",
        "name": "Основы ратного дела",
        "effect": "Базовый урон от удара героя +20.",
        "icon": "Might/Combat/Basic_Combat.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутое ратное дело",
        "effect": "Базовый урон от удара героя +25.",
        "icon": "Might/Combat/Advanced_Combat.webp"
      },
      {
        "level": "expert",
        "name": "Экспертное ратное дело",
        "effect": "Базовый урон от удара героя +30.",
        "icon": "Might/Combat/Expert_Combat.webp"
      }
    ],
    "subskills": [
      {
        "id": "swordcraft",
        "ru": "Фехтование на мечах",
        "en": "Swordcraft",
        "level": "advanced",
        "effect": "Атака и защита героя +1.",
        "icon": "Might/Combat/Swordcraft.webp",
        "doubledBy": null
      },
      {
        "id": "revenge",
        "ru": "Месть",
        "en": "Revenge",
        "level": "advanced",
        "effect": "Раз за раунд после первой гибели своего отряда герой может ударить повторно.",
        "icon": "Might/Combat/Revenge.webp",
        "doubledBy": null
      },
      {
        "id": "confusingstrike",
        "ru": "Дезориентирующий удар",
        "en": "Confusing Strike",
        "level": "advanced",
        "effect": "После удара героя у цели остаётся на 1 контратаку меньше.",
        "icon": "Might/Combat/Confusing_Strike.webp",
        "doubledBy": null
      },
      {
        "id": "execution",
        "ru": "Казнь",
        "en": "Execution",
        "level": "expert",
        "effect": "Если после удара героя в отряде-цели осталось не больше 15% от численности на начало боя, отряд погибает.",
        "icon": "Might/Combat/Execution.webp",
        "doubledBy": null
      },
      {
        "id": "battlethrill",
        "ru": "Боевой азарт",
        "en": "Battle Thrill",
        "level": "expert",
        "effect": "Раз за раунд герой может ударить снова, если предыдущим ударом уничтожил отряд врага.",
        "icon": "Might/Combat/Battle_Thrill.webp",
        "doubledBy": null
      },
      {
        "id": "mightystrike",
        "ru": "Мощный удар",
        "en": "Mighty Strike",
        "level": "expert",
        "effect": "Урон от удара героя +10%. Эффект зависит от уровня героя.",
        "icon": "Might/Combat/Mighty_Strike.webp",
        "doubledBy": null
      }
    ],
    "mechanic": {
      "title": "Удар героя",
      "formula": "Урон = база × (1 + 20% × (уровень героя − 1))",
      "notes": [
        "База — 30 и все прибавки к базовому урону удара героя: «Ратное дело» (+20/25/30), артефакт «Сфера разрушения», закон Рощи «Сила природы», специализации героев.",
        "С поднавыком «Мощный удар» урон растёт на 30% базы за уровень героя вместо 20%.",
        "Атака героя и защита цели не учитываются, ответного удара нет. Удар стоит 1 заряд концентрации.",
        "Пример: экспертное «Ратное дело», герой 20-го уровня — (30 + 30) × (1 + 20% × 19) = 288."
      ]
    }
  },
  {
    "id": "battlemagic",
    "ru": "Боевая магия",
    "en": "Battle Magic",
    "category": "magic",
    "access": "all",
    "summary": "Влияние силы магии и знаний на боевые характеристики",
    "levels": [
      {
        "level": "basic",
        "name": "Основы боевой магии",
        "effect": "К атаке войск прибавляется 20% разницы между силой магии и атакой героя. К защите — 20% разницы между знаниями и защитой героя.",
        "icon": "Magic/Battle_Magic/Basic_Battle_Magic.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутая боевая магия",
        "effect": "К атаке войск прибавляется 30% разницы между силой магии и атакой героя. К защите — 30% разницы между знаниями и защитой героя.",
        "icon": "Magic/Battle_Magic/Advanced_Battle_Magic.webp"
      },
      {
        "level": "expert",
        "name": "Экспертная боевая магия",
        "effect": "К атаке войск прибавляется 40% разницы между силой магии и атакой героя. К защите — 40% разницы между знаниями и защитой героя.",
        "icon": "Magic/Battle_Magic/Expert_Battle_Magic.webp"
      }
    ],
    "subskills": [
      {
        "id": "piercingspells",
        "ru": "Пронзающие заклинания",
        "en": "Piercing Spells",
        "level": "advanced",
        "effect": "Заклинания обходят 25% сопротивления цели магии.",
        "icon": "Magic/Battle_Magic/Piercing_Spells.webp",
        "doubledBy": null
      },
      {
        "id": "manareturn",
        "ru": "Возврат маны",
        "en": "Mana Return",
        "level": "advanced",
        "effect": "За каждое боевое заклинание герой получает 2 единицы временной маны.",
        "icon": "Magic/Battle_Magic/Mana_Return.webp",
        "doubledBy": null
      },
      {
        "id": "magictime",
        "ru": "Время магии",
        "en": "Magic Time",
        "level": "advanced",
        "effect": "Боевые заклинания героя восстанавливаются на 1 раунд быстрее.",
        "icon": "Magic/Battle_Magic/Magic_Time.webp",
        "doubledBy": null
      },
      {
        "id": "battlemagesauthority",
        "ru": "Авторитет боевого мага",
        "en": "Battle Mages Authority",
        "level": "expert",
        "effect": "Атака войск растёт на 10% от силы магии героя.",
        "icon": "Magic/Battle_Magic/Battle_Mages_Authority.webp",
        "doubledBy": "sorcery"
      },
      {
        "id": "mageprotectorsauthority",
        "ru": "Авторитет волшебника",
        "en": "Mage Protectors Authority",
        "level": "expert",
        "effect": "Защита войск растёт на 10% от знаний героя.",
        "icon": "Magic/Battle_Magic/Mage_Protectors_Authority.webp",
        "doubledBy": "resistance"
      },
      {
        "id": "auraofwizardry",
        "ru": "Мистическая аура",
        "en": "Aura of Wizardry",
        "level": "expert",
        "effect": "Каждое заклинание в бою даёт герою +1 к силе магии и знаниям до конца сражения.",
        "icon": "Magic/Battle_Magic/Aura_of_Wizardry.webp",
        "doubledBy": null
      }
    ]
  },
  {
    "id": "sorcery",
    "ru": "Волшебство",
    "en": "Sorcery",
    "category": "magic",
    "access": "all",
    "summary": "Урон от магии",
    "levels": [
      {
        "level": "basic",
        "name": "Основы волшебства",
        "effect": "Урон от магии растёт на 20%.",
        "icon": "Magic/Sorcery/Basic_Sorcery.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутое волшебство",
        "effect": "Урон от магии растёт на 25%.",
        "icon": "Magic/Sorcery/Advanced_Sorcery.webp"
      },
      {
        "level": "expert",
        "name": "Экспертное волшебство",
        "effect": "Урон от магии растёт на 30%.",
        "icon": "Magic/Sorcery/Expert_Sorcery.webp"
      }
    ],
    "subskills": [
      {
        "id": "magicalinfluence",
        "ru": "Волшебное влияние",
        "en": "Magical Influence",
        "level": "advanced",
        "effect": "Враг тратит на каждое заклинание на 4 маны больше.",
        "icon": "Magic/Sorcery/Magical_Influence.webp",
        "doubledBy": null
      },
      {
        "id": "magicarrow",
        "ru": "Волшебная стрела",
        "en": "Magic Arrow",
        "level": "advanced",
        "effect": "Новое боевое заклинание поражает одну цель магией. Стоимость — 0 маны, время восстановления отсутствует.",
        "icon": "Magic/Sorcery/Magic_Arrow.webp",
        "doubledBy": null
      },
      {
        "id": "rawenergy",
        "ru": "Первозданная сила",
        "en": "Raw Energy",
        "level": "advanced",
        "effect": "Дополнительный урон от магии +10%.",
        "icon": "Magic/Sorcery/Raw_Energy.webp",
        "doubledBy": "offense"
      },
      {
        "id": "summoningsorcery",
        "ru": "Волшебство призыва",
        "en": "Summoning Sorcery",
        "level": "expert",
        "effect": "У всех призванных существ в бою здоровье +25% и урон +25%.",
        "icon": "Magic/Sorcery/Summoning_Sorcery.webp",
        "doubledBy": null
      },
      {
        "id": "highmage",
        "ru": "Великий колдун",
        "en": "High Mage",
        "level": "expert",
        "effect": "Уровень изученных заклинаний всех школ магии повышается на 1.",
        "icon": "Magic/Sorcery/High_Mage.webp",
        "doubledBy": null
      },
      {
        "id": "stickymagic",
        "ru": "Прилипучая магия",
        "en": "Sticky Magic",
        "level": "expert",
        "effect": "Эффекты, которые накладывает герой, сохраняются на 2 раунда дольше.",
        "icon": "Magic/Sorcery/Sticky_Magic.webp",
        "doubledBy": "wisdom"
      }
    ]
  },
  {
    "id": "summonavatar",
    "ru": "Призыв аватара",
    "en": "Summon Avatar",
    "category": "magic",
    "access": "all",
    "summary": "Призыв аватара, зависящего от силы магии",
    "levels": [
      {
        "level": "basic",
        "name": "Основы призыва аватара",
        "effect": "Заклинание призывает аватара на три попадания. Вместо бонусов атаки и защиты героя он получает +1 к атаке и +8 к урону за очко силы магии.",
        "icon": "Magic/Summon_Avatar/Basic_Summon_Avatar.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутый призыв аватара",
        "effect": "Заклинание призывает аватара на три попадания. Вместо бонусов атаки и защиты героя он получает +1 к атаке и +10 к урону за очко силы магии.",
        "icon": "Magic/Summon_Avatar/Advanced_Summon_Avatar.webp"
      },
      {
        "level": "expert",
        "name": "Экспертный призыв аватара",
        "effect": "Заклинание призывает аватара на три попадания. Вместо бонусов атаки и защиты героя он получает +1 к атаке и +12 к урону за очко силы магии.",
        "icon": "Magic/Summon_Avatar/Expert_Summon_Avatar.webp"
      }
    ],
    "subskills": [
      {
        "id": "avataroffury",
        "ru": "Аватар ярости",
        "en": "Avatar of Fury",
        "level": "advanced",
        "effect": "Урон аватара +40%.",
        "icon": "Magic/Summon_Avatar/Avatar_of_Fury.webp",
        "doubledBy": "leadership"
      },
      {
        "id": "avataroftoughness",
        "ru": "Аватар стойкости",
        "en": "Avatar of Toughness",
        "level": "advanced",
        "effect": "Для уничтожения аватара нужно ещё одно попадание.",
        "icon": "Magic/Summon_Avatar/Avatar_of_Toughness.webp",
        "doubledBy": "defense"
      },
      {
        "id": "avatarofcelerity",
        "ru": "Аватар стремительности",
        "en": "Avatar of Celerity",
        "level": "advanced",
        "effect": "Скорость и инициатива аватара растут на 2.",
        "icon": "Magic/Summon_Avatar/Avatar_of_Celerity.webp",
        "doubledBy": "insight"
      },
      {
        "id": "stabilization",
        "ru": "Стабилизация",
        "en": "Stabilization",
        "level": "expert",
        "effect": "На ваших призванных существ не действуют эффекты уничтожения призванных войск.",
        "icon": "Magic/Summon_Avatar/Stabilization.webp",
        "doubledBy": null
      },
      {
        "id": "theirnameislegion",
        "ru": "Имя им — Легион",
        "en": "Their Name is Legion",
        "level": "expert",
        "effect": "Герой и его отряды призывают на 30% больше существ.",
        "icon": "Magic/Summon_Avatar/Their_Name_is_Legion.webp",
        "doubledBy": null
      },
      {
        "id": "parasiticsummon",
        "ru": "Паразитарный призыв",
        "en": "Parasitic Summon",
        "level": "expert",
        "effect": "Когда аватар наносит или получает урон, герой получает 3 единицы временной маны.",
        "icon": "Magic/Summon_Avatar/Parasitic_Summon.webp",
        "doubledBy": null
      }
    ]
  },
  {
    "id": "wisdom",
    "ru": "Мудрость",
    "en": "Wisdom",
    "category": "magic",
    "access": "all",
    "summary": "Заклинания без знания соответствующей школы",
    "levels": [
      {
        "level": "basic",
        "name": "Основы мудрости",
        "effect": "Без навыка нужной школы можно учить заклинания до 3-го ранга включительно.",
        "icon": "Magic/Wisdom/Basic_Wisdom.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутая мудрость",
        "effect": "Без навыка нужной школы можно учить заклинания до 4-го ранга включительно.",
        "icon": "Magic/Wisdom/Advanced_Wisdom.webp"
      },
      {
        "level": "expert",
        "name": "Экспертная мудрость",
        "effect": "Без навыка нужной школы можно учить заклинания до 5-го ранга включительно.",
        "icon": "Magic/Wisdom/Expert_Wisdom.webp"
      }
    ],
    "subskills": [
      {
        "id": "riteofmagic",
        "ru": "Магический ритуал",
        "en": "Rite of Magic",
        "level": "advanced",
        "effect": "Походное заклинание обменивает все оставшиеся очки передвижения на полное восстановление маны.",
        "icon": "Magic/Wisdom/Rite_of_Magic.webp",
        "doubledBy": null
      },
      {
        "id": "betweenthelines",
        "ru": "Между строк",
        "en": "Between the Lines",
        "level": "advanced",
        "effect": "Изучение высшей нейтральной магии доступно независимо от уровня героя.",
        "icon": "Magic/Wisdom/Between_the_Lines.webp",
        "doubledBy": null
      },
      {
        "id": "seeingthrough",
        "ru": "Взгляд насквозь",
        "en": "Seeing Through",
        "level": "advanced",
        "effect": "После удара героя в отряде цели погибают все временные существа.",
        "icon": "Magic/Wisdom/Seeing_Through.webp",
        "doubledBy": null
      },
      {
        "id": "rhythmiccadence",
        "ru": "Ритмичная каденция",
        "en": "Rhythmic Cadence",
        "level": "expert",
        "effect": "Максимальный запас маны +40%.",
        "icon": "Magic/Wisdom/Rhythmic_Cadence.webp",
        "doubledBy": "sorcery"
      },
      {
        "id": "eagleeye",
        "ru": "Орлиный глаз",
        "en": "Eagle Eye",
        "level": "expert",
        "effect": "При вступлении в бой герой перенимает у противника все доступные ему для изучения заклинания.",
        "icon": "Magic/Wisdom/Eagle_Eye.webp",
        "doubledBy": null
      },
      {
        "id": "stargazer",
        "ru": "Звездочёт",
        "en": "Stargazer",
        "level": "expert",
        "effect": "Ежедневный доход +500 очков астрологии.",
        "icon": "Magic/Wisdom/Stargazer.webp",
        "doubledBy": "scouting"
      }
    ]
  },
  {
    "id": "daylightmagic",
    "ru": "Магия дня",
    "en": "Daylight Magic",
    "category": "magic",
    "access": "all",
    "summary": "Изучение и усиление заклинаний дня",
    "levels": [
      {
        "level": "basic",
        "name": "Основы магии дня",
        "effect": "Доступны заклинания дня до 5-го ранга включительно.",
        "icon": "Magic/Daylight_Magic/Basic_Daylight_Magic.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутая магия дня",
        "effect": "Доступны заклинания дня до 5-го ранга включительно. Их уровень +1.",
        "icon": "Magic/Daylight_Magic/Advanced_Daylight_Magic.webp"
      },
      {
        "level": "expert",
        "name": "Экспертная магия дня",
        "effect": "Доступны заклинания дня до 5-го ранга включительно. Их уровень +1. Открытые в обсерватории заклинания дня можно учить без посещения гильдии магов.",
        "icon": "Magic/Daylight_Magic/Expert_Daylight_Magic.webp"
      }
    ],
    "subskills": [
      {
        "id": "daylighttime",
        "ru": "Время света",
        "en": "Daylight Time",
        "level": "advanced",
        "effect": "Заклинания дня восстанавливаются на 1 раунд быстрее.",
        "icon": "Magic/Daylight_Magic/Daylight_Time.webp",
        "doubledBy": null
      },
      {
        "id": "luminousfocus",
        "ru": "Концентрация света",
        "en": "Luminous Focus",
        "level": "advanced",
        "effect": "В начале сражения вы получаете 1 заряд концентрации.",
        "icon": "Magic/Daylight_Magic/Luminous_Focus.webp",
        "doubledBy": null
      },
      {
        "id": "brightestsun",
        "ru": "Ярчайшее солнце",
        "en": "Brightest Sun",
        "level": "advanced",
        "effect": "Вражеские заклинания дня теряют 1 уровень.",
        "icon": "Magic/Daylight_Magic/Brightest_Sun.webp",
        "doubledBy": null
      },
      {
        "id": "daylightteachings",
        "ru": "Учение дня",
        "en": "Daylight Teachings",
        "level": "expert",
        "effect": "Уровень заклинаний дня героя повышается на 1.",
        "icon": "Magic/Daylight_Magic/Daylight_Teachings.webp",
        "doubledBy": null
      },
      {
        "id": "speedoflight",
        "ru": "Скорость света",
        "en": "Speed of Light",
        "level": "expert",
        "effect": "Запас очков передвижения +10.",
        "icon": "Magic/Daylight_Magic/Speed_of_Light.webp",
        "doubledBy": "logistics"
      },
      {
        "id": "scholarsynergyarina",
        "ru": "Синергия магов. Арина",
        "en": "Scholar Synergy Arina",
        "level": "expert",
        "effect": "При применении магии дня герой получает +6 к силе магии и ещё +3 за каждую другую освоенную школу.",
        "icon": "Magic/Daylight_Magic/Scholar_Synergy_Arina.webp",
        "doubledBy": null
      }
    ]
  },
  {
    "id": "nightshademagic",
    "ru": "Магия ночи",
    "en": "Nightshade Magic",
    "category": "magic",
    "access": "all",
    "summary": "Изучение и усиление заклинаний ночи",
    "levels": [
      {
        "level": "basic",
        "name": "Основы магии ночи",
        "effect": "Доступны заклинания ночи до 5-го ранга включительно.",
        "icon": "Magic/Nightshade_Magic/Basic_Nightshade_Magic.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутая магия ночи",
        "effect": "Доступны заклинания ночи до 5-го ранга включительно. Их уровень +1.",
        "icon": "Magic/Nightshade_Magic/Advanced_Nightshade_Magic.webp"
      },
      {
        "level": "expert",
        "name": "Экспертная магия ночи",
        "effect": "Доступны заклинания ночи до 5-го ранга включительно. Их уровень +1. Открытые в обсерватории заклинания ночи можно учить без посещения гильдии магов.",
        "icon": "Magic/Nightshade_Magic/Expert_Nightshade_Magic.webp"
      }
    ],
    "subskills": [
      {
        "id": "nightshadetime",
        "ru": "Время тьмы",
        "en": "Nightshade Time",
        "level": "advanced",
        "effect": "Заклинания ночи восстанавливаются на 1 раунд быстрее.",
        "icon": "Magic/Nightshade_Magic/Nightshade_Time.webp",
        "doubledBy": null
      },
      {
        "id": "chronicweakness",
        "ru": "Хроническая слабость",
        "en": "Chronic Weakness",
        "level": "advanced",
        "effect": "Максимальное здоровье вражеских существ уменьшается на 1.",
        "icon": "Magic/Nightshade_Magic/Chronic_Weakness.webp",
        "doubledBy": "resistance"
      },
      {
        "id": "darkestnight",
        "ru": "Темнейшая ночь",
        "en": "Darkest Night",
        "level": "advanced",
        "effect": "Вражеские заклинания ночи теряют 1 уровень.",
        "icon": "Magic/Nightshade_Magic/Darkest_Night.webp",
        "doubledBy": null
      },
      {
        "id": "nightshadeteachings",
        "ru": "Учение ночи",
        "en": "Nightshade Teachings",
        "level": "expert",
        "effect": "Уровень заклинаний ночи героя повышается на 1.",
        "icon": "Magic/Nightshade_Magic/Nightshade_Teachings.webp",
        "doubledBy": null
      },
      {
        "id": "hindranceaura",
        "ru": "Аура медлительности",
        "en": "Hindrance Aura",
        "level": "expert",
        "effect": "Со второго раунда противник в начале каждого раунда теряет 1 заряд концентрации.",
        "icon": "Magic/Nightshade_Magic/Hindrance_Aura.webp",
        "doubledBy": null
      },
      {
        "id": "scholarsynergynaira",
        "ru": "Синергия магов. Наира",
        "en": "Scholar Synergy Naira",
        "level": "expert",
        "effect": "При применении магии ночи герой получает +6 к силе магии и ещё +3 за каждую другую освоенную школу.",
        "icon": "Magic/Nightshade_Magic/Scholar_Synergy_Naira.webp",
        "doubledBy": null
      }
    ]
  },
  {
    "id": "arcanemagic",
    "ru": "Арканная магия",
    "en": "Arcane Magic",
    "category": "magic",
    "access": "all",
    "summary": "Изучение и усиление арканных заклинаний",
    "levels": [
      {
        "level": "basic",
        "name": "Основы арканной магии",
        "effect": "Доступны арканные заклинания до 5-го ранга включительно.",
        "icon": "Magic/Arcane_Magic/Basic_Arcane_Magic.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутая арканная магия",
        "effect": "Доступны арканные заклинания до 5-го ранга включительно. Их уровень +1.",
        "icon": "Magic/Arcane_Magic/Advanced_Arcane_Magic.webp"
      },
      {
        "level": "expert",
        "name": "Экспертная арканная магия",
        "effect": "Доступны арканные заклинания до 5-го ранга включительно. Их уровень +1. Открытые в обсерватории арканные заклинания можно учить без посещения гильдии магов.",
        "icon": "Magic/Arcane_Magic/Expert_Arcane_Magic.webp"
      }
    ],
    "subskills": [
      {
        "id": "arcanetime",
        "ru": "Время тайн",
        "en": "Arcane Time",
        "level": "advanced",
        "effect": "Арканные заклинания восстанавливаются на 1 раунд быстрее.",
        "icon": "Magic/Arcane_Magic/Arcane_Time.webp",
        "doubledBy": null
      },
      {
        "id": "alllifeisendless",
        "ru": "Всякая жизнь бесконечна",
        "en": "All Life is Endless",
        "level": "advanced",
        "effect": "Способности ваших войск и заклинания героя в бою восстанавливают на 30% больше здоровья, включая воскрешение.",
        "icon": "Magic/Arcane_Magic/All_Life_is_Endless.webp",
        "doubledBy": "summonavatar"
      },
      {
        "id": "purestthought",
        "ru": "Чистейшая мысль",
        "en": "Purest Thought",
        "level": "advanced",
        "effect": "Арканные заклинания противника теряют 1 уровень.",
        "icon": "Magic/Arcane_Magic/Purest_Thought.webp",
        "doubledBy": null
      },
      {
        "id": "arcaneteachings",
        "ru": "Арканное учение",
        "en": "Arcane Teachings",
        "level": "expert",
        "effect": "Уровень арканных заклинаний героя повышается на 1.",
        "icon": "Magic/Arcane_Magic/Arcane_Teachings.webp",
        "doubledBy": null
      },
      {
        "id": "manaflex",
        "ru": "Ловкость рук",
        "en": "Mana Flex",
        "level": "expert",
        "effect": "Расход маны на каждое заклинание снижается на 2.",
        "icon": "Magic/Arcane_Magic/Mana_Flex.webp",
        "doubledBy": null
      },
      {
        "id": "scholarsynergydoreath",
        "ru": "Синергия магов. Дореат",
        "en": "Scholar Synergy Doreath",
        "level": "expert",
        "effect": "При применении арканной магии герой получает +6 к силе магии и ещё +3 за каждую другую освоенную школу.",
        "icon": "Magic/Arcane_Magic/Scholar_Synergy_Doreath.webp",
        "doubledBy": null
      }
    ]
  },
  {
    "id": "primalmagic",
    "ru": "Первородная магия",
    "en": "Primal Magic",
    "category": "magic",
    "access": "all",
    "summary": "Изучение и усиление первородных заклинаний",
    "levels": [
      {
        "level": "basic",
        "name": "Основы первородной магии",
        "effect": "Доступны первородные заклинания до 5-го ранга включительно.",
        "icon": "Magic/Primal_Magic/Basic_Primal_Magic.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутая первородная магия",
        "effect": "Доступны первородные заклинания до 5-го ранга включительно. Их уровень +1.",
        "icon": "Magic/Primal_Magic/Advanced_Primal_Magic.webp"
      },
      {
        "level": "expert",
        "name": "Экспертная первородная магия",
        "effect": "Доступны первородные заклинания до 5-го ранга включительно. Их уровень +1. Открытые в обсерватории первородные заклинания можно учить без посещения гильдии магов.",
        "icon": "Magic/Primal_Magic/Expert_Primal_Magic.webp"
      }
    ],
    "subskills": [
      {
        "id": "primaltime",
        "ru": "Первородное время",
        "en": "Primal Time",
        "level": "advanced",
        "effect": "Первородные заклинания восстанавливаются на 1 раунд быстрее.",
        "icon": "Magic/Primal_Magic/Primal_Time.webp",
        "doubledBy": null
      },
      {
        "id": "primalforce",
        "ru": "Первородная сила",
        "en": "Primal Force",
        "level": "advanced",
        "effect": "Эффекты от героя и его войск сохраняются на 1 раунд дольше.",
        "icon": "Magic/Primal_Magic/Primal_Force.webp",
        "doubledBy": null
      },
      {
        "id": "sharpestteeth",
        "ru": "Острейшие зубы",
        "en": "Sharpest Teeth",
        "level": "advanced",
        "effect": "Первородные заклинания противника теряют 1 уровень.",
        "icon": "Magic/Primal_Magic/Sharpest_Teeth.webp",
        "doubledBy": null
      },
      {
        "id": "primalteachings",
        "ru": "Первородное учение",
        "en": "Primal Teachings",
        "level": "expert",
        "effect": "Уровень первородных заклинаний героя повышается на 1.",
        "icon": "Magic/Primal_Magic/Primal_Teachings.webp",
        "doubledBy": null
      },
      {
        "id": "chaosreigns",
        "ru": "Правление хаоса",
        "en": "Chaos Reigns",
        "level": "expert",
        "effect": "Удачные удары героя и его отрядов наносят на 50% больше урона.",
        "icon": "Magic/Primal_Magic/Chaos_Reigns.webp",
        "doubledBy": "battlemagic"
      },
      {
        "id": "scholarsynergyhksmilla",
        "ru": "Синергия магов. Кшмилья",
        "en": "Scholar Synergy Hksmilla",
        "level": "expert",
        "effect": "При применении первородной магии герой получает +6 к силе магии и ещё +3 за каждую другую освоенную школу.",
        "icon": "Magic/Primal_Magic/Scholar_Synergy_Hksmilla.webp",
        "doubledBy": null
      }
    ]
  },
  {
    "id": "thaumaturgy",
    "ru": "Чародейство",
    "en": "Thaumaturgy",
    "category": "magic",
    "access": "mage",
    "summary": "Дополнительное заклинание другой школы за раунд",
    "levels": [
      {
        "level": "basic",
        "name": "Основы чародейства",
        "effect": "Книгу магии можно применить ещё раз за раунд для школы, которую в этом раунде ещё не использовали. После первого применения цена растёт на 100% за каждое следующее.",
        "icon": "Magic/Thaumaturgy/Basic_Thaumaturgy.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутое чародейство",
        "effect": "Книгу магии можно применить ещё раз за раунд для школы, которую в этом раунде ещё не использовали. После первого применения цена растёт на 75% за каждое следующее.",
        "icon": "Magic/Thaumaturgy/Advanced_Thaumaturgy.webp"
      },
      {
        "level": "expert",
        "name": "Экспертное чародейство",
        "effect": "Книгу магии можно применить ещё раз за раунд для школы, которую в этом раунде ещё не использовали. После первого применения цена растёт на 50% за каждое следующее.",
        "icon": "Magic/Thaumaturgy/Expert_Thaumaturgy.webp"
      }
    ],
    "subskills": [
      {
        "id": "vastsoul",
        "ru": "Необъятная душа",
        "en": "Vast Soul",
        "level": "advanced",
        "effect": "Боевые заклинания героя восстанавливаются на 1 раунд быстрее.",
        "icon": "Magic/Thaumaturgy/Vast_Soul.webp",
        "doubledBy": null
      },
      {
        "id": "thaumaturgebrilliance",
        "ru": "Чародейская премудрость",
        "en": "Thaumaturge Brilliance",
        "level": "advanced",
        "effect": "Сила магии и знания героя +1.",
        "icon": "Magic/Thaumaturgy/Thaumaturge_Brilliance.webp",
        "doubledBy": null
      },
      {
        "id": "practicalincantations",
        "ru": "Практика заклинаний",
        "en": "Practical Incantations",
        "level": "advanced",
        "effect": "Урон от удара героя +10.",
        "icon": "Magic/Thaumaturgy/Practical_Incantations.webp",
        "doubledBy": null
      },
      {
        "id": "ancientscrolls",
        "ru": "Древние свитки",
        "en": "Ancient Scrolls",
        "level": "expert",
        "effect": "Герой получает в книгу все заклинания 1-го ранга.",
        "icon": "Magic/Thaumaturgy/Ancient_Scrolls.webp",
        "doubledBy": null
      },
      {
        "id": "fieldsofmana",
        "ru": "Поля маны",
        "en": "Fields of Mana",
        "level": "expert",
        "effect": "Дополнительное восстановление маны по утрам +10%.",
        "icon": "Magic/Thaumaturgy/Fields_of_Mana.webp",
        "doubledBy": null
      },
      {
        "id": "archmage",
        "ru": "Архимаг",
        "en": "Archmage",
        "level": "expert",
        "effect": "Уровень изученных заклинаний всех школ магии повышается на 1.",
        "icon": "Magic/Thaumaturgy/Archmage.webp",
        "doubledBy": null
      }
    ]
  },
  {
    "id": "diplomacy",
    "ru": "Дипломатия",
    "en": "Diplomacy",
    "category": "general",
    "access": "all",
    "summary": "Присоединение нейтральных войск за золото",
    "levels": [
      {
        "level": "basic",
        "name": "Основы дипломатии",
        "effect": "Нейтральные войска могут согласиться за золото перейти к герою без боя.",
        "icon": "General/Diplomacy/Basic_Diplomacy.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутая дипломатия",
        "effect": "Нейтральные войска могут согласиться за золото перейти к герою без боя. Сила убеждения +25%.",
        "icon": "General/Diplomacy/Advanced_Diplomacy.webp"
      },
      {
        "level": "expert",
        "name": "Экспертная дипломатия",
        "effect": "Нейтральные войска могут согласиться за золото перейти к герою без боя. Сила убеждения +50%.",
        "icon": "General/Diplomacy/Expert_Diplomacy.webp"
      }
    ],
    "subskills": [
      {
        "id": "largerthanlife",
        "ru": "Краснобай",
        "en": "Larger Than Life",
        "level": "advanced",
        "effect": "Нейтралы оценивают армию героя на 25% выше и чаще бегут или присоединяются.",
        "icon": "General/Diplomacy/Larger_Than_Life.webp",
        "doubledBy": "battlecraft"
      },
      {
        "id": "eloquence",
        "ru": "Красноречие",
        "en": "Eloquence",
        "level": "advanced",
        "effect": "Капитуляция обходится на 75% дешевле.",
        "icon": "General/Diplomacy/Eloquence.webp",
        "doubledBy": null
      },
      {
        "id": "folkhero",
        "ru": "Народный герой",
        "en": "Folk Hero",
        "level": "advanced",
        "effect": "Против нейтралов своей фракции сила убеждения героя растёт на 50%.",
        "icon": "General/Diplomacy/Folk_Hero.webp",
        "doubledBy": null
      },
      {
        "id": "artofthedeal",
        "ru": "Искусство переговоров",
        "en": "Art of the Deal",
        "level": "expert",
        "effect": "Цена присоединения нейтральной армии снижается на 15%.",
        "icon": "General/Diplomacy/Art_of_the_Deal.webp",
        "doubledBy": "economy"
      },
      {
        "id": "vagrantarmy",
        "ru": "Бродячая армия",
        "en": "Vagrant Army",
        "level": "expert",
        "effect": "Войска без фракции дополнительно получают 40% атаки и защиты героя к соответствующим характеристикам.",
        "icon": "General/Diplomacy/Vagrant_Army.webp",
        "doubledBy": null
      },
      {
        "id": "negotiator",
        "ru": "Переговорщик",
        "en": "Negotiator",
        "level": "expert",
        "effect": "Из нейтральной армии к герою переходит на 20% больше существ.",
        "icon": "General/Diplomacy/Negotiator.webp",
        "doubledBy": null
      }
    ]
  },
  {
    "id": "logistics",
    "ru": "Логистика",
    "en": "Logistics",
    "category": "general",
    "access": "all",
    "summary": "Очки передвижения на карте",
    "levels": [
      {
        "level": "basic",
        "name": "Основы логистики",
        "effect": "Запас очков передвижения на карте +10%.",
        "icon": "General/Logistics/Basic_Logistics.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутая логистика",
        "effect": "Запас очков передвижения на карте +15%.",
        "icon": "General/Logistics/Advanced_Logistics.webp"
      },
      {
        "level": "expert",
        "name": "Экспертная логистика",
        "effect": "Запас очков передвижения на карте +20%.",
        "icon": "General/Logistics/Expert_Logistics.webp"
      }
    ],
    "subskills": [
      {
        "id": "strongmounts",
        "ru": "Выносливый скакун",
        "en": "Strong Mounts",
        "level": "advanced",
        "effect": "Дополнительный запас очков передвижения на карте +5%.",
        "icon": "General/Logistics/Strong_Mounts.webp",
        "doubledBy": null
      },
      {
        "id": "pathfindingmagic",
        "ru": "Путеводная магия",
        "en": "Pathfinding Magic",
        "level": "advanced",
        "effect": "На нейтральное походное заклинание уходит на 4 маны меньше.",
        "icon": "General/Logistics/Pathfinding_Magic.webp",
        "doubledBy": "scouting"
      },
      {
        "id": "carefulplanning",
        "ru": "Тщательное планирование",
        "en": "Careful Planning",
        "level": "advanced",
        "effect": "Герой переносит до 30 неиспользованных очков передвижения на следующий день.",
        "icon": "General/Logistics/Careful_Planning.webp",
        "doubledBy": "arcanemagic"
      },
      {
        "id": "secretpassages",
        "ru": "Тайные тропы",
        "en": "Secret Passages",
        "level": "expert",
        "effect": "Штраф за движение по пересечённой местности уменьшается на 50%.",
        "icon": "General/Logistics/Secret_Passages.webp",
        "doubledBy": null
      },
      {
        "id": "backtotown",
        "ru": "Назад, в город!",
        "en": "Back to Town",
        "level": "expert",
        "effect": "Походное заклинание переносит героя в ближайший свой город в радиусе 16 клеток. Герой теряет остаток очков передвижения.",
        "icon": "General/Logistics/Back_to_Town.webp",
        "doubledBy": null
      },
      {
        "id": "battlelogistics",
        "ru": "Боевая логистика",
        "en": "Battle Logistics",
        "level": "expert",
        "effect": "На родной земле скорость ваших войск +1.",
        "icon": "General/Logistics/Battle_Logistics.webp",
        "doubledBy": null
      }
    ]
  },
  {
    "id": "scouting",
    "ru": "Разведка",
    "en": "Scouting",
    "category": "general",
    "access": "all",
    "summary": "Дальность обзора героя",
    "levels": [
      {
        "level": "basic",
        "name": "Основы разведки",
        "effect": "Радиус обзора героя +1.",
        "icon": "General/Scouting/Basic_Scouting.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутая разведка",
        "effect": "Радиус обзора героя +2.",
        "icon": "General/Scouting/Advanced_Scouting.webp"
      },
      {
        "level": "expert",
        "name": "Экспертная разведка",
        "effect": "Радиус обзора героя +3.",
        "icon": "General/Scouting/Expert_Scouting.webp"
      }
    ],
    "subskills": [
      {
        "id": "longsight",
        "ru": "Дальнозоркость",
        "en": "Long Sight",
        "level": "advanced",
        "effect": "Дополнительный радиус обзора +1.",
        "icon": "General/Scouting/Long_Sight.webp",
        "doubledBy": "luck"
      },
      {
        "id": "counterespionage",
        "ru": "Контрразведка",
        "en": "Counterespionage",
        "level": "advanced",
        "effect": "Враги видят случайные отряды фракции героя вместо точного состава его армии.",
        "icon": "General/Scouting/Counterespionage.webp",
        "doubledBy": null
      },
      {
        "id": "pathfinding",
        "ru": "Поиск пути",
        "en": "Pathfinding",
        "level": "advanced",
        "effect": "Штраф за движение по пересечённой местности уменьшается на 50%.",
        "icon": "General/Scouting/Pathfinding.webp",
        "doubledBy": null
      },
      {
        "id": "reconnaissance",
        "ru": "Разведотряды",
        "en": "Reconnaissance",
        "level": "expert",
        "effect": "Утром герой рассеивает туман войны на расстоянии до 150% своего радиуса обзора.",
        "icon": "General/Scouting/Reconnaissance.webp",
        "doubledBy": null
      },
      {
        "id": "visions",
        "ru": "Видения",
        "en": "Visions",
        "level": "expert",
        "effect": "В пределах 300% радиуса обзора герой видит точный состав вражеских армий.",
        "icon": "General/Scouting/Visions.webp",
        "doubledBy": null
      },
      {
        "id": "leapsandbounds",
        "ru": "Поступь войны",
        "en": "Leaps and Bounds",
        "level": "expert",
        "effect": "Каждая победа возвращает герою 5 очков передвижения.",
        "icon": "General/Scouting/Leaps_and_Bounds.webp",
        "doubledBy": null
      }
    ]
  },
  {
    "id": "insight",
    "ru": "Проницательность",
    "en": "Insight",
    "category": "general",
    "access": "all",
    "summary": "Получаемый опыт",
    "levels": [
      {
        "level": "basic",
        "name": "Основы проницательности",
        "effect": "Прирост опыта героя +20%.",
        "icon": "General/Insight/Basic_Insight.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутая проницательность",
        "effect": "Прирост опыта героя +30%.",
        "icon": "General/Insight/Advanced_Insight.webp"
      },
      {
        "level": "expert",
        "name": "Экспертная проницательность",
        "effect": "Прирост опыта героя +40%.",
        "icon": "General/Insight/Expert_Insight.webp"
      }
    ],
    "subskills": [
      {
        "id": "understandingtheephemeral",
        "ru": "Понимание эфемерного",
        "en": "Understanding the Ephemeral",
        "level": "advanced",
        "effect": "Герой и его войска наносят на 50% больше урона призванным существам.",
        "icon": "General/Insight/Understanding_the_Ephemeral.webp",
        "doubledBy": null
      },
      {
        "id": "civicinnovation",
        "ru": "Гражданские инновации",
        "en": "Civic Innovation",
        "level": "advanced",
        "effect": "Герой приносит на 30% больше очков закона.",
        "icon": "General/Insight/Civic_Innovation.webp",
        "doubledBy": "leadership"
      },
      {
        "id": "sagacity",
        "ru": "Прозорливость",
        "en": "Sagacity",
        "level": "advanced",
        "effect": "Герой видит намерения нейтральных армий на расстоянии до 300% своего радиуса обзора.",
        "icon": "General/Insight/Sagacity.webp",
        "doubledBy": null
      },
      {
        "id": "scholarofmagic",
        "ru": "Учёный маг",
        "en": "Scholar of Magic",
        "level": "expert",
        "effect": "При встрече на карте герои обмениваются заклинаниями в пределах возможностей каждого.",
        "icon": "General/Insight/Scholar_of_Magic.webp",
        "doubledBy": null
      },
      {
        "id": "endlesscharisma",
        "ru": "Бесконечная харизма",
        "en": "Endless Charisma",
        "level": "expert",
        "effect": "Герой получает +1 к атаке, защите, силе магии и знаниям.",
        "icon": "General/Insight/Endless_Charisma.webp",
        "doubledBy": "tactics"
      },
      {
        "id": "perception",
        "ru": "Видение",
        "en": "Perception",
        "level": "expert",
        "effect": "В бою можно посмотреть подробные сведения о вражеском герое.",
        "icon": "General/Insight/Perception.webp",
        "doubledBy": null
      }
    ]
  },
  {
    "id": "economy",
    "ru": "Экономика",
    "en": "Economy",
    "category": "general",
    "access": "all",
    "summary": "Ежедневный доход в золоте",
    "levels": [
      {
        "level": "basic",
        "name": "Основы экономики",
        "effect": "Доход в день +500 золота.",
        "icon": "General/Economy/Basic_Economy.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутая экономика",
        "effect": "Доход в день +750 золота.",
        "icon": "General/Economy/Advanced_Economy.webp"
      },
      {
        "level": "expert",
        "name": "Экспертная экономика",
        "effect": "Доход в день +1000 золота.",
        "icon": "General/Economy/Expert_Economy.webp"
      }
    ],
    "subskills": [
      {
        "id": "taxcollector",
        "ru": "Сборщик податей",
        "en": "Tax Collector",
        "level": "advanced",
        "effect": "Дополнительный доход +250 золота в день.",
        "icon": "General/Economy/Tax_Collector.webp",
        "doubledBy": "logistics"
      },
      {
        "id": "smuggler",
        "ru": "Контрабандист",
        "en": "Smuggler",
        "level": "advanced",
        "effect": "Раз в день герой даёт 1 единицу кристаллов, драгоценных камней или ртути. Вид ресурса определяет фракция.",
        "icon": "General/Economy/Smuggler.webp",
        "doubledBy": null
      },
      {
        "id": "masterbuilder",
        "ru": "Бригадир",
        "en": "Master Builder",
        "level": "advanced",
        "effect": "Каждый день герой даёт по 1 единице дерева и руды.",
        "icon": "General/Economy/Master_Builder.webp",
        "doubledBy": null
      },
      {
        "id": "experimenter",
        "ru": "Экспериментатор",
        "en": "Experimenter",
        "level": "expert",
        "effect": "Дополнительный доход +5 единиц алхимической пыли в день.",
        "icon": "General/Economy/Experimenter.webp",
        "doubledBy": "insight"
      },
      {
        "id": "merchant",
        "ru": "Торговец",
        "en": "Merchant",
        "level": "expert",
        "effect": "При расчёте обменного курса герой считается ещё одним рынком.",
        "icon": "General/Economy/Merchant.webp",
        "doubledBy": null
      },
      {
        "id": "antiquarian",
        "ru": "Антикварий",
        "en": "Antiquarian",
        "level": "expert",
        "effect": "Герой получает за проданные артефакты на 25% больше золота и платит за покупку на 25% меньше.",
        "icon": "General/Economy/Antiquarian.webp",
        "doubledBy": null
      }
    ]
  },
  {
    "id": "firstaid",
    "ru": "Первая помощь",
    "en": "First Aid",
    "category": "general",
    "access": "all",
    "summary": "Возвращение павших существ после победы",
    "levels": [
      {
        "level": "basic",
        "name": "Основы первой помощи",
        "effect": "После победы каждый уцелевший отряд возвращает в строй 20% существ, погибших в этом бою.",
        "icon": "General/First_Aid/Basic_First_Aid.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутая первая помощь",
        "effect": "После победы каждый уцелевший отряд возвращает в строй 30% существ, погибших в этом бою.",
        "icon": "General/First_Aid/Advanced_First_Aid.webp"
      },
      {
        "level": "expert",
        "name": "Экспертная первая помощь",
        "effect": "После победы каждый уцелевший отряд возвращает в строй 40% существ, погибших в этом бою.",
        "icon": "General/First_Aid/Expert_First_Aid.webp"
      }
    ],
    "subskills": [
      {
        "id": "returntoservice",
        "ru": "Возврат в строй",
        "en": "Return to Service",
        "level": "advanced",
        "effect": "После боя оживает ещё 10% павших существ.",
        "icon": "General/First_Aid/Return_to_Service.webp",
        "doubledBy": "recruitment"
      },
      {
        "id": "healthydecoctions",
        "ru": "Полезные отвары",
        "en": "Healthy Decoctions",
        "level": "advanced",
        "effect": "Здоровье ваших существ +2.",
        "icon": "General/First_Aid/Healthy_Decoctions.webp",
        "doubledBy": null
      },
      {
        "id": "antidotes",
        "ru": "Противоядия",
        "en": "Antidotes",
        "level": "advanced",
        "effect": "Новая способность очищает выбранный свой отряд от всех отрицательных эффектов.",
        "icon": "General/First_Aid/Antidotes.webp",
        "doubledBy": null
      },
      {
        "id": "thrillofbattle",
        "ru": "Упоение битвой",
        "en": "Thrill of Battle",
        "level": "expert",
        "effect": "Уничтожив вражеский отряд, отряд героя полностью исцеляется. Погибшие не воскресают.",
        "icon": "General/First_Aid/Thrill_of_Battle.webp",
        "doubledBy": null
      },
      {
        "id": "adrenaline",
        "ru": "Адреналин",
        "en": "Adrenaline",
        "level": "expert",
        "effect": "Пережив удар, ваш отряд до конца следующего раунда наносит на 10% больше урона и получает на 10% меньше.",
        "icon": "General/First_Aid/Adrenaline.webp",
        "doubledBy": null
      },
      {
        "id": "ammonia",
        "ru": "Нашатырь",
        "en": "Ammonia",
        "level": "expert",
        "effect": "Раз за бой можно восстановить уничтоженный отряд, вернув часть его исходной численности.",
        "icon": "General/First_Aid/Ammonia.webp",
        "doubledBy": null
      }
    ]
  },
  {
    "id": "righteousness",
    "ru": "Праведность",
    "en": "Righteousness",
    "category": "faction",
    "access": "temple",
    "summary": "Молитвы и дары для отрядов",
    "levels": [
      {
        "level": "basic",
        "name": "Основы праведности",
        "effect": "Герой читает одну обычную молитву за раз. В начале своего хода союзный отряд получает дар, который сохраняется до срабатывания.",
        "icon": "Faction/Righteousness/Basic_Righteousness.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутая праведность",
        "effect": "Герой читает одну продвинутую молитву за раз. В начале своего хода союзный отряд получает дар, который сохраняется до срабатывания.",
        "icon": "Faction/Righteousness/Advanced_Righteousness.webp"
      },
      {
        "level": "expert",
        "name": "Экспертная праведность",
        "effect": "Герой читает одну экспертную молитву за раз. В начале своего хода союзный отряд получает дар, который сохраняется до срабатывания.",
        "icon": "Faction/Righteousness/Expert_Righteousness.webp"
      }
    ],
    "subskills": [
      {
        "id": "fieldsofserenity",
        "ru": "Поля безмятежности",
        "en": "Fields of Serenity",
        "level": "advanced",
        "effect": "На родной земле войска Храма наносят на 10% больше урона и получают на 10% меньше.",
        "icon": "Faction/Righteousness/Fields_of_Serenity.webp",
        "doubledBy": null
      },
      {
        "id": "secretofmana",
        "ru": "Таинство маны",
        "en": "Secret of Mana",
        "level": "advanced",
        "effect": "После активации молитвы до конца раунда каждый отряд с даром даёт герою 1 временную ману в начале своего хода.",
        "icon": "Faction/Righteousness/Secret_of_Mana.webp",
        "doubledBy": null
      },
      {
        "id": "piety",
        "ru": "Набожность",
        "en": "Piety",
        "level": "advanced",
        "effect": "Прирост опыта героя +10%.",
        "icon": "Faction/Righteousness/Piety.webp",
        "doubledBy": null
      },
      {
        "id": "requiem",
        "ru": "Панихида",
        "en": "Requiem",
        "level": "expert",
        "effect": "Гибель любого отряда повышает все характеристики героя на 1 до конца раунда.",
        "icon": "Faction/Righteousness/Requiem.webp",
        "doubledBy": null
      },
      {
        "id": "careforothers",
        "ru": "Забота о ближнем",
        "en": "Care for Others",
        "level": "expert",
        "effect": "При активации молитвы отряд, который сейчас ходит, сразу получает её дар.",
        "icon": "Faction/Righteousness/Care_for_Others.webp",
        "doubledBy": null
      },
      {
        "id": "contemplation",
        "ru": "Созерцание",
        "en": "Contemplation",
        "level": "expert",
        "effect": "Герой может молиться без затрат концентрации.",
        "icon": "Faction/Righteousness/Contemplation.webp",
        "doubledBy": null
      }
    ],
    "actions": [
      {
        "ru": "Песнь ярости",
        "en": "Song of Wrath",
        "energy": 1,
        "text": "Пока читается молитва, дружественный отряд в начале своего хода получает дар ярости: его следующая атака наносит больше урона — 8 и ещё 4/8/12 за каждые 2 уровня героя."
      },
      {
        "ru": "Прошение исцеления",
        "en": "Plea for Healing",
        "energy": 1,
        "text": "Пока читается молитва, дружественный отряд в начале своего хода получает дар исцеления: при следующем получении урона он восстанавливает 12 и ещё 6/12/18 здоровья за каждые 4 уровня героя, но не больше полученного урона, и воскрешает павших существ."
      },
      {
        "ru": "Гимн могуществу",
        "en": "Hymn of Power",
        "energy": 1,
        "text": "Пока читается молитва, дружественный отряд в начале своего хода получает дар могущества: при следующем использовании способности положительные эффекты на нём продлеваются на 1 раунд и ещё на 1 за каждые 10/8/6 уровней героя."
      }
    ]
  },
  {
    "id": "necromancy",
    "ru": "Некромантия",
    "en": "Necromancy",
    "category": "faction",
    "access": "necropolis",
    "summary": "Обращение части побеждённой армии в нежить",
    "levels": [
      {
        "level": "basic",
        "name": "Основы некромантии",
        "effect": "После победы 10% сильнейшего вражеского отряда становятся вашей нежитью того же ранга. Расходуется некротическая энергия. Лимит — 3000, пополнение еженедельно.",
        "icon": "Faction/Necromancy/Basic_Necromancy.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутая некромантия",
        "effect": "После победы 15% сильнейшего вражеского отряда становятся вашей нежитью того же ранга. Расходуется некротическая энергия. Лимит — 4000, пополнение еженедельно.",
        "icon": "Faction/Necromancy/Advanced_Necromancy.webp"
      },
      {
        "level": "expert",
        "name": "Экспертная некромантия",
        "effect": "После победы 20% сильнейшего вражеского отряда становятся вашей нежитью того же ранга. Расходуется некротическая энергия. Лимит — 5000, пополнение еженедельно.",
        "icon": "Faction/Necromancy/Expert_Necromancy.webp"
      }
    ],
    "subskills": [
      {
        "id": "gravesoil",
        "ru": "Мёртвая земля",
        "en": "Gravesoil",
        "level": "advanced",
        "effect": "На родной земле войска Некрополя наносят на 10% больше урона и получают на 10% меньше.",
        "icon": "Faction/Necromancy/Gravesoil.webp",
        "doubledBy": null
      },
      {
        "id": "soulharvest",
        "ru": "Жатва душ",
        "en": "Soul Harvest",
        "level": "advanced",
        "effect": "Каждая победа возвращает герою 4 маны.",
        "icon": "Faction/Necromancy/Soul_Harvest.webp",
        "doubledBy": null
      },
      {
        "id": "deathherald",
        "ru": "Вестник смерти",
        "en": "Death Herald",
        "level": "advanced",
        "effect": "Предел запаса некротической энергии +1000.",
        "icon": "Faction/Necromancy/Death_Herald.webp",
        "doubledBy": null
      },
      {
        "id": "soulreaper",
        "ru": "Мрачный жнец",
        "en": "Soul Reaper",
        "level": "expert",
        "effect": "Боевой дух и удача вражеских отрядов снижаются на 1.",
        "icon": "Faction/Necromancy/Soul_Reaper.webp",
        "doubledBy": null
      },
      {
        "id": "eternalservice",
        "ru": "Вечная служба",
        "en": "Eternal Service",
        "level": "expert",
        "effect": "Новая способность лечит выбранный отряд вашей нежити и может вернуть погибших существ.",
        "icon": "Faction/Necromancy/Eternal_Service.webp",
        "doubledBy": null
      },
      {
        "id": "fieldsofthedead",
        "ru": "Поля мёртвых",
        "en": "Fields of the Dead",
        "level": "expert",
        "effect": "Объём пополнения некротической энергии растёт на 50%.",
        "icon": "Faction/Necromancy/Fields_of_the_Dead.webp",
        "doubledBy": null
      }
    ]
  },
  {
    "id": "murmuring",
    "ru": "Шёпот стихий",
    "en": "Murmuring",
    "category": "faction",
    "access": "grove",
    "summary": "Заряды концентрации в начале сражения",
    "levels": [
      {
        "level": "basic",
        "name": "Основы шёпота стихий",
        "effect": "В начале боя вы получаете 1 заряд концентрации.",
        "icon": "Faction/Murmuring/Basic_Murmuring.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутый шёпот стихий",
        "effect": "В начале боя вы получаете 2 заряда концентрации.",
        "icon": "Faction/Murmuring/Advanced_Murmuring.webp"
      },
      {
        "level": "expert",
        "name": "Экспертный шёпот стихий",
        "effect": "В начале боя вы получаете 3 заряда концентрации.",
        "icon": "Faction/Murmuring/Expert_Murmuring.webp"
      }
    ],
    "subskills": [
      {
        "id": "myceliumgrounds",
        "ru": "Поля мицелия",
        "en": "Mycelium Grounds",
        "level": "advanced",
        "effect": "На родной земле войска Рощи наносят на 10% больше урона и получают на 10% меньше.",
        "icon": "Faction/Murmuring/Mycelium_Grounds.webp",
        "doubledBy": null
      },
      {
        "id": "lifeessence",
        "ru": "Эссенция жизни",
        "en": "Life Essence",
        "level": "advanced",
        "effect": "Максимум зарядов концентрации +1.",
        "icon": "Faction/Murmuring/Life_Essence.webp",
        "doubledBy": null
      },
      {
        "id": "childofthewoods",
        "ru": "Дитя лесов",
        "en": "Child of the Woods",
        "level": "advanced",
        "effect": "Верхний предел маны героя +20.",
        "icon": "Faction/Murmuring/Child_of_the_Woods.webp",
        "doubledBy": null
      },
      {
        "id": "justonemoretime",
        "ru": "Ещё разок",
        "en": "Just One More Time",
        "level": "expert",
        "effect": "Каждый заряд концентрации, потраченный героем или его армией, ускоряет восстановление всех заклинаний героя на 1 раунд.",
        "icon": "Faction/Murmuring/Just_One_More_Time.webp",
        "doubledBy": null
      },
      {
        "id": "burstofenergy",
        "ru": "Прилив сил",
        "en": "Burst of Energy",
        "level": "expert",
        "effect": "За каждый заряд концентрации, потраченный героем или его армией, урон удара героя растёт на 5% за уровень героя до конца раунда.",
        "icon": "Faction/Murmuring/Burst_of_Energy.webp",
        "doubledBy": null
      },
      {
        "id": "strongconnection",
        "ru": "Крепкая связь",
        "en": "Strong Connection",
        "level": "expert",
        "effect": "До конца раунда все характеристики героя растут на 2 за каждый заряд концентрации, который расходует герой или его армия.",
        "icon": "Faction/Murmuring/Strong_Connection.webp",
        "doubledBy": null
      }
    ]
  },
  {
    "id": "summonswarm",
    "ru": "Призыв роя",
    "en": "Summon Swarm",
    "category": "faction",
    "access": "hive",
    "summary": "Призыв огненных личинок",
    "levels": [
      {
        "level": "basic",
        "name": "Основы призыва роя",
        "effect": "Раз за раунд герой может создать кладку. В начале следующего раунда из неё появляются огненные личинки с 8% суммарного здоровья своих порождений Роя. Сила способностей зависит от уровня героя.",
        "icon": "Faction/Summon_Swarm/Basic_Summon_Swarm.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутый призыв роя",
        "effect": "Раз за раунд герой может создать кладку. В начале следующего раунда из неё появляются огненные личинки с 12% суммарного здоровья своих порождений Роя. Сила способностей зависит от уровня героя.",
        "icon": "Faction/Summon_Swarm/Advanced_Summon_Swarm.webp"
      },
      {
        "level": "expert",
        "name": "Экспертный призыв роя",
        "effect": "Раз за раунд герой может создать кладку. В начале следующего раунда из неё появляются огненные личинки с 16% суммарного здоровья своих порождений Роя. Сила способностей зависит от уровня героя.",
        "icon": "Faction/Summon_Swarm/Expert_Summon_Swarm.webp"
      }
    ],
    "subskills": [
      {
        "id": "warmthofthenest",
        "ru": "Тепло гнезда",
        "en": "Warmth of the Nest",
        "level": "advanced",
        "effect": "На родной земле войска Роя наносят на 10% больше урона и получают на 10% меньше.",
        "icon": "Faction/Summon_Swarm/Warmth_of_the_Nest.webp",
        "doubledBy": null
      },
      {
        "id": "thychildren",
        "ru": "Дети твои",
        "en": "Thy Children",
        "level": "advanced",
        "effect": "За каждый уровень героя появляется ещё 1 огненная личинка.",
        "icon": "Faction/Summon_Swarm/Thy_Children.webp",
        "doubledBy": null
      },
      {
        "id": "hivepower",
        "ru": "Сила роя",
        "en": "Hive Power",
        "level": "advanced",
        "effect": "Цена «Раннего вылупления» снижается на 1.",
        "icon": "Faction/Summon_Swarm/Hive_Power.webp",
        "doubledBy": null
      },
      {
        "id": "ravage",
        "ru": "Опустошители",
        "en": "Ravage",
        "level": "expert",
        "effect": "Урон огненных личинок +1.",
        "icon": "Faction/Summon_Swarm/Ravage.webp",
        "doubledBy": null
      },
      {
        "id": "hardenedshells",
        "ru": "Твёрдая скорлупа",
        "en": "Hardened Shells",
        "level": "expert",
        "effect": "Кладка выдерживает ещё 1 попадание.",
        "icon": "Faction/Summon_Swarm/Hardened_Shells.webp",
        "doubledBy": null
      },
      {
        "id": "hiveflame",
        "ru": "Пламя роя",
        "en": "Hive Flame",
        "level": "expert",
        "effect": "Призванные личинки остаются в бою на один раунд дольше.",
        "icon": "Faction/Summon_Swarm/Hive_Flame.webp",
        "doubledBy": null
      }
    ],
    "actions": [
      {
        "ru": "Раннее вылупление",
        "en": "Premature Emergence",
        "energy": 2,
        "text": "Выбранная кладка вылупляется сразу: появляется отряд огненных личинок."
      }
    ]
  },
  {
    "id": "abyssalcommunion",
    "ru": "Причастие к Бездне",
    "en": "Abyssal Communion",
    "category": "faction",
    "access": "schism",
    "summary": "Временное усиление армии за счёт Причастия",
    "levels": [
      {
        "level": "basic",
        "name": "Основы Причастия к Бездне",
        "effect": "Победа даёт +1 к Причастию до предела 3. Утром Причастие уменьшается вдвое. Каждый уровень добавляет 2,5% временных существ до конца боя.",
        "icon": "Faction/Abyssal_Communion/Basic_Abyssal_Communion.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутое Причастие к Бездне",
        "effect": "Победа даёт +1 к Причастию до предела 4. Утром Причастие уменьшается вдвое. Каждый уровень добавляет 2,5% временных существ до конца боя.",
        "icon": "Faction/Abyssal_Communion/Advanced_Abyssal_Communion.webp"
      },
      {
        "level": "expert",
        "name": "Экспертное Причастие к Бездне",
        "effect": "Победа даёт +1 к Причастию до предела 5. Утром Причастие уменьшается вдвое. Каждый уровень добавляет 2,5% временных существ до конца боя.",
        "icon": "Faction/Abyssal_Communion/Expert_Abyssal_Communion.webp"
      }
    ],
    "subskills": [
      {
        "id": "ourtruehome",
        "ru": "Наш настоящий дом",
        "en": "Our True Home",
        "level": "advanced",
        "effect": "На родной земле войска Раскола наносят на 10% больше урона и получают на 10% меньше.",
        "icon": "Faction/Abyssal_Communion/Our_True_Home.webp",
        "doubledBy": null
      },
      {
        "id": "comprehensibledepths",
        "ru": "Постижимые пучины",
        "en": "Comprehensible Depths",
        "level": "advanced",
        "effect": "Предел Причастия героя +1.",
        "icon": "Faction/Abyssal_Communion/Comprehensible_Depths.webp",
        "doubledBy": null
      },
      {
        "id": "callofthevoid",
        "ru": "Зов пустоты",
        "en": "Call of the Void",
        "level": "advanced",
        "effect": "Утром, до снижения Причастия, герой восстанавливает по 2 маны за его уровень.",
        "icon": "Faction/Abyssal_Communion/Call_of_the_Void.webp",
        "doubledBy": null
      },
      {
        "id": "blackice",
        "ru": "Чернолёд",
        "en": "Black Ice",
        "level": "expert",
        "effect": "Враг тратит на заклинание ещё 1 ману за каждый уровень Причастия вашего героя.",
        "icon": "Faction/Abyssal_Communion/Black_Ice.webp",
        "doubledBy": null
      },
      {
        "id": "abyssopelagial",
        "ru": "Глубины Бездны",
        "en": "Abyssopelagial",
        "level": "expert",
        "effect": "За победу герой получает ещё 1 уровень Причастия.",
        "icon": "Faction/Abyssal_Communion/Abyssopelagial.webp",
        "doubledBy": null
      },
      {
        "id": "celestialabyss",
        "ru": "Звёздная Бездна",
        "en": "Celestial Abyss",
        "level": "expert",
        "effect": "Каждый уровень Причастия добавляет ещё 0,5% временных существ до конца боя.",
        "icon": "Faction/Abyssal_Communion/Celestial_Abyss.webp",
        "doubledBy": null
      }
    ]
  },
  {
    "id": "triumviratesstrength",
    "ru": "Сила Триумвирата",
    "en": "Triumvirate's Strength",
    "category": "faction",
    "access": "dungeon",
    "summary": "Выбор боевой стойки в каждом раунде",
    "levels": [
      {
        "level": "basic",
        "name": "Основы силы Триумвирата",
        "effect": "Раз за раунд герой выбирает одну из трёх стоек и повышает связанную с ней характеристику на 2.",
        "icon": "Faction/Triumvirates_Strength/Basic_Triumvirates_Strength.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутая сила Триумвирата",
        "effect": "Раз за раунд герой выбирает одну из трёх стоек и повышает связанную с ней характеристику на 4.",
        "icon": "Faction/Triumvirates_Strength/Advanced_Triumvirates_Strength.webp"
      },
      {
        "level": "expert",
        "name": "Экспертная сила Триумвирата",
        "effect": "Раз за раунд герой выбирает одну из трёх стоек и повышает связанную с ней характеристику на 6.",
        "icon": "Faction/Triumvirates_Strength/Expert_Triumvirates_Strength.webp"
      }
    ],
    "subskills": [
      {
        "id": "undergroundpassages",
        "ru": "Подземные пути",
        "en": "Underground Passages",
        "level": "advanced",
        "effect": "На родной земле войска Подземелья наносят на 10% больше урона и получают на 10% меньше.",
        "icon": "Faction/Triumvirates_Strength/Underground_Passages.webp",
        "doubledBy": null
      },
      {
        "id": "alvarianexpertise",
        "ru": "Альварский опыт",
        "en": "Alvarian Expertise",
        "level": "advanced",
        "effect": "Пока стойка активна, у вражеского героя частично снижается соответствующая характеристика.",
        "icon": "Faction/Triumvirates_Strength/Alvarian_Expertise.webp",
        "doubledBy": null
      },
      {
        "id": "undergroundmanapools",
        "ru": "Подземные источники маны",
        "en": "Underground Mana Pools",
        "level": "advanced",
        "effect": "При смене или выборе стойки герой получает 3 единицы временной маны.",
        "icon": "Faction/Triumvirates_Strength/Underground_Mana_Pools.webp",
        "doubledBy": null
      },
      {
        "id": "jackofalltrades",
        "ru": "Мастер на все руки",
        "en": "Jack of All Trades",
        "level": "expert",
        "effect": "Выбор стойки повышает связанную с ней характеристику героя на 5% до конца сражения.",
        "icon": "Faction/Triumvirates_Strength/Jack_of_All_Trades.webp",
        "doubledBy": null
      },
      {
        "id": "flow",
        "ru": "Состояние потока",
        "en": "Flow",
        "level": "expert",
        "effect": "Каждый выбор стойки приносит 1 заряд концентрации.",
        "icon": "Faction/Triumvirates_Strength/Flow.webp",
        "doubledBy": null
      },
      {
        "id": "opportunists",
        "ru": "Оппортунисты",
        "en": "Opportunists",
        "level": "expert",
        "effect": "Инициатива ваших отрядов +1.",
        "icon": "Faction/Triumvirates_Strength/Opportunists.webp",
        "doubledBy": null
      }
    ],
    "actions": [
      {
        "ru": "Стойка дракона",
        "en": "Dragon Stance",
        "energy": null,
        "text": "Сила магии героя +2/4/6, пока стойка активна."
      },
      {
        "ru": "Стойка эльфа",
        "en": "Dark Elf Stance",
        "energy": null,
        "text": "Защита героя +2/4/6, пока стойка активна."
      },
      {
        "ru": "Стойка минотавра",
        "en": "Minotaur Stance",
        "energy": null,
        "text": "Атака героя +2/4/6, пока стойка активна."
      }
    ]
  }
]
