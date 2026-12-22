"""Build the storymap, executed book, browser lab and references in _build/site."""
from importlib.metadata import distribution
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
from tempfile import TemporaryDirectory

from bs4 import BeautifulSoup
from markdown_it import MarkdownIt

ROOT = Path(__file__).resolve().parents[1]
WORK = ROOT / "_build"
SITE = WORK / "site"
REPO = "https://github.com/jltobias/JupyterLite-Collective-Intelligence-in-the-Age-of-AI"
SOFTWARE = {
    "Build tools": "THIRD_PARTY_NOTICES.txt",
    "JupyterLite": "lite/build/third-party-licenses.json",
    "Python kernel extension": "lite/extensions/@jupyterlite/pyodide-kernel-extension/static/third-party-licenses.json",
    "Bootstrap": "book/_static/scripts/bootstrap.js.LICENSE.txt",
    "Font Awesome": "book/_static/scripts/fontawesome.js.LICENSE.txt",
}


def notices():
    """Collect the actual licenses shipped with the build tools and book components."""
    packages = [line.split("==")[0] for line in (ROOT / "requirements.txt").read_text().splitlines()
                if "==" in line]
    packages += ["sphinx", "myst-nb", "myst-parser", "pygments", "sphinx-book-theme",
                 "pydata-sphinx-theme", "sphinx-design", "sphinx-togglebutton",
                 "sphinx-copybutton", "sphinx-external-toc", "sphinx-comments"]
    with (SITE / "THIRD_PARTY_NOTICES.txt").open("w", encoding="utf-8") as output:
        for name in packages:
            package = distribution(name)
            licenses = [p for p in package.files if ".dist-info/" in str(p)
                        and p.name.upper().startswith(("LICENSE", "COPYING", "NOTICE"))]
            if not licenses:
                raise RuntimeError(f"Check license files for {name} {package.version}")
            for path in licenses:
                print(f"=== {name} {package.version} / {path.name} ===\n", file=output)
                print(path.read_text(encoding="utf-8"), "\n", file=output)


def references():
    """Keep explicit anchors and make relative links work on a project subpath."""
    md = MarkdownIt("commonmark", {"html": True}).enable("table")
    body = BeautifulSoup(md.render((ROOT / "REFERENCES.md").read_text(encoding="utf-8")), "html.parser")
    for heading in body.find_all(re.compile("^h[1-6]$")):
        if not heading.has_attr("id"):
            heading["id"] = re.sub(r"[^\w -]", "", heading.get_text().lower()).replace(" ", "-")
    for link in body.find_all("a", href=True):
        href = link["href"].removeprefix("./")
        if href.startswith(("README.md", "assets/SPLASH_PROMPT.md", "scripts/", "requirements.txt")):
            link["href"] = f"{REPO}/blob/main/{href}"
        elif href.startswith("REFERENCES.md"):
            link["href"] = href.replace("REFERENCES.md", "REFERENCES.html", 1)
        elif href.startswith("book/"):
            link["href"] = href.replace(".ipynb", ".html").replace("intro.md", "intro.html")
    notices_nav = body.new_tag("nav", attrs={"aria-label": "Bundled software notices"})
    for label, path in SOFTWARE.items():
        link = body.new_tag("a", href=path)
        link.string = label
        notices_nav.append(link)
    body.find(id="software").find_next("h3").insert_after(notices_nav)
    html = """<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>References · Collective Intelligence in the Age of AI</title>
<style>
body{max-width:55rem;margin:auto;padding:1.25rem;background:#faf7ef;color:#123445;
font:1.05rem/1.65 system-ui,sans-serif;overflow-wrap:anywhere}
nav{display:flex;gap:1.25rem;flex-wrap:wrap;padding-bottom:1rem;border-bottom:2px solid}
h1,h2,h3{font-family:Georgia,serif;line-height:1.2}h2{margin-top:2em}
a{color:#00665e;text-underline-offset:.17em}li{margin:1em 0}img{max-width:100%}
:target{scroll-margin-top:2rem}li:has(:target),h2:target,h3:target{background:#ffebbc}
table{display:block;overflow-x:auto;border-collapse:collapse;font-size:.94rem}
th,td{padding:.6rem;vertical-align:top;text-align:left;border:1px solid #b8c8c2}
summary{cursor:pointer;font-weight:bold}pre{overflow:auto}
</style></head><body>
<nav><a href="storymap/index.html">Storymap</a><a href="book/intro.html">Book</a>
<a href="lite/lab/index.html">Python lab</a><a href="#software">Software licenses</a></nav>
"""
    (SITE / "REFERENCES.html").write_text(f"{html}<main>{body}</main></body></html>", encoding="utf-8")
    return {tag["id"] for tag in body.find_all(id=True)}


