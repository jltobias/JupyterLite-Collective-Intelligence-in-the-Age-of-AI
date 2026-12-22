# Collective Intelligence in the Age of AI

![A Pacific wayfinder and a contemporary cartographer face a globe rising from an atlas. A gold line joins stars, a canoe and layers of satellite imagery.](assets/collective-intelligence.png)

**[Explore the StoryMap locally](#run-the-atlas)** · [Read the Jupyter Book introduction](book/intro.md) · [Browse the notebooks](book/) · [Literature review and sources](REFERENCES.md)

**Three reports describe one street. How many independent observations do you have?** A neighbor walked there and found it dry. A mapmaker traced flooding from a satellite image. An AI assistant summarized the mapmaker’s work. Three reports carry two observations. A majority vote could count the same mistake twice.

This atlas follows **collective intelligence**, the ability of people to combine what they know, solve problems and revise decisions together. It begins with a grain account pressed into clay and ends with that fictional flood map. Along the way, you can turn a globe, inspect a nineteenth-century street map, test a crowd’s estimate and change the terrain beneath a forecast.

## Three ways into the story

- **Follow a mistake.** Start with [a Japanese woodblock](book/02-print.ipynb), then [give one guess many votes](book/06-crowd.ipynb). Compare a hundred copies of a printed page with a hundred agents reading the same source.
- **Read a map as a record of its makers.** Compare [a London water pump](book/04-soho.ipynb), [a Marshallese navigator’s reading of swells](book/05-waves.ipynb) and [a community map of Kibera](book/08-kibera.ipynb). Who could correct each map? Whose skill would vanish from a digital copy?
- **Try programming at the speed of thought.** In [chapter 11](book/11-code.ipynb), a plausible program silently drops reports of zero water depth. Run the tests, repair the program and measure how long it takes to trust the answer. Then [challenge a satellite classification](book/12-orbit.ipynb).

## One timeline, thirteen experiments

Each stop opens the same numbered **Jupyter Book chapter** and **JupyterLite notebook** in the built atlas. On GitHub, the chapter links below open the notebook source. The evidence links lead to the associated publications, images, videos and rights information.

| Chapter and notebook | Place and time | Try it | Evidence |
| --- | --- | --- | --- |
| [01 · A grain account](book/01-grain.ipynb) | Probably Uruk, c. 3100–2900 BCE | Reverse a delivery in the ledger. | [Clay tablet](REFERENCES.md#grain) |
| [02 · The printing block](book/02-print.ipynb) | Japan, 1383 | Count pages, then independent sources. | [Sutra](REFERENCES.md#print) |
| [03 · Memory in knots](book/03-khipu.ipynb) | Peru, c. 1400–1532 | Reconstruct a pattern from a tally. | [Inka khipu](REFERENCES.md#khipu) |
| [04 · Walking for water](book/04-soho.ipynb) | Soho, London, 1854–1855 | Close a street and recompute the nearest pump. | [Snow’s map](REFERENCES.md#soho) |
| [05 · Learning the swells](book/05-waves.ipynb) | Marshall Islands, late 1800s and 2006 | Change the baseline for detecting a wave. | [Chart and GPS tracks](REFERENCES.md#waves) |
| [06 · The wisdom of a crowd](book/06-crowd.ipynb) | Plymouth, 1907 report | Explore the percentiles, then introduce copying. | [Galton’s table](REFERENCES.md#crowd) |
| [07 · A shared screen](book/07-demo.ipynb) | San Francisco and Menlo Park, 1968 | Merge edits from two desks. | [Demonstration](REFERENCES.md#demo) |
| [08 · Residents as mapmakers](book/08-kibera.ipynb) | Nairobi, 2009 | Separate unvisited squares from observed absences. | [Map Kibera](REFERENCES.md#kibera) |
| [09 · The speaking floor](book/09-teams.ipynb) | Group studies, 2010–2021 | Compare speaking time and trace proposals at COP25. | [Evidence and critique](REFERENCES.md#teams) |
| [10 · The AI anthology](book/10-stories.ipynb) | Online experiment, 2024 | Measure how much two stories share. | [Creativity study](REFERENCES.md#stories) |
| [11 · Who checks the code?](book/11-code.ipynb) | Open-source projects, 2025 | Find the difference between zero and missing. | [Coding trials](REFERENCES.md#code) |
| [12 · GeoAI in orbit](book/12-orbit.ipynb) | Adelaide and Earth orbit, 2026 | Count floods missed at different thresholds. | [Prithvi](REFERENCES.md#orbit) |
| [13 · The map that can change its mind](book/13-review.ipynb) | An imagined return to Nairobi | Compare votes with sources and change one elevation. | [World models and metacognition](REFERENCES.md#review) |

Dates mark selected objects, events and publications. People learned from one another before writing, and living knowledge traditions continue alongside new technologies. The stops are equally spaced for reading.

**Read two histories together.** Put [National Geographic’s illustrated timeline](https://www.goodreads.com/en/book/show/7339532-national-geographic-concise-history-of-science-and-invention) beside Steven Johnson’s [*Where Good Ideas Come From*](https://www.goodreads.com/en/book/show/8034188-where-good-ideas-come-from). Pick a technology such as woodblock printing or a shared screen. Trace the people who collected the knowledge, those who copied it and those who could change it. [Book and video notes](REFERENCES.md#demo)

### Citizen science in Kenya and Spain

In [Tana River County](https://www.undp.org/acceleratorlabs/untapped/case-studies/mapping-water-sources-in-Kenya), UNDP reports that 43 community scouts mapped 1,243 water sources and 684 social amenities across 15 wards. Compare that fieldwork with the [fictional flood exercise](book/13-review.ipynb). A satellite might show standing water. Who could tell a herder whether a water point is working and accessible today? Read [UNDP’s climate action overview](https://www.undp.org/acceleratorlabs/untapped/collective-intelligence-climate-action) and the [report citation and ReliefWeb link](REFERENCES.md#climate).

At COP25 in 2019, students across Spain worked on water and climate proposals. [Compare seven rounds](book/09-teams.ipynb) with the [network in figure 3 of Gonzalo et al.](https://theoryandpractice.citizenscienceassociation.org/articles/10.5334/cstp.587). Then read [Savage and colleagues on citizen science and computing](https://ci.acm.org/2026/pdf/CI_2026_and_HCOMP_2026_camera_ready_XXX47.pdf) alongside [Borda and Greshake Tzovaras on collective data governance](https://hdsr.mitpress.mit.edu/pub/3lifzyl3/release/2). If a model ranks the proposals, who should be able to change what it rewards?

**Design a citizen science hub.** Use [Skaržauskienė and Mačiulienė’s model (PDF)](https://gs.elaba.lt/object/elaba:163236295/163236295.pdf) to sketch a partnership among residents, researchers, public agencies and funders. If two people report different water levels, who can check the site, who can update the map and how will both contributors learn what changed? [Publication and rights](REFERENCES.md#hubs)

## Can AI make a group wiser?

At a livestock show, the median of 787 usable guesses missed the dressed weight of an ox by just nine pounds. In a modern writing experiment, access to AI ideas improved average creativity ratings while making the resulting stories more alike. Both results raise a question for a team choosing its tools. **Does the next contribution add independent information?** [Galton (1907)](REFERENCES.md#crowd) · [Doshi and Hauser (2024)](REFERENCES.md#stories)

A **geospatial foundation model** can help interpret satellite images. A **world model** can represent how an environment might change. Put them together in a proposed mapping team and a third task appears. Someone must notice when the group is relying on stale imagery, ask for an independent check and record what changed. We call that monitoring of the group’s own reasoning **collective metacognition**. The final chapter tries a version with software agents and a human editor. Its success is a question readers can test. [Evidence and limits](REFERENCES.md#review)

**A reading group could start here.** Watch [Jack Dangermond’s keynote](https://www.youtube.com/watch?v=chuOOe-gvxI), read [his contribution for Esri in Forbes](https://www.forbes.com/sites/esri/2026/10/06/creating-collective-intelligence-for-a-sustainable-future/), and compare [Jacob Taylor at Brookings](https://www.brookings.edu/articles/its-time-for-collective-intelligence/) with [UNDP’s field examples](https://www.undp.org/acceleratorlabs/publications/collective-intelligence-sustainable-development-getting-smarter-together). The [Esri link at Reuters Plus](https://plus.reuters.com/esri-its-time-for-collective-intelligence/p/1) is included for readers who can access it. Its contents could not be verified.

**Who gets to participate?** Follow a claim from [Wikipedia](https://en.wikipedia.org/wiki/Collective_intelligence) to its cited study. Compare [The Living Library’s entry](https://thelivinglib.org/ai-enhanced-collective-intelligence/) with [the published review](https://doi.org/10.1016/j.patter.2024.101074). Then explore [MIT’s Center for Collective Intelligence](https://cci.mit.edu/), [ACM Collective Intelligence 2026](https://ci.acm.org/2026/) and [the Collective Intelligence Project](https://www.cip.org/). Who gets to write, question or overturn the result? That is a practical test of literacy in the age of AI.

**What happens to the people we used to ask?** Pair Emerson’s 1841 essay [*Self-Reliance*](https://emersoncentral.com/ebook/Self-Reliance.pdf) ([background](https://en.wikipedia.org/wiki/Self-Reliance)) with [*AI Individualism* in Communications of the ACM](https://cacm.acm.org/opinion/ai-individualism-what-are-social-relationships-in-the-age-of-artificial-intelligence/). Try one problem with a private assistant and another with a peer. Keep track of who learns the answer and who learns how to help next time. [Citation and discussion](REFERENCES.md#stories)

**Find a study to challenge.** Start with the [MIT publication list](https://cci.mit.edu/publications/), the [2025 ACM proceedings](https://dl.acm.org/doi/proceedings/10.1145/3715928) or the [Nature Index chart of research on social networks](https://www.nature.com/nature-index/topics/l4/collective-intelligence-dynamics-in-social-networks). Compare a paper’s actual task and participants with the summary you read first. [Research guide](REFERENCES.md#discovery)

### A classroom exercise in AI literacy

In [their UNESCO essay](https://www.unesco.org/en/articles/ai-and-education-collective-intelligence-futures-perspective), Imogen Casebourne and Rupert Wegerif ask how education could help people think together with AI. Try their question with the [last map](book/13-review.ipynb). Have students mark the street privately, compare the evidence behind each report and invite one person to challenge the majority. Let the class revise the map. Grade the explanation of what changed, including any uncertainty the group kept visible. [Teaching and research notes](REFERENCES.md#education)

## Run the atlas

**Quick tour.** After downloading or cloning the repository, open [storymap/index.html](storymap/index.html) in a browser. GitHub previews the source. The local file runs the timeline, 2D map, rotating globe, [3D terrain exercise](storymap/relief.html) and the percentile chart under **06 → Data**. Select **Maps**, **Data**, **Videos**, **Images** or **References** at any stop. External collections and videos need internet access.

**Book and browser lab.** From the project directory in a Python environment with Jupyter commands on the path, run the following. The build executes the notebooks and assembles the site locally.

```sh
python -m pip install -r requirements.txt
python scripts/build.py
python -m http.server 8773 --bind 127.0.0.1 --directory _build/site
```

Open `http://127.0.0.1:8773/`. Choose **Read chapter** for a worked example or **Run in JupyterLite** to edit it. The browser downloads its Python runtime on first use. Press **Shift+Enter** to run a cell. No AI account or API key is required. The source notebooks also run in ordinary Python 3 Jupyter environments.

The linked tour, reader and lab follow [Geography of Knowledge and Power](https://github.com/jltobias/JupyterLite-Geography-of-Knowledge-and-Power-Age-of-AI) and [Ebola StoryMaps](https://github.com/jltobias/JupyterLite-Ebola-1976-2026-StoryMaps). This edition builds locally. No public deployment is assumed.

## Sources and reuse

- **Images.** [Cover art and generation prompt](assets/SPLASH_PROMPT.md) · OpenAI-generated illustration for this project, CC0 to the extent of project-held rights. The two unmodified museum photographs are from The Metropolitan Museum of Art, [1988.433.2](https://www.metmuseum.org/art/collection/search/327384) and [2013.740](https://www.metmuseum.org/art/collection/search/78642), under [The Met’s CC0 Open Access program](https://www.metmuseum.org/hubs/open-access). [Full credits and license links](REFERENCES.md#credits)
- **Maps and numbers.** Made with [Natural Earth 1:110m land](https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/), [public domain](https://www.naturalearthdata.com/about/terms-of-use/), exterior rings only. The chart uses [Galton’s 1907 distribution table](https://doi.org/10.1038/075450a0). Place markers are approximate. Exercise data and relief heights are invented except where labeled. [Data notes](REFERENCES.md#credits)
- **Citizen science.** Chapter 09 uses [Gonzalo et al. (2023), tables 3 and 4](https://theoryandpractice.citizenscienceassociation.org/articles/10.5334/cstp.587), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). We transcribed the ratios and plotted copies per 100 originals. [Source and data record](REFERENCES.md#cop25)
- **Reading and media.** The [literature review](REFERENCES.md) distinguishes research, commentary and scenarios. It records [search coverage and access limits](REFERENCES.md#search). Linked works retain their own terms. No external video, map tiles or article text are bundled.
