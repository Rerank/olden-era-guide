"""Общее для генераторов данных справочника (scripts/import/*.py).

Генераторы читают таблицы игровых данных (xlsx) и выгрузку официальной вики
и пишут модули TypeScript в src/data/: export const ИМЯ: Тип = <JSON>.
Типы записей описаны вручную в src/data/types.ts — TypeScript проверит
сгенерированное при сборке, а целостность ссылок — тест reference.test.ts.

Иконки в репозитории — WebP (их кладёт icons.mjs), а в исходных папках
лежат PNG. Генераторы проверяют исходные PNG, а в данные пишут путь
к WebP: «Daylight/Healing_Water.png» → «Daylight/Healing_Water.webp».

Только стандартная библиотека Python: ставить ничего не нужно.
"""
import json
import os
import re
import sys
import zipfile
import xml.etree.ElementTree as ET

ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))
DATA_DIR = os.path.join(ROOT, "src", "data")
CREATURES_TS = os.path.join(DATA_DIR, "creatures.ts")
UNITS_DIR = os.path.join(ROOT, "src", "assets", "images", "units")

# ─────────────────────────── чтение xlsx ───────────────────────────

NS = {"m": "http://schemas.openxmlformats.org/spreadsheetml/2006/main"}
REL = "{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id"


def col_index(ref):
    """«C12» → 2: номер столбца с нуля."""
    n = 0
    for ch in re.match(r"[A-Z]+", ref).group(0):
        n = n * 26 + ord(ch) - 64
    return n - 1


def read_sheets(path):
    """Все листы книги: имя листа → строки, строка — {номер столбца: текст}."""
    z = zipfile.ZipFile(path)
    shared = []
    if "xl/sharedStrings.xml" in z.namelist():
        root = ET.fromstring(z.read("xl/sharedStrings.xml"))
        for si in root.findall("m:si", NS):
            shared.append("".join(x.text or "" for x in si.iter("{%s}t" % NS["m"])))
    wb = ET.fromstring(z.read("xl/workbook.xml"))
    rels = ET.fromstring(z.read("xl/_rels/workbook.xml.rels"))
    targets = {r.get("Id"): r.get("Target") for r in rels}
    sheets = {}
    for sheet in wb.find("m:sheets", NS):
        target = targets[sheet.get(REL)].lstrip("/")
        if not target.startswith("xl/"):
            target = "xl/" + target
        root = ET.fromstring(z.read(target))
        rows = []
        for row in root.find("m:sheetData", NS).findall("m:row", NS):
            cells = {}
            for c in row.findall("m:c", NS):
                v = c.find("m:v", NS)
                if c.get("t") == "s":
                    text = shared[int(v.text)] if v is not None else ""
                elif c.get("t") == "inlineStr":
                    text = "".join(x.text or "" for x in c.iter("{%s}t" % NS["m"]))
                else:
                    text = v.text if v is not None else ""
                cells[col_index(c.get("r"))] = (text or "").strip()
            rows.append(cells)
        sheets[sheet.get("name")] = rows
    return sheets


# ─────────────────────────── модули TypeScript ───────────────────────────

ICON_KEYS = {"icon", "portrait"}


def webp_icons(value):
    """Пути иконок в данных — к WebP: так они лежат в src/assets/images."""
    if isinstance(value, dict):
        return {
            k: (re.sub(r"\.png$", ".webp", v) if k in ICON_KEYS and isinstance(v, str) else webp_icons(v))
            for k, v in value.items()
        }
    if isinstance(value, list):
        return [webp_icons(v) for v in value]
    return value


def write_module(name, script, source, types, exports):
    """src/data/<name>.ts: импорт типов и по константе на каждый экспорт.

    exports — [(ИМЯ, «Тип», значение)]; types — имена типов из ./types.
    JSON — это и литерал TypeScript, поэтому значения пишутся как есть.
    """
    lines = [
        f"// Сгенерировано scripts/import/{script} из {source}.",
        "// Правки руками перезапишет следующий импорт — исправлять в генераторе.",
    ]
    if types:
        lines.append(f"import type {{ {', '.join(sorted(types))} }} from './types'")
    for const, type_, value in exports:
        body = json.dumps(webp_icons(value), ensure_ascii=False, indent=2)
        lines += ["", f"export const {const}: {type_} = {body}"]
    path = os.path.join(DATA_DIR, f"{name}.ts")
    with open(path, "w", encoding="utf-8", newline="\n") as f:
        f.write("\n".join(lines) + "\n")
    return path


def load_export(name, const):
    """Значение export const <const> из уже сгенерированного src/data/<name>.ts."""
    text = open(os.path.join(DATA_DIR, f"{name}.ts"), encoding="utf-8").read()
    m = re.search(r"^export const %s: [^=]+ = (.*?)\n(?=\nexport const |\Z)" % re.escape(const), text, re.S | re.M)
    if not m:
        sys.exit(f"{const} не найден в src/data/{name}.ts — сначала запусти его генератор")
    return json.loads(m.group(1))


# ─────────────────────────── существа калькулятора ───────────────────────────


def quoted(block, key):
    """Значение ключа в кавычках. Имя с апострофом записано в двойных:
    «ru: "Ра'шотх"», остальные — в одинарных."""
    m = re.search(key + r": (?:'([^']+)'|\"([^\"]+)\")", block)
    return m.group(1) or m.group(2)


def load_creatures():
    """Существа из src/data/creatures.ts: id, имена, фракция, ранг, улучшение,
    характеристики и прирост. Справочник ссылается на них по id."""
    text = open(CREATURES_TS, encoding="utf-8").read()
    # только массив существ: выше в файле — фракции с теми же ключами id/name
    text = text[text.index("export const CREATURE_TEMPLATES"):]
    creatures = []
    for block in re.findall(r"\{\s*id: '[^']+'.*?\n  \}", text, re.S):
        number = lambda key: int(m.group(1)) if (m := re.search(key + r": (\d+)", block)) else None
        c = {
            "id": re.search(r"id: '([^']+)'", block).group(1),
            "ru": quoted(block, "ru"),
            "en": quoted(block, "en"),
            "faction": re.search(r"faction: '([^']+)'", block).group(1),
            "tier": number("tier"),
            "upgraded": "upgraded: true" in block,
            "hp": number("hp"),
            "attack": number("attack"),
            "defense": number("defense"),
            "dmgMin": number("damageMin"),
            "dmgMax": number("damageMax"),
            "growth": number("growth"),
        }
        creatures.append(c)
    return creatures


def norm(text):
    """Для сравнения имён: строчные, ё → е, апостроф один."""
    return text.strip().lower().replace("ё", "е").replace("’", "'")


def run(main):
    """Запуск генератора: вывод в UTF-8 и в консоли Windows."""
    sys.stdout.reconfigure(encoding="utf-8")
    sys.stderr.reconfigure(encoding="utf-8")
    main()
