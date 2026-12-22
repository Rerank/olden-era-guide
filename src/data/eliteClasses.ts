// Таланты и элитные классы — с патча 0.82.24. Ведутся вручную: тексты — по списку
// изменений патча и описаниям в файлах игры (oldenera.gg), иконки — оттуда же.
import type { EliteClass, Talent } from './types'

/**
 * Правила получения — те, что показывает раздел. Числа здесь, чтобы
 * тексты и проверки брали их из одного места.
 */
export const TALENT_RULES = {
  /** уровни, на которых герою всегда предлагают выбор из трёх талантов */
  guaranteed: [8, 18, 50],
  /** уровни, где один из предложенных навыков может оказаться талантом, и шанс */
  chance: [
    { from: 30, to: 39, percent: 50 },
    { from: 40, to: 49, percent: 100 },
  ],
}

export const TALENTS: Talent[] = [
  {
    id: 'warrior',
    ru: 'Воитель',
    en: 'Warrior',
    effect: '+10% к атаке героя.',
    icon: 'Talents/Warrior.webp',
  },
  {
    id: 'custodian',
    ru: 'Хранитель',
    en: 'Custodian',
    effect: '+10% к защите героя.',
    icon: 'Talents/Custodian.webp',
  },
  {
    id: 'wizard',
    ru: 'Волшебник',
    en: 'Wizard',
    effect: '+10% к силе магии героя.',
    icon: 'Talents/Wizard.webp',
  },
  {
    id: 'scientist',
    ru: 'Учёный',
    en: 'Scientist',
    effect: '+10% к знаниям героя.',
    icon: 'Talents/Scientist.webp',
  },
  {
    id: 'blademaster',
    ru: 'Фехтовальщик',
    en: 'Blademaster',
    effect: 'Удар героя наносит {good:+10} базового урона.',
    icon: 'Talents/Blademaster.webp',
  },
  {
    id: 'swiftfoot',
    ru: 'Скороход',
    en: 'Swiftfoot',
    effect: 'Герой получает {good:+15} к очкам движения.',
    icon: 'Talents/Swiftfoot.webp',
  },
  {
    id: 'pioneer',
    ru: 'Первопроходец',
    en: 'Pioneer',
    effect: 'Герой передвигается по пересечённой местности без штрафа.',
    icon: 'Talents/Pioneer.webp',
  },
  {
    id: 'monk',
    ru: 'Монах',
    en: 'Monk',
    effect: 'Каждое утро герой восстанавливает {good:+15%} маны.',
    icon: 'Talents/Monk.webp',
  },
  {
    id: 'battlemage',
    ru: 'Боевой маг',
    en: 'Battlemage',
    effect: 'Снижает время восстановления всех заклинаний на несколько раундов: {good:–1}.',
    icon: 'Talents/Battlemage.webp',
  },
  {
    id: 'sage',
    ru: 'Мудрец',
    en: 'Sage',
    effect: '{good:+1} к уровню всех боевых заклинаний героя.',
    icon: 'Talents/Sage.webp',
  },
  {
    id: 'stargazer',
    ru: 'Звездочёт',
    en: 'Stargazer',
    effect:
      'Герой может изучать заклинания высшей нейтральной магии, открытые в обсерватории, не посещая гильдию магов.',
    icon: 'Talents/Stargazer.webp',
  },
  {
    id: 'fortuneschosen',
    ru: 'Избранник фортуны',
    en: 'Fortune’s Chosen',
    effect:
      'Шанс, что герой нанесёт удачный удар или обнулит восстановление удара героя, повышается в {good:2} раза.',
    icon: 'Talents/Fortunes_Chosen.webp',
  },
  {
    id: 'grandmaster',
    ru: 'Грандмастер',
    en: 'Grandmaster',
    effect:
      'Увеличивает область расстановки дружественных существ в тактической фазе на {good:1} ряд.',
    icon: 'Talents/Grandmaster.webp',
  },
  {
    id: 'summoner',
    ru: 'Призыватель',
    en: 'Summoner',
    effect: 'Позволяет призывать существ на любой свободный гекс.',
    icon: 'Talents/Summoner.webp',
  },
  {
    id: 'treasurehunter',
    ru: 'Кладоискатель',
    en: 'Treasure Hunter',
    effect: 'Повышает количество золота и ресурсов, найденных на карте, на {good:15%}.',
    icon: 'Talents/Treasure_Hunter.webp',
  },
  {
    id: 'gifted',
    ru: 'Одарённый',
    en: 'Gifted',
    effect: 'Снимает ограничение на повторное использование школы магии в бою.',
    icon: 'Talents/Gifted.webp',
  },
  {
    id: 'folkhero',
    ru: 'Народный герой',
    en: 'Folk Hero',
    effect: 'Герой получает {good:+25%} очков законов.',
    icon: 'Talents/Folk_Hero.webp',
  },
  {
    id: 'spy',
    ru: 'Шпион',
    en: 'Spy',
    effect: 'Видит точную информацию о героях противников в утроенном радиусе своего обзора.',
    icon: 'Talents/Spy.webp',
  },
  {
    id: 'conjurer',
    ru: 'Заклинатель',
    en: 'Conjurer',
    effect:
      'Герой наносит {good:+10%} урона заклинаниями, а наложенные им положительные и отрицательные эффекты длятся на несколько раундов дольше: {good:+1}.',
    icon: 'Talents/Conjurer.webp',
  },
  {
    id: 'jackofalltrades',
    ru: 'Мастер на все руки',
    en: 'Jack-of-All-Trades',
    effect: 'Герой получает {good:+1} к атаке, защите, силе магии и знаниям.',
    icon: 'Talents/Jack-of-All-Trades.webp',
  },
]

