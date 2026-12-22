"""Check the reviewed educational files and citation coverage without network access."""
from hashlib import sha256
import json
from pathlib import Path
import re

from bs4 import BeautifulSoup
from markdown_it import MarkdownIt


ROOT = Path(__file__).resolve().parents[1]
REPO = "JupyterLite-Collective-Intelligence-in-the-Age-of-AI"
PROJECT_LINKS = (f"https://github.com/jltobias/{REPO}/", f"https://jltobias.github.io/{REPO}/")
# Reviewed against the sources listed in REFERENCES.md#credits. Normalize Git line endings.
REVIEWED = {
    "assets/collective-intelligence.png": "4f04f20096dcd9e4ddc852ee1a8660bd9452f6281eab6e8c2b413f602940977e",
    "assets/grain.jpg": "fe34c8da7f3c2bff38883219702e1fc540b0dcaedd15592271cdd989948efc8d",
    "assets/print.jpg": "5313ddf23270b8c3d22014066080fc80513fa8749b3520b9e53bc89cccd73ff0",
    "storymap/land.js": "8b19869ffcef03922473d0ae683481ef29a7046a202c2ea907c373c136377b4f",
}


def require(condition, message):
    if not condition:
        raise ValueError(message)


def audit():
    markdown = MarkdownIt("commonmark", {"html": True}).enable("table")
    references = (ROOT / "REFERENCES.md").read_text(encoding="utf-8")
    guide = BeautifulSoup(markdown.render(references), "html.parser")
    cited = {a["href"] for a in guide.select("a[href]")}
    for href in cited:
        if href.startswith("#"):
            require(guide.find(id=href[1:]), f"Missing source guide section: {href}")
        elif not href.startswith(("https:", "http:")):
            require((ROOT / href.split("#")[0]).is_file(), f"Missing referenced file: {href}")

    for name, expected in REVIEWED.items():
        data = (ROOT / name).read_bytes()
        if name.endswith(".js"):
            data = data.replace(b"\r\n", b"\n")
        require(sha256(data).hexdigest() == expected, f"Review changed file and credit its source: {name}")
        require(name in cited, f"Missing credit for {name}")

    for folder in ("assets", "storymap", "book"):
        for path in (ROOT / folder).rglob("*"):
            if not path.is_file() or {"_build", ".ipynb_checkpoints"}.intersection(path.parts):
                continue
            name = path.relative_to(ROOT).as_posix()
            if name not in REVIEWED and name != "assets/SPLASH_PROMPT.md":
                require(folder != "assets" and path.suffix in {".css", ".html", ".js", ".md", ".ipynb", ".yml"},
                        f"Review the source and license of {name}")

    tour = (ROOT / "storymap/tour.js").read_text(encoding="utf-8")
    sources, stops = tour.split("const stops = ")
    stops = json.loads(stops.strip().removesuffix(";"))
    records = {key: json.loads(values) for key, values in
               re.findall(r"^\s*(\w+):\s*(\[.+\]),?$", sources, re.M)}
    urls = set(re.findall(r'"(https?://[^"]+)"', sources))
    documents = [(ROOT / "README.md").read_text(encoding="utf-8"),
                 (ROOT / "book/intro.md").read_text(encoding="utf-8"),
                 (ROOT / "assets/SPLASH_PROMPT.md").read_text(encoding="utf-8")]
    notebooks = sorted((ROOT / "book").glob("*.ipynb"))
    require(len(stops) == len(notebooks), "A chapter or stop is missing")
    for number, (stop, path) in enumerate(zip(stops, notebooks), 1):
        slug = stop["slug"]
        require(path.stem == f"{number:02}-{slug}" and guide.find(id=slug), f"Missing chapter or credit: {slug}")
        research = stop["research"]
        require(research["studies"] and research["finding"] and research["compare"], f"Incomplete research: {slug}")
        missing = {stop["video"], stop["image"], *stop["refs"], *research["studies"]} - records.keys()
        require(not missing, f"Unknown sources at {slug}: {missing}")
        section = guide.find(id=f"{slug}-research")
        require(section, f"Missing study notes for {slug}")
        studies = {link["href"] for link in section.find_next("ul").select("a[href]")}
        for key in research["studies"]:
            require(records[key][1] in studies, f"Missing citation for {key} in {slug} study notes")
        for cell in json.loads(path.read_text(encoding="utf-8"))["cells"]:
            require(not cell.get("attachments") and not cell.get("outputs"), f"Review embedded content: {path}")
            if cell["cell_type"] == "markdown":
                documents.append("".join(cell["source"]))

    html = [markdown.render(doc) for doc in documents]
    html.extend(path.read_text(encoding="utf-8") for path in (ROOT / "storymap").glob("*.html"))
    for page in [guide, *(BeautifulSoup(body, "html.parser") for body in html)]:
        for link in page.select("a[href]"):
            href = link["href"]
            if href.startswith("REFERENCES.md#"):
                require(guide.find(id=href.split("#")[1]), f"Missing source guide section: {href}")
            if page is not guide and href.startswith(("https:", "http:")):
                urls.add(href)
        for tag in page.select("[src]"):
            require(not tag["src"].startswith(("http:", "https:", "//", "data:")), f"Review embed: {tag.name}")
    external = {url for url in urls if not url.startswith(PROJECT_LINKS)}
    missing = external - cited
    require(not missing, f"Add to REFERENCES.md: {sorted(missing)}")
    print(f"Checked {len(REVIEWED)} files, {len(stops)} chapters and stops, {len(external)} external links.")


if __name__ == "__main__":
    audit()
