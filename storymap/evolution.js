// Each scale shares an endpoint. Early ages are approximate, as explained in REFERENCES.md.
const scales = {
  deep: ['stone', 'learning', 'travel', 'ochre', 'grain', 'dartmouth'],
  records: ['grain', 'print', 'khipu', 'soho', 'crowd', 'dartmouth'],
  ai: ['dartmouth', 'demo', 'web', 'kibera', 'teams', 'attention', 'stories', 'code', 'orbit']
};

// source is an anchor in the bibliography. stop is a related example, sometimes much later.
const moments = {
  stone: {
    age:3300000, date:'3.3m years ago', label:'Tools', place:'Lomekwi 3 · Kenya',
    title:'Could you copy a blow?',
    story:'A stone preserves the scar of a strike. It takes practice to find the angle that lifts a flake. At Lomekwi, early members of the human lineage left traces of how they struck stone. We cannot tell who was watching.',
    ask:'What could a learner recover from the stone alone? What would a teacher have to show?',
    source:'origins', stop:'waves', visit:'Compare learning to read a swell'
  },
  learning: {
    age:600000, date:'600,000 years ago', label:'Learning', place:'Stone tool studies',
    title:'The next maker starts ahead',
    story:'Researchers counted steps in stone tool recipes. By roughly this time, some sequences exceeded what their experiments and comparisons suggested a maker could readily reinvent. One explanation is cumulative culture. Each generation can borrow a technique, change it and pass it on.',
    ask:'How far could an improvement travel before the reason for it was lost?',
    source:'origins', stop:'code', visit:'Try maintaining someone else’s code'
  },
  travel: {
    age:320000, date:'320,000 years ago', label:'Travel', place:'Olorgesailie · Kenya',
    title:'A stone far from its source',
    story:'At sites dating to about 320,000–295,000 years ago, tool stone came from sources tens of kilometers away. Draw a line between the source and the find. That line could represent one person’s walk or a chain of exchanges.',
    ask:'What would you need to know before calling the line a social network?',
    source:'origins', stop:'kibera', visit:'Ask what a map of Nairobi leaves out'
  },
  ochre: {
    age:73000, date:'73,000 years ago', label:'Drawing', place:'Blombos Cave · South Africa',
    title:'A mark outlives a gesture',
    story:'Someone drew crossing lines in red ochre on a stone flake. The pattern survived at Blombos Cave. Its maker, intended audience and meaning are unknown. A mark lets people look at the same thing at different times.',
    ask:'What would turn a durable mark into a message that someone else could read?',
    source:'origins', stop:'khipu', visit:'Read a record made with knots'
  },
  grain: {
    age:5125, date:'c. 3100 BCE', label:'Grain', place:'Mesopotamia',
    title:'Can a stranger check the count?',
    story:'A scribe pressed quantities of barley and emmer into clay. Imagine two storekeepers working a season apart. Shared signs let the second compare the first person’s account with the grain still in the storehouse.',
    ask:'The tablet survives. Who taught each reader what a mark meant?',
    source:'grain', stop:'grain', visit:'Inspect the clay account'
  },
  print: {
    year:1383, label:'Print', place:'Japan',
    title:'One block, many readers',
    story:'A printed Buddhist text carried the work of translators, carvers and printers to later readers. The same block could reproduce both a carefully checked passage and an unnoticed mistake.',
    ask:'If two copies agree, how many people checked the text?',
    source:'print', stop:'print', visit:'Examine the printed book'
  },
  khipu: {
    year:1400, date:'c. 1400 CE', label:'Cords', place:'Andes',
    title:'Memory takes many forms',
    story:'While books circulated in East Asia, Inka record keepers organized information with strands, colors and knots. Several people might agree on a number yet need a local expert to say what it counted.',
    ask:'Which parts of the record live in the community that reads it?',
    source:'khipu', stop:'khipu', visit:'Follow an Andean cord'
  },
  soho: {
    year:1855, label:'Maps', place:'Soho · London',
    title:'A street becomes an argument',
    story:'John Snow brought reports of cholera deaths and the positions of water pumps together on a street map. A reader could see the cluster and suggest another explanation. Perhaps more people lived there.',
    ask:'What extra layer would help a neighborhood test that objection?',
    source:'soho', stop:'soho', visit:'Inspect the streets around the pump'
  },
  crowd: {
    year:1907, label:'Crowds', place:'Plymouth · England',
    title:'Keep the guesses separate',
    story:'Francis Galton sorted 787 estimates of an ox’s dressed weight. The middle guess missed by nine pounds. Imagine the first visitor calling out a number loud enough for the whole line to hear.',
    ask:'What would another hundred entries add if everyone copied the first?',
    source:'crowd', stop:'crowd', visit:'Give one guess many votes'
  },
  dartmouth: {
    year:1956, label:'AI research', place:'Dartmouth College · New Hampshire',
    title:'Could a machine learn with us?',
    story:'A learner can copy a hand shaping stone. A reader can borrow an idea from someone centuries away. At Dartmouth, researchers asked which human abilities a machine could reproduce. Today, an entire classroom can turn to one model for advice.',
    ask:'Can a tool make each of us faster while making the group less likely to notice a mistake?',
    source:'computing', stop:'stories', visit:'Compare AI-assisted stories'
  },
  demo: {
    year:1968, label:'Screens', place:'California',
    title:'Two people point at one screen',
    story:'Douglas Engelbart and Bill Paxton worked on a shared display from different locations. Instead of describing where to look over a phone, a colleague could point at the exact passage under discussion.',
    ask:'How does a shared place to make corrections change who can teach?',
    source:'demo', stop:'demo', visit:'Follow the shared edit'
  },
  web: {
    year:1993, label:'Web', place:'CERN · Geneva',
    title:'Who gets to publish?',
    story:'CERN released its Web client, server and shared code library into the public domain. Someone with a connected computer could adapt the software and publish a page that others could link to.',
    ask:'Whose knowledge would still be hard to find without connectivity, time or a voice in the project?',
    source:'computing', stop:'kibera', visit:'Meet a community of mapmakers'
  },
  kibera: {
    year:2009, label:'Mapping', place:'Kibera · Nairobi',
    title:'Neighbors put a place on the map',
    story:'Young residents began making a digital map of Kibera. A water point can be conspicuous to every person in a queue and invisible to someone planning services across town. Mapping lets those two groups discuss the same location.',
    ask:'Who can update the map when the tap runs dry?',
    source:'kibera', stop:'kibera', visit:'Explore Map Kibera'
  },
  teams: {
    year:2010, label:'Teams', place:'Group experiments',
    title:'Who gets a turn?',
    story:'In experiments involving 699 people, teams that did well across different tasks tended to share speaking time more evenly. The association alone cannot tell us whether a rule about equal turns would help.',
    ask:'If an assistant summarizes every conversation, how will the quietest person correct it?',
    source:'teams', stop:'teams', visit:'Compare team experiments'
  },
  attention: {
    year:2017, label:'Language', place:'Machine translation',
    title:'A word depends on its neighbors',
    story:'The Transformer used attention to weigh relationships among words in translation. Think of a river bank and a savings bank. Nearby words help resolve the ambiguity. A fluent translation can still miss a meaning that local speakers take for granted.',
    ask:'Who can tell when a translated place name has lost its history?',
    source:'computing', stop:'print', visit:'Trace a translation across centuries'
  },
  stories: {
    year:2024, label:'Stories', place:'Writing experiment',
    title:'Better stories, fewer surprises?',
    story:'In one experiment, readers gave higher average creativity scores to stories written with access to AI suggestions. Yet the assisted stories were more similar to one another. A writer and a librarian choosing a whole shelf might judge that result differently.',
    ask:'Should a class ask for suggestions before or after everyone has written a first draft?',
    source:'stories', stop:'stories', visit:'Compare the story collections'
  },
  code: {
    year:2025, label:'Code', place:'Open-source projects',
    title:'How fast can a group check code?',
    story:'Sixteen experienced developers in a 2025 preprint took longer on average when allowed AI tools on familiar projects. Other trials found gains on different tasks. Writing a draft and delivering a change that colleagues can maintain are different jobs.',
    ask:'If a program mistakes a dry street for missing data, who will spot it?',
    source:'code', stop:'code', visit:'Test the flood program'
  },
  orbit: {
    year:2026, label:'GeoAI', place:'Earth orbit',
    title:'A satellite joins the mapping team',
    story:'A team tested a compact version of Prithvi, a geospatial foundation model, in orbit. Imagine using such a model to help map a flood. A satellite can scan many streets while a resident can recognize a shadow that looks like water.',
    ask:'Can the system preserve the resident’s objection long enough to improve the next map?',
    source:'orbit', stop:'orbit', visit:'Test a flood map in a new region'
  }
};

