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
        "effect": "Дружественные существа наносят {good:+10%} урона обычными атаками.",
        "icon": "Might/Offense/Basic_Offense.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутое нападение",
        "effect": "Дружественные существа наносят {good:+15%} урона обычными атаками.",
        "icon": "Might/Offense/Advanced_Offense.webp"
      },
      {
        "level": "expert",
        "name": "Экспертное нападение",
        "effect": "Дружественные существа наносят {good:+20%} урона обычными атаками.",
        "icon": "Might/Offense/Expert_Offense.webp"
      }
    ],
    "subskills": [
      {
        "id": "archery",
        "ru": "Стрельба",
        "en": "Archery",
        "level": "advanced",
        "effect": "Дружественные существа наносят {good:+15%} урона выстрелами и атаками на расстоянии.",
        "icon": "Might/Offense/Archery.webp",
        "doubledBy": null
      },
      {
        "id": "battlemarch",
        "ru": "Боевой марш",
        "en": "Battle March",
        "level": "advanced",
        "effect": "При атаке дружественные существа генерируют дополнительные очки концентрации: {good:+1}. Бонус {good:удваивается}, если герой владеет «Удачей».",
        "icon": "Might/Offense/Battle_March.webp",
        "doubledBy": "luck"
      },
      {
        "id": "battlefrenzy",
        "ru": "Боевой раж",
        "en": "Battle Frenzy",
        "level": "advanced",
        "effect": "Дружественные существа получают {good:+1} к атаке за каждую единицу боевого духа.",
        "icon": "Might/Offense/Battle_Frenzy.webp",
        "doubledBy": null
      },
      {
        "id": "shadowblades",
        "ru": "Теневые клинки",
        "en": "Shadow Blades",
        "level": "expert",
        "effect": "Дружественные существа наносят {good:+1} урона.",
        "icon": "Might/Offense/Shadow_Blades.webp",
        "doubledBy": null
      },
      {
        "id": "realitywardens",
        "ru": "Защитники реальности",
        "en": "Reality Wardens",
        "level": "expert",
        "effect": "{good:–10%} к силе магии героя противника. Бонус {good:удваивается}, если герой владеет «Магией ночи».",
        "icon": "Might/Offense/Reality_Wardens.webp",
        "doubledBy": "nightshademagic"
      },
      {
        "id": "unstoppableforce",
        "ru": "Неостановимая сила",
        "en": "Unstoppable Force",
        "level": "expert",
        "effect": "{good:–10%} к защите существ противника.",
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
        "effect": "Дружественные существа получают {good:–10%} урона от обычных атак.",
        "icon": "Might/Defense/Basic_Defense.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутая оборона",
        "effect": "Дружественные существа получают {good:–15%} урона от обычных атак.",
        "icon": "Might/Defense/Advanced_Defense.webp"
      },
      {
        "level": "expert",
        "name": "Экспертная оборона",
        "effect": "Дружественные существа получают {good:–20%} урона от обычных атак.",
        "icon": "Might/Defense/Expert_Defense.webp"
      }
    ],
    "subskills": [
      {
        "id": "cover",
        "ru": "Укрытие",
        "en": "Cover",
        "level": "advanced",
        "effect": "Дружественные существа получают {good:–20%} урона от выстрелов и атак на расстоянии.",
        "icon": "Might/Defense/Cover.webp",
        "doubledBy": null
      },
      {
        "id": "hymntothemartyrs",
        "ru": "Гимн мученикам",
        "en": "Hymn to the Martyrs",
        "level": "advanced",
        "effect": "При получении урона дружественные существа генерируют дополнительные очки концентрации: {good:+1}. Бонус {good:удваивается}, если герой владеет «Вербовкой».",
        "icon": "Might/Defense/Hymn_to_the_Martyrs.webp",
        "doubledBy": "recruitment"
      },
      {
        "id": "asluckwouldhaveit",
        "ru": "Волею судеб",
        "en": "As Luck Would Have It",
        "level": "advanced",
        "effect": "Дружественные существа получают {good:+1} к защите за каждую единицу удачи.",
        "icon": "Might/Defense/As_Luck_Would_Have_It.webp",
        "doubledBy": null
      },
      {
        "id": "shieldsandshells",
        "ru": "Щиты и панцири",
        "en": "Shields and Shells",
        "level": "expert",
        "effect": "Существа противника наносят {good:–1} урона.",
        "icon": "Might/Defense/Shields_and_Shells.webp",
        "doubledBy": null
      },
      {
        "id": "wizardcontract",
        "ru": "Договор с волшебниками",
        "en": "Wizard Contract",
        "level": "expert",
        "effect": "Дружественные существа получают {good:–10%} магического урона. Бонус {good:удваивается}, если герой владеет «Дипломатией».",
        "icon": "Might/Defense/Wizard_Contract.webp",
        "doubledBy": "diplomacy"
      },
      {
        "id": "firmness",
        "ru": "Непоколебимость",
        "en": "Firmness",
        "level": "expert",
        "effect": "{good:–10%} к атаке существ противника.",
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
        "effect": "Герой получает {good:+1} к боевому духу.",
        "icon": "Might/Leadership/Basic_Leadership.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутое лидерство",
        "effect": "Герой получает {good:+2} к боевому духу.",
        "icon": "Might/Leadership/Advanced_Leadership.webp"
      },
      {
        "level": "expert",
        "name": "Экспертное лидерство",
        "effect": "Герой получает {good:+3} к боевому духу.",
        "icon": "Might/Leadership/Expert_Leadership.webp"
      }
    ],
    "subskills": [
      {
        "id": "resolve",
        "ru": "Решимость",
        "en": "Resolve",
        "level": "advanced",
        "effect": "Дружественные существа получают {good:+1%} к шансу сделать дополнительный ход за каждую единицу боевого духа. Бонус {good:удваивается}, если герой владеет «Боевым порядком».",
        "icon": "Might/Leadership/Resolve.webp",
        "doubledBy": "battlecraft"
      },
      {
        "id": "wherethesunneversets",
        "ru": "Где не садится солнце",
        "en": "Where the Sun Never Sets",
        "level": "advanced",
        "effect": "Атака, защита, сила магии и радиус обзора героя повышаются на {good:2}, пока он на территории не под вашим контролем. Бонус {good:удваивается}, если герой владеет «Магией дня».",
        "icon": "Might/Leadership/Where_the_Sun_Never_Sets.webp",
        "doubledBy": "daylightmagic"
      },
      {
        "id": "herooflegends",
        "ru": "Легендарный герой",
        "en": "Hero of Legends",
        "level": "advanced",
        "effect": "В бою боевой дух существ противника снижается на {good:-1}.",
        "icon": "Might/Leadership/Hero_of_Legends.webp",
        "doubledBy": null
      },
      {
        "id": "inspiringstrike",
        "ru": "Вдохновляющий удар",
        "en": "Inspiring Strike",
        "level": "expert",
        "effect": "Герой получает шанс сбросить время восстановления удара героя при его использовании: {good:5%} за каждую его единицу боевого духа.",
        "icon": "Might/Leadership/Inspiring_Strike.webp",
        "doubledBy": null
      },
      {
        "id": "march",
        "ru": "Шагом марш!",
        "en": "March!",
        "level": "expert",
        "effect": "Дружественные существа получают {good:+1} к инициативе.",
        "icon": "Might/Leadership/March.webp",
        "doubledBy": null
      },
      {
        "id": "enthusiasm",
        "ru": "Воодушевление",
        "en": "Enthusiasm",
        "level": "expert",
        "effect": "Каждый раз, когда срабатывает высокий боевой дух дружественного отряда, все дружественные существа получают {good:+1} к боевому духу до конца следующего раунда.",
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
        "effect": "Герой получает {good:+1} к удаче.",
        "icon": "Might/Luck/Basic_Luck.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутая удача",
        "effect": "Герой получает {good:+2} к удаче.",
        "icon": "Might/Luck/Advanced_Luck.webp"
      },
      {
        "level": "expert",
        "name": "Экспертная удача",
        "effect": "Герой получает {good:+3} к удаче.",
        "icon": "Might/Luck/Expert_Luck.webp"
      }
    ],
    "subskills": [
      {
        "id": "beastlyconfidence",
        "ru": "Животная уверенность",
        "en": "Beastly Confidence",
        "level": "advanced",
        "effect": "Дружественные существа получают {good:+1%} к шансу нанести удачный удар за каждую единицу удачи. Бонус {good:удваивается}, если герой владеет «Первородной магией».",
        "icon": "Might/Luck/Beastly_Confidence.webp",
        "doubledBy": "primalmagic"
      },
      {
        "id": "alwaysheads",
        "ru": "Всегда аверс",
        "en": "Always Heads",
        "level": "advanced",
        "effect": "Герой находит {good:+10%} золота и ресурсов на карте приключений. Бонус {good:удваивается}, если герой владеет «Экономикой».",
        "icon": "Might/Luck/Always_Heads.webp",
        "doubledBy": "economy"
      },
      {
        "id": "meareaschosen",
        "ru": "Избранник Меарии",
        "en": "Mearea's Chosen",
        "level": "advanced",
        "effect": "В бою удача существ противника снижается на {good:-1}.",
        "icon": "Might/Luck/Meareas_Chosen.webp",
        "doubledBy": null
      },
      {
        "id": "luckyhit",
        "ru": "Безупречный удар",
        "en": "Lucky Hit",
        "level": "expert",
        "effect": "Если дружественное существо наносит удачный удар, существа противника не контратакуют.",
        "icon": "Might/Luck/Lucky_Hit.webp",
        "doubledBy": null
      },
      {
        "id": "lightningstrikestwice",
        "ru": "Молния попадает дважды",
        "en": "Lightning Strikes Twice",
        "level": "expert",
        "effect": "Заклинания могут наносить удачный удар, нанося {good:200%} от базового урона. Шанс срабатывания эффекта: {good:+5%} за каждую единицу удачи.",
        "icon": "Might/Luck/Lightning_Strikes_Twice.webp",
        "doubledBy": null
      },
      {
        "id": "luckyday",
        "ru": "Счастливый день",
        "en": "Lucky Day",
        "level": "expert",
        "effect": "Каждый раз, когда дружественный отряд наносит удачный удар, все дружественные существа получают {good:+1} к удаче до конца следующего раунда.",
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
        "effect": "Дружественные существа получают {good:–15%} магического урона.",
        "icon": "Might/Resistance/Basic_Resistance.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутое сопротивление",
        "effect": "Дружественные существа получают {good:–25%} магического урона.",
        "icon": "Might/Resistance/Advanced_Resistance.webp"
      },
      {
        "level": "expert",
        "name": "Экспертное сопротивление",
        "effect": "Дружественные существа получают {good:–35%} магического урона.",
        "icon": "Might/Resistance/Expert_Resistance.webp"
      }
    ],
    "subskills": [
      {
        "id": "obstruction",
        "ru": "Закупорка",
        "en": "Obstruction",
        "level": "advanced",
        "effect": "Заклинания противника стоят {good:+20%} маны. Если герой владеет навыками магических школ, стоимость заклинаний этих школ повышается ещё на {good:20%}.",
        "icon": "Might/Resistance/Obstruction.webp",
        "doubledBy": null
      },
      {
        "id": "protectivesorcery",
        "ru": "Защитное волшебство",
        "en": "Protective Sorcery",
        "level": "advanced",
        "effect": "Снижает урон, который дружественные существа получают от удара героя, на {good:20%}. Бонус {good:удваивается}, если герой владеет «Первой помощью».",
        "icon": "Might/Resistance/Protective_Sorcery.webp",
        "doubledBy": "firstaid"
      },
      {
        "id": "timeshift",
        "ru": "Сдвиг времени",
        "en": "Time Shift",
        "level": "advanced",
        "effect": "Повышает время восстановления всех заклинаний героя противника на несколько раундов: {good:1}.",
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
        "effect": "Отрицательные эффекты, наложенные на дружественных существ, длятся на несколько раундов меньше: {good:–2} (но не менее 1).",
        "icon": "Might/Resistance/Fast_Metabolism.webp",
        "doubledBy": null
      },
      {
        "id": "draining",
        "ru": "Иссушение",
        "en": "Draining",
        "level": "expert",
        "effect": "{good:–1} к уровню всех заклинаний противника, принадлежащих к школам магии.",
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
        "effect": "Увеличивает область расстановки в тактической фазе до {good:3} рядов. Если противник тоже владеет «Тактикой», его область уменьшается на {good:1} ряд.",
        "icon": "Might/Tactics/Basic_Tactics.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутая тактика",
        "effect": "Увеличивает область расстановки в тактической фазе до {good:4} рядов. Если противник тоже владеет «Тактикой», его область уменьшается на {good:2} ряда.",
        "icon": "Might/Tactics/Advanced_Tactics.webp"
      },
      {
        "level": "expert",
        "name": "Экспертная тактика",
        "effect": "Увеличивает область расстановки в тактической фазе до {good:5} рядов. Если противник тоже владеет «Тактикой», его область уменьшается на {good:3} ряда.",
        "icon": "Might/Tactics/Expert_Tactics.webp"
      }
    ],
    "subskills": [
      {
        "id": "oneforall",
        "ru": "Один за всех",
        "en": "One for All",
        "level": "advanced",
        "effect": "Дружественные существа получают {good:+1} к атаке за каждый соседний отряд противника. Бонус {good:удваивается}, если герой владеет «Нападением».",
        "icon": "Might/Tactics/One_for_All.webp",
        "doubledBy": "offense"
      },
      {
        "id": "easyprey",
        "ru": "Лёгкая добыча",
        "en": "Easy Prey",
        "level": "advanced",
        "effect": "Раз за раунд, когда отряд противника ожидает, дружественные существа получают {good:+2} к инициативе до конца раунда. Эффект не суммируется.",
        "icon": "Might/Tactics/Easy_Prey.webp",
        "doubledBy": null
      },
      {
        "id": "energizingmana",
        "ru": "Бодрящая мана",
        "en": "Energizing Mana",
        "level": "advanced",
        "effect": "Генерирует заряды концентрации каждый раз, когда противник использует заклинание: {good:+1}.",
        "icon": "Might/Tactics/Energizing_Mana.webp",
        "doubledBy": null
      },
      {
        "id": "allforone",
        "ru": "Все за одного",
        "en": "All for One",
        "level": "expert",
        "effect": "Дружественные существа получают {good:+1} к защите за каждый соседний отряд героя. Бонус {good:удваивается}, если герой владеет «Обороной».",
        "icon": "Might/Tactics/All_for_One.webp",
        "doubledBy": "defense"
      },
      {
        "id": "ripostemastery",
        "ru": "Мастерство ответного удара",
        "en": "Riposte Mastery",
        "level": "expert",
        "effect": "Каждый раз, когда дружественный отряд убивает отряд противника контратакой, его заряды контратак обновляются на этот раунд.",
        "icon": "Might/Tactics/Riposte_Mastery.webp",
        "doubledBy": null
      },
      {
        "id": "spellcastertactics",
        "ru": "Тактика заклинателей",
        "en": "Spellcaster Tactics",
        "level": "expert",
        "effect": "Каждый раз, когда дружественные существа или герой тратит в бою концентрацию, он получает {good:4} временной маны.",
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
        "effect": "Ожидая в бою, дружественные существа получают {good:+10%} к атаке до конца раунда, а пропуская ход — {good:+10%} к защите.",
        "icon": "Might/Battlecraft/Basic_Battlecraft.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутый боевой порядок",
        "effect": "Ожидая в бою, дружественные существа получают {good:+15%} к атаке до конца раунда, а пропуская ход — {good:+15%} к защите.",
        "icon": "Might/Battlecraft/Advanced_Battlecraft.webp"
      },
      {
        "level": "expert",
        "name": "Экспертный боевой порядок",
        "effect": "Ожидая в бою, дружественные существа получают {good:+20%} к атаке до конца раунда, а пропуская ход — {good:+20%} к защите.",
        "icon": "Might/Battlecraft/Expert_Battlecraft.webp"
      }
    ],
    "subskills": [
      {
        "id": "manacraft",
        "ru": "Магический порядок",
        "en": "Manacraft",
        "level": "advanced",
        "effect": "Максимальный запас маны героя повышается на {good:2} за каждую единицу его атаки и защиты. Бонус {good:удваивается}, если герой владеет «Вербовкой».",
        "icon": "Might/Battlecraft/Manacraft.webp",
        "doubledBy": "recruitment"
      },
      {
        "id": "fortifying",
        "ru": "Укрепление",
        "en": "Fortifying",
        "level": "advanced",
        "effect": "Пропуская ход в бою, дружественный отряд получает {good:+20%} к защите до конца раунда.",
        "icon": "Might/Battlecraft/Fortifying.webp",
        "doubledBy": null
      },
      {
        "id": "overwatch",
        "ru": "Наблюдение",
        "en": "Overwatch",
        "level": "advanced",
        "effect": "Ожидая в бою, дружественный отряд переходит в состояние наблюдения. В этом состоянии он атакует отряды противника, выходящие или улетающие с гекса в его радиусе ближнего боя.",
        "icon": "Might/Battlecraft/Overwatch.webp",
        "doubledBy": null
      },
      {
        "id": "battlefocus",
        "ru": "Боевая концентрация",
        "en": "Battle Focus",
        "level": "expert",
        "effect": "В начале каждого раунда, кроме первого, генерирует заряды концентрации: {good:+1}. Бонус {good:удваивается}, если герой владеет «Боевой магией».",
        "icon": "Might/Battlecraft/Battle_Focus.webp",
        "doubledBy": "battlemagic"
      },
      {
        "id": "preemptivestrike",
        "ru": "Упреждающий удар",
        "en": "Preemptive Strike",
        "level": "expert",
        "effect": "Пропуская ход, дружественный отряд готовится нанести упреждающий удар. Благодаря этому он контратакует противника перед его атакой.",
        "icon": "Might/Battlecraft/Preemptive_Strike.webp",
        "doubledBy": null
      },
      {
        "id": "attheready",
        "ru": "На изготовку",
        "en": "At the ready",
        "level": "expert",
        "effect": "Ожидая в бою, дружественный отряд получает {good:+1} к скорости до конца раунда.",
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
        "effect": "Залп катапульты наносит {good:+50} урона.",
        "icon": "Might/Siegecraft/Basic_Siegecraft.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутое осадное дело",
        "effect": "Залп катапульты наносит {good:+100} урона.",
        "icon": "Might/Siegecraft/Advanced_Siegecraft.webp"
      },
      {
        "level": "expert",
        "name": "Экспертное осадное дело",
        "effect": "Залп катапульты наносит {good:+150} урона.",
        "icon": "Might/Siegecraft/Expert_Siegecraft.webp"
      }
    ],
    "subskills": [
      {
        "id": "relentlessassault",
        "ru": "Взять в клещи",
        "en": "Relentless Assault",
        "level": "advanced",
        "effect": "Осаждая город, дружественные существа получают {good:+1} к скорости и инициативе.",
        "icon": "Might/Siegecraft/Relentless_Assault.webp",
        "doubledBy": null
      },
      {
        "id": "forwardobservers",
        "ru": "Наводчики",
        "en": "Forward Observers",
        "level": "advanced",
        "effect": "Крепостные стены не снижают урон от выстрелов дружественных существ.",
        "icon": "Might/Siegecraft/Forward_Observers.webp",
        "doubledBy": null
      },
      {
        "id": "barrage",
        "ru": "Заградительный огонь",
        "en": "Barrage",
        "level": "advanced",
        "effect": "Новая способность при осаде: наносит урон всем существам на выбранном гексе и соседних с ним. Один раз за раунд.",
        "icon": "Might/Siegecraft/Barrage.webp",
        "doubledBy": null
      },
      {
        "id": "phalanx",
        "ru": "Фаланга",
        "en": "Phalanx",
        "level": "expert",
        "effect": "Осаждая город, дружественные существа получают {good:–50%} урона от защитных башен.",
        "icon": "Might/Siegecraft/Phalanx.webp",
        "doubledBy": null
      },
      {
        "id": "tunnelling",
        "ru": "Подкоп",
        "en": "Tunnelling",
        "level": "expert",
        "effect": "Новая способность при осаде: переносит выбранный дружественный отряд на несколько гексов — до 3. Один раз за раунд.",
        "icon": "Might/Siegecraft/Tunnelling.webp",
        "doubledBy": null
      },
      {
        "id": "sabotage",
        "ru": "Диверсия",
        "en": "Sabotage",
        "level": "expert",
        "effect": "При осаде ворота противника всегда открыты.",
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
        "effect": "{good:+4} к приросту существ 1-го ранга во всех ваших городах.",
        "icon": "Might/Recruitment/Basic_Recruitment.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутая вербовка",
        "effect": "Прирост существ во всех ваших городах повышается: {good:+4} для 1-го ранга и +3 — для 2-го.",
        "icon": "Might/Recruitment/Advanced_Recruitment.webp"
      },
      {
        "level": "expert",
        "name": "Экспертная вербовка",
        "effect": "Прирост существ во всех ваших городах повышается: {good:+4} для 1-го ранга, +3 — для 2-го и +2 — для 3-го.",
        "icon": "Might/Recruitment/Expert_Recruitment.webp"
      }
    ],
    "subskills": [
      {
        "id": "directsupervision",
        "ru": "Личный надзор",
        "en": "Direct Supervision",
        "level": "advanced",
        "effect": "Если герой находится в городе в начале недели, прирост всех существ в этом городе повышается ещё на {good:50%}.",
        "icon": "Might/Recruitment/Direct_Supervision.webp",
        "doubledBy": null
      },
      {
        "id": "strenuoustraining",
        "ru": "Изнурительные тренировки",
        "en": "Strenuous Training",
        "level": "advanced",
        "effect": "Снижает время восстановления способностей дружественных существ на несколько раундов: {good:-1}.",
        "icon": "Might/Recruitment/Strenuous_Training.webp",
        "doubledBy": null
      },
      {
        "id": "veterans",
        "ru": "Ветераны",
        "en": "Veterans",
        "level": "advanced",
        "effect": "Повышает прирост существ 4-го ранга в ваших городах на {good:+2}. Бонус {good:удваивается}, если герой владеет «Дипломатией».",
        "icon": "Might/Recruitment/Veterans.webp",
        "doubledBy": "diplomacy"
      },
      {
        "id": "relocation",
        "ru": "Переброска сил",
        "en": "Relocation",
        "level": "expert",
        "effect": "Новое походное заклинание: позволяет герою провзаимодействовать с любым вашим городом и переместить туда или оттуда войска. Один раз в день.",
        "icon": "Might/Recruitment/Relocation.webp",
        "doubledBy": null
      },
      {
        "id": "militia",
        "ru": "Ополчение",
        "en": "Militia",
        "level": "expert",
        "effect": "В начале боя дружественные отряды 1—3-го рангов получают {good:5%} временных существ. Бонус {good:удваивается}, если герой владеет «Тактикой».",
        "icon": "Might/Recruitment/Militia.webp",
        "doubledBy": "tactics"
      },
      {
        "id": "eliteguards",
        "ru": "Элитная гвардия",
        "en": "Elite Guards",
        "level": "expert",
        "effect": "Позволяет менять улучшение существ в армии героя вне городов и специальных объектов.",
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
        "effect": "Удар героя наносит {good:+20} базового урона.",
        "icon": "Might/Combat/Basic_Combat.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутое ратное дело",
        "effect": "Удар героя наносит {good:+25} базового урона.",
        "icon": "Might/Combat/Advanced_Combat.webp"
      },
      {
        "level": "expert",
        "name": "Экспертное ратное дело",
        "effect": "Удар героя наносит {good:+30} базового урона.",
        "icon": "Might/Combat/Expert_Combat.webp"
      }
    ],
    "subskills": [
      {
        "id": "swordcraft",
        "ru": "Фехтование на мечах",
        "en": "Swordcraft",
        "level": "advanced",
        "effect": "{good:+1} к атаке и защите.",
        "icon": "Might/Combat/Swordcraft.webp",
        "doubledBy": null
      },
      {
        "id": "revenge",
        "ru": "Месть",
        "en": "Revenge",
        "level": "advanced",
        "effect": "Один раз за раунд, после первой гибели дружественного отряда, позволяет использовать удар героя ещё раз.",
        "icon": "Might/Combat/Revenge.webp",
        "doubledBy": null
      },
      {
        "id": "confusingstrike",
        "ru": "Дезориентирующий удар",
        "en": "Confusing Strike",
        "level": "advanced",
        "effect": "Удар героя снижает количество контратак цели на {good:1}.",
        "icon": "Might/Combat/Confusing_Strike.webp",
        "doubledBy": null
      },
      {
        "id": "execution",
        "ru": "Казнь",
        "en": "Execution",
        "level": "expert",
        "effect": "Если после атаки ударом героя численность цели не превышает {good:15%} от численности на начало боя, она погибает.",
        "icon": "Might/Combat/Execution.webp",
        "doubledBy": null
      },
      {
        "id": "battlethrill",
        "ru": "Боевой азарт",
        "en": "Battle Thrill",
        "level": "expert",
        "effect": "Один раз за раунд, убив отряд противника ударом героя, герой может использовать его ещё раз.",
        "icon": "Might/Combat/Battle_Thrill.webp",
        "doubledBy": null
      },
      {
        "id": "mightystrike",
        "ru": "Мощный удар",
        "en": "Mighty Strike",
        "level": "expert",
        "effect": "Удар героя наносит {good:+10%} урона (зависит от уровня героя).",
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
        "effect": "Атака и защита дружественных существ повышаются на {good:20%} от силы магии и знаний героя соответственно, но при этом уменьшаются на {bad:20%} от его атаки и защиты.",
        "icon": "Magic/Battle_Magic/Basic_Battle_Magic.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутая боевая магия",
        "effect": "Атака и защита дружественных существ повышаются на {good:30%} от силы магии и знаний героя соответственно, но при этом уменьшаются на {bad:30%} от его атаки и защиты.",
        "icon": "Magic/Battle_Magic/Advanced_Battle_Magic.webp"
      },
      {
        "level": "expert",
        "name": "Экспертная боевая магия",
        "effect": "Атака и защита дружественных существ повышаются на {good:40%} от силы магии и знаний героя соответственно, но при этом уменьшаются на {bad:40%} от его атаки и защиты.",
        "icon": "Magic/Battle_Magic/Expert_Battle_Magic.webp"
      }
    ],
    "subskills": [
      {
        "id": "piercingspells",
        "ru": "Пронзающие заклинания",
        "en": "Piercing Spells",
        "level": "advanced",
        "effect": "Заклинания игнорируют {good:-25%} магического сопротивления цели.",
        "icon": "Magic/Battle_Magic/Piercing_Spells.webp",
        "doubledBy": null
      },
      {
        "id": "manareturn",
        "ru": "Возврат маны",
        "en": "Mana Return",
        "level": "advanced",
        "effect": "После каждого использования заклинания в бою герой получает {good:2} временной маны.",
        "icon": "Magic/Battle_Magic/Mana_Return.webp",
        "doubledBy": null
      },
      {
        "id": "magictime",
        "ru": "Время магии",
        "en": "Magic Time",
        "level": "advanced",
        "effect": "Снижает время восстановления всех боевых заклинаний героя на несколько раундов: {good:–1}.",
        "icon": "Magic/Battle_Magic/Magic_Time.webp",
        "doubledBy": null
      },
      {
        "id": "battlemagesauthority",
        "ru": "Авторитет боевого мага",
        "en": "Battle Mage's Authority",
        "level": "expert",
        "effect": "Атака дружественных существ повышается на {good:10%} от силы магии героя. Бонус {good:удваивается}, если герой владеет «Волшебством».",
        "icon": "Magic/Battle_Magic/Battle_Mages_Authority.webp",
        "doubledBy": "sorcery"
      },
      {
        "id": "mageprotectorsauthority",
        "ru": "Авторитет волшебника",
        "en": "Mage Protector's Authority",
        "level": "expert",
        "effect": "Защита дружественных существ повышается на {good:10%} от знаний героя. Бонус {good:удваивается}, если герой владеет «Сопротивлением».",
        "icon": "Magic/Battle_Magic/Mage_Protectors_Authority.webp",
        "doubledBy": "resistance"
      },
      {
        "id": "auraofwizardry",
        "ru": "Мистическая аура",
        "en": "Aura of Wizardry",
        "level": "expert",
        "effect": "После каждого использования заклинания в бою герой получает {good:+1} к силе магии и знаниям до конца боя.",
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
        "effect": "Герой наносит {good:+20%} магического урона.",
        "icon": "Magic/Sorcery/Basic_Sorcery.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутое волшебство",
        "effect": "Герой наносит {good:+25%} магического урона.",
        "icon": "Magic/Sorcery/Advanced_Sorcery.webp"
      },
      {
        "level": "expert",
        "name": "Экспертное волшебство",
        "effect": "Герой наносит {good:+30%} магического урона.",
        "icon": "Magic/Sorcery/Expert_Sorcery.webp"
      }
    ],
    "subskills": [
      {
        "id": "magicalinfluence",
        "ru": "Волшебное влияние",
        "en": "Magical Influence",
        "level": "advanced",
        "effect": "Заклинания противника стоят {good:+4} маны.",
        "icon": "Magic/Sorcery/Magical_Influence.webp",
        "doubledBy": null
      },
      {
        "id": "magicarrow",
        "ru": "Волшебная стрела",
        "en": "Magic Arrow",
        "level": "advanced",
        "effect": "Новое боевое заклинание: наносит цели магический урон, не требует восстановления и стоит 0 маны.",
        "icon": "Magic/Sorcery/Magic_Arrow.webp",
        "doubledBy": null
      },
      {
        "id": "rawenergy",
        "ru": "Первозданная сила",
        "en": "Raw Energy",
        "level": "advanced",
        "effect": "Ещё {good:+10%} магического урона. Бонус {good:удваивается}, если герой владеет «Нападением».",
        "icon": "Magic/Sorcery/Raw_Energy.webp",
        "doubledBy": "offense"
      },
      {
        "id": "summoningsorcery",
        "ru": "Волшебство призыва",
        "en": "Summoning Sorcery",
        "level": "expert",
        "effect": "Все призванные существа в бою получают {good:+25%} здоровья и наносят {good:+25%} урона.",
        "icon": "Magic/Sorcery/Summoning_Sorcery.webp",
        "doubledBy": null
      },
      {
        "id": "highmage",
        "ru": "Великий колдун",
        "en": "High Mage",
        "level": "expert",
        "effect": "Все изученные героем заклинания, принадлежащие к школам магии, получают {good:+1} к уровню.",
        "icon": "Magic/Sorcery/High_Mage.webp",
        "doubledBy": null
      },
      {
        "id": "stickymagic",
        "ru": "Прилипучая магия",
        "en": "Sticky Magic",
        "level": "expert",
        "effect": "Накладываемые героем эффекты длятся больше раундов: {good:+2}. Бонус {good:удваивается}, если герой владеет «Мудростью».",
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
        "effect": "Новое боевое заклинание: призывает на поле боя аватара, способного пережить любой урон три раза. Он не получает бонусов от атаки и защиты героя, но получает {good:+1} к атаке и {good:+8} к урону за каждую единицу силы магии героя.",
        "icon": "Magic/Summon_Avatar/Basic_Summon_Avatar.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутый призыв аватара",
        "effect": "Новое боевое заклинание: призывает на поле боя аватара, способного пережить любой урон три раза. Он не получает бонусов от атаки и защиты героя, но получает {good:+1} к атаке и {good:+10} к урону за каждую единицу силы магии героя.",
        "icon": "Magic/Summon_Avatar/Advanced_Summon_Avatar.webp"
      },
      {
        "level": "expert",
        "name": "Экспертный призыв аватара",
        "effect": "Новое боевое заклинание: призывает на поле боя аватара, способного пережить любой урон три раза. Он не получает бонусов от атаки и защиты героя, но получает {good:+1} к атаке и {good:+12} к урону за каждую единицу силы магии героя.",
        "icon": "Magic/Summon_Avatar/Expert_Summon_Avatar.webp"
      }
    ],
    "subskills": [
      {
        "id": "avataroffury",
        "ru": "Аватар ярости",
        "en": "Avatar of Fury",
        "level": "advanced",
        "effect": "Аватар наносит {good:+40%} урона. Бонус {good:удваивается}, если герой владеет «Лидерством».",
        "icon": "Magic/Summon_Avatar/Avatar_of_Fury.webp",
        "doubledBy": "leadership"
      },
      {
        "id": "avataroftoughness",
        "ru": "Аватар стойкости",
        "en": "Avatar of Toughness",
        "level": "advanced",
        "effect": "Для убийства аватара нужно нанести урон один дополнительный раз. Бонус {good:удваивается}, если герой владеет «Обороной».",
        "icon": "Magic/Summon_Avatar/Avatar_of_Toughness.webp",
        "doubledBy": "defense"
      },
      {
        "id": "avatarofcelerity",
        "ru": "Аватар стремительности",
        "en": "Avatar of Celerity",
        "level": "advanced",
        "effect": "Скорость и инициатива аватара повышаются на {good:2}. Бонус {good:удваивается}, если герой владеет «Проницательностью».",
        "icon": "Magic/Summon_Avatar/Avatar_of_Celerity.webp",
        "doubledBy": "insight"
      },
      {
        "id": "stabilization",
        "ru": "Стабилизация",
        "en": "Stabilization",
        "level": "expert",
        "effect": "Призванные дружественные существа становятся неуязвимы для эффектов, уничтожающих призванных существ.",
        "icon": "Magic/Summon_Avatar/Stabilization.webp",
        "doubledBy": null
      },
      {
        "id": "theirnameislegion",
        "ru": "Имя им — Легион",
        "en": "Their Name is Legion",
        "level": "expert",
        "effect": "Герой и дружественные существа призывают {good:+30%} существ.",
        "icon": "Magic/Summon_Avatar/Their_Name_is_Legion.webp",
        "doubledBy": null
      },
      {
        "id": "parasiticsummon",
        "ru": "Паразитарный призыв",
        "en": "Parasitic Summon",
        "level": "expert",
        "effect": "Каждый раз, когда призванный аватар получает или наносит урон, герой получает {good:3} временной маны.",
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
        "effect": "Герой может изучать заклинания до 3-го ранга, даже не владея навыком соответствующей школы магии.",
        "icon": "Magic/Wisdom/Basic_Wisdom.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутая мудрость",
        "effect": "Герой может изучать заклинания до 4-го ранга, даже не владея навыком соответствующей школы магии.",
        "icon": "Magic/Wisdom/Advanced_Wisdom.webp"
      },
      {
        "level": "expert",
        "name": "Экспертная мудрость",
        "effect": "Герой может изучать заклинания до 5-го ранга, даже не владея навыком соответствующей школы магии.",
        "icon": "Magic/Wisdom/Expert_Wisdom.webp"
      }
    ],
    "subskills": [
      {
        "id": "riteofmagic",
        "ru": "Магический ритуал",
        "en": "Rite of Magic",
        "level": "advanced",
        "effect": "Новое походное заклинание: позволяет герою обменять все свои очки движения на ману.",
        "icon": "Magic/Wisdom/Rite_of_Magic.webp",
        "doubledBy": null
      },
      {
        "id": "betweenthelines",
        "ru": "Между строк",
        "en": "Between the Lines",
        "level": "advanced",
        "effect": "Герой может изучать высшую нейтральную магию на любом уровне.",
        "icon": "Magic/Wisdom/Between_the_Lines.webp",
        "doubledBy": null
      },
      {
        "id": "seeingthrough",
        "ru": "Взгляд насквозь",
        "en": "Seeing Through",
        "level": "advanced",
        "effect": "Удар героя уничтожает всех временных существ в атакованном отряде.",
        "icon": "Magic/Wisdom/Seeing_Through.webp",
        "doubledBy": null
      },
      {
        "id": "rhythmiccadence",
        "ru": "Ритмичная каденция",
        "en": "Rhythmic Cadence",
        "level": "expert",
        "effect": "{good:+40%} к максимальной мане. Бонус {good:удваивается}, если герой владеет «Волшебством».",
        "icon": "Magic/Wisdom/Rhythmic_Cadence.webp",
        "doubledBy": "sorcery"
      },
      {
        "id": "eagleeye",
        "ru": "Орлиный глаз",
        "en": "Eagle Eye",
        "level": "expert",
        "effect": "В начале боя герой изучает все заклинания противника, которые может выучить.",
        "icon": "Magic/Wisdom/Eagle_Eye.webp",
        "doubledBy": null
      },
      {
        "id": "stargazer",
        "ru": "Звездочёт",
        "en": "Stargazer",
        "level": "expert",
        "effect": "{good:+500} очков астрологии в день. Бонус {good:удваивается}, если герой владеет «Разведкой».",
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
        "effect": "Герой может изучать заклинания дня 5-го ранга и ниже.",
        "icon": "Magic/Daylight_Magic/Basic_Daylight_Magic.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутая магия дня",
        "effect": "Герой может изучать заклинания дня 5-го ранга и ниже. Его заклинания дня получают {good:+1} к уровню.",
        "icon": "Magic/Daylight_Magic/Advanced_Daylight_Magic.webp"
      },
      {
        "level": "expert",
        "name": "Экспертная магия дня",
        "effect": "Герой может изучать заклинания дня 5-го ранга и ниже, не посещая гильдию магов, если они открыты в обсерватории. Его заклинания дня получают {good:+1} к уровню.",
        "icon": "Magic/Daylight_Magic/Expert_Daylight_Magic.webp"
      }
    ],
    "subskills": [
      {
        "id": "daylighttime",
        "ru": "Время света",
        "en": "Daylight Time",
        "level": "advanced",
        "effect": "Снижает время восстановления всех заклинаний дня на несколько раундов: {good:–1}.",
        "icon": "Magic/Daylight_Magic/Daylight_Time.webp",
        "doubledBy": null
      },
      {
        "id": "luminousfocus",
        "ru": "Концентрация света",
        "en": "Luminous Focus",
        "level": "advanced",
        "effect": "Генерирует заряды концентрации в начале боя: {good:1}.",
        "icon": "Magic/Daylight_Magic/Luminous_Focus.webp",
        "doubledBy": null
      },
      {
        "id": "brightestsun",
        "ru": "Ярчайшее солнце",
        "en": "Brightest Sun",
        "level": "advanced",
        "effect": "{good:–1} к уровню всех заклинаний дня противника.",
        "icon": "Magic/Daylight_Magic/Brightest_Sun.webp",
        "doubledBy": null
      },
      {
        "id": "daylightteachings",
        "ru": "Учение дня",
        "en": "Daylight Teachings",
        "level": "expert",
        "effect": "{good:+1} к уровню всех заклинаний дня героя.",
        "icon": "Magic/Daylight_Magic/Daylight_Teachings.webp",
        "doubledBy": null
      },
      {
        "id": "speedoflight",
        "ru": "Скорость света",
        "en": "Speed of Light",
        "level": "expert",
        "effect": "{good:+10} к очкам движения. Бонус {good:удваивается}, если герой владеет «Логистикой».",
        "icon": "Magic/Daylight_Magic/Speed_of_Light.webp",
        "doubledBy": "logistics"
      },
      {
        "id": "scholarsynergyarina",
        "ru": "Синергия магов. Арина",
        "en": "Scholar Synergy: Arina",
        "level": "expert",
        "effect": "На время использования заклинаний дня герой получает {good:+6} к силе магии. Бонус повышается на {good:3} за навык каждой другой школы магии, которым владеет герой.",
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
        "effect": "Герой может изучать заклинания ночи 5-го ранга и ниже.",
        "icon": "Magic/Nightshade_Magic/Basic_Nightshade_Magic.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутая магия ночи",
        "effect": "Герой может изучать заклинания ночи 5-го ранга и ниже. Его заклинания ночи получают {good:+1} к уровню.",
        "icon": "Magic/Nightshade_Magic/Advanced_Nightshade_Magic.webp"
      },
      {
        "level": "expert",
        "name": "Экспертная магия ночи",
        "effect": "Герой может изучать заклинания ночи 5-го ранга и ниже, не посещая гильдию магов, если они открыты в обсерватории. Его заклинания ночи получают {good:+1} к уровню.",
        "icon": "Magic/Nightshade_Magic/Expert_Nightshade_Magic.webp"
      }
    ],
    "subskills": [
      {
        "id": "nightshadetime",
        "ru": "Время тьмы",
        "en": "Nightshade Time",
        "level": "advanced",
        "effect": "Снижает время восстановления всех заклинаний ночи на несколько раундов: {good:–1}.",
        "icon": "Magic/Nightshade_Magic/Nightshade_Time.webp",
        "doubledBy": null
      },
      {
        "id": "chronicweakness",
        "ru": "Хроническая слабость",
        "en": "Chronic Weakness",
        "level": "advanced",
        "effect": "Снижает максимальное здоровье существ противника на {good:-1}. Эффект {good:удваивается}, если герой владеет «Сопротивлением».",
        "icon": "Magic/Nightshade_Magic/Chronic_Weakness.webp",
        "doubledBy": "resistance"
      },
      {
        "id": "darkestnight",
        "ru": "Темнейшая ночь",
        "en": "Darkest Night",
        "level": "advanced",
        "effect": "{good:–1} к уровню всех заклинаний ночи противника.",
        "icon": "Magic/Nightshade_Magic/Darkest_Night.webp",
        "doubledBy": null
      },
      {
        "id": "nightshadeteachings",
        "ru": "Учение ночи",
        "en": "Nightshade Teachings",
        "level": "expert",
        "effect": "{good:+1} к уровню всех заклинаний ночи героя.",
        "icon": "Magic/Nightshade_Magic/Nightshade_Teachings.webp",
        "doubledBy": null
      },
      {
        "id": "hindranceaura",
        "ru": "Аура медлительности",
        "en": "Hindrance Aura",
        "level": "expert",
        "effect": "В начале каждого раунда, кроме первого, противник теряет заряды концентрации: {good:-1}.",
        "icon": "Magic/Nightshade_Magic/Hindrance_Aura.webp",
        "doubledBy": null
      },
      {
        "id": "scholarsynergynaira",
        "ru": "Синергия магов. Наира",
        "en": "Scholar Synergy: Naira",
        "level": "expert",
        "effect": "На время использования заклинаний ночи герой получает {good:+6} к силе магии. Бонус увеличивается на {good:3} за навык каждой другой школы магии, которым владеет герой.",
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
        "effect": "Герой может изучать арканные заклинания 5-го ранга и ниже.",
        "icon": "Magic/Arcane_Magic/Basic_Arcane_Magic.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутая арканная магия",
        "effect": "Герой может изучать арканные заклинания 5-го ранга и ниже. Его арканные заклинания получают {good:+1} к уровню.",
        "icon": "Magic/Arcane_Magic/Advanced_Arcane_Magic.webp"
      },
      {
        "level": "expert",
        "name": "Экспертная арканная магия",
        "effect": "Герой может изучать арканные заклинания 5-го ранга и ниже, не посещая гильдию магов, если они открыты в обсерватории. Его арканные заклинания получают {good:+1} к уровню.",
        "icon": "Magic/Arcane_Magic/Expert_Arcane_Magic.webp"
      }
    ],
    "subskills": [
      {
        "id": "arcanetime",
        "ru": "Время тайн",
        "en": "Arcane Time",
        "level": "advanced",
        "effect": "Снижает время восстановления всех арканных заклинаний на несколько раундов: {good:–1}.",
        "icon": "Magic/Arcane_Magic/Arcane_Time.webp",
        "doubledBy": null
      },
      {
        "id": "alllifeisendless",
        "ru": "Всякая жизнь бесконечна",
        "en": "All Life is Endless",
        "level": "advanced",
        "effect": "В бою способности дружественных существ и заклинания героя восстанавливают {good:+30%} здоровья (в том числе при воскрешении). Бонус {good:удваивается}, если герой владеет «Призывом аватара».",
        "icon": "Magic/Arcane_Magic/All_Life_is_Endless.webp",
        "doubledBy": "summonavatar"
      },
      {
        "id": "purestthought",
        "ru": "Чистейшая мысль",
        "en": "Purest Thought",
        "level": "advanced",
        "effect": "{good:–1} к уровню всех арканных заклинаний противника.",
        "icon": "Magic/Arcane_Magic/Purest_Thought.webp",
        "doubledBy": null
      },
      {
        "id": "arcaneteachings",
        "ru": "Арканное учение",
        "en": "Arcane Teachings",
        "level": "expert",
        "effect": "{good:+1} к уровню всех арканных заклинаний героя.",
        "icon": "Magic/Arcane_Magic/Arcane_Teachings.webp",
        "doubledBy": null
      },
      {
        "id": "manaflex",
        "ru": "Ловкость рук",
        "en": "Mana Flex",
        "level": "expert",
        "effect": "Заклинания героя стоят {good:–2} маны.",
        "icon": "Magic/Arcane_Magic/Mana_Flex.webp",
        "doubledBy": null
      },
      {
        "id": "scholarsynergydoreath",
        "ru": "Синергия магов. Дореат",
        "en": "Scholar Synergy: Doreath",
        "level": "expert",
        "effect": "На время использования арканных заклинаний герой получает {good:+6} к силе магии. Бонус повышается на {good:3} за навык каждой другой школы магии, которым владеет герой.",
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
        "effect": "Герой может изучать первородные заклинания 5-го ранга и ниже.",
        "icon": "Magic/Primal_Magic/Basic_Primal_Magic.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутая первородная магия",
        "effect": "Герой может изучать первородные заклинания 5-го ранга и ниже. Его первородные заклинания получают {good:+1} к уровню.",
        "icon": "Magic/Primal_Magic/Advanced_Primal_Magic.webp"
      },
      {
        "level": "expert",
        "name": "Экспертная первородная магия",
        "effect": "Герой может изучать первородные заклинания 5-го ранга и ниже, не посещая гильдию магов, если они открыты в обсерватории. Его первородные заклинания получают {good:+1} к уровню.",
        "icon": "Magic/Primal_Magic/Expert_Primal_Magic.webp"
      }
    ],
    "subskills": [
      {
        "id": "primaltime",
        "ru": "Первородное время",
        "en": "Primal Time",
        "level": "advanced",
        "effect": "Снижает время восстановления всех первородных заклинаний на несколько раундов: {good:–1}.",
        "icon": "Magic/Primal_Magic/Primal_Time.webp",
        "doubledBy": null
      },
      {
        "id": "primalforce",
        "ru": "Первородная сила",
        "en": "Primal Force",
        "level": "advanced",
        "effect": "Все эффекты, накладываемые героем и дружественными существами, длятся на несколько раундов дольше: {good:+1}.",
        "icon": "Magic/Primal_Magic/Primal_Force.webp",
        "doubledBy": null
      },
      {
        "id": "sharpestteeth",
        "ru": "Острейшие зубы",
        "en": "Sharpest Teeth",
        "level": "advanced",
        "effect": "{good:–1} к уровню всех первородных заклинаний противника.",
        "icon": "Magic/Primal_Magic/Sharpest_Teeth.webp",
        "doubledBy": null
      },
      {
        "id": "primalteachings",
        "ru": "Первородное учение",
        "en": "Primal Teachings",
        "level": "expert",
        "effect": "{good:+1} к уровню всех первородных заклинаний героя.",
        "icon": "Magic/Primal_Magic/Primal_Teachings.webp",
        "doubledBy": null
      },
      {
        "id": "chaosreigns",
        "ru": "Правление хаоса",
        "en": "Chaos Reigns",
        "level": "expert",
        "effect": "Герой и дружественные существа наносят {good:+50%} урона удачными ударами. Бонус {good:удваивается}, если герой владеет «Боевой магией».",
        "icon": "Magic/Primal_Magic/Chaos_Reigns.webp",
        "doubledBy": "battlemagic"
      },
      {
        "id": "scholarsynergyhksmilla",
        "ru": "Синергия магов. Кшмилья",
        "en": "Scholar Synergy: Hksmilla",
        "level": "expert",
        "effect": "На время использования первородных заклинаний герой получает {good:+6} к силе магии. Бонус повышается на {good:3} за навык каждой другой школы магии, которым владеет герой.",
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
        "effect": "Герой может использовать книгу магии в бою ещё один раз, применяя при этом заклинание ещё неиспользованной школы магии. При каждом использовании стоимость заклинания повышается на {bad:100%}.",
        "icon": "Magic/Thaumaturgy/Basic_Thaumaturgy.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутое чародейство",
        "effect": "Герой может использовать книгу магии в бою ещё один раз, применяя при этом заклинание ещё неиспользованной школы магии. При каждом использовании стоимость заклинания повышается на {bad:75%}.",
        "icon": "Magic/Thaumaturgy/Advanced_Thaumaturgy.webp"
      },
      {
        "level": "expert",
        "name": "Экспертное чародейство",
        "effect": "Герой может использовать книгу магии в бою ещё один раз, применяя при этом заклинание ещё неиспользованной школы магии. При каждом использовании стоимость заклинания повышается на {bad:50%}.",
        "icon": "Magic/Thaumaturgy/Expert_Thaumaturgy.webp"
      }
    ],
    "subskills": [
      {
        "id": "vastsoul",
        "ru": "Необъятная душа",
        "en": "Vast Soul",
        "level": "advanced",
        "effect": "Снижает время восстановления всех боевых заклинаний героя на несколько раундов: {good:–1}.",
        "icon": "Magic/Thaumaturgy/Vast_Soul.webp",
        "doubledBy": null
      },
      {
        "id": "thaumaturgebrilliance",
        "ru": "Чародейская премудрость",
        "en": "Thaumaturge Brilliance",
        "level": "advanced",
        "effect": "{good:+1} к силе магии и знаниям.",
        "icon": "Magic/Thaumaturgy/Thaumaturge_Brilliance.webp",
        "doubledBy": null
      },
      {
        "id": "practicalincantations",
        "ru": "Практика заклинаний",
        "en": "Practical Incantations",
        "level": "advanced",
        "effect": "Удар героя наносит {good:+10} урона.",
        "icon": "Magic/Thaumaturgy/Practical_Incantations.webp",
        "doubledBy": null
      },
      {
        "id": "ancientscrolls",
        "ru": "Древние свитки",
        "en": "Ancient Scrolls",
        "level": "expert",
        "effect": "Добавляет в книгу магии героя все заклинания 1-го ранга.",
        "icon": "Magic/Thaumaturgy/Ancient_Scrolls.webp",
        "doubledBy": null
      },
      {
        "id": "fieldsofmana",
        "ru": "Поля маны",
        "en": "Fields of Mana",
        "level": "expert",
        "effect": "Каждое утро герой восстанавливает {good:+10%} маны.",
        "icon": "Magic/Thaumaturgy/Fields_of_Mana.webp",
        "doubledBy": null
      },
      {
        "id": "archmage",
        "ru": "Архимаг",
        "en": "Archmage",
        "level": "expert",
        "effect": "Все изученные героем заклинания школ магии получают {good:+1} к уровню.",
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
        "effect": "Герой получает шанс убедить нейтральную армию присоединиться к нему за золото (не сражаясь с ней).",
        "icon": "General/Diplomacy/Basic_Diplomacy.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутая дипломатия",
        "effect": "Герой получает шанс убедить нейтральную армию присоединиться к нему за золото (не сражаясь с ней). {good:+25%} к силе убеждения героя.",
        "icon": "General/Diplomacy/Advanced_Diplomacy.webp"
      },
      {
        "level": "expert",
        "name": "Экспертная дипломатия",
        "effect": "Герой получает шанс убедить нейтральную армию присоединиться к нему за золото (не сражаясь с ней). {good:+50%} к силе убеждения героя.",
        "icon": "General/Diplomacy/Expert_Diplomacy.webp"
      }
    ],
    "subskills": [
      {
        "id": "largerthanlife",
        "ru": "Краснобай",
        "en": "Larger Than Life",
        "level": "advanced",
        "effect": "{good:+25%} к мощи армии героя в глазах нейтральных армий — это повышает шанс их бегства или присоединения. Бонус {good:удваивается}, если герой владеет «Боевым порядком».",
        "icon": "General/Diplomacy/Larger_Than_Life.webp",
        "doubledBy": "battlecraft"
      },
      {
        "id": "eloquence",
        "ru": "Красноречие",
        "en": "Eloquence",
        "level": "advanced",
        "effect": "{good:–75%} к стоимости капитуляции.",
        "icon": "General/Diplomacy/Eloquence.webp",
        "doubledBy": null
      },
      {
        "id": "folkhero",
        "ru": "Народный герой",
        "en": "Folk Hero",
        "level": "advanced",
        "effect": "{good:+-50%} к силе убеждения нейтральных армий из фракции героя.",
        "icon": "General/Diplomacy/Folk_Hero.webp",
        "doubledBy": null
      },
      {
        "id": "artofthedeal",
        "ru": "Искусство переговоров",
        "en": "Art of the Deal",
        "level": "expert",
        "effect": "{good:–15%} к стоимости присоединения нейтральных армий. Бонус {good:удваивается}, если герой владеет «Экономикой».",
        "icon": "General/Diplomacy/Art_of_the_Deal.webp",
        "doubledBy": "economy"
      },
      {
        "id": "vagrantarmy",
        "ru": "Бродячая армия",
        "en": "Vagrant Army",
        "level": "expert",
        "effect": "Существа, не принадлежащие ни одной из фракций, получают в армии героя бонус к атаке и защите: {good:+40%} от его атаки и защиты.",
        "icon": "General/Diplomacy/Vagrant_Army.webp",
        "doubledBy": null
      },
      {
        "id": "negotiator",
        "ru": "Переговорщик",
        "en": "Negotiator",
        "level": "expert",
        "effect": "{good:+20%} к количеству присоединяемых существ из нейтральных армий.",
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
        "effect": "{good:+10%} очков движения по карте приключений.",
        "icon": "General/Logistics/Basic_Logistics.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутая логистика",
        "effect": "{good:+15%} очков движения по карте приключений.",
        "icon": "General/Logistics/Advanced_Logistics.webp"
      },
      {
        "level": "expert",
        "name": "Экспертная логистика",
        "effect": "{good:+20%} очков движения по карте приключений.",
        "icon": "General/Logistics/Expert_Logistics.webp"
      }
    ],
    "subskills": [
      {
        "id": "strongmounts",
        "ru": "Выносливый скакун",
        "en": "Strong Mounts",
        "level": "advanced",
        "effect": "Ещё {good:+5%} очков движения по карте приключений.",
        "icon": "General/Logistics/Strong_Mounts.webp",
        "doubledBy": null
      },
      {
        "id": "pathfindingmagic",
        "ru": "Путеводная магия",
        "en": "Pathfinding Magic",
        "level": "advanced",
        "effect": "Нейтральные походные заклинания стоят {good:–4} маны. Бонус {good:удваивается}, если герой владеет «Разведкой».",
        "icon": "General/Logistics/Pathfinding_Magic.webp",
        "doubledBy": "scouting"
      },
      {
        "id": "carefulplanning",
        "ru": "Тщательное планирование",
        "en": "Careful Planning",
        "level": "advanced",
        "effect": "Каждый день герой сохраняет очки движения на следующий день: не более {good:30}. Бонус {good:удваивается}, если герой владеет «Арканной магией».",
        "icon": "General/Logistics/Careful_Planning.webp",
        "doubledBy": "arcanemagic"
      },
      {
        "id": "secretpassages",
        "ru": "Тайные тропы",
        "en": "Secret Passages",
        "level": "expert",
        "effect": "Снижает штраф при передвижении по пересечённой местности на {good:-50%}.",
        "icon": "General/Logistics/Secret_Passages.webp",
        "doubledBy": null
      },
      {
        "id": "backtotown",
        "ru": "Назад, в город!",
        "en": "Back to Town!",
        "level": "expert",
        "effect": "Новое походное заклинание: переносит героя в ближайший (в пределах 16 клеток вокруг героя) город под вашим контролем. Все оставшиеся очки движения теряются.",
        "icon": "General/Logistics/Back_to_Town.webp",
        "doubledBy": null
      },
      {
        "id": "battlelogistics",
        "ru": "Боевая логистика",
        "en": "Battle Logistics",
        "level": "expert",
        "effect": "Дружественные существа получают {good:+1} к скорости на родной земле.",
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
        "effect": "Герой получает {good:+1} к радиусу обзора.",
        "icon": "General/Scouting/Basic_Scouting.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутая разведка",
        "effect": "Герой получает {good:+2} к радиусу обзора.",
        "icon": "General/Scouting/Advanced_Scouting.webp"
      },
      {
        "level": "expert",
        "name": "Экспертная разведка",
        "effect": "Герой получает {good:+3} к радиусу обзора.",
        "icon": "General/Scouting/Expert_Scouting.webp"
      }
    ],
    "subskills": [
      {
        "id": "longsight",
        "ru": "Дальнозоркость",
        "en": "Long-Sight",
        "level": "advanced",
        "effect": "Ещё {good:+1} к радиусу обзора. Бонус {good:удваивается}, если герой владеет «Удачей».",
        "icon": "General/Scouting/Long_Sight.webp",
        "doubledBy": "luck"
      },
      {
        "id": "counterespionage",
        "ru": "Контрразведка",
        "en": "Counterespionage",
        "level": "advanced",
        "effect": "Противники не могут узнать детальную информации об армии героя. (При её просмотре дружественные отряды будут выглядеть как случайные отряды из его фракции.).",
        "icon": "General/Scouting/Counterespionage.webp",
        "doubledBy": null
      },
      {
        "id": "pathfinding",
        "ru": "Поиск пути",
        "en": "Pathfinding",
        "level": "advanced",
        "effect": "Снижает штраф при передвижении по пересечённой местности на {good:-50%}.",
        "icon": "General/Scouting/Pathfinding.webp",
        "doubledBy": null
      },
      {
        "id": "reconnaissance",
        "ru": "Разведотряды",
        "en": "Reconnaissance",
        "level": "expert",
        "effect": "Каждое утро развеивает туман войны в пределах нескольких клеток вокруг героя: 150% × радиус обзора героя.",
        "icon": "General/Scouting/Reconnaissance.webp",
        "doubledBy": null
      },
      {
        "id": "visions",
        "ru": "Видения",
        "en": "Visions",
        "level": "expert",
        "effect": "Показывает точный состав армии противника в пределах нескольких клеток вокруг героя: 300% × радиус обзора героя.",
        "icon": "General/Scouting/Visions.webp",
        "doubledBy": null
      },
      {
        "id": "leapsandbounds",
        "ru": "Поступь войны",
        "en": "Leaps and Bounds",
        "level": "expert",
        "effect": "Герой восстанавливает очки движения после каждого выигранного боя: {good:5}.",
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
        "effect": "Герой получает {good:+20%} опыта.",
        "icon": "General/Insight/Basic_Insight.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутая проницательность",
        "effect": "Герой получает {good:+30%} опыта.",
        "icon": "General/Insight/Advanced_Insight.webp"
      },
      {
        "level": "expert",
        "name": "Экспертная проницательность",
        "effect": "Герой получает {good:+40%} опыта.",
        "icon": "General/Insight/Expert_Insight.webp"
      }
    ],
    "subskills": [
      {
        "id": "understandingtheephemeral",
        "ru": "Понимание эфемерного",
        "en": "Understanding the Ephemeral",
        "level": "advanced",
        "effect": "Герой и дружественные существа наносят {good:+50%} урона призванным существам.",
        "icon": "General/Insight/Understanding_the_Ephemeral.webp",
        "doubledBy": null
      },
      {
        "id": "civicinnovation",
        "ru": "Гражданские инновации",
        "en": "Civic Innovation",
        "level": "advanced",
        "effect": "Герой получает {good:+30%} очков законов. Бонус {good:удваивается}, если герой владеет «Лидерством».",
        "icon": "General/Insight/Civic_Innovation.webp",
        "doubledBy": "leadership"
      },
      {
        "id": "sagacity",
        "ru": "Прозорливость",
        "en": "Sagacity",
        "level": "advanced",
        "effect": "Показывает намерения нейтральных армий в пределах нескольких клеток вокруг героя: 300% × радиус обзора героя.",
        "icon": "General/Insight/Sagacity.webp",
        "doubledBy": null
      },
      {
        "id": "scholarofmagic",
        "ru": "Учёный маг",
        "en": "Scholar of Magic",
        "level": "expert",
        "effect": "Позволяет героям учить друг друга заклинаниям, принадлежащим к школам магии, когда они взаимодействуют на карте приключений. Каждый учит те заклинания, которые ему доступны.",
        "icon": "General/Insight/Scholar_of_Magic.webp",
        "doubledBy": null
      },
      {
        "id": "endlesscharisma",
        "ru": "Бесконечная харизма",
        "en": "Endless Charisma",
        "level": "expert",
        "effect": "{good:+1} к атаке, защите, силе магии и знаниям. Бонус {good:удваивается}, если герой владеет «Тактикой».",
        "icon": "General/Insight/Endless_Charisma.webp",
        "doubledBy": "tactics"
      },
      {
        "id": "perception",
        "ru": "Видение",
        "en": "Perception",
        "level": "expert",
        "effect": "Позволяет просматривать подробную информацию о герое противника в бою.",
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
        "effect": "Ежедневно приносит {good:+500} золота.",
        "icon": "General/Economy/Basic_Economy.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутая экономика",
        "effect": "Ежедневно приносит {good:+750} золота.",
        "icon": "General/Economy/Advanced_Economy.webp"
      },
      {
        "level": "expert",
        "name": "Экспертная экономика",
        "effect": "Ежедневно приносит {good:+1000} золота.",
        "icon": "General/Economy/Expert_Economy.webp"
      }
    ],
    "subskills": [
      {
        "id": "taxcollector",
        "ru": "Сборщик податей",
        "en": "Tax Collector",
        "level": "advanced",
        "effect": "Ежедневно приносит {good:+250} золота. Бонус {good:удваивается}, если герой владеет «Логистикой».",
        "icon": "General/Economy/Tax_Collector.webp",
        "doubledBy": "logistics"
      },
      {
        "id": "smuggler",
        "ru": "Контрабандист",
        "en": "Smuggler",
        "level": "advanced",
        "effect": "Ежедневно приносит {good:+1} кристаллов, драгоценных камней или ртути (ресурс зависит от фракции героя).",
        "icon": "General/Economy/Smuggler.webp",
        "doubledBy": null
      },
      {
        "id": "masterbuilder",
        "ru": "Бригадир",
        "en": "Master Builder",
        "level": "advanced",
        "effect": "Ежедневно приносит {good:+1} дерева и руды.",
        "icon": "General/Economy/Master_Builder.webp",
        "doubledBy": null
      },
      {
        "id": "experimenter",
        "ru": "Экспериментатор",
        "en": "Experimenter",
        "level": "expert",
        "effect": "Ежедневно приносит {good:+5} алхимической пыли. Бонус {good:удваивается}, если герой владеет «Проницательностью».",
        "icon": "General/Economy/Experimenter.webp",
        "doubledBy": "insight"
      },
      {
        "id": "merchant",
        "ru": "Торговец",
        "en": "Merchant",
        "level": "expert",
        "effect": "При расчёте курса обмена ресурсов на рынке этот герой учитывается как дополнительный рынок.",
        "icon": "General/Economy/Merchant.webp",
        "doubledBy": null
      },
      {
        "id": "antiquarian",
        "ru": "Антикварий",
        "en": "Antiquarian",
        "level": "expert",
        "effect": "Этот герой продаёт артефакты на {good:25%} золота дороже, а покупает — на {good:25%} дешевле.",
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
        "effect": "После победы в бою выжившие дружественные отряды воскрешают {good:20%} погибших в бою существ.",
        "icon": "General/First_Aid/Basic_First_Aid.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутая первая помощь",
        "effect": "После победы в бою выжившие дружественные отряды воскрешают {good:30%} погибших в бою существ.",
        "icon": "General/First_Aid/Advanced_First_Aid.webp"
      },
      {
        "level": "expert",
        "name": "Экспертная первая помощь",
        "effect": "После победы в бою выжившие дружественные отряды воскрешают {good:40%} погибших в бою существ.",
        "icon": "General/First_Aid/Expert_First_Aid.webp"
      }
    ],
    "subskills": [
      {
        "id": "returntoservice",
        "ru": "Возврат в строй",
        "en": "Return to Service",
        "level": "advanced",
        "effect": "Воскрешает ещё {good:+10%} погибших в бою существ. Бонус {good:удваивается}, если герой владеет «Вербовкой».",
        "icon": "General/First_Aid/Return_to_Service.webp",
        "doubledBy": "recruitment"
      },
      {
        "id": "healthydecoctions",
        "ru": "Полезные отвары",
        "en": "Healthy Decoctions",
        "level": "advanced",
        "effect": "Дружественные существа получают {good:+2} к здоровью.",
        "icon": "General/First_Aid/Healthy_Decoctions.webp",
        "doubledBy": null
      },
      {
        "id": "antidotes",
        "ru": "Противоядия",
        "en": "Antidotes",
        "level": "advanced",
        "effect": "Новая способность: снимает с выбранного дружественного отряда все отрицательные эффекты.",
        "icon": "General/First_Aid/Antidotes.webp",
        "doubledBy": null
      },
      {
        "id": "thrillofbattle",
        "ru": "Упоение битвой",
        "en": "Thrill of Battle",
        "level": "expert",
        "effect": "Каждый раз, когда дружественный отряд убивает отряд противника, он полностью восстанавливает своё здоровье. Не воскрешает павших существ.",
        "icon": "General/First_Aid/Thrill_of_Battle.webp",
        "doubledBy": null
      },
      {
        "id": "adrenaline",
        "ru": "Адреналин",
        "en": "Adrenaline",
        "level": "expert",
        "effect": "Каждый раз, когда дружественный отряд получает урон и не погибает, он получает {good:+10%} к наносимому и {good:–10%} к получаемому урону до конца следующего раунда.",
        "icon": "General/First_Aid/Adrenaline.webp",
        "doubledBy": null
      },
      {
        "id": "ammonia",
        "ru": "Нашатырь",
        "en": "Ammonia",
        "level": "expert",
        "effect": "Новая способность: воскрешает погибший дружественный отряд, оживляя часть его существ от численности на начало боя. Можно использовать один раз за бой.",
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
        "effect": "В бою герой может читать одну из обычных молитв. Если при чтении молитвы наступает ход дружественного отряда, тот получает дар, действующий до момента активации. Одновременно можно читать только одну молитву.",
        "icon": "Faction/Righteousness/Basic_Righteousness.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутая праведность",
        "effect": "В бою герой может читать одну из продвинутых молитв. Если при чтении молитвы наступает ход дружественного отряда, тот получает дар, действующий до момента активации. Одновременно можно читать только одну молитву.",
        "icon": "Faction/Righteousness/Advanced_Righteousness.webp"
      },
      {
        "level": "expert",
        "name": "Экспертная праведность",
        "effect": "В бою герой может читать одну из экспертных молитв. Если при чтении молитвы наступает ход дружественного отряда, тот получает дар, действующий до момента активации. Одновременно можно читать только одну молитву.",
        "icon": "Faction/Righteousness/Expert_Righteousness.webp"
      }
    ],
    "subskills": [
      {
        "id": "fieldsofserenity",
        "ru": "Поля безмятежности",
        "en": "Fields of Serenity",
        "level": "advanced",
        "effect": "Дружественные существа Храма наносят {good:+10%} и получают {good:–10%} урона на родной земле.",
        "icon": "Faction/Righteousness/Fields_of_Serenity.webp",
        "doubledBy": null
      },
      {
        "id": "secretofmana",
        "ru": "Таинство маны",
        "en": "Secret of Mana",
        "level": "advanced",
        "effect": "При активации любой молитвы одарённые дружественные отряды в начале своего хода дополнительно восстанавливают герою {good:+1} временной маны. Действует до конца раунда.",
        "icon": "Faction/Righteousness/Secret_of_Mana.webp",
        "doubledBy": null
      },
      {
        "id": "piety",
        "ru": "Набожность",
        "en": "Piety",
        "level": "advanced",
        "effect": "Герой получает {good:+10%} опыта.",
        "icon": "Faction/Righteousness/Piety.webp",
        "doubledBy": null
      },
      {
        "id": "requiem",
        "ru": "Панихида",
        "en": "Requiem",
        "level": "expert",
        "effect": "Каждый раз, когда погибает любой отряд, герой получает {good:+1} ко всем характеристикам до конца раунда.",
        "icon": "Faction/Righteousness/Requiem.webp",
        "doubledBy": null
      },
      {
        "id": "careforothers",
        "ru": "Забота о ближнем",
        "en": "Care for Others",
        "level": "expert",
        "effect": "Каждый раз, когда герой активирует молитву, активный дружественный отряд мгновенно получает её дар.",
        "icon": "Faction/Righteousness/Care_for_Others.webp",
        "doubledBy": null
      },
      {
        "id": "contemplation",
        "ru": "Созерцание",
        "en": "Contemplation",
        "level": "expert",
        "effect": "Чтение молитв не тратит концентрацию.",
        "icon": "Faction/Righteousness/Contemplation.webp",
        "doubledBy": null
      }
    ],
    "actions": [
      {
        "ru": "Песнь ярости",
        "en": "Song of Wrath",
        "energy": 1,
        "text": "Пока читается эта молитва, в начале своего хода дружественный отряд получает дар ярости: следующая атака отряда наносит {good:+8} урона и ещё {good:+4/8/12} за уровни героя: каждые 2."
      },
      {
        "ru": "Прошение исцеления",
        "en": "Plea for Healing",
        "energy": 1,
        "text": "Пока читается эта молитва, в начале своего хода дружественный отряд получает дар исцеления. Под его действием отряд восстанавливает {good:+12} здоровья и ещё {good:+6/12/18} за уровни героя: каждые 4 — при следующем получении урона (но не больше величины этого урона). Воскрешает павших существ."
      },
      {
        "ru": "Гимн могуществу",
        "en": "Hymn of Power",
        "energy": 1,
        "text": "Пока читается эта молитва, в начале своего хода дружественный отряд получает дар могущества. Под его действием длительность всех положительных эффектов, наложенных на отряд, продлевается на {good:1} раунд и ещё на {good:1} за уровни героя: каждые 10/8/6 — при следующем использовании способности."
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
        "effect": "После победы в бою обращает {good:10%} самого сильного отряда противника в дружественную нежить того же ранга, расходуя некротическую энергию. Она накапливается до 3000 и восполняется каждую неделю.",
        "icon": "Faction/Necromancy/Basic_Necromancy.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутая некромантия",
        "effect": "После победы в бою обращает {good:15%} самого сильного отряда противника в дружественную нежить того же ранга, расходуя некротическую энергию. Она накапливается до 4000 и восполняется каждую неделю.",
        "icon": "Faction/Necromancy/Advanced_Necromancy.webp"
      },
      {
        "level": "expert",
        "name": "Экспертная некромантия",
        "effect": "После победы в бою обращает {good:20%} самого сильного отряда противника в дружественную нежить того же ранга, расходуя некротическую энергию. Она накапливается до 5000 и восполняется каждую неделю.",
        "icon": "Faction/Necromancy/Expert_Necromancy.webp"
      }
    ],
    "subskills": [
      {
        "id": "gravesoil",
        "ru": "Мёртвая земля",
        "en": "Gravesoil",
        "level": "advanced",
        "effect": "Дружественные существа Некрополя наносят {good:+10%} и получают {good:–10%} урона на родной земле.",
        "icon": "Faction/Necromancy/Gravesoil.webp",
        "doubledBy": null
      },
      {
        "id": "soulharvest",
        "ru": "Жатва душ",
        "en": "Soul Harvest",
        "level": "advanced",
        "effect": "После победы в бою герой восстанавливает {good:4} маны.",
        "icon": "Faction/Necromancy/Soul_Harvest.webp",
        "doubledBy": null
      },
      {
        "id": "deathherald",
        "ru": "Вестник смерти",
        "en": "Death Herald",
        "level": "advanced",
        "effect": "{good:+1000} к максимальному количеству некротической энергии героя.",
        "icon": "Faction/Necromancy/Death_Herald.webp",
        "doubledBy": null
      },
      {
        "id": "soulreaper",
        "ru": "Мрачный жнец",
        "en": "Soul Reaper",
        "level": "expert",
        "effect": "{good:–1} к боевому духу и удаче существ противника.",
        "icon": "Faction/Necromancy/Soul_Reaper.webp",
        "doubledBy": null
      },
      {
        "id": "eternalservice",
        "ru": "Вечная служба",
        "en": "Eternal Service",
        "level": "expert",
        "effect": "Новая способность: восстанавливает здоровье выбранной дружественной нежити. Может воскрешать павших существ.",
        "icon": "Faction/Necromancy/Eternal_Service.webp",
        "doubledBy": null
      },
      {
        "id": "fieldsofthedead",
        "ru": "Поля мёртвых",
        "en": "Fields of the Dead",
        "level": "expert",
        "effect": "{good:+50%} к количеству восстанавливаемой некротической энергии.",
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
        "effect": "Генерирует заряды концентрации в начале боя: {good:1}.",
        "icon": "Faction/Murmuring/Basic_Murmuring.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутый шёпот стихий",
        "effect": "Генерирует заряды концентрации в начале боя: {good:2}.",
        "icon": "Faction/Murmuring/Advanced_Murmuring.webp"
      },
      {
        "level": "expert",
        "name": "Экспертный шёпот стихий",
        "effect": "Генерирует заряды концентрации в начале боя: {good:3}.",
        "icon": "Faction/Murmuring/Expert_Murmuring.webp"
      }
    ],
    "subskills": [
      {
        "id": "myceliumgrounds",
        "ru": "Поля мицелия",
        "en": "Mycelium Grounds",
        "level": "advanced",
        "effect": "Дружественные существа Рощи наносят {good:+10%} и получают {good:–10%} урона на родной земле.",
        "icon": "Faction/Murmuring/Mycelium_Grounds.webp",
        "doubledBy": null
      },
      {
        "id": "lifeessence",
        "ru": "Эссенция жизни",
        "en": "Life Essence",
        "level": "advanced",
        "effect": "{good:+1} к максимальному запасу зарядов концентрации.",
        "icon": "Faction/Murmuring/Life_Essence.webp",
        "doubledBy": null
      },
      {
        "id": "childofthewoods",
        "ru": "Дитя лесов",
        "en": "Child of the Woods",
        "level": "advanced",
        "effect": "{good:+20} к максимальной мане.",
        "icon": "Faction/Murmuring/Child_of_the_Woods.webp",
        "doubledBy": null
      },
      {
        "id": "justonemoretime",
        "ru": "Ещё разок",
        "en": "Just One More Time",
        "level": "expert",
        "effect": "За каждый заряд концентрации, потраченный дружественными существами или героем, время восстановления всех его заклинаний снижается на несколько раундов: {good:–1}.",
        "icon": "Faction/Murmuring/Just_One_More_Time.webp",
        "doubledBy": null
      },
      {
        "id": "burstofenergy",
        "ru": "Прилив сил",
        "en": "Burst of Energy",
        "level": "expert",
        "effect": "За каждый заряд концентрации, потраченный дружественными существами или героем, урон, наносимый ударом героя, повышается на {good:5%} за уровень героя до конца раунда.",
        "icon": "Faction/Murmuring/Burst_of_Energy.webp",
        "doubledBy": null
      },
      {
        "id": "strongconnection",
        "ru": "Крепкая связь",
        "en": "Strong Connection",
        "level": "expert",
        "effect": "За каждый заряд концентрации, потраченный дружественными существами или героем, все характеристики героя повышаются на {good:2} до конца раунда.",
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
        "effect": "Раз за раунд создаёт на поле боя кладку яиц. В начале следующего раунда из неё вылупится отряд огненных личинок. Здоровье отряда составляет {good:8%} от здоровья дружественных порождений Роя, а сила их способностей зависит от уровня героя.",
        "icon": "Faction/Summon_Swarm/Basic_Summon_Swarm.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутый призыв роя",
        "effect": "Раз за раунд создаёт на поле боя кладку яиц. В начале следующего раунда из неё вылупится отряд огненных личинок. Здоровье отряда составляет {good:12%} от здоровья дружественных порождений Роя, а сила их способностей зависит от уровня героя.",
        "icon": "Faction/Summon_Swarm/Advanced_Summon_Swarm.webp"
      },
      {
        "level": "expert",
        "name": "Экспертный призыв роя",
        "effect": "Раз за раунд создаёт на поле боя кладку яиц. В начале следующего раунда из неё вылупится отряд огненных личинок. Здоровье отряда составляет {good:16%} от здоровья дружественных порождений Роя, а сила их способностей зависит от уровня героя.",
        "icon": "Faction/Summon_Swarm/Expert_Summon_Swarm.webp"
      }
    ],
    "subskills": [
      {
        "id": "warmthofthenest",
        "ru": "Тепло гнезда",
        "en": "Warmth of the Nest",
        "level": "advanced",
        "effect": "Дружественные существа Роя наносят {good:+10%} и получают {good:–10%} урона на родной земле.",
        "icon": "Faction/Summon_Swarm/Warmth_of_the_Nest.webp",
        "doubledBy": null
      },
      {
        "id": "thychildren",
        "ru": "Дети твои",
        "en": "Thy Children",
        "level": "advanced",
        "effect": "{good:+1} призываемых огненных личинок за каждый уровень героя.",
        "icon": "Faction/Summon_Swarm/Thy_Children.webp",
        "doubledBy": null
      },
      {
        "id": "hivepower",
        "ru": "Сила роя",
        "en": "Hive Power",
        "level": "advanced",
        "effect": "Снижает стоимость способности «Раннее вылупление» на {good:–1}.",
        "icon": "Faction/Summon_Swarm/Hive_Power.webp",
        "doubledBy": null
      },
      {
        "id": "ravage",
        "ru": "Опустошители",
        "en": "Ravage",
        "level": "expert",
        "effect": "Огненные личинки наносят {good:+1} урона.",
        "icon": "Faction/Summon_Swarm/Ravage.webp",
        "doubledBy": null
      },
      {
        "id": "hardenedshells",
        "ru": "Твёрдая скорлупа",
        "en": "Hardened Shells",
        "level": "expert",
        "effect": "Кладка может пережить больше ударов: {good:+1}.",
        "icon": "Faction/Summon_Swarm/Hardened_Shells.webp",
        "doubledBy": null
      },
      {
        "id": "hiveflame",
        "ru": "Пламя роя",
        "en": "Hive Flame",
        "level": "expert",
        "effect": "Призванные личинки существуют на один раунд дольше.",
        "icon": "Faction/Summon_Swarm/Hive_Flame.webp",
        "doubledBy": null
      }
    ],
    "actions": [
      {
        "ru": "Раннее вылупление",
        "en": "Premature Emergence",
        "energy": 2,
        "text": "Мгновенно активирует выбранную кладку яиц, из которой вылупляется отряд огненных личинок."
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
        "effect": "Герой получает {good:+1} к Причастию при победе в бою (но не более 3). Каждое утро Причастие сокращается вдвое. {good:+2,5%} существ до конца боя за уровень Причастия.",
        "icon": "Faction/Abyssal_Communion/Basic_Abyssal_Communion.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутое Причастие к Бездне",
        "effect": "Герой получает {good:+1} к Причастию при победе в бою (но не более 4). Каждое утро Причастие сокращается вдвое. {good:+2,5%} существ до конца боя за уровень Причастия.",
        "icon": "Faction/Abyssal_Communion/Advanced_Abyssal_Communion.webp"
      },
      {
        "level": "expert",
        "name": "Экспертное Причастие к Бездне",
        "effect": "Герой получает {good:+1} к Причастию при победе в бою (но не более 5). Каждое утро Причастие сокращается вдвое. {good:+2,5%} существ до конца боя за уровень Причастия.",
        "icon": "Faction/Abyssal_Communion/Expert_Abyssal_Communion.webp"
      }
    ],
    "subskills": [
      {
        "id": "ourtruehome",
        "ru": "Наш настоящий дом",
        "en": "Our True Home",
        "level": "advanced",
        "effect": "Дружественные существа Раскола наносят {good:+10%} и получают {good:–10%} урона на родной земле.",
        "icon": "Faction/Abyssal_Communion/Our_True_Home.webp",
        "doubledBy": null
      },
      {
        "id": "comprehensibledepths",
        "ru": "Постижимые пучины",
        "en": "Comprehensible Depths",
        "level": "advanced",
        "effect": "Максимальный уровень Причастия героя повышается на {good:1}.",
        "icon": "Faction/Abyssal_Communion/Comprehensible_Depths.webp",
        "doubledBy": null
      },
      {
        "id": "callofthevoid",
        "ru": "Зов пустоты",
        "en": "Call of the Void",
        "level": "advanced",
        "effect": "Каждое утро, до снижения уровня Причастия, восстанавливает {good:2} маны за уровень Причастия.",
        "icon": "Faction/Abyssal_Communion/Call_of_the_Void.webp",
        "doubledBy": null
      },
      {
        "id": "blackice",
        "ru": "Чернолёд",
        "en": "Black Ice",
        "level": "expert",
        "effect": "Заклинания противника стоят {good:+1} маны за уровень Причастия героя.",
        "icon": "Faction/Abyssal_Communion/Black_Ice.webp",
        "doubledBy": null
      },
      {
        "id": "abyssopelagial",
        "ru": "Глубины Бездны",
        "en": "Abyssopelagial",
        "level": "expert",
        "effect": "Уровень Причастия повышается ещё на {good:1} за каждую победу в бою.",
        "icon": "Faction/Abyssal_Communion/Abyssopelagial.webp",
        "doubledBy": null
      },
      {
        "id": "celestialabyss",
        "ru": "Звёздная Бездна",
        "en": "Celestial Abyss",
        "level": "expert",
        "effect": "Ещё {good:+0,5%} существ до конца боя за уровень Причастия.",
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
        "effect": "Раз за раунд позволяет герою выбрать одну из трёх боевых стоек. Каждая стойка даёт {good:+2} к одной из характеристик героя.",
        "icon": "Faction/Triumvirates_Strength/Basic_Triumvirates_Strength.webp"
      },
      {
        "level": "advanced",
        "name": "Продвинутая сила Триумвирата",
        "effect": "Раз за раунд позволяет герою выбрать одну из трёх боевых стоек. Каждая стойка даёт {good:+4} к одной из характеристик героя.",
        "icon": "Faction/Triumvirates_Strength/Advanced_Triumvirates_Strength.webp"
      },
      {
        "level": "expert",
        "name": "Экспертная сила Триумвирата",
        "effect": "Раз за раунд позволяет герою выбрать одну из трёх боевых стоек. Каждая стойка даёт {good:+6} к одной из характеристик героя.",
        "icon": "Faction/Triumvirates_Strength/Expert_Triumvirates_Strength.webp"
      }
    ],
    "subskills": [
      {
        "id": "undergroundpassages",
        "ru": "Подземные пути",
        "en": "Underground Passages",
        "level": "advanced",
        "effect": "Дружественные существа Подземелья наносят {good:+10%} и получают {good:–10%} урона на родной земле.",
        "icon": "Faction/Triumvirates_Strength/Underground_Passages.webp",
        "doubledBy": null
      },
      {
        "id": "alvarianexpertise",
        "ru": "Альварский опыт",
        "en": "Alvarian Expertise",
        "level": "advanced",
        "effect": "Когда герой выбирает боевую стойку, он также частично снижает соответствующую характеристику героя противника на время действия стойки.",
        "icon": "Faction/Triumvirates_Strength/Alvarian_Expertise.webp",
        "doubledBy": null
      },
      {
        "id": "undergroundmanapools",
        "ru": "Подземные источники маны",
        "en": "Underground Mana Pools",
        "level": "advanced",
        "effect": "Получает временную ману при выборе боевой стойки: {good:+3.}",
        "icon": "Faction/Triumvirates_Strength/Underground_Mana_Pools.webp",
        "doubledBy": null
      },
      {
        "id": "jackofalltrades",
        "ru": "Мастер на все руки",
        "en": "Jack of All Trades",
        "level": "expert",
        "effect": "Когда герой выбирает боевую стойку, он повышает соответствующую характеристику на {good:5%} до конца боя.",
        "icon": "Faction/Triumvirates_Strength/Jack_of_All_Trades.webp",
        "doubledBy": null
      },
      {
        "id": "flow",
        "ru": "Состояние потока",
        "en": "Flow",
        "level": "expert",
        "effect": "Генерирует заряды концентрации при выборе боевой стойки: {good:1}.",
        "icon": "Faction/Triumvirates_Strength/Flow.webp",
        "doubledBy": null
      },
      {
        "id": "opportunists",
        "ru": "Оппортунисты",
        "en": "Opportunists",
        "level": "expert",
        "effect": "{good:+1} к инициативе дружественных существ.",
        "icon": "Faction/Triumvirates_Strength/Opportunists.webp",
        "doubledBy": null
      }
    ],
    "actions": [
      {
        "ru": "Стойка дракона",
        "en": "Dragon Stance",
        "energy": null,
        "text": "{good:+2/4/6} к силе магии героя. Одновременно может быть активна только одна боевая стойка."
      },
      {
        "ru": "Стойка эльфа",
        "en": "Dark Elf Stance",
        "energy": null,
        "text": "{good:+2/4/6} к защите героя. Одновременно может быть активна только одна боевая стойка."
      },
      {
        "ru": "Стойка минотавра",
        "en": "Minotaur Stance",
        "energy": null,
        "text": "{good:+2/4/6} к атаке героя. Одновременно может быть активна только одна боевая стойка."
      }
    ]
  }
]

// Английская страница: модуль дожидается своих английских текстов — см. en/overlay.ts
if (globalThis.document?.documentElement.lang === 'en') {
  const [{ applyEnglish }, { EN }] = await Promise.all([
    import('./en/overlay'),
    import('./en/skills'),
  ])
  applyEnglish('skills', { SKILL_CATEGORIES, SKILLS }, EN)
}