def run(command, folder):
    subprocess.run(command, cwd=folder, check=True, env={**os.environ, "PYTHONUTF8": "1"})


def lab(folder, notebooks):
    """Include only the Pyodide kernel, even with a Windows user install."""
    contents = folder / "contents"
    contents.mkdir()
    for path in notebooks:
        shutil.copy2(path, contents)
    extension = "@jupyterlite/pyodide-kernel-extension"
    kernel = next(p.locate().resolve().parent for p in distribution("jupyterlite-pyodide-kernel").files
                  if str(p).endswith(f"{extension}/package.json"))
    output = SITE / "lite"
    run(["jupyter", "lite", "build", "--contents", str(contents), "--ignore-sys-prefix",
         f"--LiteBuildConfig.federated_extensions={kernel}", "--output-dir", str(output),
         "--disable-addons", "jupyterlite-xeus"], folder)
    config = json.loads((output / "jupyter-lite.json").read_text(encoding="utf-8"))
    if not any(item["name"] == extension for item in config["jupyter-config-data"]["federated_extensions"]):
        raise RuntimeError("JupyterLite is missing its Python kernel")
    for path in notebooks:
        if not (output / "files" / path.name).is_file():
            raise RuntimeError(f"Missing lab notebook {path.name}")


def book(folder, notebooks, anchors):
    """Add navigation only to staged copies. Execute every chapter with Jupyter Book."""
    source = folder / "book"
    shutil.copytree(ROOT / "book", source, ignore=shutil.ignore_patterns("_build", ".ipynb_checkpoints"))
    for path in notebooks:
        slug = path.stem.split("-", 1)[1]
        if slug not in anchors:
            raise RuntimeError(f"Missing REFERENCES.md anchor #{slug}")
        chapter = json.loads(path.read_text(encoding="utf-8"))
        intro = chapter["cells"][0]
        title, text = "".join(intro["source"]).split("\n", 1)
        intro["source"] = (
            f'{title}\n\n<a href="../storymap/index.html#stop={slug}">Storymap</a> · '
            f'<a href="../lite/lab/index.html?path={path.name}">Run in JupyterLite</a> · '
            f'<a href="../REFERENCES.html#{slug}">References</a>\n\n{text.lstrip()}'
        )
        (source / path.name).write_text(json.dumps(chapter, ensure_ascii=False), encoding="utf-8")
    run(["jupyter-book", "build", str(source), "--all", "-W"], folder)
    output = source / "_build" / "html"
    for path in notebooks:
        html = (output / f"{path.stem}.html").read_text(encoding="utf-8")
        if "cell_output" not in html or f"?path={path.name}" not in html:
            raise RuntimeError(f"Check execution and navigation in {path.name}")
    shutil.copytree(output, SITE / "book", dirs_exist_ok=True)


def build():
    SITE.mkdir(parents=True, exist_ok=True)
    for name in ("assets", "storymap"):
        shutil.copytree(ROOT / name, SITE / name, dirs_exist_ok=True)
    index = SITE / "storymap" / "index.html"
    html = index.read_text(encoding="utf-8")
    if '<html lang="en">' not in html:
        raise RuntimeError("Cannot enable built navigation in the storymap")
    html = html.replace('<html lang="en">', '<html lang="en" data-built="true">', 1)
    html = html.replace("../REFERENCES.md", "../REFERENCES.html").replace("../README.md", "../book/intro.html")
    index.write_text(html, encoding="utf-8")
    clock = SITE / "storymap" / "evolution.html"
    clock.write_text(clock.read_text(encoding="utf-8").replace("../REFERENCES.md", "../REFERENCES.html"),
                     encoding="utf-8")
    (SITE / "index.html").write_text(
        '<!doctype html><html lang="en"><meta charset="utf-8"><title>Collective Intelligence</title>'
        '<meta http-equiv="refresh" content="0; url=storymap/">'
        '<a href="storymap/">Open the storymap</a></html>', encoding="utf-8")
    (SITE / ".nojekyll").touch()
    notices()
    anchors = references()
    notebooks = sorted((ROOT / "book").glob("*.ipynb"))
    with TemporaryDirectory(dir=WORK) as temp:
        book(Path(temp), notebooks, anchors)
        lab(Path(temp), notebooks)
    for path in SOFTWARE.values():
        if not (SITE / path).is_file():
            raise RuntimeError(f"Missing published license notice {path}")
    print(f"Ready to serve {SITE}")


if __name__ == "__main__":
    build()