const byId = id => document.getElementById(id);
const years = id => moments[id].age ?? 2026 - moments[id].year;
const date = m => m.date || String(m.year);
const day = 86400;

// A 24-hour dial. The gold arc runs clockwise from the selected moment to midnight.
for (let i = 0; i < 96; i++) {
  const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
  line.setAttribute('x1', i % 4 === 0 ? 127 : 133);
  line.setAttribute('x2', 138);
  line.setAttribute('transform', 'rotate(' + (i * 360 / 96) + ')');
  byId('ticks').append(line);
}

function interval(s, full = false) {
  if (s < 60) return Number(s.toFixed(2)) + (full ? ' seconds' : ' s');
  const hours = s >= 3600;
  const units = Math.round(hours ? s / 60 : s);
  const major = Math.floor(units / 60), minor = units % 60;
  const long = hours ? [' hours',' minutes'] : [' minutes',' seconds'];
  const [first, last] = full ? long : (hours ? ['h','m'] : ['m','s']);
  return major + first + (minor ? (full ? ' and ' : ' ') + minor + last : '');
}

function renderClock() {
  const [scaleKey, eventKey] = location.hash.slice(1).split('/');
  const scale = Object.hasOwn(scales, scaleKey) ? scaleKey : 'deep';
  const ids = scales[scale];
  const id = ids.includes(eventKey) ? eventKey : 'dartmouth';
  const m = moments[id];
  const span = years(ids[0]);
  const seconds = years(id) / span * day;
  const elapsed = day - seconds;
  for (const button of byId('scales').children) {
    const target = button.dataset.scale;
    button.setAttribute('aria-pressed', target === scale);
    button.onclick = () => {
      const next = scales[target].includes(id) ? id : 'dartmouth';
      location.hash = target + '/' + next;
    };
  }
  // Preserve keyboard focus when changing only the moment.
  const events = byId('events');
  if (events.dataset.scale !== scale) {
    events.dataset.scale = scale;
    events.replaceChildren(...ids.map(key => {
      const button = document.createElement('button');
      const label = document.createElement('b');
      label.textContent = moments[key].label;
      button.append(label, date(moments[key]));
      button.onclick = () => { location.hash = scale + '/' + key; };
      return button;
    }));
  }
  ids.forEach((key,i) => events.children[i].setAttribute('aria-pressed', key === id));
  byId('duration').setAttribute('stroke-dasharray', seconds + ' ' + elapsed);
  byId('duration').setAttribute('stroke-dashoffset', seconds);
  byId('marker').setAttribute('transform', 'rotate(' + (elapsed / day * 360) + ')');
  byId('time').textContent = seconds ? interval(seconds) : 'Midnight';
  byId('end').textContent = seconds ? 'to 2026' : 'End of the day';
  byId('origin').textContent = date(m);
  byId('date').textContent = m.place;
  byId('headline').textContent = m.title;
  byId('story').textContent = m.story;
  byId('think').textContent = m.ask;
  byId('visit').textContent = m.visit + ' →';
  byId('visit').href = 'index.html#stop=' + m.stop;
  byId('source').href = byId('method').getAttribute('href').split('#')[0] + '#' + m.source;
  const aiTime = interval(years('dartmouth') / span * day, true);
  byId('measure').textContent = 'The 70 years from Dartmouth to 2026 take up ' + aiTime +
    ' on this clock. Choose a moment to see how much of the day remained.';
}
window.addEventListener('hashchange', renderClock);
renderClock();
