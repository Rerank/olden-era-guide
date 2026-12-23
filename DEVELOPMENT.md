**English** · [Русский](DEVELOPMENT_RU.md)

# Developer documentation

A reference for **Heroes of Might and Magic: Olden Era** and four tools around it: a damage calculator,
army comparison, creature rating and a building planner. This document is for anyone who wants to run
the project locally, understand the code or improve it. The description for players is in
[README](README.md).

The document is a map: what lives where, how it fits together and how to do common things. The detailed
"why it is done this way" notes are in code comments, which the file links lead to. Code comments,
commit messages and the site's interface are in Russian; where this document mentions an on-screen
label, the Russian original is given in «guillemets».

The document exists in two languages: this one and the Russian [DEVELOPMENT_RU.md](DEVELOPMENT_RU.md).
When you change one, update the other.

**Data is from patch 0.82.25 of December 21, 2026; the damage formula did not change in it.** How to
update the project for the next patch: see the [recipe](#update-for-a-new-patch).

## Contents

- [About the project](#about-the-project)
- [Quick start](#quick-start)
- [How it is organized](#how-it-is-organized)
- [Shell: addresses and screens](#shell-addresses-and-screens)
- [Reference](#reference)
- [Tools](#tools)
- [Calculations — domain/](#calculations--domain)
- [Strings, styles, images](#strings-styles-images)
- [Reference data: sources and updates](#reference-data-sources-and-updates)
- [Tests](#tests)
- [Checks and publishing](#checks-and-publishing)
- [Common tasks](#common-tasks)
- [Limitations](#limitations)

---

## About the project

A single-page application with no server. Screens:

| Screen | Address | What it is |
|---|---|---|
| Home | `/` | a large reference search and tiles for the sections and tools |
| Creatures, Heroes, Skills, Elite classes, Spells, Laws, Artifacts, Objects | `/creatures/`, `/heroes/`, `/skills/`, `/classes/`, `/spells/`, `/laws/`, `/artifacts/`, `/objects/` | reference sections: the list and the card side by side (laws have a faction tree and a planner instead) |
| Damage calculator | `/calculator/` | an exchange of blows between two stacks: damage, losses, retaliation |
| Army comparison | `/army/` | up to nine armies of seven stacks; damage, hardiness and power indices; cost in gold |
| Creature rating | `/rating/` | creatures within a tier by the same indices, a summary by faction |
| Building planner | `/buildings/` | a town's building tree as in the game; plans with resources and build days per town |

- **Site:** https://rerank.github.io/olden-era-guide/
- **Data:** everything is in [src/data/](src/data) and maintained by hand. Creature numbers for
  the calculations are in [creatures.ts](src/data/creatures.ts), checked against the game. Reference
  texts are the game's own texts with its numbers (localization and database from the game files),
  except for our additions; [scripts/game-texts.mjs](scripts/game-texts.mjs) checks them — see
  [Reference data](#reference-data-sources-and-updates).
- **Languages:** Russian and English, switched in the header — see [Language](#language). English
  reference texts are in [src/data/en/](src/data/en), interface strings in [src/i18n/en/](src/i18n/en).
- **Damage formula:** the attack and defense multiplier comes from the
  [patch 0.82.06 notes](https://store.steampowered.com/news/app/3105440/view/696528162820981234),
  the rest from the [PvP combat mechanics guide](https://paradrew.com/ru/olden-era/guides/pvp-combat-mechanics/)
  on paradrew.com. The rounding rule was checked against the game before that patch.
- **Tech stack:** React 19, TypeScript 6 (strict), Vite 8, Vitest 5 + Testing Library + happy-dom,
  oxlint, Prettier 3. Styles are plain CSS following BEM, with no frameworks or CSS modules. New icons
  are converted to WebP by `sharp` ([scripts/icons.mjs](scripts/icons.mjs)).
- **Left out on purpose:** a server, a routing library (there is a small router of its own) and a state
  manager. The only things kept between visits are the chosen language and the building planner's
  plan, in the browser's `localStorage`; a page reload returns everything else to its initial state.

---

## Quick start

You need **Node.js 20.19+ or 22.12+**, as required by Vite 8. The project is developed on Node 24.

```bash
git clone https://github.com/Rerank/olden-era-guide.git
cd olden-era-guide
npm install
npm run dev
```

Open **http://localhost:5173/olden-era-guide/**, subfolder included. The site is published on GitHub
Pages in a subfolder named after the repository, and [vite.config.ts](vite.config.ts) sets it for all
modes, development included. Screens have their own addresses: `…/olden-era-guide/spells/`,
`…/olden-era-guide/calculator/` and so on.

| Command | What it does |
|---|---|
| `npm run dev` | dev server with hot reload |
| `npm test` | all tests, a single run |
| `npx vitest` | tests in watch mode |
| `npm run lint` | the oxlint linter |
| `npm run format` / `npm run format:check` | Prettier: format / check only |
| `npm run build` | type check (`tsc -b`) and a build into `dist` |
| `npm run preview` | serves the built `dist`, exactly what goes to the site: http://localhost:4173/olden-era-guide/ |
| `npm run predeploy` | all pre-publishing checks, without publishing anything |
| `npm run deploy` | checks, build and publishing to GitHub Pages; see [Publishing](#checks-and-publishing) |

**Judge speed by `preview`, not by the dev server.** The dev server serves every module as a separate
request, and every icon URL is a module too: opening a reference section for the first time means
several hundred requests and a second or two. In the build, the same section is a couple dozen files
and a fraction of a second.

---

## How it is organized

### Layers

| Folder | What it is | What it may import |
|---|---|---|
| `app/` | the shell: screen addresses, router, site header, lazy loading of screens | anything |
| `screens/<screen>/` | a whole screen: components, its state hook, transitions, formatting, styles, tests | `shared`, `domain`, `data`, `i18n`, `app` (links and router) |
| `shared/` | what several screens need: UI elements, the reference framework, search, reference object modules | `domain`, `data`, `i18n`, `app` (links and router) |
| `domain/` | damage calculation, army indices, rating: pure functions, types, constants | nothing |
| `data/` | data: calculator creatures and the reference | nothing |
| `i18n/` | interface strings | nothing |
| `styles/` | design tokens and shared rules | — |

```mermaid
flowchart TD
    app["app/<br>shell"]
    screens["screens/*<br>screens"]
    shared["shared/<br>shared code"]
    domain["domain/<br>calculations"]
    data["data/<br>data"]
    i18n["i18n/<br>strings"]

    app --> screens
    screens --> shared
    screens --> domain
    shared --> domain
    shared --> data
    screens --> data
    screens --> i18n
    shared --> i18n
```

Rules worth keeping:

- **Screens do not import each other.** Whatever two screens need moves to `shared/`. There is one
  explicit exception: the creatures screen pulls in the heroes' styles (`heroes.css`), because they
  share the list row, the portrait and the stat cells.
- **The deeper the layer, the less it knows.** The calculations know nothing about React, the data
  or the strings: numbers and flags in, numbers out. That makes them easy to test and keeps them
  unchanged when the interface changes.
- **Editing rules live in pure transition functions**; the screen hook is a thin facade over
  `useState`. Transitions are tested without React. If an edit changes nothing, the transition returns
  **the same object**, which is how the screen knows the result does not need clearing.

### Folder structure

```text
src/
├── main.tsx                   entry point: styles, page language in <html lang>, then <App/>
├── app/
│   ├── routes.ts              screens: address and header group; no React, the build reads it too
│   ├── router.ts              useScreen, useQueryParam, navigate, hrefOf
│   ├── Link.tsx               link to a screen: a plain click without reload, Ctrl-click in a new tab
│   ├── screenComponents.ts    lazy loading of screens and background preloading of their code
│   ├── LoadedScreen.tsx       a screen whose code loads separately: takes its place once it arrives
│   ├── App.tsx                shell: header, screens in <Activity>, toast
│   ├── SiteHeader.tsx         site header: game title, search, language, screen links in groups
│   ├── NavMenu.tsx            screen links as a dropdown menu, when they do not fit in a row
│   ├── sectionIcons.ts        section icons: home tiles and the header menu
│   └── LangSwitch.tsx         RU | EN: change the language — remember the choice and reload
├── screens/
│   ├── home/                  home: tiles with object counts (tiles.ts) and a large search
│   ├── creatures/             creatures: Excel-style property filter (PropFilter), card
│   ├── heroes/                heroes
│   ├── skills/                skills: level and subskill tree, hero strike formula, combat buttons
│   ├── classes/               elite classes and talents in one list
│   ├── spells/                spells: hero spell power, formulas
│   ├── laws/                  laws: faction tree, planner (lawPlan.ts, pure functions)
│   ├── artifacts/             artifacts: "effect → upgrade" tree, sets, scrolls
│   ├── objects/               map objects: guard and reward table, battle placement, dwellings,
│   │                          prices and exchange
│   ├── calculator/            calculator: useCalculator, transitions, format, sides, results
│   ├── army/                  army comparison: useArmies, armyTransitions, armyFormat
│   ├── rating/                rating: useRating, ratingTransitions, ratingRows, ratingFormat
│   └── buildings/             building planner: planner.ts (model and rules), usePlanner,
│                              plan canvases, building tree, plan panel
├── shared/
│   ├── ui/                    elements that know nothing about the game: Button, Stepper,
│   │                          Combobox, FilterRow (+ Chip, MultiChoice), Panel, Toggle, Tag, Toast…
│   ├── wiki/                  reference section framework: layout, list, card, object
│   │                          selection, mentions, text parsing, highlight (marks.ts)
│   ├── search/                reference search: search.ts (pure functions), entries.ts (entries),
│   │                          SiteSearch.tsx (field and results)
│   ├── creatures/             creatures: icons, templates for pickers, reference details,
│   │                          ability texts, property mention
│   ├── heroes/, skills/, classes/, spells/, artifacts/, laws/, objects/
│   │                          reference objects: icons, lookup by id, order, mentions
│   ├── resources/             game resources: icons, order, ResourceList — for the planner,
│   │                          armies and map objects
│   ├── fields.ts              input field limits for the calculator and armies (F)
│   ├── media.ts               media queries for code: NARROW, PHONE, HOVER… and useMedia
│   ├── names.ts               nameOf, otherNameOf — the name in the page language and the other one
│   ├── plural.ts              plural forms via Intl.PluralRules
│   ├── roman.ts, keyboard.ts, ScreenHeader.tsx
├── domain/                    damage.ts, indices.ts, army.ts, rating.ts, rules.ts, types.ts
├── data/
│   ├── creatures.ts           factions and 153 creatures: numbers for the calculations
│   ├── creatureDetails.ts     creature details for the reference
│   ├── spells.ts, skills.ts, laws.ts, artifacts.ts, heroes.ts
│   ├── eliteClasses.ts        talents, elite classes and the rules for getting talents
│   ├── objects.ts             map objects: guard and reward variants, battle placement, dwellings,
│   │                          exchange
│   ├── buildings.ts           town buildings for the planner
│   ├── types.ts               reference data types
│   ├── en/                    English reference texts: <module>.ts — “key → text”,
│   │                          overlay.ts — walk and apply (applyEnglish — for data modules)
│   └── reference.test.ts, creatures.test.ts: data integrity
├── i18n/
│   ├── index.ts               language choice (chooseLang), lang, t, switchLang, fill
│   ├── ru/                    strings by screen: common, home, search, wiki, sections, tools
│   └── en/                    the same strings in English (same Dictionary type)
├── styles/                    variables.css (tokens), base.css (reset and shared rules)
└── assets/images/
    ├── units/<faction>/       creature icons, 96×96 WebP
    ├── spells/, skills/, laws/, artifacts/, heroes/, elite-classes/, objects/
    │                          reference icons, WebP
    ├── buildings/, resources/ building and resource icons for the planner, WebP
    └── sections/              section icons: home tiles and the header menu

scripts/
├── check-clean.js             git check before publishing
├── deploy.js                  publishes dist to the gh-pages branch
├── game-texts.mjs             checks against the game files: show — object texts, english — English
├── game-objects.mjs           checks map objects against the game database: chances, guards,
│                              battle placement, rewards
└── icons.mjs                  new reference icons: PNG → WebP, unused ones removed
public/favicon.ico             copied into the build as is
vite.config.ts                 site subfolder and a copy of index.html for every screen
.github/workflows/check.yml    checks on every push and pull request
```

---

## Shell: addresses and screens

### Screen table

[routes.ts](src/app/routes.ts) is the only place that lists the screens: `Screen`, the address and
the header group (`reference` or `tools`; home has no group). The order in `ROUTES` is the order
of the header links, the home tiles and background preloading. The module has no React and no
`import.meta.env`, because the build reads it too.

### Router

[router.ts](src/app/router.ts) treats the page address as an external store (`useSyncExternalStore`):

- `useScreen()`: the screen for the address; an unknown address means home;
- `useQueryParam(name)`: an address parameter; reference sections keep the selected object in it;
- `navigate(screen, { query, replace, state })`: navigation without a reload. `replace` replaces
  the history entry (selecting a row, flipping with the arrows) instead of adding one (following
  a link). In `state` a section marks that the card was opened by navigation, so that Back closes it;
- `hrefOf(screen, query)`: the address for a link.

[Link.tsx](src/app/Link.tsx) is a real link: a plain click is intercepted, while Ctrl-click and
the middle button open the screen in a new tab.

**Why the object is in the query, not the path** (`/spells/?id=fireball`, not `/spells/fireball/`).
GitHub Pages serves only files: a path would need its own copy of `index.html` for each of ~1000
objects, or a 404 fallback page. Query parameters are served by the same `spells/index.html`, and
there can be several of them: highlight a subskill (`skills/?id=offense&sub=archery`) or a law
(`laws/?faction=temple&law=…`).

**A copy of index.html for every screen.** A direct link to `/army/` or a page reload goes
to the server, which looks for `army/index.html` and returns its own 404 without it. So the
`screenPages` plugin in [vite.config.ts](vite.config.ts) puts a copy of `index.html` at the address
of every screen from `ROUTES` at build time. Only the `<title>` differs, taken from `t.screens`.
The dev server and `preview` serve the app at any address, so the copies can only be checked in `dist`
or on the site.

### Screens in the shell

[App.tsx](src/app/App.tsx): the site header, the open screens (each in `<Activity>`) and the toast
(`Toast`).

- **A screen opened at least once is never unmounted.** `Activity` hides it with `display: none`
  and disables its effects, so switching keeps everything: input, filters, the selected object,
  scroll position. Screens know nothing about the shell: their state lives inside them. Disabled
  effects are also why only the visible screen listens to the keyboard (arrows, Ctrl K).
- **Screen code is loaded lazily**: [screenComponents.ts](src/app/screenComponents.ts). In the build
  every screen is a separate file, and so is every reference data module (set
  in [vite.config.ts](vite.config.ts), see [Language](#language) for why).
- **Background preloading.** From home and the reference sections, the code of the other screens is
  downloaded ahead of time, one at a time, while the browser is idle (`preloadInBackground`):
  the reference is ~80 KB gzipped, all screens ~115 KB, and home has already downloaded the data for
  its tile counts. On the English page a section's English texts come along with its data. The
  calculator, armies and rating do not preload the reference; in data saver mode nothing is preloaded.
- **`React.lazy` and `Suspense` are avoided on purpose.** Once React has shown a fallback, it keeps it for
  at least 300 ms, even if the code arrives at once: home from the cache took 0.38 s instead of 0.10 s.
  [LoadedScreen.tsx](src/app/LoadedScreen.tsx) renders a downloaded screen in the same frame, and any other
  one as soon as its code arrives; until then its place is empty, while the header is already visible.

### Header

[SiteHeader.tsx](src/app/SiteHeader.tsx): the game title, search, language and the screen links
in two groups.

- **When the links do not fit in a row, they turn into a dropdown menu**
  ([NavMenu.tsx](src/app/NavMenu.tsx)): a button with the icon and name of the open section (three lines
  and «Разделы», Sections, on home) and a menu with both groups as columns with section icons, one under the other on a phone. It closes
  on a click outside, on Esc (focus returns to the button) and on navigation.
- **There is no width breakpoint**: `useCompactNav` measures the row itself, the sum of the group
  widths plus the gap against the header width, again on every width change and once the fonts have
  loaded. Labels in another language or a new section will move the switch point by themselves;
  in Russian the row currently fits from about 1150px.
- In the compact header the row stays in the markup, invisible, `inert` and clipped to the header
  width: that is how the header knows when to bring the row back.
- Section icons are in [sectionIcons.ts](src/app/sectionIcons.ts), shared with the home tiles, so
  the header does not pull in the data that home computes for its tiles.

### Language

[i18n/index.ts](src/i18n/index.ts): the page language is chosen **once, at load**, and does not change
afterwards. That is why the dictionary `t`, number formatters and lists built at module load stay plain
constants — there is no language context and nothing to rebuild on a switch.

- **How it is chosen** — `chooseLang`, a pure function with a test: the `?lang=ru|en` address
  parameter (the choice is remembered), the saved choice (`localStorage`), the browser language —
  Russian for `ru…`, English otherwise. Outside a browser (build, scripts) and in tests — Russian.
- **Switching** — `switchLang`: remember the choice and reload the page without `?lang`. The section
  and the selected object live in the address and survive; unsaved calculator and army input is lost.
- **Start order** — [main.tsx](src/main.tsx): first the `lang` attribute of `<html>`, then the
  `App` shell, as a separate file (a static import would run earlier): data modules look at this
  attribute when they load.
- **English reference texts are loaded per section.** At its end a data module checks `lang` on
  `<html>` and on the English page waits for its English texts — a top-level `await` — then puts
  them right into its own objects (`applyEnglish` from [overlay.ts](src/data/en/overlay.ts)). Until
  the `await` finishes the module is not loaded, so whatever imports it — a screen, search, mention
  parsing — never sees a Russian text. A section's English is downloaded along with its data: when
  the screen is opened or when its code is preloaded in the background; the calculator, armies and
  rating don't need it at all. The Russian page and Node scripts (no `document` there) don't
  download the `data/en` files.
- **One file per data module** — `codeSplitting` in [vite.config.ts](vite.config.ts). If the build
  glued two modules into one file, their `await`s would run one after the other, and the second
  one's English would only start downloading after the first; in separate files the modules wait
  at the same time. Vite's helper for `import()` is a separate group: a group also takes in the
  module's dependencies, and without it the helper would move into the first data module's file,
  which would then be downloaded on every page.
- **Names** — `nameOf(x)` and `otherNameOf(x)` from [shared/names.ts](src/shared/names.ts): `x.ru`
  or `x.en` by the page language; the caption under a card title is in the other language. Where the
  Russian name is a key (word stems in mentions, finding a spell by a subskill name), the code reads `.ru`.
- **`ENGLISH_RELEASED`** — the release flag: with `false`, English is enabled only by `?lang=en`,
  and the EN button answers “coming later”. Useful if a third language is ever added.

---

## Reference

### Data

Everything is in [src/data/](src/data) and **maintained by hand**: types are in
[types.ts](src/data/types.ts), data is one module per section (`spells.ts`, `skills.ts`, `laws.ts`,
`artifacts.ts`, `heroes.ts`, `eliteClasses.ts`, `creatureDetails.ts`, `objects.ts`). Most modules look like
`export const SPELLS: Spell[] = <JSON>`, the way they were first exported; TypeScript checks the data
at build time, and Prettier leaves it alone.

- Entries refer to each other **by id**: a hero to skills, spells and creatures, an artifact to its
  set and scroll spells. The reference creatures are the same as the calculator's: `creatureDetails.ts`
  keeps the details (initiative, abilities, properties, cost…) under the id from `creatures.ts`.
  The numbers for the calculations stay in `creatures.ts`, the single source of truth.
- **Texts are stored once.** Shared creature properties (Sharpshooter, Duelist) and abilities are
  dictionaries by id, and a creature lists the ids.
- **Optional fields for rare cases:** a skill's `mechanic` is a game rule shown as a separate panel
  (the hero strike formula on Combat), and `actions` are combat buttons (the prayers of Righteousness,
  the stances of Triumvirate's Strength). Artifact rarity 5 is mythic.
- **Map objects have mostly optional fields:** `variants` — guards and rewards with the game's weights
  (the chance is a share of the weight), `dwelling` — a dwelling, the rest — prices and exchange. A guard
  is a row of stacks in the database order, which is the order in the game's guard window; equal stacks
  are not merged. Variants that differ only in the amount of resources are merged into one with a range.
  A creature's card collects where to get the creature on the map from here too (`placesOf`).
- **Battle placement** is in `ARENAS` next to the objects; an object names its arena in `arena`. There are
  three: `around` — the player is in the center, `corners`, `line` — as in an ordinary battle. A cell is a column
  and a row of the 13 × 11 field; the guard's cells depend on how many stacks it has, and their order is the
  order of stacks in the guard. Dwellings and dragon banks have no arena of their own in the game.
- [reference.test.ts](src/data/reference.test.ts) checks what the types cannot: unique ids, that
  references point to existing entries and that icons on disk match the data both ways.
- **Texts are as in the game.** Descriptions come from the game localization, numbers from its
  database (see [Reference data](#reference-data-sources-and-updates)); beyond the game there are only
  our additions, where the game is silent or imprecise: the Heroic Strike formula, the clarification
  on the Holy Sigils, the `note` of map objects, the short skill captions in the list.
- **Effect highlight — as in the game.** A value the game highlights as good for the player is
  `{good:+12}` in the data text, a bad one is `{bad:–4}`: “{good:+12} Attack, but {bad:–4} Defense”.
  The tone is about meaning, not the sign: “{good:–2} Attack” to an enemy stack is good. The marks
  in both languages are placed by the `marks` command ([Game texts](#game-texts--scriptsgame-textsmjs));
  our own rule is just one — “{good:doubled}” for subskills with `doubledBy`. Our additions get no
  highlight. Where the game has a formula and we have words (Righteousness prayers, the avatar growth
  of Sullie and Urgo), the marks are placed by hand — the command leaves such strings alone. A mark
  is never nested in another and never crosses `**…**` and `[ … ]` of creature texts.

**English texts** — [src/data/en/](src/data/en), one module per data module: a “key → text”
dictionary. The key says where the string lives: `<record>.<path>` — the record id and fields
separated by dots, array indices as numbers (`healingwater.levels.0`, `offense.subskills.2.effect`);
if the id repeats across factions — `faction/id` (`temple/taxcollectors.effect`, all buildings);
for a list of strings — `EXPORT_NAME.index` (`SPEC_CATEGORIES.3`). For a name with no English pair
the key `<record>.en` adds an `en` field to the object (attack types, movement).
[overlay.ts](src/data/en/overlay.ts): `textFields` — every Russian string of a module with its key,
`applyOverlay` — applying the texts, `applyEnglish` — the same for the end of a data module (see
[Language](#language)). Game texts in these files are written by
`node scripts/game-texts.mjs english`, the rest (our additions, site captions) by hand; the completeness
test requires English for every Russian string and lets no Cyrillic through.

### Section framework — `shared/wiki/`

Six sections (all except laws) are built from the same parts:

| Part | What it does |
|---|---|
| `WikiLayout` | a filter panel with the list and the card side by side below it; under 900px the card covers the list |
| `WikiList`, `WikiGroup`, `WikiRow`, `WikiListEmpty` | the list: a header with a count, column labels, groups, a row button, "nothing matched" |
| `WikiCard` | the card: position in the list, arrows, «К списку» (Back to list); a new card starts at the top |
| `useWikiSelection` | the selected object, see below |
| `WikiMention` | a mention: a link with an icon and a mini card on hover (mouse only) |
| `RichText` + `mentions.ts` | text: mentions in «guillemets» become links, numbers are set in monospace |
| `marks.ts`, `MarkedText` | highlight: parsing and stripping `{good:…}` / `{bad:…}` marks, classes; `MarkedText` — text with marks only |
| `revealInCard` | scrolls the card to a part (a subskill, a set) without moving the page |

**The selected object**: [useWikiSelection.ts](src/shared/wiki/useWikiSelection.ts):

- the selection lives in the address (`?id=`) **and** in the screen state: go to another section
  and come back via the header (an address without an id), and the same object is still selected;
- a click on a row replaces the history entry on desktop and navigates on a narrow screen (the card
  opens over the list, and Back closes it); flipping with ↑ ↓ replaces; a mention or search navigates;
- on a narrow screen the card is open exactly when the address has an id;
- keys: ↑ ↓ select the neighboring object in the filtered list, Esc closes the card. In input fields
  the keys belong to the field (`isTyping`).

**Text.** In Russian a mention in «guillemets» is looked up first by the whole name, then by the word
stem: «Берсерку» (a declined form) finds «Берсерк» (Berserk), «Искусная целебная вода» finds
«Целебную воду» (Healing Water). In an English text mentions are in “quotes”, as in the game, the name
is compared whole (the apostrophes ’ and ' are equal), and punctuation before the closing quote
(“Scouting.”) is not part of the name. There are three parsers, from simple to complex:

- [mentions.ts](src/shared/wiki/mentions.ts) + `RichText`: skills, spells, numbers;
- [spells.ts](src/shared/spells/spells.ts) + `SpellText`: also spell power formulas — “50 + 10 × SP”
  and durations “Duration: 1 + 1 per every 4 SP rounds” (in Russian «50 + 10 × СМ», «Кол-во раундов:
  1 + 1 за каждые 4 СМ», decimal comma) are shown computed for the hero's spell power. A game upgrade
  line is a change to the previous level (“Damage per Spell Power: 30 > 40”): `levelFormulas` applies
  them in turn to the level 1 formulas, and to the right of the line goes the level total for the hero's
  spell power, without the formula: “total: 520”, “total: 3 rounds”. What a line changes is decided by its label:
  “Base Damage” — the formula base, “…per Spell Power” and “Spell Power multiplier” — the multiplier,
  “Base effect duration” — the start of the duration; the others (“Speed bonus”, cost) leave the spell
  power formula alone. Outside the spells section there is no spell power field, so the formulas stay
  text there;
- [creatureMarkup.ts](src/shared/creatures/creatureMarkup.ts) + `CreatureText`: creature text markup
  (paragraphs, `**emphasis**`, `[ damage formula ]`) and property mentions. A property leads not
  to a page but to the "who else has it" filter, which the creatures screen provides through context
  (`ShowFamilyContext`). That is why `RichText` does not render properties itself: otherwise every
  section with text would pull in the creature data.

**Highlight** — [marks.ts](src/shared/wiki/marks.ts). Every parser (law effects too —
`parseLawEffect`) first splits the text by marks and then works inside a piece as before: a number,
formula or word inside a mark gets its tone (`num--good`, `tone--good`; a value computed from spell
power is green anyway, a bad one is `formula__value--bad`). A building text in the planner goes
through `MarkedText`, without mentions: `RichText` would pull in the skill and spell data. List rows
and search snippets come without marks (`stripMarks`): the color is in the card.

**Object modules**, `shared/<object>/`: icons, lookup by id, list order, labels and the mention
component. They are used by the section itself, by other sections (a hero mentions a skill) and
by search. What only its own screen needs lives in `screens/<section>/`.

### Sections

| Section | Object address | Specifics |
|---|---|---|
| Creatures | `?id=archangel`; a filter from search, `?prop=Полёт` (sets the filter and leaves the address) | property filter as a menu with checkboxes; property families (tiers I–V are one family); upgrade line: the base creature of a faction tier and its two upgrades; specialty heroes |
| Heroes | `?id=ister` | warriors and mages within a faction; other heroes with the same specialty |
| Skills | `?id=offense`, with a subskill highlighted, `&sub=archery` | a tree of levels and subskills; the reverse link "boosts other skills' subskills"; some have combat buttons and the hero strike formula |
| Elite classes | `?id=paragon`, a class or a talent; they share one id space | one list: classes by faction, talents below; filters «Показать» (Show: classes / talents) and «Фракция» (Faction); a class shows its pair of talents as a "recipe", a talent shows the classes that need it and the rules for getting it; the hero card links to the classes available to the hero |
| Spells | `?id=fireball` | hero spell power, one value for all cards |
| Laws | `?faction=temple`, a law `&law=…` | no card; the planner is [lawPlan.ts](src/screens/laws/lawPlan.ts): tier thresholds 0/5/15/30/50, Laws of the Hive lower them by 2 per level |
| Artifacts | `?id=…`, straight to the set `&set=1` | "effect → upgrade" tree, price table, set, scroll spells |
| Objects | `?id=dragonutopia` | the "For victory" group comes first, it is looked up most often; a guard is a row of portraits as in the game window: it tells the reward before the battle; the "Placement" button under a guard opens its battlefield ([Placement.tsx](src/screens/objects/Placement.tsx): an SVG grid with portrait links on top); dwellings are split by faction; the "Group" and "Guard" filters; the table layout depends on its own width (`@container`) |

### Search

- [search.ts](src/shared/search/search.ts): pure functions. By name (Russian and English, all words
  in any order, names starting with the first word ranked higher) in groups, and below that by
  description (the whole phrase, three letters or more) with an excerpt around the match. The open section
  comes first, both by name and by description; on home and in the tools the groups follow `SEARCH_TYPES`.
- [entries.ts](src/shared/search/entries.ts): entries from the data of all sections. It pulls in all
  the data, so the header loads it as a separate file when search is first opened.
- [SiteSearch.tsx](src/shared/search/SiteSearch.tsx): the field (`bar` in the header, `hero` on home)
  and the results, following the combobox/listbox pattern. Ctrl K and "/" focus the field; on a narrow
  screen search expands to the full screen.

### Home

[tiles.ts](src/screens/home/tiles.ts) holds the tile counts; the icons come from
[sectionIcons.ts](src/app/sectionIcons.ts). The counts are computed from the same data the sections
use, so home downloads the reference data, and it is already there when the user opens a section.
The tiles come from `ROUTES`: a section appears on home as soon as it appears in the screen table.

---

## Tools

They all work the same way: the screen hook (`useCalculator`, `useArmies`, `useRating`, `usePlanner`)
is `useState` behind a facade, the editing rules are pure transitions next to it, and the battle math
is in `domain/`.

### Calculator — `screens/calculator/`

1. The side panel (`UnitSide`) passes a patch up: "attack is now 9".
2. `useCalculator` hands it to a transition from [transitions.ts](src/screens/calculator/transitions.ts).
   The transition updates related fields and, if a property of the creature itself changed, resets
   the template to «Свой» (Custom). Choosing a creature works the same way, except that the numbers come
   from `creatures.ts`.
3. «Удар» (Strike) calls `calculate(input)` from `domain/`. The hook stores a snapshot of the input
   together with the result: this is «Итог» (Result). The breakdown lines and the snapshot are built
   by [format.ts](src/screens/calculator/format.ts).
4. «Закрепить» (Pin) moves the result into the stack of pinned ones; further edits do not touch them.

| Transition | What it does |
|---|---|
| `patchSide` | edits a side field; min damage stays no greater than max; the top creature's health is capped at the maximum and follows it while the creature is unhurt |
| `patchAttack` | «Дистанционная атака» (Ranged attack) and «Штраф» (Penalty) |
| `selectTemplate` | fills in the creature's parameters and makes the stack whole; for the attacker sets Ranged attack from the data |
| `swapSides` | swaps the sides; sets Ranged attack for the new attacker, turns it off for Custom |

- **When the template resets to Custom.** `CREATURE_FIELDS` are the properties of the creature itself:
  health, attack, defense, damage, «Контратака 50%» (Retaliation 50%). If any of them changes, the name
  no longer matches the numbers. Count, a wounded top creature, the hero, percentages, distance and
  penalty describe the situation and leave the template alone. The template is filled in from the same
  list, so the two cannot drift apart.
- **Lifecycle of results:** Strike puts an entry into `fresh`; any form edit removes it; Pin moves it
  to the top of `pinned`; «Открепить» (Unpin) returns the panel to Result only if it is the only one
  and the form has not changed since the calculation (`sameInput` compares by value, not by history).
- **The attack and defense fields show the total with the hero**, the number that goes into
  the calculation; editing also edits the total, while the creature's own value is written to the state
  (`withHero` in [UnitSide.tsx](src/screens/calculator/UnitSide.tsx)).
- The appear and leave animations of the panels are tied to id lists, not to mounting: pinning moves
  the node in the DOM. `ANIMATION_MS` in `useCalculator.ts` must match `--result-anim`.

### Army comparison — `screens/army/`

- **An army always has 7 slots** (`ARMY_RULES.slots`), an empty one is `null`; a slot holds only
  the creature id and the count, and the numbers come from `creatures.ts` at calculation time. There
  are 1 to 9 armies; the number is the position in the list, the React key is `id`.
- **Desktop and narrow screens treat slots differently** (the `narrow` flag of the transitions):
  on desktop a removed stack leaves a gap and a new one goes into the clicked slot; on a narrow screen
  the army is always compacted. The screen checks the layout at click time, with `matches(NARROW)` from
  [media.ts](src/shared/media.ts).
- **What Result compares**: `summaryTroops` in [useArmies.ts](src/screens/army/useArmies.ts): usually
  the armies; if creatures are present in only one army, its stacks.
- **Cost in gold**: `gold` on the creature in `creatures.ts` (a test checks it against the cost in
  the reference details), summed in `armyStats`. In Result the cost works like the indices: the bar is
  the share of the most expensive army, the percentage is how much cheaper. Otherwise the bars of
  neighboring columns would read differently. Cost is not part of the verdict.
- A new stack is one creature; on desktop focus goes straight into its count (`landingSlot` says where
  the stack landed; both the transition and the screen use it).

### Rating — `screens/rating/`

- **Who is rated**: creatures with growth (`RATED_CREATURES`), which are hired in a town. One rule
  excludes the neutrals and the Fire Larva.
- **Three kinds of filters:** tier and faction only hide rows (places and shares are computed among
  all creatures of the tier, and the hiding is done by [ratingRows.ts](src/screens/rating/ratingRows.ts));
  creature kind decides who competes (`ratingPool`); the opponent changes the indices themselves.
- **The opponent** is the average creature of the tier (`TIER_OPPONENTS`): the average attack and
  defense of all its creatures, fractional. Creature kind does not affect it.
- **The example below the summary** (`summaryExample` in [ratingFormat.ts](src/screens/rating/ratingFormat.ts))
  is built from the same summary and does not go stale when the data changes.

### Building planner — `screens/buildings/`

- **The model** is [planner.ts](src/screens/buildings/planner.ts), pure functions. There are several
  plans, each an independent canvas with its own towns; a town has a faction, what is built and
  the goals in the order they were added. Either one plan is open or none (`collapsed`); the only thing
  all plans share is today's day of the week. “Plan 2” and “Town 2” are places in the row, while `n` is
  a permanent number, the key in the React list.
- **A town's schedule** (`schedule`) walks the goals in the order they were added, each preceded by its
  unbuilt requirements. The index is the plan day: one building a day in each town, towns build
  in parallel, and the plan has as many days as the longest town.
- **Marking a building as built** pulls in all its requirements (it cannot be built without them);
  unmarking removes everything that depends on it. Main building I and the tier 1 dwelling are built
  from the start (`startBuilt`).
- **Saving**: `usePlanner` writes the state to `localStorage`; `restore` discards a foreign format and
  unknown buildings, which is also how a plan survives data updates.
- **The resource comparison** ([PlanChart.tsx](src/screens/buildings/PlanChart.tsx)) sits below “+ Plan”
  (in one column it comes last, after the plan panel) when there is more than one plan: a block per resource with a bar for each plan, every resource on its own scale.
  The bars are plain CSS boxes, no library: the lightest one weighs twice as much as the whole planner. “The
  most expensive” and “the cheapest” go by the value in gold: the Marketplace rate without the markup
  (`MARKET_PRICE`, from the game's `DB/resources_exchange.json`). Alchemical Dust and the Grail are not
  counted, as the Marketplace does not trade them; plans without goals do not take part, and a tie
  leaves the caption out.
- **The tree** is a 9 × 5 CSS grid on the cells from the game (`x`, `y`). Requirement lines are drawn
  as segments positioned in CSS by column and row numbers (`TreeLines` in
  [BuildingTree.tsx](src/screens/buildings/BuildingTree.tsx), sizes in `.build-tree`), with no
  measuring in script. A data test checks that a requirement is always above its dependent, so three
  segments are enough.
- **A building's description** is a tooltip on hover after 0.3 s (`TIP_DELAY`: any shorter and tooltips
  flicker as the mouse moves); without hover and on a narrow screen there is an "i" button and
  a `<dialog>` window.
- **Canvases** are not unmounted when collapsed: a collapsed one has a zero-height work area and is
  `inert`, so collapsing is animated (`grid-template-rows` 0fr ↔ 1fr) rather than cut off.
- **Page width**: the `full` flag in `ROUTES`; a 9-column grid with the plan beside it needs 1440px.

---

## Calculations — `domain/`

### Strike — `damage.ts`

The input is `Input`: two sides (`Side`) and the strike parameters. The output is `Result`: the strike
on the defender and the retaliation (or `null`).

```text
damage = count × creature damage
       × K(attack − defense)
       × max(10%, 100% + out − in)
       × (100% − penalty)
```

- **The K multiplier** (`attackDefenseMultiplier`) has depended only on the difference
  Δ = attack − defense since patch 0.82.06. The first point adds 4%, each next one 0.04% less, and
  after 100 the bonus stops growing: C(n) = n × (2 × 4% − (n − 1) × 0.04%) / 2, so a hundred points give
  202%. If attack is higher, damage is multiplied by 1 + C(Δ); if lower, divided by 1 + C(|Δ|);
  the multiplier lies between ×0.33 and ×3.02. The examples from the patch notes (difference
  17 → ×1.6256, −18 → ÷1.6588) are in the tests.
- Attack and defense **already include the hero's bonus**. Only the difference matters, so equal
  bonuses of both heroes cancel out.
- `out` is taken from the one who strikes, `in` from the one who receives the blow. Inside the brackets
  the percentages add up; only the brackets have the 10% floor, and the penalty applies on top. In the
  game, bonuses from different layers multiply; see [Limitations](#damage-calculator).
- **Rounding is to the nearest integer, once at the very end, and to no less than 1.** It was derived
  by checking against the game before patch 0.82.06 (4 × 5–9 against defense 5: 23.2 and 41.76 →
  the game showed 23 and 42). A tiny `EPSILON` is added before rounding: 5 × 4 × 75% × 70% is exactly
  10.5, but the computer gets 10.499999999999998 and would round down without the correction. A test
  in `damage.test.ts` guards it.
- Three branches: minimum, maximum and average, which is `(min + max) / 2` per creature.
- **Penalty**: for a shot at a distance (no more than 50%); for retaliation it is 50% if the defender
  has Retaliation 50% (a shooter caught in melee).
- **Applying to the stack** (`applyToStack`): damage first finishes off the wounded top creature
  (`topHp`), then removes whole ones. At most one creature is ever wounded.
- **Retaliation:** there is none if the strike is ranged or all the defenders died. The survivors
  retaliate, so the branches cross: the minimum retaliation follows the strongest strike.

Constants are in [rules.ts](src/domain/rules.ts): `RULES` (game numbers) and `ARMY_RULES` (army limits,
the draw threshold). The input field limits are `F` in [fields.ts](src/shared/fields.ts), the form's
initial values are `DEFAULT_INPUT` in [transitions.ts](src/screens/calculator/transitions.ts).

### Indices — `indices.ts`

The math shared by armies and the rating: a set of stacks is reduced to three numbers against a given
opponent.

```text
damage index     D = Σ count × average damage × K(attack − opponent's defense)
hardiness index  H = Σ count × health / K(opponent's attack − defense)
power index        = √(D × H)
```

- **Why an opponent.** The old multiplier (20 + attack) / (20 + defense) split into the attacker's
  part and the target's part, and the opponent cancelled out. The new one depends on the difference,
  and each point gives less than the previous one, so who is stronger now depends on whom you face.
  An example from `indices.test.ts`: by the old formula the Abyssal Overseer and the Hive Queen dealt
  equal damage, but by the new one the Queen is stronger against defense 0 and the Overseer against
  defense 30.
- **Which opponent where** was chosen by checking against one-on-one and army-on-army battles: armies
  and stacks use `NO_OPPONENT` (no attack or defense; on mixed armies it differs from battle by ~1%),
  the rating uses the average creature of the tier (that way it predicts the winner of every duel
  in the tier).
- **A product, not a sum:** army A destroys army B in H(B) / D(A) turns. **The square root** restores
  the scale: twice as many of the same creatures give twice the power.
- A creature in the rating is an army of one stack: the formulas are the same, the opponent differs.
- `shareOf`, `nearlyEqual`, `placeAmong`: the share of the best, equality within a tolerance, the place
  (1, 2, 2, 4). The `EPSILON` tolerance is needed for sums added in a different order:
  0.1 + 0.2 = 0.30000000000000004.

### Armies and rating — `army.ts`, `rating.ts`

- `armyStats`: an army's totals against a target with no attack or defense; `compareArmies`: shares
  of the best, the leaders, the verdict. Stacks of one army are compared by the same function: a stack
  is an army of one stack. **A draw** is a power gap of no more than 3% (`ARMY_RULES.tieThreshold`);
  exactly 3% is still a draw.
- `rateUnits`: the index, the share of the tier leader, the place in the tier and the place per unit;
  the opponent is a function "tier → opponent". The power of a weekly stack is the creature's power ×
  growth, which follows from the formula.
- `factionSummary`: the average share of the leader for the faction's creatures, by tier; the shown
  tiers and factions change the columns and the averages but not the shares.

---

## Strings, styles, images

### Strings — `i18n/`

- Strings are split by screen: [i18n/ru/](src/i18n/ru) has `common.ts` (header, tab titles, common
  words), `home.ts`, `search.ts`, `wiki.ts` (shared by the sections) and one file per section and tool.
  In the dictionary the shared strings sit directly in `t` (`t.gameTitle`), screen strings in their
  own section (`t.spells.title`). [i18n/en/](src/i18n/en) holds the same files in English:
  `Dictionary = typeof ru` won't let a string be missed, and a test compares the `{…}` placeholders and
  lets no Cyrillic through. Terms follow the English game: Tier, Spell Power, Morale, Focus Charge,
  Law Points, Gems.
- `ru/index.ts` imports files with the `.ts` extension: the build reads this module too (the titles of
  the `index.html` copies), and its TypeScript settings will not resolve an import without
  the extension.
- Phrases with substitutions are templates such as `'{tier} ранг'` ("tier {tier}"), filled in by
  `fill`. A template rather than concatenation, because the word order may differ in a translation.
- Plural forms: [plural.ts](src/shared/plural.ts) via `Intl.PluralRules`. The dictionary holds
  the forms `{ one, few, many }`, and the browser decides which one to use. In the English dictionary
  `few` and `many` are the same plural form.
- Creature and faction names are in `creatures.ts`, in both languages; English reference texts are
  in `data/en` (see [Data](#data)).
- The build takes the titles of the `index.html` copies from the Russian dictionary; the English tab
  title is set by the page itself at load.

### Styles

- Plain CSS following BEM (`block__element--modifier`); a component has its own file next to it,
  imported from the `.tsx`. Raw values (colors, fonts, sizes) live only in
  [variables.css](src/styles/variables.css).
- **The page width depends on the screen:** home and the reference use `--container-wide` (1240px,
  the list and the card side by side), the tools use `--container-max` (1024px). `App` decides by
  the screen's group.
- **Two breakpoints:** under 900px there is a single-column layout, the reference card covers the list,
  and the header search hides behind a magnifier; under 600px sizes become compact. The code uses
  the same breakpoints in [media.ts](src/shared/media.ts): change one, change the other. The header
  links do not depend on these breakpoints: they move into the menu when they do not fit; see
  [Header](#header).
- Classes shared by the sections live with the shared parts: `.num` (and the highlight `.num--good/--bad`,
  `.tone--good/--bad` — colors `--color-good`, `--color-bad`), `.formula__*`, `.wiki-restriction`
  in `wiki-text.css` (loaded by `WikiCard`), the label and text of a tree branch
  `.effect-tree__label/__text` in `wiki-card.css`. If a screen needs someone else's styles without
  the component, it imports them explicitly (laws import `wiki-layout.css` and `wiki-text.css`).
- The Spectral and JetBrains Mono fonts come from Google Fonts in `index.html`.

### Images

- Images from `src/assets/images` are imported in code: Vite adds a hash to the name and the site
  subfolder to the path. Files from `public/` are copied as is; refer to them by a path from the root.
- **Icons are imported via `import.meta.glob` with `?no-inline`**, one module per object type
  (`shared/creatures/creatureIcons.ts`, `shared/spells/spellIcons.ts`…). Without `?no-inline` Vite
  would inline all the small images into the JS as base64 strings, and the bundle would grow several
  times over. A separate file is loaded only when the icon is shown.
- The glob pattern must reach the deepest folder: scroll icons live in `artifacts/Item/Magic_Scroll/`.
  [icons.test.ts](src/shared/icons.test.ts) checks that the icon function finds a file for every
  object: a file can be on disk while the glob does not see it.
- Creature icons are named after the English name (`Sun's Aegis` → `Suns_Aegis.webp`), and the file
  name lowercased without symbols is exactly the creature's `id`, so no mapping table is needed.
  Artifact, talent and elite class icons are named the same way
  (`elite-classes/Talents/Fortunes_Chosen.webp`), but their path is written in the data.
- Building icons keep the wiki file names (`H_build_bank.webp`), resource icons are named after
  the resource id (`gold.webp`); the icon functions are in
  [screens/buildings/icons.ts](src/screens/buildings/icons.ts) and
  [shared/resources/](src/shared/resources), since armies and map objects need the resource icons too.
- Map object pictures are cut from game screenshots by the official wiki (`<Name>_Map_Object.png`); it has
  none for the four dragon lairs, so those are oldenera.gg renders placed on the same grass. 128×128,
  shown at 96px in the card.

---

## Reference data: sources and updates

### How it came about

The first version of the reference was exported by scripts from game data tables (spells, skills,
laws, artifacts, heroes) and from the Cargo tables of the official wiki (creature details, buildings).
The tables were one-off and the scripts have been removed: **the source of truth is now the modules
in `src/data/` themselves**, and fixes, patches and new entries go straight into them. Creature numbers
for the calculations are checked against the game. In December 2026 the reference texts were
aligned with the game texts (words from its localization, numbers from its database), and English —
also from the game — was added to them.

### Where to get new data

- **The game files themselves** — the main source of texts and numbers: the localization in all
  languages and the database the game takes its parameters from. They are read by
  [scripts/game-texts.mjs](scripts/game-texts.mjs) — see [Game texts](#game-texts--scriptsgame-textsmjs).
- **Patch notes**: the game's news on Steam. The news page itself gives its text only to a script
  running in a browser, so without a browser use the Steam Web API:
  `https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3105440&count=10&maxlength=0`
  (the `contents` field, BBCode markup).
- **[oldenera.gg](https://www.oldenera.gg/database)**: a database built from the game files, with
  a build number; there is a Russian version (`/ru/…`) with the in-game texts. It updates on the day
  of a patch and finds what the patch notes leave out (that is how the cost of the upgraded Reavers and
  the specialty growth of mage heroes in 0.82.24 were found). It is also where the icons of the dragons,
  mythic artifacts, talents and classes came from: the same renders as in the game. **The site shows
  the one-time artifact upgrade cost in alchemical dust at 0.6 of the in-game price** (15/30/45/60
  versus 25/50/75/100, checked in the game): multiply the site's number by 5/3. Multi-level upgrades
  match between the site and the game.
- **[Official wiki](https://wiki.hoodedhorse.com/Heroes_of_Might_and_Magic_Olden_Era/Main_Page)**:
  Cargo tables, skill and building icons. It is behind Cloudflare, which blocks automated requests:
  it can be read only from a regular browser, and requests to `api.php` have to be made from a wiki
  page. It updates later than the patch.
- **The game** has the last word when the sources disagree.

### Game texts — `scripts/game-texts.mjs`

```bash
node scripts/game-texts.mjs show <name>       # all game texts about an object, in Russian and English
node scripts/game-texts.mjs english [module]  # update the English reference texts from the game
node scripts/game-texts.mjs marks [module]    # the game's highlight — as marks in data and English
```

The source is the `Core.zip` archive of the installed game (`…/HeroesOldenEra_Data/StreamingAssets/`;
the default path is the Steam folder, another one goes into the `OLDEN_ERA_CORE` variable). The
script only reads the archive, with no unpacking or dependencies, and works where the game is
installed; it does not get into the site build.

- **Inside the archive:** `Lang/<language>/texts/*.json` — `{ sid, text }` strings, Russian and English
  share the keys; texts are templates with `{0}` placeholders; `Lang/args/` — what fills them; `DB/` —
  the database (which text an object has at which level, numbers); `DB/info/**/*.script` — small
  scripts the game uses to compute placeholder numbers. The script interprets them: numbers come from
  the game, spell power formulas are written as on the site (“50 + 5 × SP”).
- **`show`** — what the game says about an object: all texts with its key, in both languages, with
  the placeholders filled and the highlight (`{good:…}`). Handy for seeing what changed after a patch.
- **`english`** — for every Russian data string finds the game template with the same words and moves
  the placeholder values into the English template of the same key (formulas are translated by the
  game's “fallback” texts). The game's highlight comes along with the text; if the words of a string
  haven't changed, the string stays as it is — with our marks. Strings the game doesn't have — our
  additions and site captions — stay in `data/en` as they were; anything missing in both places is
  listed — translate it by hand.
- **`marks`** — highlight marks in the data and English texts. For a string its game text is found
  by the same template search as in `english`; the game's highlight is moved into our text by
  alignment — the words stay ours (ё, quotes, line breaks), only marks are added. The most specific
  template wins: in “При улучшении: ещё {0}.” the placeholder swallows a whole phrase — such
  a template is dropped. If the whole string isn't found, windows of consecutive sentences are tried
  (the game text sometimes has “Не действует на киринов” appended); a hero specialization is matched
  by joining effect and growth in either order. A second run changes nothing and leaves hand-marked
  strings alone. At the end — a “не перенеслось” list: our texts (they stay without color) or
  a text rewritten unlike the game — look at those by hand.
- **Game quirks the script fixes:** endings in brackets (“1 раз(а)”, “2 round(s)”) agree with the
  number, `[icon:…]` icons are removed, the `<style>` highlight becomes marks, bold `<b>` in creature texts becomes
  `**…**`, Cyrillic look-alikes of Latin letters in English (“сounterattack”) are replaced. Typos in
  the names themselves stay as in the game (“Otherwordly Artifact”).

### Map objects — `scripts/game-objects.mjs`

```bash
node scripts/game-objects.mjs
```

Compares `src/data/objects.ts` with the game database (`DB/objects_logic/`, `DB/arenas/`): chances, guards
and their order, battle placement, how often an object can be visited, rewards, dwelling growth, prices and rates. It prints the differences — "in the game" and "ours" —
and the objects the game has and the data does not; the fixes are made by hand. What is left out on purpose
(portals, map vision, resources lying on the ground) is listed in `SKIPPED`. The curses of the Tomb
of a Nameless Hero, experience and our summary of Pandora's Box rewards are not checked — for the box only
the chances are. Object texts are the business of `game-texts.mjs`.

The wiki's numbers for map objects are partly outdated: take them only from the game.

### Icons — `scripts/icons.mjs`

```bash
node scripts/icons.mjs <spells|skills|laws|artifacts|heroes|buildings|objects> <folder with PNGs> [size]
```

The script takes the icon paths from `src/data/<section>.ts` and makes WebP (quality 85, lossless
alpha) only for the icons the project does not have yet: the PNG folder needs only the new images,
at the same paths as in the data. The third parameter resizes the image to match its neighbors (128px
for skills, spells, artifacts and objects). The script deletes icons the data no longer refers to. It does not
handle creature and elite class icons; those are added by hand (`sharp`), see [Images](#images).

After editing the data, run `npm test` (integrity of references and icons) and look at the section
in the browser.

---

## Tests

Vitest tests live next to the code, in `*.test.ts(x)`. There are three kinds:

- **Pure functions**: calculations (`domain/`), state transitions, formatting, parsing of reference
  texts, search, the law and building planners. The bulk of the tests.
- **Data integrity**: [creatures.test.ts](src/data/creatures.test.ts) (ids, field limits, growth,
  tier composition), [reference.test.ts](src/data/reference.test.ts) (reference links and icons),
  [icons.test.ts](src/shared/icons.test.ts) and `creatureIcons.test.ts` (the globs see every icon).
- **The English version** — [data/en/en.test.ts](src/data/en/en.test.ts) (every Russian data string
  has an English one, no extra keys, no Cyrillic, hero categories match the filter list) — on the
  Russian data, [data/en/englishPage.test.ts](src/data/en/englishPage.test.ts) (the English page: data
  modules apply their texts themselves, no Russian strings remain; it takes every module in
  `src/data`, so a new module's forgotten ending won't slip through),
  [i18n/en/en.test.ts](src/i18n/en/en.test.ts) (the dictionary), [shared/english.test.ts](src/shared/english.test.ts)
  (parsing English texts). The language is chosen at module load, so in the last two the language
  is written to `<html lang>` before the data loads (`vi.hoisted`), and the parsing test also mocks
  the language module (`vi.mock`) — as on the page.
- **Highlight** — [data/en/marks.test.ts](src/data/en/marks.test.ts) (marks are written correctly,
  a Russian and an English string have the same tones — a hero's effect and growth together, more than
  a thousand strings are marked); the parser tests (`mentions`, `spells`, `lawPlan`) go through every
  data text in both languages and check that no raw marks remain.
- **Screen smoke tests**: Testing Library + user-event in happy-dom: a screen opens, a filter
  responds, a link leads where it should. The environment is enabled by the comment
  `// @vitest-environment happy-dom` at the top of the file, and `afterEach(cleanup)` is explicit.
  Screens load lazily, so the shell tests wait for a screen to appear (`findBy…` with a generous
  timeout).

Principles:

- **Expected values in the calculation tests are computed by hand** and written as numbers.
  The formula is not repeated in the tests: otherwise a test would check the code against itself.
- **Tests are not tied to specific data.** A creature is picked by a trait ("any shooter", "a skill
  that doubles another skill's subskill"), and the expectations come from the data itself. Data
  updates do not break the tests.

```bash
npm test                          # a single run
npx vitest                        # watch mode
npx vitest run -t "раненый стек"  # only tests with this text in the name (test names are in Russian)
```

---

## Checks and publishing

### Checks

- **On every push and pull request** GitHub Actions ([check.yml](.github/workflows/check.yml)) runs
  the linter, the format check, the tests and the build. It does not publish.
- **Formatting**: Prettier, with no semicolons, single quotes and a width of 100. The reference data
  in JSON form and `creatures.ts` with its dense lines are excluded in `.prettierignore`.

### Publishing

The site is static: GitHub Pages serves the `dist` folder from the `gh-pages` branch. **A push to
`main` does not change the site**; it is published only by an explicit command:

1. Commit the changes to `main`.
2. `npm run deploy`.

```text
predeploy:  node scripts/check-clean.js → lint → format:check → test → build
deploy:     node scripts/deploy.js
```

- [check-clean.js](scripts/check-clean.js) stops publishing if the branch is not `main` or there are
  uncommitted changes: what gets published is the local folder, and without the check changes that are
  in no commit could end up on the site.
- [deploy.js](scripts/deploy.js) checks out the `gh-pages` branch into a temporary folder
  (`git worktree`), replaces its contents with `dist`, commits with the message `Сайт из main <commit>`
  (Site from main) and pushes. If the site already matches the build, it publishes nothing.
  The temporary folder is removed even after an error. Before copying, the script clears the git
  index: on Windows git ignores letter case in file names, so a file renamed only by case
  (`Panel-….css` → `panel-….css`) would stay on the site under its old name, while GitHub Pages does
  distinguish case and would respond with 404.
- An empty `.nojekyll` at the site root turns off Jekyll on the Pages side: it would silently drop
  files whose names start with `_`.
- **Dry run:** `npm run deploy -- --dry-run` runs all the checks and the build, then lists the files
  that would change on the site, without a commit or a push.
- Why not the `gh-pages` package: it deletes old files with a single `git rm` command that has all
  the paths as arguments. Once the site had more than a thousand files, the command line exceeded
  the Windows limit of 32,767 characters, and publishing failed with `spawn ENAMETOOLONG`.
- The site updates in a minute or two; Pages caches for up to 10 minutes (Ctrl+F5). Open it via
  a direct link and reload not only home but a couple of screens too: the copy of `index.html` for
  a screen is made by the build, and without it Pages would respond with 404.
- **Rollback:** `git revert <commit>`, then `npm run deploy` again.

### First-time setup for your own copy of the repository

1. **Subfolder.** `base` in [vite.config.ts](vite.config.ts) must match the repository name, **case
   included**: `'/repository-name/'`. Otherwise the site opens as a blank white page.
2. **A public repository**: on the free plan Pages works only with public repositories.
3. **The `gh-pages` branch**: the publishing script does not create it. It has to be empty, without
   the `main` history:
   ```bash
   git switch --orphan gh-pages
   git commit --allow-empty -m "Empty branch for GitHub Pages"
   git push origin gh-pages
   git switch main
   git branch -D gh-pages
   ```
4. `npm run deploy`.
5. Settings → Pages → Source: *Deploy from a branch*, branch `gh-pages`, folder `/ (root)`.

---

## Common tasks

### Add or fix a creature

1. In [creatures.ts](src/data/creatures.ts): an object in `CREATURE_TEMPLATES`, in its faction's block,
   by tier. The `id` is the English name lowercased without spaces or symbols: `Sun's Aegis` →
   `sunsaegis`.
2. Flags (false ones are omitted): `ranged` means it strikes without retaliation (shooter,
   sharpshooter, an attack through a hex); `counterHalved` means −50% in melee (shooter,
   sharpshooter). `growth` is the weekly growth: required for faction creatures and the same within
   a tier; neutrals have none. `upgraded` marks an upgrade.
3. A 96×96 WebP icon goes into `src/assets/images/units/<faction>/`: spaces become `_`, apostrophes
   are dropped.
4. Details for the reference: an entry under the same `id` in `CREATURE_DETAILS`
   ([creatureDetails.ts](src/data/creatureDetails.ts)): initiative, speed, morale and luck, cost,
   attack type, properties and abilities. New abilities go into `CREATURE_ABILITIES`; shared properties
   are referenced from `CREATURE_PROPERTIES`. If the creature is hired on the map, add its dwelling to `objects.ts`.
5. `npm test`. The creature will appear in the pickers, search, armies, the rating and the reference
   by itself.

If a number does not fit a field (attack above 999), widen the limits in `F`
([fields.ts](src/shared/fields.ts)), and for five digits also `--stepper-input-width`. For a tier above
IX, extend `ROMAN` in [roman.ts](src/shared/roman.ts).

### Update reference data

Edit `src/data/<section>.ts` directly. A new field goes into [types.ts](src/data/types.ts) first: make
it optional if not every entry has it, and the old entries will not need touching. New icons go through
`scripts/icons.mjs`, see [Icons](#icons--scriptsiconsmjs). Every new Russian string needs English:
`node scripts/game-texts.mjs english` takes it from the game, the rest goes by hand into `src/data/en/`,
see [Fix an English text](#fix-an-english-text). The game's highlight is added by
`node scripts/game-texts.mjs marks`. `npm test` checks the references, icons, English completeness
and the marks.

### Add a reference section

The model is [screens/spells/](src/screens/spells), the most recent one is
[screens/objects/](src/screens/objects). The compiler will guide you: after the first step,
`npm run build` shows every dictionary and table that lacks the new screen.

1. **Screen and address**: `Screen` and `ROUTES` in [routes.ts](src/app/routes.ts), group `reference`.
2. **Loader**: in `LOADERS` in [screenComponents.ts](src/app/screenComponents.ts).
3. **Strings**: the header link and the tab title in `screens` (`ru/common.ts`), the tile in
   `ru/home.ts`, the section's strings in a new file in `i18n/ru/` included in `ru/index.ts`.
4. **Data**: types in `data/types.ts`, a data module in `data/`, an object module in `shared/<object>/`
   (icons via a glob, lookup by id), a line in [icons.test.ts](src/shared/icons.test.ts) and the icon
   folder in the icon check of [reference.test.ts](src/data/reference.test.ts). English: the data
   module ends like the others (waits for its `data/en/<module>.ts`), the English texts file itself,
   the module in the list in [en.test.ts](src/data/en/en.test.ts) and in `DATA_MODULES` of
   `game-texts.mjs`.
5. **Screen**: `screens/<section>/` with `WikiLayout`, `WikiList` with `WikiRow` rows, `WikiCard`
   and `useWikiSelection`. The section's styles go into its own file; the shared ones are already
   in `shared/wiki/`.
6. **Icon and home**: the section icon in [sectionIcons.ts](src/app/sectionIcons.ts) (used by the tile
   and the header menu), the tile count in [tiles.ts](src/screens/home/tiles.ts).
7. **Search**: a type in `SEARCH_TYPES` ([search.ts](src/shared/search/search.ts)), entries
   in [entries.ts](src/shared/search/entries.ts), the group name and the line under the name
   in `ru/search.ts`.
8. **Mentions**: if other sections mention the object in their texts, a mention component
   in `shared/<object>/` and candidates in [mentions.ts](src/shared/wiki/mentions.ts).
9. **Tests**: a smoke test for the screen modeled on `SpellsScreen.test.tsx`.

### Add a tool

1. `Screen` and `ROUTES` (group `tools`), a loader in `screenComponents.ts`, strings in `ru/common.ts`
   and `ru/home.ts`, an icon in `sectionIcons.ts`.
2. The screen, modeled on [ArmyScreen.tsx](src/screens/army/ArmyScreen.tsx): `ScreenHeader` and its own
   state inside, with the rules in pure transitions.
3. Tools are laid out for 1024px; if a screen needs more width, use the `full` flag in `ROUTES`, as
   the building planner does (1440px).

### Change a game constant

1. Change the number in `RULES` in [rules.ts](src/domain/rules.ts); the calculations pick it up
   by themselves.
2. Texts where the number is spelled out:
   - `formulaNotes` in [ru/calculator.ts](src/i18n/ru/calculator.ts): the K multiplier, the 90% floor,
     adding up bonuses; `penaltyHint` and `weakCounter` are there too;
   - `notes.multiplier`, `armyNote`, `troopNote` in [ru/army.ts](src/i18n/ru/army.ts): the multiplier
     and the 1–3% draw;
   - `notes.opponent` in [ru/rating.ts](src/i18n/ru/rating.ts).
3. `npm test`: the calculation tests will fail, since the expected values are written as numbers.
   Recompute them **by hand** rather than copying the test output.

### Update for a new patch

1. **Patch notes**: in the game's Steam news, with the text via the Steam Web API; see
   [Where to get new data](#where-to-get-new-data). Check them against oldenera.gg right away: it will
   show changes the notes leave out.
2. **Creatures**: numbers and growth in `creatures.ts`; initiative, cost and abilities
   in `creatureDetails.ts`. The patch notes give numbers as "was → now": if "was" does not match
   the project, the data went stale earlier; check against the game.
3. **Reference**: edits go straight into `src/data/`: skills, spells, artifacts, heroes, laws, elite
   classes, buildings (the place on the grid changes along with the requirements; check against the
   game). The text of a changed or new object comes from the game: `node scripts/game-texts.mjs
   show <name>` shows its texts in both languages with numbers. Don't replace our additions (see “Texts
   are as in the game” in [Data](#data)) with the game text. Icons — oldenera.gg or the wiki.
   Map objects: `node scripts/game-objects.mjs` shows which numbers have changed.
4. **English and highlight**: `node scripts/game-texts.mjs english` rewrites the English game texts
   from the new Russian ones. Whatever it reports as missing — translate by hand
   in `src/data/en/<module>.ts`; new interface captions go into `src/i18n/en/`. Then
   `node scripts/game-texts.mjs marks` — the game's highlight in the new texts; look at whatever it
   reports as “не перенеслось”. Then `npm test` (English completeness, marks).
5. **Formula**: `damage.ts` and `RULES`, texts and tests; see the recipe above. If the multiplier
   changes its form, check which opponent the indices need.
6. **Patch number and date**: in README (both parts), at the top of this document and of its Russian
   version, and in the comment at the top of `creatures.ts`.

### Add a parameter to a calculator side

1. A field in `Side` in [domain/types.ts](src/domain/types.ts); `npm run build` shows every place that
   lacks it.
2. The default value in `DEFAULT_INPUT` ([transitions.ts](src/screens/calculator/transitions.ts)),
   the limits in `F`.
3. Account for it in `buildStrike` ([damage.ts](src/domain/damage.ts)), with a test whose expectation
   is computed by hand.
4. A property of the creature (set by the data) goes into the `CreatureTemplate` type, the data and
   `CREATURE_FIELDS`; for a situation (like the count), leave the transitions alone.
5. A field in [UnitSide.tsx](src/screens/calculator/UnitSide.tsx) (if it goes under «Дополнительно»,
   Additional, account for it in `hasExtras`), a label in `ru/calculator.ts`, the breakdown and
   the snapshot in `format.ts`.

### Fix an English text

- **An interface string** — `src/i18n/en/<file>.ts`, the same key as in the Russian dictionary.
- **A reference text from the game** — not by hand: fix the Russian text in the data and run
  `node scripts/game-texts.mjs english` — the English comes from the same game template.
- **Our own text** (an addition, a site caption) — directly in `src/data/en/<module>.ts` by the string
  key; the `english` command keeps it. The completeness test shows the key if English is missing.
- **A name** — objects have an `en` field next to `ru` in the data itself; English names are exactly
  as in the game, its typos included.

### Speed up loading

Right now whatever the open screen needs is downloaded first, the rest in the background (see
[Screens in the shell](#screens-in-the-shell) and [Language](#language)). If the first render still
feels slow, here is what can be done, most worthwhile first:

1. **Home tile counts at build time.** For its counts home downloads the data of eight sections
   (~91 KB gzipped), and on the English page their English too (~37 KB). The counts can be computed
   at build time: [vite.config.ts](vite.config.ts) runs the counting with the same code over the data
   and passes the numbers through `define`, and [tiles.ts](src/screens/home/tiles.ts) only shows them.
   Load the counting module with a dynamic `import()` and with `.ts` extensions in its imports — it
   runs in Node, like [game-texts.mjs](scripts/game-texts.mjs). A static import of the data into the
   config breaks `tsc -b`: the config is checked by Node rules — no DOM and extensions in imports.
   Measured on 21.12.2026 on Slow 4G: home gets 0.5 s faster in Russian and 0.8 s in English, the
   languages become equal; on a fast connection there is no difference. Downsides: in development the
   counts update only after a server restart; the data will be downloaded by background preloading —
   update its description in `preloadInBackground` and in [Screens in the shell](#screens-in-the-shell).
2. **A section's English texts together with the screen code.** Removes the extra server response
   on English reference screens (~0.2–0.3 s on Slow 4G). On the English page the screen loader in
   [screenComponents.ts](src/app/screenComponents.ts) requests `data/en/<module>.ts` of the modules the
   screen needs itself — at the same time as the screen code. The translation is still guaranteed by
   the wait in the data module, the list only speeds things up. Downside: the “screen → data modules”
   list has to be kept by hand; a forgotten module won't break the translation, it just brings the
   delay back.
3. **Gluing small files** (see [Limitations](#limitations)): the common modules of the entry and the
   shell can be grouped by hand with `codeSplitting` groups — for example, React as its own group.
   The gain is tens of milliseconds on a slow connection, and a hand-made layout has to be rechecked
   after every Vite update.

**How to measure** — on the build, not the dev server (it serves modules one by one): `npm run build`,
`npm run preview`, in Chrome DevTools on the Network tab — “Disable cache” and the Slow 4G profile;
look at the time until the screen appears and the amount of JS, a few visits per variant.

---

## Limitations

### Reference

- **Texts are as in the game.** Where the game is imprecise, so is the reference — except where we know
  more and kept our own addition. Numbers in texts come from the game database: if the game computes
  differently in battle than what is stored, the reference doesn't know it. Creature numbers for the
  calculations are checked against the game.
- **Spell level bonuses** are as in the game: “Damage per Spell Power: 30 > 40”. The level total for
  the hero's spell power (“total: 520”) is shown to the right of the line when the line changes a spell power formula.
  Wean and Inner Light have an odd formula (“–2 + –1 per every 5 SP”, not checked in the game) — they
  get no values on the right.
- **In the spell list** many rows start the same way (“Target friendly creature…”): the first sentence
  of the game description tells spells apart worse than the old retelling.
- **The upgrade cost of mythic artifacts (200 dust) has not been checked in the game.** It is converted
  from oldenera.gg (120) with the same ratio as the other rarities, whose costs (25/50/75/100) are
  checked in the game. The exceptions to the scale, Drum of War (epic, 50) and Lifeblood Fae
  (legendary, 75), come from the game files but have not been checked in the game either.
- **The hero strike formula** on the Combat card is based on the game's tooltip (base 30, +20% per
  level) and on oldenera.gg. Whether the additions to the base (Combat, Orb of Destruction) also scale
  with level, and whether the hero's attack is ignored, has not been checked in the game.
- **The creature stats row is cramped at medium widths** (about 900–1250px): six cells in a narrow
  card, and long labels («Инициатива», Initiative) run into their neighbors. On a wide screen and
  on a phone everything fits.
- **Only formulas are computed:** “a + b × SP” and durations “Duration: N + 1 per every K SP rounds”.
- **The highlight is as in the game, quirks included.** Where the game highlights inconsistently
  (the spell cost increase is red for Wisdom and green for the specialist hero), so does the site.
  Our additions have no color. In spells green already marked values computed from spell power:
  there green means both “good” and “computed”.
- **Guard numbers of map objects are for 100% Enemy Strength.** The match settings range from 50 to 200%,
  and nearly all guarded objects are marked in the database as affected by it. How exactly the numbers
  change has not been checked in the game; the cards do not mention it.
- **The order of guard stacks on the battlefield is checked against one battle.** The database numbers the cells;
  that number N is the N-th stack of the guard is our reading. A screenshot of the Abandoned Mansion matches, but its
  guard reads the same from both ends, so a reversed order (the field turned by 180°) is not ruled out.
- **Three map object descriptions are corrected: the game is wrong there** (checked in 0.82.25). The Infernal
  Cirque offers up to four skills, not “up to 1” — that is the number of the Altar of Insight. The Stables restore
  30% of movement points, not 20%. Dragon Step can be visited every day, not once a week: this looks like a
  game bug, so it has a note. On a patch, check whether the game has fixed any of these: `game-objects.mjs`
  compares how often an object can be visited, the rest is in the object's description in the game.
- **The Underground Labyrinth is not in the reference.** It has a name and a database record, but it is in none
  of the game's templates or maps, and the record looks like a stub.
- **Search matches substrings:** «щит» (shield) also finds «защиту» (defense). In descriptions it
  matches only the whole phrase, three letters or more.
- **Switching the language reloads the page:** the section and the selected object survive (they are
  in the address), unsaved calculator and army input does not.
- **An English reference screen waits for one more server response:** a section's English texts
  start downloading once its data has arrived. On a slow connection (Slow 4G) that's ~0.2–0.3 s over
  Russian, on a fast one it's unnoticeable. Home needs the data for its tile counts, and with it the
  English of eight modules (~37 KB gzipped). The calculator, armies, rating and the planner open as
  fast as in Russian. How to speed it up — [Speed up loading](#speed-up-loading).
- **The build is split finer:** since the data modules have a top-level `await`, Rolldown turns off
  common chunk merging for the whole build so as not to break execution order. The entry and the shell
  come as several files instead of two (about +4 KB gzipped, downloaded in parallel). See
  [Speed up loading](#speed-up-loading).
- **The titles of the `index.html` copies** of the screens are Russian (search engines and link
  previews see them); the English tab title is set by the page itself.
- **The creature property filter in the address** (`?prop=…`) is the property name in the page
  language: a link with the Russian name won't turn the filter on on the English page.
- **Nothing is saved** between visits except the language and the building plan: filters, spell power,
  the law plan.

### Damage calculator

- **Unique creature abilities** are not taken into account: double strikes, attacks without
  retaliation and so on. **Luck** is not either.
- **Percentage modifiers are merged into one "out / in" pair.** In the game they are split into layers:
  within a layer percentages add up, and the layers multiply. The calculator adds everything up inside
  one bracket with a 10% floor. Splitting the field into layers was rejected: the interface is dense
  as it is, and the game does not show which layer a bonus belongs to.
  - **When it differs:** +20% from a skill and +10% on native terrain give ×1.32 in the game, while
    an entered +30% gives ×1.30. With large bonuses the gap grows: +20%, +10% and +50% give ×1.98
    in the game and ×1.80 as a sum.
  - **What to do:** enter the product (+32%, not +30%). The sum gives the lower estimate, the product
    the upper one. `formulaNotes.stacking` under «Подробнее» (Details) explains this to the user.
- **Situational bonuses**, for example One for All from Tactics: +1 attack for each adjacent enemy
  stack, +2 with Offense. They are not visible on the card before the battle; add them by hand.
- **The shooter penalty for its own melee attack** (−50%) applies only to retaliation: attacking
  point-blank with a shooter is rare.
- **Rounding of exact halves** (x.5) is an assumption: the values checked against the game did not fall
  on a half.
- **An open template list does not close when the page scrolls**; it moves along with the field.
  The same goes for the creature picker in an army slot.

### Army comparison

- **The whole army fights the whole army**, and damage spreads evenly; in a battle stacks die one
  by one, and whom to hit first matters.
- **The opponent has no attack or defense.** For armies of creatures of very different tiers
  the estimate is rougher.
- **Not taken into account:** speed and initiative, shooter advantages, retaliation, abilities, magic.
  The calculation supports hero bonuses (`armyStats`, second parameter), but the interface does not
  expose them.
- **A difference of up to 3% should be considered a draw**, which is what the verdict says.
- **The cost is in gold only.** Tier 7 creatures also cost a rare resource (crystals, mercury
  or gemstones), which is not in the army cost.
- **On a tablet** (600–900px) the army strip is clipped to the 560px page width rather than to the edge
  of the screen.

### Creature rating

- **Only health, attack, defense and damage**: no abilities, initiative, speed, morale or luck.
  Shooter damage is without the melee penalty.
- **Growth is the base growth**, without buildings or a hero; upgrades have the same growth as the base
  creature.
- **The neutrals and the Fire Larva are excluded**: they are not hired in a town.
- **The opponent is averaged**: against a specific creature the order may differ slightly.
- **In the summary all tiers weigh the same**: tier I counts as much as tier VII.
- **In the example below the summary** the shares are rounded while the average uses the exact values,
  so a recalculation may differ by 0.1.
- **Sorting by a column hidden on a narrow screen** is kept, but it is not visible.

### Building planner

- **Resources are not checked against the treasury and income**, on purpose: in the game many resources
  come from the map at random (picked up, won in battle), and that cannot be planned. The plan shows
  how much is needed.
- **The build order is automatic**: requirements before goals, goals in the order they were added.
  Buildings cannot be reordered by hand.
- **The cost of main building I and the tier 1 dwelling is not shown**: on all templates they are built
  from the start, and the game gives no way to find it out.
- **The texts of upgrade choices** were taken from screenshots of one faction; that they are the same
  for the others is known from the author's spreadsheet, not from the game.
