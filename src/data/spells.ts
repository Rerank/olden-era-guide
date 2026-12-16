// Сгенерировано scripts/import/spells.py из Olden_Era_Заклинания.xlsx.
// Правки руками перезапишет следующий импорт — исправлять в генераторе.
import type { School, Spell } from './types'

export const SCHOOLS: School[] = [
  {
    "id": "daylight",
    "name": "Магия дня",
    "short": "Дня"
  },
  {
    "id": "nightshade",
    "name": "Магия ночи",
    "short": "Ночи"
  },
  {
    "id": "arcane",
    "name": "Арканная магия",
    "short": "Арканная"
  },
  {
    "id": "primal",
    "name": "Первородная магия",
    "short": "Первородная"
  },
  {
    "id": "neutral",
    "name": "Нейтральная магия",
    "short": "Нейтральная"
  }
]

export const SPELLS: Spell[] = [
  {
    "id": "healingwater",
    "ru": "Целебная вода",
    "en": "Healing Water",
    "school": "daylight",
    "rank": 1,
    "adventure": false,
    "mana": 5,
    "levels": [
      "Лечит свой отряд на 50 + 5 × СМ без воскрешения. Не действует на нежить, воплощения и конструкты.",
      "Лечение 50 + 10 × СМ",
      "Повторное лечение в начале следующего раунда",
      "Все свои отряды"
    ],
    "masterful": "Снимает с союзников все отрицательные эффекты",
    "heroLevel": null,
    "icon": "Daylight/Healing_Water.webp"
  },
  {
    "id": "blessing",
    "ru": "Благословение",
    "en": "Blessing",
    "school": "daylight",
    "rank": 1,
    "adventure": false,
    "mana": 7,
    "levels": [
      "Обычные атаки своего отряда наносят на 15% больше урона. На нежить не действует. Срок — 1 раунд + 1 за каждые 4 СМ.",
      "Урон +20%",
      "Все свои отряды",
      "Урон +30%"
    ],
    "masterful": "Цель всегда наносит максимальный урон",
    "heroLevel": null,
    "icon": "Daylight/Blessing.webp"
  },
  {
    "id": "haste",
    "ru": "Ускорение",
    "en": "Haste",
    "school": "daylight",
    "rank": 1,
    "adventure": false,
    "mana": 8,
    "levels": [
      "Скорость своего отряда +2. Срок — 2 раунда + 1 за каждые 4 СМ.",
      "Скорость +4",
      "Снимает «Паутину»",
      "Скорость +6"
    ],
    "masterful": "Все свои отряды",
    "heroLevel": null,
    "icon": "Daylight/Haste.webp"
  },
  {
    "id": "shortenshadow",
    "ru": "Укоротить тень",
    "en": "Shorten Shadow",
    "school": "daylight",
    "rank": 1,
    "adventure": false,
    "mana": 6,
    "levels": [
      "Атака и защита вражеского отряда −2. Срок — 1 раунд + 1 за каждые 4 СМ.",
      "Штраф растёт каждый раунд",
      "Снимает «Удлинить тень»",
      "Все враги"
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Daylight/Shorten_Shadow.webp"
  },
  {
    "id": "fromabirdseye",
    "ru": "Небесное око",
    "en": "From a Bird's Eye",
    "school": "daylight",
    "rank": 2,
    "adventure": true,
    "mana": 10,
    "levels": [
      "Открывает границы территорий даже под туманом войны.",
      "Цена 6 маны",
      "Показывает всех вражеских героев",
      "Показывает все города"
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Daylight/From_a_Birds_Eye.webp"
  },
  {
    "id": "favorablewind",
    "ru": "Благоприятный ветер",
    "en": "Favorable Wind",
    "school": "daylight",
    "rank": 2,
    "adventure": false,
    "mana": 10,
    "levels": [
      "Выстрелы и удары на расстоянии у своего отряда наносят на 20% больше урона. Срок — 1 раунд + 1 за каждые 5 СМ.",
      "Урон +30%",
      "Урон +40%",
      "Стрельба без штрафа"
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Daylight/Favorable_Wind.webp"
  },
  {
    "id": "weakeningray",
    "ru": "Ослабляющий луч",
    "en": "Weakening Ray",
    "school": "daylight",
    "rank": 2,
    "adventure": false,
    "mana": 10,
    "levels": [
      "В этом раунде враг теряет 1 контратаку.",
      "Цена 6 маны",
      "Цель теряет все контратаки в этом раунде",
      "Все враги"
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Daylight/Weakening_Ray.webp"
  },
  {
    "id": "innerlight",
    "ru": "Внутренний свет",
    "en": "Inner Light",
    "school": "daylight",
    "rank": 2,
    "adventure": false,
    "mana": 8,
    "levels": [
      "Сокращает сроки вредных эффектов на своём отряде на 2 раунда и ещё на 1 за каждые 5 СМ. Не действует на нежить и конструкты.",
      "Базовое сокращение на 3 раунда",
      "Затрагивает и соседние свои отряды",
      "Все свои отряды"
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Daylight/Inner_Light.webp"
  },
  {
    "id": "songofpower",
    "ru": "Прилив сил",
    "en": "Song of Power",
    "school": "daylight",
    "rank": 3,
    "adventure": false,
    "mana": 6,
    "levels": [
      "Способности своего отряда сразу готовы к применению. Не действует на конструкты.",
      "Снимает запреты на атаки и способности",
      "Возвращает и исчерпанные заряды способностей",
      "Все свои отряды"
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Daylight/Song_of_Power.webp"
  },
  {
    "id": "riposte",
    "ru": "Парирование",
    "en": "Riposte",
    "school": "daylight",
    "rank": 3,
    "adventure": false,
    "mana": 10,
    "levels": [
      "Свой отряд отвечает на удар до атаки врага. Срок — 1 раунд + 1 за каждые 6 СМ.",
      "Контратаки наносят на 20% больше урона",
      "Ещё 1 контратака за раунд",
      "Все свои отряды"
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Daylight/Riposte.webp"
  },
  {
    "id": "taunt",
    "ru": "Провокация",
    "en": "Taunt",
    "school": "daylight",
    "rank": 3,
    "adventure": false,
    "mana": 11,
    "levels": [
      "Враги в радиусе 2 гексов от выбранного союзника могут атаковать только его. Каждый случай урона сокращает действие на 1 раунд. Срок — 1 раунд + 1 за каждые 6 СМ.",
      "Радиус 3 гекса",
      "Базовая длительность 3 раунда",
      "Радиус 4 гекса"
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Daylight/Taunt.webp"
  },
  {
    "id": "arinastouch",
    "ru": "Прикосновение Арины",
    "en": "Arina's Touch",
    "school": "daylight",
    "rank": 3,
    "adventure": false,
    "mana": 14,
    "levels": [
      "У своего отряда инициатива +1 и максимальное здоровье +10%. Срок — 1 раунд + 1 за каждые 6 СМ.",
      "Здоровье +20%",
      "Все свои отряды",
      "Удваивает бонус к инициативе"
    ],
    "masterful": "Скорость цели дополнительно +1",
    "heroLevel": null,
    "icon": "Daylight/Arinas_Touch.webp"
  },
  {
    "id": "radiantarmor",
    "ru": "Лучезарная броня",
    "en": "Radiant Armor",
    "school": "daylight",
    "rank": 4,
    "adventure": false,
    "mana": 22,
    "levels": [
      "Свой отряд получает на 15% меньше урона. Срок — 1 раунд + 1 за каждые 7 СМ.",
      "Снижение на 25%",
      "Все свои отряды",
      "Снижение на 35%"
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Daylight/Radiant_Armor.webp"
  },
  {
    "id": "heavenlyblades",
    "ru": "Небесные клинки",
    "en": "Heavenly Blades",
    "school": "daylight",
    "rank": 4,
    "adventure": false,
    "mana": 21,
    "levels": [
      "Обычная атака союзника наносит ещё 35 чистого урона и лечит на столько же без воскрешения. Лечение не действует на нежить, воплощения и конструкты. Срок — 1 раунд + 1 за каждые 7 СМ.",
      "Бонус к урону +75",
      "Все свои отряды",
      "Дополнительный урон убивает призванных и временных существ сразу"
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Daylight/Heavenly_Blades.webp"
  },
  {
    "id": "vengeance",
    "ru": "Возмездие",
    "en": "Vengeance",
    "school": "daylight",
    "rank": 4,
    "adventure": false,
    "mana": 16,
    "levels": [
      "При атаке на выбранного союзника в ближнем бою нападающий получает 60 + 15 × СМ магического урона. Срок — 1 раунд + 1 за каждые 7 СМ.",
      "Базовая длительность 3 раунда",
      "Урон 60 + 20 × СМ",
      "Срабатывает при любых обычных атаках"
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Daylight/Vengeance.webp"
  },
  {
    "id": "clearfog",
    "ru": "Разогнать туман",
    "en": "Clear Fog",
    "school": "daylight",
    "rank": 4,
    "adventure": true,
    "mana": 14,
    "levels": [
      "Раз в день открывает участок радиусом 5 клеток вокруг точки на расстоянии до 2 радиусов обзора героя.",
      "Дальность до 3 радиусов обзора",
      "Открывает радиус 8 клеток",
      "Можно выбрать любую точку"
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Daylight/Clear_Fog.webp"
  },
  {
    "id": "judgement",
    "ru": "Кара",
    "en": "Judgement",
    "school": "daylight",
    "rank": 5,
    "adventure": false,
    "mana": 30,
    "levels": [
      "Четыре удара по врагу суммарно наносят 200 + 30 × СМ магического урона.",
      "400 + 30 × СМ",
      "400 + 40 × СМ",
      "400 + 60 × СМ"
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Daylight/Judgement.webp"
  },
  {
    "id": "arinaschosen",
    "ru": "Избранник Арины",
    "en": "Arina's Chosen",
    "school": "daylight",
    "rank": 5,
    "adventure": false,
    "mana": 18,
    "levels": [
      "На 2 раунда защищает отряд от падения численности ниже 20% от текущей. При получении урона срок сокращается на 1 раунд.",
      "Порог 35%",
      "Длительность 4 раунда",
      "Порог 50%"
    ],
    "masterful": "Даёт цели ещё 1 ход",
    "heroLevel": null,
    "icon": "Daylight/Arinas_Chosen.webp"
  },
  {
    "id": "unnaturalcalm",
    "ru": "Странный покой",
    "en": "Unnatural Calm",
    "school": "nightshade",
    "rank": 1,
    "adventure": false,
    "mana": 6,
    "levels": [
      "Обычные атаки врага наносят на 15% меньше урона. Срок — 1 раунд + 1 за каждые 4 СМ.",
      "Урон −20%",
      "Все враги",
      "Урон −30%"
    ],
    "masterful": "Цель всегда наносит минимальный урон",
    "heroLevel": null,
    "icon": "Nightshade/Unnatural_Calm.webp"
  },
  {
    "id": "enlargeshadow",
    "ru": "Удлинить тень",
    "en": "Enlarge Shadow",
    "school": "nightshade",
    "rank": 1,
    "adventure": false,
    "mana": 7,
    "levels": [
      "Атака и защита своего отряда +2. Срок — 1 раунд + 1 за каждые 4 СМ.",
      "Бонус растёт каждый раунд",
      "Снимает «Укоротить тень»",
      "Все свои отряды"
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Nightshade/Enlarge_Shadow.webp"
  },
  {
    "id": "despair",
    "ru": "Отчаяние",
    "en": "Despair",
    "school": "nightshade",
    "rank": 1,
    "adventure": false,
    "mana": 11,
    "levels": [
      "В начале хода проклятый враг получает 10 + 10 × СМ чистого урона. Проклятия складываются. Срок — 1 раунд + 1 за каждые 4 СМ.",
      "Базовая длительность 2 раунда",
      "Урон +50%",
      "Затрагивает соседних врагов"
    ],
    "masterful": "Действует на противников любого вида",
    "heroLevel": null,
    "icon": "Nightshade/Despair.webp"
  },
  {
    "id": "fataldecay",
    "ru": "Разложение",
    "en": "Fatal Decay",
    "school": "nightshade",
    "rank": 1,
    "adventure": false,
    "mana": 4,
    "levels": [
      "Враг не может лечиться. Запрет остаётся и после гибели. Срок — 2 раунда + 1 за каждые 4 СМ.",
      "Максимум здоровья −20%",
      "Эффект нельзя снять",
      "Максимум здоровья −30%"
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Nightshade/Fatal_Decay.webp"
  },
  {
    "id": "readminds",
    "ru": "Чтение мыслей",
    "en": "Read Minds",
    "school": "nightshade",
    "rank": 2,
    "adventure": true,
    "mana": 10,
    "levels": [
      "Раскрывает точные сведения о нейтральных армиях в пределах 3 радиусов обзора героя.",
      "Цена 7 маны",
      "Добавляет сведения о вражеских героях",
      "Добавляет сведения о вражеских городах"
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Nightshade/Read_Minds.webp"
  },
  {
    "id": "web",
    "ru": "Паутина",
    "en": "Web",
    "school": "nightshade",
    "rank": 2,
    "adventure": false,
    "mana": 9,
    "levels": [
      "Скорость врага −2. Срок — 2 раунда + 1 за каждые 5 СМ.",
      "Скорость −3",
      "Снимает «Ускорение»",
      "Скорость −4"
    ],
    "masterful": "Все враги",
    "heroLevel": null,
    "icon": "Nightshade/Web.webp"
  },
  {
    "id": "shadecloak",
    "ru": "Покров тьмы",
    "en": "Shade Cloak",
    "school": "nightshade",
    "rank": 2,
    "adventure": false,
    "mana": 7,
    "levels": [
      "Свой отряд нельзя выбрать целью до его первого действия или конца раунда.",
      "Урон первой атаки под покровом +25%",
      "Цена 4 маны",
      "Урон первой атаки +50%"
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Nightshade/Shade_Cloak.webp"
  },
  {
    "id": "umbralgrip",
    "ru": "Хватка теней",
    "en": "Umbral Grip",
    "school": "nightshade",
    "rank": 2,
    "adventure": false,
    "mana": 10,
    "levels": [
      "Враг получает 40 + 10 × СМ чистого урона. Эффекты его не меняют.",
      "40 + 15 × СМ",
      "40 + 20 × СМ",
      "Дополнительно убивает 1 существо до 7-го ранга включительно"
    ],
    "masterful": "Затрагивает и соседних врагов",
    "heroLevel": null,
    "icon": "Nightshade/Umbral_Grip.webp"
  },
  {
    "id": "silence",
    "ru": "Немота",
    "en": "Silence",
    "school": "nightshade",
    "rank": 3,
    "adventure": false,
    "mana": 5,
    "levels": [
      "Враг не может применять способности и приносить очки концентрации. Не действует на воплощения и конструкты. Срок — 1 раунд + 1 за каждые 6 СМ.",
      "Базовая длительность 2 раунда",
      "Затрагивает соседних врагов",
      "Все враги"
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Nightshade/Silence.webp"
  },
  {
    "id": "nairasveil",
    "ru": "Вуаль Наиры",
    "en": "Naira's Veil",
    "school": "nightshade",
    "rank": 3,
    "adventure": true,
    "mana": 16,
    "levels": [
      "Раз в день скрывает героя от врагов туманом войны радиусом 8 клеток, пока его не рассеют.",
      "Цена 12 маны",
      "Радиус 10 клеток",
      "Радиус 14 клеток"
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Nightshade/Nairas_Veil.webp"
  },
  {
    "id": "sleep",
    "ru": "Сон",
    "en": "Sleep",
    "school": "nightshade",
    "rank": 3,
    "adventure": false,
    "mana": 13,
    "levels": [
      "Враг бездействует 2 раунда или до первого урона. После пробуждения не заснёт до конца боя. Иммунитет у порождений Роя, нежити, воплощений и конструктов.",
      "Сон на 3 раунда",
      "Сон на 4 раунда",
      "Урон сокращает сон на 2 раунда вместо пробуждения"
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Nightshade/Sleep.webp"
  },
  {
    "id": "twilight",
    "ru": "Сумерки",
    "en": "Twilight",
    "school": "nightshade",
    "rank": 3,
    "adventure": false,
    "mana": 16,
    "levels": [
      "Вражеский отряд лишается возможности стрелять. Срок — 1 раунд + 1 за каждые 6 СМ.",
      "Базовая длительность 2 раунда",
      "Урон цели в ближнем бою −15%",
      "Все враги"
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Nightshade/Twilight.webp"
  },
  {
    "id": "vulnerability",
    "ru": "Уязвимость",
    "en": "Vulnerability",
    "school": "nightshade",
    "rank": 4,
    "adventure": false,
    "mana": 8,
    "levels": [
      "Враг получает на 20% больше урона. Срок — 1 раунд + 1 за каждые 7 СМ.",
      "Получаемый урон +30%",
      "Цель всегда получает максимальный урон",
      "Затрагивает соседних врагов"
    ],
    "masterful": "Позволяет складывать эффекты",
    "heroLevel": null,
    "icon": "Nightshade/Vulnerability.webp"
  },
  {
    "id": "summonstarchild",
    "ru": "Призыв детей звёзд",
    "en": "Summon Starchild",
    "school": "nightshade",
    "rank": 4,
    "adventure": false,
    "mana": 20,
    "levels": [
      "До конца боя призывает 8 + 1 × СМ детей звёзд на гекс рядом с любым союзником.",
      "Дальность 2 гекса",
      "Отряд может применять способности",
      "Численность 8 + 2 × СМ"
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Nightshade/Summon_Starchild.webp"
  },
  {
    "id": "berserk",
    "ru": "Берсерк",
    "en": "Berserk",
    "school": "nightshade",
    "rank": 4,
    "adventure": false,
    "mana": 16,
    "levels": [
      "Отряд немедленно атакует ближайшую доступную цель любой стороны. Воплощения и конструкты невосприимчивы.",
      "Урон атаки +10%",
      "Урон атаки +20%",
      "Урон атаки +30%"
    ],
    "masterful": "Затрагивает все отряды рядом с целью",
    "heroLevel": null,
    "icon": "Nightshade/Berserk.webp"
  },
  {
    "id": "nairaskiss",
    "ru": "Поцелуй Наиры",
    "en": "Naira's Kiss",
    "school": "nightshade",
    "rank": 5,
    "adventure": false,
    "mana": 18,
    "levels": [
      "За каждое действие отмеченный враг получает 150 + 15 × СМ магического урона. Срок — 1 раунд + 1 за каждые 8 СМ.",
      "200 + 15 × СМ",
      "200 + 20 × СМ",
      "За каждое действие −1 к скорости и инициативе. Штрафы складываются"
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Nightshade/Nairas_Kiss.webp"
  },
  {
    "id": "coupdegrace",
    "ru": "Удар милосердия",
    "en": "Coup de Grâce",
    "school": "nightshade",
    "rank": 5,
    "adventure": false,
    "mana": 24,
    "levels": [
      "После получения урона враг погибает, если осталось не более 20% от начальной численности отряда. Срок — 1 раунд + 1 за каждые 8 СМ.",
      "Порог 25%",
      "Порог 35%",
      "Все враги"
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Nightshade/Coup_de_Grace.webp"
  },
  {
    "id": "shadowarmy",
    "ru": "Армия теней",
    "en": "Shadow Army",
    "school": "nightshade",
    "rank": 5,
    "adventure": false,
    "mana": 35,
    "levels": [
      "Временно увеличивает свой отряд на 15% + 0,5% × СМ. Число временных существ не превышает 100% текущего числа постоянных.",
      "Базовый прирост 20%",
      "Базовый прирост 30%",
      "За каждое очко СМ +1%"
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Nightshade/Shadow_Army.webp"
  },
  {
    "id": "guillotine",
    "ru": "Гильотина",
    "en": "Guillotine",
    "school": "arcane",
    "rank": 1,
    "adventure": false,
    "mana": 7,
    "levels": [
      "Враг получает магический урон в размере (30% + 3% × СМ) от максимального здоровья. Каждое повторение по той же цели добавляет 100% урона. Бонусы складываются.",
      "Базовая доля 45%",
      "За каждое очко СМ +6%",
      "Убивает цель, если осталось не более 25% исходной численности"
    ],
    "masterful": "Урон по одной цели нарастает вдвое быстрее",
    "heroLevel": null,
    "icon": "Arcane/Guillotine.webp"
  },
  {
    "id": "earlystart",
    "ru": "Ранний старт",
    "en": "Early Start",
    "school": "arcane",
    "rank": 1,
    "adventure": false,
    "mana": 8,
    "levels": [
      "Инициатива своего отряда +3. Срок — 2 раунда + 1 за каждые 4 СМ.",
      "Инициатива +4",
      "Инициатива +5",
      "Инициатива +6"
    ],
    "masterful": "Все свои отряды",
    "heroLevel": null,
    "icon": "Arcane/Early_Start.webp"
  },
  {
    "id": "energize",
    "ru": "Подзарядка",
    "en": "Energize",
    "school": "arcane",
    "rank": 1,
    "adventure": false,
    "mana": 9,
    "levels": [
      "Даёт 1 заряд концентрации.",
      "Цена 7 маны",
      "Даёт 2 заряда",
      "Даёт 3 заряда"
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Arcane/Energize.webp"
  },
  {
    "id": "opticalillusion",
    "ru": "Оптическая иллюзия",
    "en": "Optical Illusion",
    "school": "arcane",
    "rank": 1,
    "adventure": false,
    "mana": 8,
    "levels": [
      "Свой отряд получает на 30% меньше урона от выстрелов. Срок — 1 раунд + 1 за каждые 4 СМ.",
      "Снижение на 45%",
      "Защищает и от ударов на расстоянии",
      "Все свои отряды"
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Arcane/Optical_Illusion.webp"
  },
  {
    "id": "reinforcements",
    "ru": "Подкрепление",
    "en": "Reinforcements",
    "school": "arcane",
    "rank": 2,
    "adventure": true,
    "mana": 18,
    "levels": [
      "Раз в день позволяет на расстоянии посетить своё внешнее жилище в пределах 2 радиусов обзора героя.",
      "До 3 радиусов обзора",
      "До 4 радиусов обзора",
      "Ещё 1 раз в день"
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Arcane/Reinforcements.webp"
  },
  {
    "id": "energyexplosion",
    "ru": "Взрыв магии",
    "en": "Energy Explosion",
    "school": "arcane",
    "rank": 2,
    "adventure": false,
    "mana": 8,
    "levels": [
      "Все отряды в радиусе одного гекса получают по 30 магического урона за заряд концентрации.",
      "40 за заряд",
      "55 за заряд",
      "75 за заряд"
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Arcane/Energy_Explosion.webp"
  },
  {
    "id": "blink",
    "ru": "Скачок",
    "en": "Blink",
    "school": "arcane",
    "rank": 2,
    "adventure": false,
    "mana": 10,
    "levels": [
      "Перемещает союзный отряд на расстояние до 4 гексов.",
      "До 6 гексов",
      "До 9 гексов",
      "До 13 гексов"
    ],
    "masterful": "Позволяет перемещать врагов",
    "heroLevel": null,
    "icon": "Arcane/Blink.webp"
  },
  {
    "id": "carapace",
    "ru": "Панцирь",
    "en": "Carapace",
    "school": "arcane",
    "rank": 2,
    "adventure": false,
    "mana": 18,
    "levels": [
      "Барьер вокруг союзника один раз полностью поглощает любой урон. Срок — 1 раунд + 1 за каждые 5 СМ.",
      "Цена 14 маны",
      "Базовая длительность 2 раунда",
      "Барьер срабатывает дважды"
    ],
    "masterful": "Защищает также от вредных эффектов и снятия эффектов",
    "heroLevel": null,
    "icon": "Arcane/Carapace.webp"
  },
  {
    "id": "assemble",
    "ru": "Общий сбор!",
    "en": "Assemble!",
    "school": "arcane",
    "rank": 3,
    "adventure": true,
    "mana": 12,
    "levels": [
      "Раз в день позволяет взаимодействовать с союзным героем в пределах 1 радиуса обзора.",
      "До 2 радиусов обзора",
      "Ещё 1 раз в день",
      "До 3 радиусов обзора"
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Arcane/Assemble.webp"
  },
  {
    "id": "temporalspheres",
    "ru": "Темпоральные сферы",
    "en": "Temporal Spheres",
    "school": "arcane",
    "rank": 3,
    "adventure": false,
    "mana": 11,
    "levels": [
      "До 2 невидимых ловушек на пустых гексах. Наступивший пеший отряд и его соседи получают магический урон в размере (100% + 5% × СМ) от максимального здоровья одного существа. Ловушка исчезает. Срок — 1 раунд + 1 за каждые 5 СМ.",
      "За очко СМ +10%",
      "До 3 ловушек",
      "За очко СМ +15%"
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Arcane/Temporal_Spheres.webp"
  },
  {
    "id": "shackles",
    "ru": "Оковы",
    "en": "Shackles",
    "school": "arcane",
    "rank": 3,
    "adventure": false,
    "mana": 6,
    "levels": [
      "Вражеский отряд лишается контратак. Срок — 1 раунд + 1 за каждые 6 СМ.",
      "Базовая длительность 2 раунда",
      "Снимает «Парирование»",
      "Затрагивает соседних врагов"
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Arcane/Shackles.webp"
  },
  {
    "id": "impendingfate",
    "ru": "Неотвратимость",
    "en": "Impending Fate",
    "school": "arcane",
    "rank": 3,
    "adventure": false,
    "mana": 13,
    "levels": [
      "Каждый вражеский отряд получает 15 магического урона за свой ранг.",
      "25 за ранг",
      "40 за ранг",
      "Урон становится чистым"
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Arcane/Impending_Fate.webp"
  },
  {
    "id": "mirrorcopy",
    "ru": "Зеркальная копия",
    "en": "Mirror Copy",
    "school": "arcane",
    "rank": 4,
    "adventure": false,
    "mana": 20,
    "levels": [
      "Создаёт копию союзного отряда без способностей. Она наносит на 75% меньше урона и получает на 300% больше. Срок — 1 раунд + 1 за каждые 7 СМ.",
      "Наносит −67%, получает +200%",
      "Наносит −50%, получает +100%",
      "Наносит −30%, получает +50%"
    ],
    "masterful": "Можно копировать вражеские отряды",
    "heroLevel": null,
    "icon": "Arcane/Mirror_Copy.webp"
  },
  {
    "id": "rewindlife",
    "ru": "Перемотка жизни",
    "en": "Rewind Life",
    "school": "arcane",
    "rank": 4,
    "adventure": false,
    "mana": 17,
    "levels": [
      "Возвращает своему отряду 50 + 20 × СМ здоровья и воскрешает павших.",
      "100 + 20 × СМ",
      "100 + 25 × СМ",
      "100 + 35 × СМ"
    ],
    "masterful": "Численность после воскрешения может превысить исходную",
    "heroLevel": null,
    "icon": "Arcane/Rewind_Life.webp"
  },
  {
    "id": "spatialsnare",
    "ru": "Пространственные силки",
    "en": "Spatial Snare",
    "school": "arcane",
    "rank": 4,
    "adventure": false,
    "mana": 10,
    "levels": [
      "До 2 невидимых одноразовых ловушек на пустых гексах. Пеший отряд при проходе теряет текущий и следующий ходы. В конечной точке ловушка срабатывает только при полёте, прыжке, телепортации или вынужденном перемещении. Срок — 1 раунд + 1 за каждые 7 СМ.",
      "Цена 5 маны",
      "До 3 ловушек",
      "До 4 ловушек"
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Arcane/Spatial_Snare.webp"
  },
  {
    "id": "blackhole",
    "ru": "Чёрная дыра",
    "en": "Black Hole",
    "school": "arcane",
    "rank": 5,
    "adventure": false,
    "mana": 30,
    "levels": [
      "В центре и на 2 гексах по прямой в каждую сторону все отряды получают 80 + 15 × СМ магического урона. Дальние цели по возможности сдвигаются на один гекс к центру.",
      "120 + 15 × СМ",
      "200 + 15 × СМ",
      "200 + 20 × СМ"
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Arcane/Black_Hole.webp"
  },
  {
    "id": "doreathstide",
    "ru": "Волна Дореата",
    "en": "Doreath's Tide",
    "school": "arcane",
    "rank": 5,
    "adventure": false,
    "mana": 23,
    "levels": [
      "Скорость и инициатива всех союзников +1, всех врагов −1. Срок — 1 раунд + 1 за каждые 8 СМ.",
      "Базовая длительность 2 раунда",
      "Цена 19 маны",
      "Снимает с союзников ограничения движения, а с врагов — бонусы движения"
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Arcane/Doreaths_Tide.webp"
  },
  {
    "id": "realitydistortion",
    "ru": "Искажение реальности",
    "en": "Reality Distortion",
    "school": "arcane",
    "rank": 5,
    "adventure": false,
    "mana": 15,
    "levels": [
      "Отряд откладывает весь входящий урон до начала следующего раунда. Тогда он получает накопленную сумму чистым уроном. Повторяется каждый раунд. Срок — 1 раунд + 1 за каждые 8 СМ.",
      "Отложенный урон −21%",
      "Базовая длительность 3 раунда",
      "Отложенный урон −41%"
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Arcane/Reality_Distortion.webp"
  },
  {
    "id": "groundsight",
    "ru": "Просмотр земли",
    "en": "Groundsight",
    "school": "primal",
    "rank": 1,
    "adventure": true,
    "mana": 10,
    "levels": [
      "Открывает расположение всех нейтральных армий даже под туманом войны.",
      "Цена 6 маны",
      "Показывает ресурсы",
      "Показывает артефакты"
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Primal/Groundsight.webp"
  },
  {
    "id": "lightningbolt",
    "ru": "Молния",
    "en": "Lightning Bolt",
    "school": "primal",
    "rank": 1,
    "adventure": false,
    "mana": 6,
    "levels": [
      "Враг получает 25 + 10 × СМ магического урона. Кирины невосприимчивы.",
      "50 + 10 × СМ",
      "100 + 10 × СМ",
      "100 + 15 × СМ"
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Primal/Lightning_Bolt.webp"
  },
  {
    "id": "thickhide",
    "ru": "Толстая шкура",
    "en": "Thick Hide",
    "school": "primal",
    "rank": 1,
    "adventure": false,
    "mana": 6,
    "levels": [
      "Свой отряд получает на 15% меньше урона в ближнем бою. Срок — 1 раунд + 1 за каждые 4 СМ.",
      "Снижение на 20%",
      "Все свои отряды",
      "Снижение на 30%"
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Primal/Thick_Hide.webp"
  },
  {
    "id": "wean",
    "ru": "Изгнание",
    "en": "Wean",
    "school": "primal",
    "rank": 2,
    "adventure": false,
    "mana": 8,
    "levels": [
      "Сокращает срок положительных эффектов на цели на 2 раунда и ещё на 1 за каждые 5 СМ.",
      "Базовая сила эффекта 1 → 2",
      "Затрагивает соседних врагов",
      "Все враги"
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Primal/Wean.webp"
  },
  {
    "id": "fireball",
    "ru": "Огненный шар",
    "en": "Fireball",
    "school": "primal",
    "rank": 2,
    "adventure": false,
    "mana": 13,
    "levels": [
      "Всем отрядам в радиусе 1 гекса наносит 50 + 10 × СМ магического урона. Не действует на фениксов.",
      "75 + 10 × СМ",
      "125 + 10 × СМ",
      "200 + 10 × СМ"
    ],
    "masterful": "Расширяет область поражения",
    "heroLevel": null,
    "icon": "Primal/Fireball.webp"
  },
  {
    "id": "crystalcrown",
    "ru": "Кристальная корона",
    "en": "Crystal Crown",
    "school": "primal",
    "rank": 2,
    "adventure": false,
    "mana": 8,
    "levels": [
      "Создаёт до 2 кристаллов на 2 раунда. Для разрушения кристалла нужна 1 атака с уроном.",
      "Срок 3 раунда",
      "До 3 кристаллов",
      "Для разрушения нужны 2 попадания"
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Primal/Crystal_Crown.webp"
  },
  {
    "id": "icebolt",
    "ru": "Ледяная стрела",
    "en": "Ice Bolt",
    "school": "primal",
    "rank": 2,
    "adventure": false,
    "mana": 10,
    "levels": [
      "Враг получает 50 + 10 × СМ магического урона и теряет 3 инициативы на 2 раунда. Не действует на наяд.",
      "100 + 10 × СМ",
      "100 + 15 × СМ",
      "Инициатива −6"
    ],
    "masterful": "Удваивает штраф к инициативе",
    "heroLevel": null,
    "icon": "Primal/Ice_Bolt.webp"
  },
  {
    "id": "stonefangs",
    "ru": "Каменные клыки",
    "en": "Stone Fangs",
    "school": "primal",
    "rank": 3,
    "adventure": false,
    "mana": 11,
    "levels": [
      "До 3 разных вражеских отрядов получают по 50 + 5 × СМ магического урона.",
      "100 + 5 × СМ",
      "До 4 целей",
      "100 + 10 × СМ"
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Primal/Stone_Fangs.webp"
  },
  {
    "id": "firewall",
    "ru": "Стена огня",
    "en": "Firewall",
    "school": "primal",
    "rank": 3,
    "adventure": false,
    "mana": 12,
    "levels": [
      "На 2 раунда поджигает 2 гекса. Вошедший в огонь пеший отряд получает 80 + 10 × СМ магического урона. Фениксы невосприимчивы.",
      "Цена 9 маны",
      "Горят 3 гекса",
      "Урон +50%"
    ],
    "masterful": "Огонь держится ещё 2 раунда",
    "heroLevel": null,
    "icon": "Primal/Firewall.webp"
  },
  {
    "id": "cavein",
    "ru": "Завал",
    "en": "Cave In",
    "school": "primal",
    "rank": 3,
    "adventure": false,
    "mana": 12,
    "levels": [
      "Враг получает 75 + 15 × СМ магического урона. На 1 раунд камни занимают пустые гексы вокруг цели. Для разрушения камня нужно 1 попадание с уроном.",
      "150 + 15 × СМ",
      "Камни стоят ещё 1 раунд",
      "150 + 20 × СМ"
    ],
    "masterful": "Для разрушения нужно ещё 1 попадание",
    "heroLevel": null,
    "icon": "Primal/Cave_In.webp"
  },
  {
    "id": "earthsrage",
    "ru": "Гнев земли",
    "en": "Earth's Rage",
    "school": "primal",
    "rank": 3,
    "adventure": false,
    "mana": 16,
    "levels": [
      "Все укрепления получают 100 + 15 × СМ урона. Каждый отряд на территории замка получает 15 × СМ урона.",
      "Базовый урон укреплениям 200",
      "Ещё 100 урона отрядам в замке",
      "Базовый урон укреплениям 400"
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Primal/Earths_Rage.webp"
  },
  {
    "id": "antimagic",
    "ru": "Антимагия",
    "en": "Anti-Magic",
    "school": "primal",
    "rank": 4,
    "adventure": false,
    "mana": 12,
    "levels": [
      "На 1 раунд даёт неснимаемую защиту от заклинаний до 3-го ранга. Сразу уничтожает призванный отряд или временных существ в составе цели.",
      "Срок 2 раунда",
      "Защита от рангов 1–4",
      "Защита от рангов 1–5"
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Primal/Anti_Magic.webp"
  },
  {
    "id": "chainlightning",
    "ru": "Цепная молния",
    "en": "Chain Lightning",
    "school": "primal",
    "rank": 4,
    "adventure": false,
    "mana": 24,
    "levels": [
      "Враг получает 100 + 20 × СМ магического урона. Молния делает 1 скачок к случайному отряду в пределах 3 гексов. За скачок урон падает на 50%. Кирины невосприимчивы.",
      "Ещё 1 скачок",
      "Ещё 1 скачок. Урон 300 + 20 × СМ",
      "Ещё 1 скачок. Урон 300 + 30 × СМ"
    ],
    "masterful": "Потери урона за скачок вдвое меньше",
    "heroLevel": null,
    "icon": "Primal/Chain_Lightning.webp"
  },
  {
    "id": "circleofwinter",
    "ru": "Кольцо холода",
    "en": "Circle of Winter",
    "school": "primal",
    "rank": 4,
    "adventure": false,
    "mana": 21,
    "levels": [
      "Все соседи выбранного гекса получают 75 + 15 × СМ магического урона и по возможности отталкиваются от центра. Центр и наяды не затронуты.",
      "75 + 20 × СМ",
      "Инициатива целей −2",
      "Удваивает урон и штраф к инициативе"
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Primal/Circle_of_Winter.webp"
  },
  {
    "id": "primordialchaos",
    "ru": "Первозданный хаос",
    "en": "Primordial Chaos",
    "school": "primal",
    "rank": 4,
    "adventure": true,
    "mana": 17,
    "levels": [
      "Раз в день заменяет нейтральную армию в пределах 1 радиуса обзора на случайную армию равной силы.",
      "До 2 радиусов обзора",
      "Новая армия слабее на 5%",
      "Новая армия слабее на 10%"
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Primal/Primordial_Chaos.webp"
  },
  {
    "id": "armageddon",
    "ru": "Армагеддон",
    "en": "Armageddon",
    "school": "primal",
    "rank": 5,
    "adventure": false,
    "mana": 40,
    "levels": [
      "По всему полю боя наносит 150 + 15 × СМ магического урона каждому отряду, кроме фениксов.",
      "250 + 15 × СМ",
      "350 + 15 × СМ",
      "350 + 25 × СМ"
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Primal/Armageddon.webp"
  },
  {
    "id": "hksmillasrampage",
    "ru": "Ярость Кшмильи",
    "en": "Hksmilla's Rampage",
    "school": "primal",
    "rank": 5,
    "adventure": false,
    "mana": 28,
    "levels": [
      "Свой отряд получает «Двойной удар». Наносимый и получаемый им урон растёт на 10%. Срок — 1 раунд + 1 за каждые 8 СМ.",
      "Оба показателя +15%",
      "Оба показателя +25%",
      "Оба показателя +40%"
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Primal/Hksmillas_Rampage.webp"
  },
  {
    "id": "summonprimalremnant",
    "ru": "Призыв первородных существ",
    "en": "Summon Primal Remnant",
    "school": "primal",
    "rank": 5,
    "adventure": false,
    "mana": 20,
    "levels": [
      "До конца боя призывает 12 + 1 × СМ первородных существ.",
      "Радиус 2 гекса",
      "Отряд может применять способности",
      "Численность 12 + 2 × СМ"
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Primal/Summon_Primal_Remnant.webp"
  },
  {
    "id": "magicarrow",
    "ru": "Волшебная стрела",
    "en": "Magic Arrow",
    "school": "neutral",
    "rank": 1,
    "adventure": false,
    "mana": 0,
    "levels": [
      "Три удара по врагу суммарно наносят 25 + 5 × СМ магического урона.",
      null,
      null,
      null
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Neutral/Magic_Arrow.webp"
  },
  {
    "id": "necromancerwill",
    "ru": "Воля некроманта",
    "en": "Necromancer Will",
    "school": "neutral",
    "rank": 1,
    "adventure": true,
    "mana": 0,
    "levels": [
      "Переключает режим некромантии. Если поднятие нежити выключено, победа восстанавливает некротическую энергию вместо пополнения войск.",
      null,
      null,
      null
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Neutral/Necromancer_Will.webp"
  },
  {
    "id": "backtotown",
    "ru": "Назад, в город!",
    "en": "Back to Town!",
    "school": "neutral",
    "rank": 1,
    "adventure": true,
    "mana": 10,
    "levels": [
      "Раз в день переносит героя в ближайший свой город в пределах 16 клеток. Расходует все оставшиеся очки передвижения.",
      null,
      null,
      null
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Neutral/Back_to_Town.webp"
  },
  {
    "id": "manarite",
    "ru": "Обряд",
    "en": "Mana Rite",
    "school": "neutral",
    "rank": 1,
    "adventure": true,
    "mana": 0,
    "levels": [
      "Расходует все оставшиеся очки передвижения и возвращает по 1% маны за каждый 1% неиспользованного запаса движения.",
      null,
      null,
      null
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Neutral/Mana_Rite.webp"
  },
  {
    "id": "relocation",
    "ru": "Переброска сил",
    "en": "Relocation",
    "school": "neutral",
    "rank": 1,
    "adventure": true,
    "mana": 12,
    "levels": [
      "Раз в день позволяет обмениваться войсками с любым своим городом на расстоянии.",
      null,
      null,
      null
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Neutral/Relocation.webp"
  },
  {
    "id": "secondwind",
    "ru": "Второе дыхание",
    "en": "Second Wind",
    "school": "neutral",
    "rank": 2,
    "adventure": true,
    "mana": 15,
    "levels": [
      "Восстанавливает герою 35 очков передвижения один раз в день.",
      "Цена 11 маны",
      "Возвращает 50 очков",
      "Возвращает 80 очков"
    ],
    "masterful": null,
    "heroLevel": 4,
    "icon": "Neutral/Second_Wind.webp"
  },
  {
    "id": "shadowflight",
    "ru": "Полёт теней",
    "en": "Shadowflight",
    "school": "neutral",
    "rank": 2,
    "adventure": true,
    "mana": 20,
    "levels": [
      "До конца дня герой может перелетать препятствия. Над препятствиями расход очков передвижения растёт на 40%.",
      "Цена 14 маны",
      "Нет надбавки за препятствия",
      "Расход при полёте −20%"
    ],
    "masterful": null,
    "heroLevel": 4,
    "icon": "Neutral/Shadowflight.webp"
  },
  {
    "id": "gateoflight",
    "ru": "Врата света",
    "en": "Gate of Light",
    "school": "neutral",
    "rank": 3,
    "adventure": true,
    "mana": 18,
    "levels": [
      "Раз в день создаёт до вечера портал для любых героев. Вход на свободной соседней клетке, выход на свободной клетке в радиусе 5 клеток от героя.",
      "Цена 10 маны",
      "Радиус 7 клеток",
      "Ещё 1 раз в день"
    ],
    "masterful": null,
    "heroLevel": 8,
    "icon": "Neutral/Gate_of_Light.webp"
  },
  {
    "id": "townportal",
    "ru": "Портал в город",
    "en": "Town Portal",
    "school": "neutral",
    "rank": 3,
    "adventure": true,
    "mana": 24,
    "levels": [
      "Раз в день переносит героя в выбранный подконтрольный город.",
      "Цена 18 маны",
      "Ещё 1 раз в день",
      "Ещё 1 раз в день"
    ],
    "masterful": null,
    "heroLevel": 8,
    "icon": "Neutral/Town_Portal.webp"
  },
  {
    "id": "basicsummonavatar",
    "ru": "Основы призыва аватара",
    "en": "Basic Summon Avatar",
    "school": "neutral",
    "rank": 4,
    "adventure": false,
    "mana": 0,
    "levels": [
      "Призывает аватара с уроном 10 + 6 × СМ. Атака и урон зависят от СМ героя. Аватар погибает после 3 попаданий. У каждой стороны одновременно может быть только один аватар.",
      null,
      null,
      null
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Neutral/Basic_Summon_Avatar.webp"
  },
  {
    "id": "advancedsummonavatar",
    "ru": "Продвинутый призыв аватара",
    "en": "Advanced Summon Avatar",
    "school": "neutral",
    "rank": 4,
    "adventure": false,
    "mana": 0,
    "levels": [
      "Призывает аватара с уроном 10 + 8 × СМ. Атака и урон зависят от СМ героя. Аватар погибает после 3 попаданий. У каждой стороны одновременно может быть только один аватар.",
      null,
      null,
      null
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Neutral/Advanced_Summon_Avatar.webp"
  },
  {
    "id": "expertsummonavatar",
    "ru": "Экспертный призыв аватара",
    "en": "Expert Summon Avatar",
    "school": "neutral",
    "rank": 4,
    "adventure": false,
    "mana": 0,
    "levels": [
      "Призывает аватара с уроном 10 + 10 × СМ. Атака и урон зависят от СМ героя. Аватар погибает после 3 попаданий. У каждой стороны одновременно может быть только один аватар.",
      null,
      null,
      null
    ],
    "masterful": null,
    "heroLevel": null,
    "icon": "Neutral/Expert_Summon_Avatar.webp"
  },
  {
    "id": "dimensiondoor",
    "ru": "Дверь измерений",
    "en": "Dimension Door",
    "school": "neutral",
    "rank": 4,
    "adventure": true,
    "mana": 22,
    "levels": [
      "Раз в день переносит героя в выбранную точку на расстояние до 8 клеток.",
      "Цена 14 маны",
      "Дальность 12 клеток",
      "Ещё 1 раз в день"
    ],
    "masterful": null,
    "heroLevel": 12,
    "icon": "Neutral/Dimension_Door.webp"
  },
  {
    "id": "pocketdimension",
    "ru": "Карманное измерение",
    "en": "Pocket Dimension",
    "school": "neutral",
    "rank": 4,
    "adventure": true,
    "mana": 22,
    "levels": [
      "Раз в день создаёт на соседней клетке вход в опорный пункт до конца дня. Союзные герои могут передавать через него войска и артефакты. При взаимодействии с врагом вход исчезает.",
      "Цена 18 маны",
      "Вход в пределах 4 клеток",
      "Вход действует до конца следующего дня"
    ],
    "masterful": null,
    "heroLevel": 12,
    "icon": "Neutral/Pocket_Dimension.webp"
  }
]
