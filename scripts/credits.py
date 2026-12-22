"""Build the CC0 index from the same catalog used by the offline StoryMap."""
from pathlib import Path
import json
import re


ROOT = Path(__file__).resolve().parents[1]
START = "<!-- archive:start -->"
END = "<!-- archive:end -->"


def catalog():
    js = (ROOT / "storymap/archive.js").read_text(encoding="utf-8")
    return json.loads(js.split("const archive = ", 1)[1].strip().removesuffix(";"))


def index(records):
    parts = [START, '<a id="archive"></a>', '## CC0 maps, data, films and images',
             'The **Maps** tab opens the archive map in the main frame. Select **2D map** or **Globe** to compare its location. '
             'Dates here distinguish the place or event from the date of a print, photograph or later reconstruction. '
             'In particular, a modern reconstruction can reflect its maker’s assumptions.',
             'These resources carry the [CC0 1.0 dedication](https://creativecommons.org/publicdomain/zero/1.0/). '
             'Follow **Rights** for the source declaration. Local previews are unmodified copies of the supplied '
             'renditions. A film preview is a still supplied by Wikimedia Commons. Videos stream on request and '
             'datasets open at their hosts. The dedication covers the identified work or data, not everything on '
             'the linked page. For Wikidata use only the structured statements. Other publications, software and '
             'the existing Natural Earth basemap retain their own terms.',
             ' · '.join(f'[{i:02}](#{slug}-media)' for i, slug in enumerate(records, 1))]
    for i, (slug, entries) in enumerate(records.items(), 1):
        parts += [f'<a id="{slug}-media"></a>',
                  f'### {i:02} · {entries[0]["title"]}',
                  f'[See the stop](storymap/index.html#stop={slug}&view=archive) · [Research and background](#{slug})']
        rows = []
        for item in entries:
            credit = item['credit'].replace('[', r'\[').replace(']', r'\]')
            line = (f'- **{item["tab"]}** · [{item["title"]}]({item["url"]}) · {credit} '
                    f'[Rights]({item["licenseUrl"]})')
            if 'file' in item:
                line += f' · [Local preview](assets/{item["file"]}) · [Source file]({item["download"]})'
            if 'play' in item:
                line += f' · [Video stream]({item["play"]})'
            rows.append(line)
        parts.append('\n'.join(rows))
    return '\n\n'.join([*parts, END])


if __name__ == "__main__":
    path = ROOT / "REFERENCES.md"
    text = path.read_text(encoding="utf-8")
    if START not in text:
        raise SystemExit("Missing archive markers")
    text, count = re.subn(f"{START}.*?{END}", lambda _: index(catalog()), text, flags=re.S)
    if count != 1:
        raise SystemExit("Expected one archive index")
    path.write_text(text, encoding="utf-8")
