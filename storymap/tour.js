// Each key joins a stop to its chapter, lab notebook and entry in REFERENCES.md.
// Locations are editorial orientation points. Source notes are in REFERENCES.md.
const sources = {
  monaco: ["Monaco (2005) · Checking a grain account","https://cdli.earth/articles/cdlj/2005-1"],
  kelley: ["Kelley et al. (2025) · From seal impressions to signs","https://doi.org/10.15184/aqy.2024.165"],
  korenberg: ["Korenberg (2025) · Which impressions share a printing history?","https://doi.org/10.3390/heritage8020074"],
  dolce: ["Dolce (2023) · Readers making notes on printed sutras","https://doi.org/10.3998/ars.3987"],
  hyland: ["Hyland et al. (2021) · Names, cords and shared work in the Andes","https://doi.org/10.25222/larr.1032"],
  shiode: ["Shiode et al. (2015) · Accounting for population around Broad Street","https://doi.org/10.1186/s12942-015-0011-y"],
  genz: ["Genz et al. (2009) · Comparing navigators, buoys and wave models","https://doi.org/10.5670/oceanog.2009.52"],
  network: ["Becker et al. (2017) · Who can influence an estimate?","https://doi.org/10.1073/pnas.1615978114"],
  jayles: ["Jayles et al. (2021) · What if the crowd tends to guess low?","https://doi.org/10.1371/journal.pcbi.1009590"],
  geiger: ["Geiger & Halfaker (2017) · When undoing an edit means cooperation","https://doi.org/10.1145/3134684"],
  bots: ["Tsvetkova et al. (2017) · Long-running Wikipedia bot reversals","https://doi.org/10.1371/journal.pone.0171774"],
  breaks: ["Bernstein et al. (2018) · When teams should compare their work","https://doi.org/10.1073/pnas.1802407115"],
  light: ["De Filippi et al. (2020) · Which streetlights actually work in Kibera?","https://doi.org/10.3390/su12062437"],
  herfort: ["Herfort et al. (2023) · Estimating urban building coverage worldwide","https://doi.org/10.1038/s41467-023-39698-6"],
  videoTurns: ["Tomprou et al. (2021) · Video, turn-taking and group scores","https://doi.org/10.1371/journal.pone.0247655"],
  eyes: ["Engel et al. (2014) · Social perception in text and face-to-face groups","https://doi.org/10.1371/journal.pone.0115212"],
  debate: ["Tessler et al. (2024) · AI mediation and common ground","https://doi.org/10.1126/science.adq2852"],
  shiiku: ["Shiiku et al. (2026) · Storytelling in mixed human and AI networks","https://doi.org/10.1073/pnas.2610278123"],
  ashkinaze: ["Ashkinaze et al. (2025) · How ideas spread in a brainstorming experiment","https://doi.org/10.1145/3715928.3737481"],
  derex: ["Derex & Boyd (2016) · Cultural accumulation in partly connected groups","https://doi.org/10.1073/pnas.1518798113"],
  firms: ["Cui et al. (2026) · Coding assistance in three companies","https://doi.org/10.1287/mnsc.2025.00535"],
  questions: ["Burtch et al. (2024) · What happened to public programming questions?","https://doi.org/10.1038/s41598-024-61221-0"],
  publicPosts: ["del Rio-Chanona et al. (2024) · Public answers and the long-term knowledge base","https://doi.org/10.1093/pnasnexus/pgae400"],
  tutor: ["Bastani et al. (2025) · Learning after the assistant is removed","https://doi.org/10.1073/pnas.2422633122"],
  region: ["Li et al. (2023) · Flood mapping in a new region","https://doi.org/10.1145/3615886.3627747"],
  clouds: ["Portalés-Julià et al. (2023) · What can a satellite see through cloud?","https://doi.org/10.1038/s41598-023-47595-7"],
  overtrust: ["Buçinca et al. (2021) · How to check advice before accepting it","https://doi.org/10.1145/3449287"],
  dreamer: ["Hafner et al. (2025) · Agents that rehearse actions in a world model","https://doi.org/10.1038/s41586-025-08744-2"],
  river: ["Nearing et al. (2024) · Forecasts where river gauges are scarce","https://doi.org/10.1038/s41586-024-07145-1"],
  confidence: ["Hermans et al. (2025) · Confidence during joint decisions","https://doi.org/10.1016/j.cognition.2025.106151"],
  hubs: ["Skaržauskienė & Mačiulienė · Citizen science hubs","https://doi.org/10.1007/978-3-031-27199-1_43"],
  education: ["Casebourne & Wegerif · AI and education for collective intelligence, UNESCO","https://www.unesco.org/en/articles/ai-and-education-collective-intelligence-futures-perspective"],
  memory: ["Woolley & Gupta · Collective memory, attention and reasoning","https://doi.org/10.1177/17456916231191534"],
  governance: ["Borda & Greshake Tzovaras · AI and collective data governance","https://hdsr.mitpress.mit.edu/pub/3lifzyl3/release/2"],
  students: ["Gonzalo et al. · COP25 student proposals and network diagram · CC BY 4.0","https://theoryandpractice.citizenscienceassociation.org/articles/10.5334/cstp.587"],
  cop25: ["Sanz-García et al. · COP25 data record, Zenodo","https://doi.org/10.5281/zenodo.7673917"],
  discovery: ["Savage et al. · Citizen science and computational systems (PDF)","https://ci.acm.org/2026/pdf/CI_2026_and_HCOMP_2026_camera_ready_XXX47.pdf"],
  climate: ["UNDP · Collective Intelligence for Climate Action","https://www.undp.org/acceleratorlabs/untapped/collective-intelligence-climate-action"],
  untapped: ["UNDP · UNTAPPED report, April 2024 (PDF)","https://www.undp.org/sites/g/files/zskgke326/files/2024-04/undp_untapped_2024.pdf"],
  reliefweb: ["ReliefWeb · UNTAPPED report and executive summary","https://reliefweb.int/report/world/untapped-collective-intelligence-climate-action"],
  water: ["UNDP · Mapping water sources in Kenya","https://www.undp.org/acceleratorlabs/untapped/case-studies/mapping-water-sources-in-Kenya"],
  science: ["National Geographic · History of science and invention","https://www.goodreads.com/en/book/show/7339532-national-geographic-concise-history-of-science-and-invention"],
  publications: ["MIT Center for Collective Intelligence · Publications","https://cci.mit.edu/publications/"],
  agency: ["Vaccaro et al. · Autonomous negotiation competition","https://doi.org/10.1073/pnas.2521774123"],
  ci25: ["ACM Collective Intelligence Conference · 2025 proceedings","https://dl.acm.org/doi/proceedings/10.1145/3715928"],
  brainstorm: ["Fukumura & Ito · Brainstorming with agents","https://repository.kulib.kyoto-u.ac.jp/handle/2433/299333"],
  natureIndex: ["Nature Index · Collective Intelligence Dynamics in Social Networks","https://www.nature.com/nature-index/topics/l4/collective-intelligence-dynamics-in-social-networks"],
  networks: ["Almaatouq et al. · Adaptive social networks","https://doi.org/10.1073/pnas.1917687117"],
  johnson: ["Steven Johnson · Where Good Ideas Come From","https://www.penguinrandomhouse.com/books/299687/where-good-ideas-come-from-by-steven-johnson/"],
  ted: ["Steven Johnson · Where good ideas come from, TED","https://www.ted.com/talks/steven_johnson_where_good_ideas_come_from"],
  goodreads: ["Goodreads · Reader discussion","https://www.goodreads.com/en/book/show/8034188-where-good-ideas-come-from"],
  self: ["Ralph Waldo Emerson · Self-Reliance (1841)","https://www.gutenberg.org/ebooks/2944"],
  selfWiki: ["Wikipedia · Self-Reliance","https://en.wikipedia.org/wiki/Self-Reliance"],
  individual: ["Brandtzaeg, Skjuve & Følstad · AI Individualism","https://cacm.acm.org/opinion/ai-individualism-what-are-social-relationships-in-the-age-of-artificial-intelligence/"],
  living: ["The Living Library · AI-enhanced collective intelligence","https://thelivinglib.org/ai-enhanced-collective-intelligence/"],
  cui: ["Cui & Yasseri · AI-enhanced collective intelligence","https://doi.org/10.1016/j.patter.2024.101074"],
  tablet: ["The Met · Barley and emmer account, 1988.433.2 · CC0","https://www.metmuseum.org/art/collection/search/327384"],
  sutra: ["The Met · Sutra fragment, 2013.740 · CC0","https://www.metmuseum.org/art/collection/search/78642"],
  cord: ["Cleveland Museum of Art · Inka khipu, 1940.469 · CC0","https://www.clevelandart.org/art/1940.469"],
  snow: ["John Snow · Soho map, 1855 · Wellcome Library, London · CC BY 4.0","https://commons.wikimedia.org/wiki/File:A_map_taken_from_a_report_by_Dr._John_Snow_Wellcome_L0072917.jpg"],
  nav: ["J. H. Genz · Marshallese wave models, figure 7 · CC BY 3.0","https://escholarship.org/uc/item/43h1d0d7"],
  ox: ["Mark Robinson · Cattle in a Devon show ring, 2008 · CC BY 2.0","https://commons.wikimedia.org/wiki/File:Cattle_In_The_Show_Ring,_Devon.jpg"],
  doug: ["SRI International · Douglas Engelbart, 1968 · CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:SRI_Douglas_Engelbart_1968.jpg"],
  togo: ["Akouete · Mapathon in Togo, 2023 · CC0","https://commons.wikimedia.org/wiki/File:Mapathon_OpenStreetMap_Togo_07.jpg"],
  keys: ["Hadi · Typewriter of Gion Deplazes, 2022 · CC0","https://commons.wikimedia.org/wiki/File:Typewriter_of_Gion_Deplazes.jpg"],
  hack: ["Sebastiaan ter Burg · Wikimedia Hackathon, 2013 · CC BY 2.0","https://commons.wikimedia.org/wiki/File:Wikimedia_Hackathon_2013_-_Flickr_-_Sebastiaan_ter_Burg_(19).jpg"],
  earth: ["ESA · Colourful Queensland, 2019 · CC BY-SA 3.0 IGO","https://commons.wikimedia.org/wiki/File:Colourful_Queensland,_Australia_ESA22055446.jpeg"],
  clay: ["British Museum and Getty Museum · Writing cuneiform","https://smarthistory.org/writing-cuneiform/"],
  ink: ["MoMA · Printmaking, an introduction","https://smarthistory.org/introduction-to-printmaking/"],
  knots: ["British Museum · Inca Khipu, Curator’s Corner","https://www.youtube.com/watch?v=HrfKOQKyffE"],
  london: ["Wellcome Collection · Mike Jay on John Snow","https://www.youtube.com/watch?v=Pq32LB8j2K8"],
  chart: ["Smarthistory · Navigation Chart, Marshall Islands","https://smarthistory.org/chart-marshall/"],
  pennies: ["Steven Skiena · A crowd estimates pennies","https://www.youtube.com/watch?v=BbCPWV-pn-g"],
  nls: ["Engelbart’s team · NLS demonstration, clip 25","https://dougengelbart.org/mousesite/1968Demo.html"],
  edits: ["Chris Davis · OpenStreetMap electricity grid edits · CC BY 3.0","https://commons.wikimedia.org/wiki/File:OpenStreetMap_Time_Lapse_of_Electricity_Grid_Edits.webm"],
  talk: ["Thomas Malone · Collective Intelligence, MIT","https://www.youtube.com/watch?v=KWfXZ5Gx54A"],
  creative: ["Anil Doshi · How to use AI without killing your creativity","https://www.youtube.com/watch?v=WRMY2JMRhYQ"],
  testing: ["Ana Bell · Testing and debugging, MIT OpenCourseWare","https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/resources/lecture-7-testing-debugging-exceptions-and-assertions/"],
  esri: ["Jack Dangermond · How GIS and AI Expand Collective Intelligence","https://www.youtube.com/watch?v=chuOOe-gvxI"],
  minds: ["d’Errico et al. · Scaffolding minds","https://doi.org/10.1098/rstb.2024.0448"],
  history: ["Muthukrishna & Henrich · Innovation in the collective brain","https://doi.org/10.1098/rstb.2015.0192"],
  thompson: ["Thompson · Matching khipus to publications","https://doi.org/10.1017/aap.2025.3"],
  vox: ["Galton · Vox Populi","https://doi.org/10.1038/075450a0"],
  influence: ["Lorenz et al. · Social influence and crowd wisdom","https://doi.org/10.1073/pnas.1008636108"],
  work: ["Doug Engelbart Institute · The 1968 demonstration","https://dougengelbart.org/content/view/209/448/"],
  kenya: ["Map Kibera Trust · About the project","https://mapkibera.org/about/"],
  tools: ["Map Kibera Trust · Community mapping tools","https://mapkibera.org/work/tools/"],
  itu: ["ITU via World Bank · Internet use by country and year · CC BY 4.0","https://data.worldbank.org/indicator/IT.NET.USER.ZS"],
  groups: ["Woolley et al. · Evidence for a collective intelligence factor","https://doi.org/10.1126/science.1193147"],
  critique: ["Credé & Howardson · A second look","https://doi.org/10.1037/apl0000176"],
  pooled: ["Riedl et al. · Quantifying collective intelligence","https://doi.org/10.1073/pnas.2005737118"],
  novel: ["Doshi & Hauser · Individual creativity and collective diversity","https://doi.org/10.1126/sciadv.adn5290"],
  meta: ["Vaccaro et al. · When combinations of humans and AI are useful","https://doi.org/10.1038/s41562-024-02024-1"],
  peng: ["Peng et al. · A timed programming task","https://arxiv.org/abs/2302.06590"],
  becker: ["Becker et al. · Experienced open-source developers","https://arxiv.org/abs/2507.09089"],
  nasa: ["NASA · Testing Prithvi in orbit","https://science.nasa.gov/science-research/ai-foundation-model-in-orbit/"],
  prithvi: ["Szwarcman et al. · Prithvi-EO-2.0","https://arxiv.org/abs/2412.02732"],
  future: ["Jack Dangermond for Esri · Forbes","https://www.forbes.com/sites/esri/2026/10/06/creating-collective-intelligence-for-a-sustainable-future/"],
  model: ["Ha & Schmidhuber · World Models","https://arxiv.org/abs/1803.10122"],
  forecast: ["Jeddi et al. · Correlated forecasts","https://doi.org/10.1098/rstb.2024.0456"],
  brook: ["Jacob Taylor · It’s time for collective intelligence","https://www.brookings.edu/articles/its-time-for-collective-intelligence/"],
  undp: ["UNDP · Real-time monitoring of the environment","https://www.undp.org/acceleratorlabs/smarter-together/use-case-3-real-time-monitoring-environment"],
  cci: ["MIT Center for Collective Intelligence","https://cci.mit.edu/"],
  acm: ["ACM Collective Intelligence 2026 · Program","https://ci.acm.org/2026/program.html"],
  cip: ["Collective Intelligence Project · Global Dialogues","https://www.cip.org/"],
  conference: ["ACM Collective Intelligence 2026 · Conference recap","https://ci.acm.org/2026/"],
  cheng: ["Cheng, Jahani & Viswanathan · Metacognitive AI, CI ’26","https://programs.sigchi.org/ci/2026/program/content/268984"],
  wiki: ["Wikipedia · Collective intelligence and its edit history","https://en.wikipedia.org/wiki/Collective_intelligence"]
};