/** Порядок — как в игре: фракции по порядку калькулятора, в фракции — воин, маг, общие. */
export const ELITE_CLASSES: EliteClass[] = [
  // Храм
  {
    id: 'paragon',
    ru: 'Идеал',
    en: 'Paragon',
    faction: 'temple',
    type: 'might',
    talents: ['warrior', 'custodian'],
    effect: 'Все дружественные существа всегда наносят максимальный и получают минимальный урон.',
    icon: 'Classes/Paragon.webp',
  },
  {
    id: 'ascendant',
    ru: 'Преемник',
    en: 'Ascendant',
    faction: 'temple',
    type: 'magic',
    talents: ['scientist', 'monk'],
    effect: 'Все заклинания героя всегда стоят {good:0} маны.',
    icon: 'Classes/Ascendant.webp',
  },
  {
    id: 'grandinquisitor',
    ru: 'Великий инквизитор',
    en: 'Grand Inquisitor',
    faction: 'temple',
    type: 'both',
    talents: ['gifted', 'spy'],
    effect: 'Герой противника может использовать каждое заклинание только один раз за бой.',
    icon: 'Classes/Grand_Inquisitor.webp',
  },
  {
    id: 'lifekeeper',
    ru: 'Хранитель жизни',
    en: 'Lifekeeper',
    faction: 'temple',
    type: 'both',
    talents: ['folkhero', 'sage'],
    effect:
      'После победы в бою выжившие дружественные отряды воскрешают всех погибших в бою существ.',
    icon: 'Classes/Lifekeeper.webp',
  },

  // Некрополь
  {
    id: 'harbingerofdoom',
    ru: 'Глашатай рока',
    en: 'Harbinger of Doom',
    faction: 'necropolis',
    type: 'might',
    talents: ['warrior', 'fortuneschosen'],
    effect:
      'Существа противника имеют минимальную для них удачу и всегда наносят неудачный удар при атаке.',
    icon: 'Classes/Harbinger_of_Doom.webp',
  },
  {
    id: 'soulweaver',
    ru: 'Ткач душ',
    en: 'Soulweaver',
    faction: 'necropolis',
    type: 'magic',
    talents: ['wizard', 'summoner'],
    effect:
      'После гибели отряда противника в бою из его трупа появляется временный дружественный отряд призраков.',
    icon: 'Classes/Soulweaver.webp',
  },
  {
    id: 'chronomancer',
    ru: 'Хрономант',
    en: 'Chronomancer',
    faction: 'necropolis',
    type: 'both',
    talents: ['monk', 'battlemage'],
    effect: 'Герой ежедневно восполняет запас некротической энергии до максимума.',
    icon: 'Classes/Chronomancer.webp',
  },
  {
    id: 'ferrymanofsouls',
    ru: 'Паромщик душ',
    en: 'Ferryman of Souls',
    faction: 'necropolis',
    type: 'both',
    talents: ['swiftfoot', 'treasurehunter'],
    effect: 'Герой может обращать любых существ в своей армии в нежить того же ранга.',
    icon: 'Classes/Ferryman_of_Souls.webp',
  },

  // Роща
  {
    id: 'defenderoftheforest',
    ru: 'Защитник леса',
    en: 'Defender of the Forest',
    faction: 'grove',
    type: 'might',
    talents: ['pioneer', 'fortuneschosen'],
    effect:
      'Дружественные существа имеют максимальную для них удачу и всегда наносят удачный удар при атаке.',
    icon: 'Classes/Defender_of_the_Forest.webp',
  },
  {
    id: 'archdruid',
    ru: 'Архидруид',
    en: 'Archdruid',
    faction: 'grove',
    type: 'magic',
    talents: ['sage', 'stargazer'],
    effect:
      'Повышает уровень всех заклинаний героя, принадлежащих к школам магии, до максимального.',
    icon: 'Classes/Archdruid.webp',
  },
  {
    id: 'wielderofnature',
    ru: 'Повелитель природы',
    en: 'Wielder of Nature',
    faction: 'grove',
    type: 'both',
    talents: ['battlemage', 'grandmaster'],
    effect: 'В начале каждого раунда генерирует максимум зарядов концентрации.',
    icon: 'Classes/Wielder_of_Nature.webp',
  },
  {
    id: 'heavensfury',
    ru: 'Гнев небес',
    en: 'Heaven’s Fury',
    faction: 'grove',
    type: 'both',
    talents: ['blademaster', 'conjurer'],
    effect: 'Удар героя наносит урон всем отрядам противника в пределах одного гекса от цели.',
    icon: 'Classes/Heavens_Fury.webp',
  },

  // Рой: все четыре класса — и для воинов, и для магов
  {
    id: 'hiveguardian',
    ru: 'Страж роя',
    en: 'Hive Guardian',
    faction: 'hive',
    type: 'both',
    talents: ['swiftfoot', 'pioneer'],
    effect: 'Герой получает способность летать.',
    icon: 'Classes/Hive_Guardian.webp',
  },
  {
    id: 'souleater',
    ru: 'Пожиратель душ',
    en: 'Soul Eater',
    faction: 'hive',
    type: 'both',
    talents: ['warrior', 'wizard'],
    effect:
      'Новая боевая способность: герой пожирает выбранный труп, получая {good:+1} к атаке, защите и силе магии до конца боя.',
    icon: 'Classes/Soul_Eater.webp',
  },
  {
    id: 'progenitor',
    ru: 'Прародитель',
    en: 'Progenitor',
    faction: 'hive',
    type: 'both',
    talents: ['treasurehunter', 'folkhero'],
    effect: '{good:+100%} к приросту всех существ во всех ваших городах.',
    icon: 'Classes/Progenitor.webp',
  },
  {
    id: 'broodkeeper',
    ru: 'Хранитель выводка',
    en: 'Broodkeeper',
    faction: 'hive',
    type: 'both',
    talents: ['grandmaster', 'summoner'],
    effect: 'Удваивает характеристики призываемых огненных личинок.',
    icon: 'Classes/Broodkeeper.webp',
  },

  // Раскол
  {
    id: 'unseen',
    ru: 'Незримый',
    en: 'Unseen',
    faction: 'schism',
    type: 'might',
    talents: ['grandmaster', 'spy'],
    effect: 'В начале каждого раунда противник теряет все заряды концентрации.',
    icon: 'Classes/Unseen.webp',
  },
  {
    id: 'unfathomable',
    ru: 'Непостижимый',
    en: 'Unfathomable',
    faction: 'schism',
    type: 'magic',
    talents: ['custodian', 'conjurer'],
    effect: 'Все существа противника всегда наносят минимальный и получают максимальный урон.',
    icon: 'Classes/Unfathomable.webp',
  },
  {
    id: 'unstoppable',
    ru: 'Неудержимый',
    en: 'Unstoppable',
    faction: 'schism',
    type: 'both',
    talents: ['blademaster', 'jackofalltrades'],
    effect: 'Герой получает {good:+5} к атаке, защите, силе магии и знаниям.',
    icon: 'Classes/Unstoppable.webp',
  },
  {
    id: 'unfeeling',
    ru: 'Неумолимый',
    en: 'Unfeeling',
    faction: 'schism',
    type: 'both',
    talents: ['scientist', 'summoner'],
    effect:
      'Новая боевая способность: герой убивает выбранный дружественный отряд и восстанавливает столько маны, сколько существ было в отряде.',
    icon: 'Classes/Unfeeling.webp',
  },

  // Подземелье
  {
    id: 'protectorofjadame',
    ru: 'Защитник Джадама',
    en: 'Protector of Jadame',
    faction: 'dungeon',
    type: 'might',
    talents: ['blademaster', 'custodian'],
    effect: 'Удар героя наносит {good:+2} урона за каждую единицу характеристик героя.',
    icon: 'Classes/Protector_of_Jadame.webp',
  },
  {
    id: 'grandspellcaster',
    ru: 'Великий заклинатель',
    en: 'Grand Spellcaster',
    faction: 'dungeon',
    type: 'magic',
    talents: ['sage', 'gifted'],
    effect: 'Герой может использовать все заклинания, принадлежащие школам магии.',
    icon: 'Classes/Grand_Spellcaster.webp',
  },
  {
    id: 'overlordofjadame',
    ru: 'Владыка Джадама',
    en: 'Overlord of Jadame',
    faction: 'dungeon',
    type: 'both',
    talents: ['stargazer', 'treasurehunter'],
    effect:
      'В самом начале дня приносит {good:+5%} от имеющихся у игрока ресурсов (но не менее 1).',
    icon: 'Classes/Overlord_of_Jadame.webp',
  },
  {
    id: 'triumvirateemissary',
    ru: 'Посланник Триумвирата',
    en: 'Triumvirate Emissary',
    faction: 'dungeon',
    type: 'both',
    talents: ['spy', 'jackofalltrades'],
    effect: 'Герой получает {good:+20%} к атаке, защите и силе магии.',
    icon: 'Classes/Triumvirate_Emissary.webp',
  },
]

// Английская страница: модуль дожидается своих английских текстов — см. en/overlay.ts
if (globalThis.document?.documentElement.lang === 'en') {
  const [{ applyEnglish }, { EN }] = await Promise.all([
    import('./en/overlay'),
    import('./en/eliteClasses'),
  ])
  applyEnglish('eliteClasses', { TALENT_RULES, TALENTS, ELITE_CLASSES }, EN)
}