const stops = [
  {
    "slug": "grain",
    "short": "Grain",
    "date": "c. 3100–2900 BCE",
    "place": "Uruk region, Iraq",
    "lat": 31.3,
    "lon": 45.6,
    "title": "A record survives the witness",
    "story": "On a clay tablet, a scribe pressed circles beside signs for barley and emmer. The grain could be counted long after the scribe was gone. Did the grain enter the storehouse or leave it? The Met places the tablet tentatively at Uruk.",
    "question": "What would two storekeepers need to agree on before sharing an account?",
    "data": "Balance an invented storehouse ledger twice. Reverse one delivery and watch the stock change.",
    "video": "clay",
    "image": "tablet",
    "caption": "Read the number marks before the museum description.",
    "refs": [
      "tablet",
      "minds"
    ],
    "research": {
      "studies": [
        "monaco",
        "kelley"
      ],
      "finding": "On a second tablet, a scribe grouped grain entries two ways. The totals give another reader a way to check the arithmetic.",
      "compare": "Compare Monaco’s account of the British Museum tablet with the Met record. What can the totals check? What would a reader still need to know about the grain’s journey?"
    }
  },
  {
    "slug": "print",
    "short": "Print",
    "date": "1383",
    "place": "Japan",
    "lat": 36,
    "lon": 138,
    "title": "A hundred copies of one mistake",
    "story": "On the opening pages of this Japanese woodblock book, the monk Xuanzang carries a pack of texts. His Chinese translation reached readers centuries later. A printer could multiply one reading, including any mistake, across many copies.",
    "question": "How many independent witnesses do a hundred identical pages give us?",
    "data": "In a fictional print shop, count votes by sheet, then by original block.",
    "video": "ink",
    "image": "sutra",
    "caption": "Examine the opening illustration on the folded book.",
    "refs": [
      "sutra",
      "science",
      "history"
    ],
    "research": {
      "studies": [
        "korenberg",
        "dolce"
      ],
      "finding": "A study of 82 impressions of Hiroshige’s 1857 garden print identified four printing states. Wear on a block can reveal which copies share a history.",
      "compare": "Compare wear on a shared block with notes a reader adds by hand. Which differences would appear in other copies? The two studies concern different objects from the 1383 sutra."
    }
  },
  {
    "slug": "khipu",
    "short": "Cords",
    "date": "c. 1400–1532",
    "place": "Andes, Peru",
    "lat": -13.5,
    "lon": -72,
    "title": "Reading along a cord",
    "story": "A thick cord carries thinner strands of cotton and wool. Two people could count the knots on this Inka khipu and agree exactly. Only the person who recorded which cord held each knot could reconstruct its position.",
    "question": "What would disappear if a database kept just the totals?",
    "data": "Find two different arrangements with identical counts. The model is an invented pattern, not a decoding of Inka knots.",
    "video": "knots",
    "image": "cord",
    "caption": "Follow a single pendant cord from its point of attachment.",
    "refs": [
      "cord",
      "thompson"
    ],
    "research": {
      "studies": [
        "hyland"
      ],
      "finding": "Centuries later in San Pedro de Casta, officials used names and cords to check who contributed work during an annual water ceremony.",
      "compare": "Compare a record tied to named people with a catalog of knots. The Casta evidence comes from community accounts and a manuscript. It cannot tell us what every earlier Inka cord meant."
    }
  },
  {
    "slug": "soho",
    "short": "Pumps",
    "date": "1854–1855",
    "place": "Soho, London",
    "lat": 51.51,
    "lon": -0.14,
    "title": "The pump around the corner",
    "story": "Marks for deaths cluster near the Broad Street pump on John Snow’s map. Did more people die there because more people lived there, or was the risk higher for each resident? Which pump did each family actually use?",
    "question": "If a shortcut closes, does the nearest pump change?",
    "data": "Close a street in the fictional grid. Compare walking routes before and after, then inspect the 1855 map.",
    "video": "london",
    "image": "snow",
    "caption": "Count a few marks near the pump. Where are the people who stayed well?",
    "refs": [
      "snow",
      "london"
    ],
    "research": {
      "studies": [
        "shiode"
      ],
      "finding": "A reconstruction added 45 cases to Snow’s 578. Even after allowing for how many people lived in each house, mortality remained high near Broad Street.",
      "compare": "Compare deaths per house with deaths per resident. Which denominator answers your question? The modern reconstruction estimated house populations. See the corrected figures in the study notes."
    }
  },
  {
    "slug": "waves",
    "short": "Waves",
    "date": "Late 1800s · revisited 2006",
    "place": "Marshall Islands",
    "lat": 9,
    "lon": 167,
    "title": "A chart you learn to feel",
    "story": "A Marshallese chart can teach how an island changes a swell. In 2006 Captain Korent Joel read those changes between Kwajalein and Ujae. GPS preserved the route. His account describes what he felt as atolls sheltered the vessel from the swell.",
    "question": "How would you teach an apprentice to notice a change in a wave?",
    "data": "Compare two baselines for invented wave readings. How would a change in the starting height affect the label?",
    "video": "chart",
    "image": "nav",
    "caption": "Compare the tracks between Kwajalein and Ujae. The dates describe an object and a voyage, not the origin of the tradition.",
    "refs": [
      "chart",
      "nav"
    ],
    "research": {
      "studies": [
        "genz"
      ],
      "finding": "Navigators described a faint reflected swell 40 km before reaching an island. A buoy missed it. A model reproduced a different pattern on the far side.",
      "compare": "Compare the two signals with Joel’s account of the voyage. Which claims could a GPS track test? A buoy in one place and a navigator in motion sample different parts of the sea."
    }
  },
  {
    "slug": "crowd",
    "short": "Crowd",
    "date": "1907",
    "place": "Plymouth, England",
    "lat": 50.37,
    "lon": -4.14,
    "title": "Nine pounds from the answer",
    "story": "At a livestock show, 787 usable entries put the median estimate of an ox’s dressed weight at 1,207 pounds. The scale read 1,198. A nine-pound gap tells us how close the crowd came. It tells us little about who influenced whom.",
    "question": "What if half the crowd copied the same estimate?",
    "data": "Explore the reported percentiles below. The notebook uses fictional guesses and the historical target.",
    "video": "pennies",
    "image": "ox",
    "caption": "A later Devon livestock show, photographed a century after Galton’s report.",
    "refs": [
      "vox",
      "natureIndex",
      "networks",
      "self",
      "selfWiki",
      "influence",
      "forecast"
    ],
    "research": {
      "studies": [
        "network",
        "jayles"
      ],
      "finding": "Estimates improved when people exchanged guesses with neighbors. When one voice dominated the network, the group was more likely to move away from the answer.",
      "compare": "Lorenz and colleagues saw estimates converge without a matching gain in accuracy. Becker’s team varied who could influence whom. Jayles’s team varied which guesses people saw. Who chooses the examples an AI shows you?"
    }
  },
  {
    "slug": "demo",
    "short": "Screen",
    "date": "1968",
    "place": "San Francisco, California",
    "lat": 37.78,
    "lon": -122.42,
    "title": "Two desks, one page",
    "story": "Douglas Engelbart in San Francisco and Bill Paxton in Menlo Park share one display. Follow clip 25 in References. They can see who is changing the text. Decades later, a Wikipedia editor might return to a page and find two bots have changed it.",
    "question": "Can two people revise a document without one erasing the other’s work?",
    "data": "Test two ways to merge a pair of fictional edits. Swap their arrival order.",
    "video": "nls",
    "image": "doug",
    "caption": "Look at the controls in the 1968 photograph. How does a viewer follow a collaborator’s attention?",
    "refs": [
      "work",
      "wiki",
      "johnson",
      "goodreads",
      "nls"
    ],
    "research": {
      "studies": [
        "geiger",
        "bots",
        "breaks"
      ],
      "finding": "One Wikipedia bot warns that no page links to an article. A person adds a link. Another bot removes the warning. The edit log records a reversal.",
      "compare": "Count the reversals, then read the intervening edits. How many apparent conflicts become cooperation? Compare that with Bernstein’s route experiment, where pauses in sharing helped people explore alternatives."
    }
  },
  {
    "slug": "kibera",
    "short": "Mapping",
    "date": "2009",
    "place": "Kibera, Nairobi",
    "lat": -1.31,
    "lon": 36.79,
    "title": "The blank patch is home",
    "story": "Young residents began mapping Kibera in 2009. A blank square on a distant map might contain a water point that hundreds of people use. Now picture the return trip after dark. Knowing where a streetlight stands is only half the story.",
    "question": "How should a map distinguish a place nobody visited from a place somebody checked?",
    "data": "Combine two fictional surveys. Which squares were never visited, and which were checked without anyone finding a feature?",
    "video": "edits",
    "image": "togo",
    "caption": "Another mapping community, in Togo in 2023. The video shows edits in Europe. Neither depicts Kibera.",
    "refs": [
      "kenya",
      "hubs",
      "governance",
      "water",
      "climate",
      "tools",
      "itu",
      "brook"
    ],
    "research": {
      "studies": [
        "light",
        "herfort"
      ],
      "finding": "Map Kibera recorded which streetlights worked. Researchers used those lamps to estimate lighting coverage. How safe a walk feels takes other evidence.",
      "compare": "A missing lamp, a broken lamp and a street nobody surveyed need different labels. Compare the local records with Herfort’s global estimates of missing building footprints."
    }
  },
  {
    "slug": "teams",
    "short": "Teams",
    "date": "2010–2021",
    "place": "Cambridge, MA · MIT research hub",
    "lat": 42.36,
    "lon": -71.09,
    "title": "Who gets the next turn?",
    "story": "In two studies with 699 people, groups that did well on one task tended to do well on others. More even speaking turns went with better performance. Researchers still debate how much one score explains. MIT is one research hub.",
    "question": "Does equal time mean equal influence?",
    "data": "Compare speaking turns with airtime in a fictional meeting. Then count ideas and copies in four invented rounds of park planning.",
    "video": "talk",
    "image": "togo",
    "caption": "A mapathon in Togo illustrates teamwork. It is separate from the studies.",
    "refs": [
      "groups",
      "memory",
      "education",
      "publications",
      "critique",
      "pooled",
      "students",
      "cop25",
      "cci"
    ],
    "research": {
      "studies": [
        "videoTurns",
        "eyes",
        "debate"
      ],
      "finding": "In a study of 99 pairs, people on video shared turns less evenly than those using audio alone. Overall scores showed no clear difference.",
      "compare": "Compare three measures of participation. A team can share turns, notice how others feel and prefer a shared statement. Which measure would reveal that a minority correction survived the final edit?"
    }
  },
  {
    "slug": "stories",
    "short": "Stories",
    "date": "2024",
    "place": "Exeter, UK · author affiliation",
    "lat": 50.72,
    "lon": -3.53,
    "title": "A better story, a narrower shelf",
    "story": "Writers in an online experiment could ask for AI ideas before drafting a story. Readers rated the assisted stories more creative on average, yet the stories became more alike. The map marks a research affiliation.",
    "question": "Would a prize for the best story produce the anthology you want to read?",
    "data": "Measure the similarity of two invented collections. Replace a keyword with a synonym and look for a flaw in the metric.",
    "video": "creative",
    "image": "keys",
    "caption": "A typewriter as a point of comparison. Which writing tool also supplies ideas?",
    "refs": [
      "novel",
      "ci25",
      "brainstorm",
      "individual",
      "living",
      "cui",
      "meta"
    ],
    "research": {
      "studies": [
        "shiiku",
        "ashkinaze",
        "derex"
      ],
      "finding": "When stories passed from neighbor to neighbor, mixed networks of people and AI kept more variety than AI-only networks while sustaining high creativity.",
      "compare": "The short-story trial gave individual writers ideas. The network trial passed drafts along. A third trial asked people to invent uses for objects. Before comparing outcomes, decide whether you are scoring a single idea or the range of a collection."
    }
  },
  {
    "slug": "code",
    "short": "Code",
    "date": "2025",
    "place": "Open-source projects · distributed",
    "lat": null,
    "lon": null,
    "title": "Programming at the speed of thought",
    "story": "A mapmaker asks for code to flag flooded streets. The draft treats zero water depth as a missing report. How long will it take to find that error? In one trial, experienced developers using early 2025 AI tools took longer on their own projects.",
    "question": "Who can test and challenge a program once everyone can request one?",
    "data": "Run a flawed suggestion against known examples. Repair the treatment of zero and time the whole review.",
    "video": "testing",
    "image": "hack",
    "caption": "A Wikimedia Hackathon in 2013, independent of the coding experiments.",
    "refs": [
      "peng",
      "becker"
    ],
    "research": {
      "studies": [
        "firms",
        "questions",
        "publicPosts",
        "tutor"
      ],
      "finding": "Three company trials with 4,867 developers estimated about 26% more completed tasks per week with AI. Would faster work leave better tests for the next programmer?",
      "compare": "Compare the field trials with the two Stack Overflow studies. If help moves to private chats, what can the next programmer learn from a public search? Try fixing a second missing-value bug without assistance."
    }
  },
  {
    "slug": "orbit",
    "short": "Orbit",
    "date": "2026",
    "place": "Adelaide, Australia · research team",
    "lat": -34.93,
    "lon": 138.6,
    "title": "A second reader in orbit",
    "story": "An Adelaide team and partners tested a compressed version of Prithvi in orbit. A geospatial foundation model learns patterns across Earth images. Detecting water in one image leaves another question for residents. Does water usually collect here?",
    "question": "Which mistakes would a cloud hide from a satellite?",
    "data": "Change the threshold for six fictional tiles and count missed floods. Would a different threshold help when cloud obscures the ground?",
    "video": "esri",
    "image": "earth",
    "caption": "Queensland after rain in 2019. Contains modified Copernicus Sentinel data 2019, processed by ESA. This is contextual imagery, not a Prithvi output.",
    "refs": [
      "nasa",
      "prithvi",
      "future"
    ],
    "research": {
      "studies": [
        "region",
        "clouds"
      ],
      "finding": "An early Prithvi model trailed U-Net on a standard flood test but led on new images from Bolivia. The test region changed the ranking.",
      "compare": "The Bolivia comparison and the later orbital trial used different settings. Compare with a model that distinguishes water from clouds. Where should the map say “unobservable” until someone can check?"
    }
  },
  {
    "slug": "review",
    "short": "Futures",
    "date": "Scenario",
    "place": "Nairobi · imagined return",
    "lat": -1.31,
    "lon": 36.79,
    "title": "Three votes, one source",
    "story": "Imagine a world model simulating tomorrow’s flood. A mapping agent and a summarizer agree because both read the same forecast. A resident disagrees. A team that traces its own reasoning can pause the vote and seek another observation.",
    "question": "Who can stop publication and request another observation?",
    "data": "Compare votes with independent sources in the notebook. Then raise one square of fictional terrain in the 3D map.",
    "video": "conference",
    "image": "earth",
    "caption": "Use a real Queensland image to discuss uncertainty. No image or elevation data from Nairobi enter this exercise.",
    "refs": [
      "model",
      "education",
      "agency",
      "forecast",
      "undp",
      "climate",
      "untapped",
      "reliefweb",
      "water",
      "cip",
      "acm",
      "cheng",
      "discovery",
      "hubs",
      "governance"
    ],
    "research": {
      "studies": [
        "overtrust",
        "dreamer",
        "river",
        "confidence"
      ],
      "finding": "In a study with 199 people, prompts to think independently reduced reliance on bad AI advice. Participants liked some of the most effective designs less.",
      "compare": "Try recording a judgment before displaying the vote. A recommendation experiment, a simulated world model and a river forecast test different skills. Which one could establish that this street is wet?"
    }
  }
];
