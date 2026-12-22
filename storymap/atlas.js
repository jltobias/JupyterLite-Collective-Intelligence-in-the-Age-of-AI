'use strict';
const byId = id => document.getElementById(id);
const built = document.documentElement.dataset.built === 'true';
const references = built ? '../REFERENCES.html' : '../REFERENCES.md';
const tabs = ['Maps', 'Data', 'Videos', 'Images', 'References'];
const number = i => String(i + 1).padStart(2, '0');
const link = (text, url) => '<a href="' + url + '">' + text + '</a>';
const source = key => link(...sources[key]);
let current, view, tab;

function navigate(i, mode = view, section = tab) {
  const params = new URLSearchParams({stop: stops[i].slug, view: mode, tab: section});
  location.hash = params.toString();
}

byId('guide').href = references;
byId('credits').href = references + '#credits';
byId('prev').onclick = () => navigate(current - 1);
byId('next').onclick = () => navigate(current + 1);
byId('flat').onclick = () => navigate(current, 'map');
byId('round').onclick = () => navigate(current, 'globe');
byId('jump').onchange = event => navigate(+event.target.value);
stops.forEach((stop, i) => {
  const button = document.createElement('button');
  button.innerHTML = '<span>' + number(i) + '</span>' + stop.short;
  button.title = stop.date + ' · ' + stop.place;
  button.onclick = () => navigate(i);
  byId('route').append(button);
  byId('jump').add(new Option(number(i) + ' · ' + stop.date + ' · ' + stop.short, i));
});

tabs.forEach((name, i) => {
  const button = document.createElement('button');
  button.id = 'tab-' + name;
  button.setAttribute('role', 'tab');
  button.setAttribute('aria-controls', 'detail');
  button.textContent = name;
  button.onclick = () => navigate(current, view, name);
  button.onkeydown = event => {
    const dest = {ArrowLeft:(i + tabs.length - 1) % tabs.length, ArrowRight:(i + 1) % tabs.length,
      Home:0, End:tabs.length - 1}[event.key];
    if (dest === undefined) return;
    event.preventDefault();
    byId('tab-' + tabs[dest]).focus();
    navigate(current, view, tabs[dest]);
  };
  byId('tabs').append(button);
});

// F. Galton, Vox Populi (1907), p. 450, doi:10.1038/075450a0. Every fifth percentile, pounds.
function plotGuesses(panel) {
  const weights = [1074,1109,1126,1148,1162,1174,1181,1188,1197,1207,1214,1219,1225,1230,1236,1243,1254,1267,1293];
  const y = value => 10 + (1300 - value) * .55;
  const dots = weights.map((w,i) => '<circle cx="' + (20 + 18*i) + '" cy="' + y(w) + '" r="3" fill="#00665c"/>');
  panel.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 360 155" role="img" aria-label="Ordered estimates rise from 1,074 to 1,293 pounds. The horizontal line marks 1,198 pounds.">' +
    '<path d="M10 ' + y(1198) + 'h340" stroke="#092d3b" stroke-dasharray="3 2"/>' + dots.join('') +
    '<circle id="point" r="6" fill="#ffc25e" stroke="#092d3b"/>' +
    '<g font-size="10"><text x="12" y="149">5%</text><text x="170" y="149">50%</text><text x="330" y="149">95%</text></g></svg>' +
    '<label>Percentile <input type="range" min="5" max="95" step="5" value="50" id="guess"></label>' +
    '<output for="guess" id="result"></output><p>Dashed line · actual weight, 1,198 lb. Source · ' + source('vox') + '.</p>');
  const input = byId('guess');
  input.oninput = () => {
    const i = input.value / 5 - 1, w = weights[i];
    byId('point').setAttribute('cx', 20 + 18*i);
    byId('point').setAttribute('cy', y(w));
    byId('result').textContent = input.value + '% · ' + w + ' lb · ' + Math.abs(w - 1198) + ' lb ' + (w > 1198 ? 'high' : 'low');
  };
  input.oninput();
}

function showResources(stop, file) {
  const panel = byId('detail');
  const read = link('Sources and credits for this stop', references + '#' + stop.slug);
  const relief = link('Explore the fictional 3D flood map', 'relief.html');
  panel.setAttribute('aria-labelledby', 'tab-' + tab);
  for (const button of byId('tabs').children) {
    const selected = button.textContent === tab;
    button.tabIndex = selected ? 0 : -1;
    button.setAttribute('aria-selected', selected);
  }
  if (tab === 'Maps') {
    const note = stop.lat == null ? 'This distributed study has no single map pin.' :
      'Approximate locator · ' + stop.lat + '° latitude, ' + stop.lon + '° longitude. Small islands can disappear at this scale.';
    const more = {soho: 'Inspect the street map · ' + source('snow'), waves: 'Compare GPS tracks · ' + source('nav'),
      kibera: source('tools'), orbit:relief, review:relief};
    panel.innerHTML = '<p>' + note + '</p>' + (more[stop.slug] || read);
  } else if (tab === 'Data') {
    panel.innerHTML = '<p>' + stop.data + '</p>' + link('Download the exercise and its data', '../book/' + file + '.ipynb');
    if (built) panel.querySelector('a').href = '../lite/files/' + file + '.ipynb';
    if (stop.slug === 'crowd') plotGuesses(panel);
    if (stop.slug === 'teams') {
      panel.innerHTML += '<p><b>Research comparison · Spain, 2019</b></p><p>Compare the fictional park exercise with the student network in figure 3 of the COP25 study. The paper and dataset are external links only.</p><p>' + source('students') + ' · ' + source('cop25') + '</p>';
    }
    if (stop.slug === 'kibera') panel.innerHTML += '<p>' + source('itu') + '</p>';
    if (stop.slug === 'review' || stop.slug === 'kibera') {
      panel.innerHTML += '<p><b>Field comparison · Tana River County</b></p>' +
        '<p>UNDP reports a survey of 15 wards by 43 scouts. They recorded 1,243 water sources and 684 social amenities. What would you need to estimate the share they missed?</p>' +
        '<p>' + source('water') + ' · ' + link('Report and data notes', references + '#climate') + '</p>';
    }
    if (stop.slug === 'review' || stop.slug === 'orbit') panel.innerHTML += '<p>' + relief + '</p>';
  } else if (tab === 'Videos') {
    panel.innerHTML = '<p>' + source(stop.video) + '</p>Watch at the source. The host’s terms apply. ' + read;
    if (stop.slug === 'demo') panel.innerHTML += '<p>Pair with ' + source('ted') + '.</p>';
  } else if (tab === 'Images') {
    const local = {grain:'Impressed circles and incised signs on a clay tablet',print:'The folded Japanese woodblock book open across several pages'}[stop.slug];
    panel.innerHTML = (local ? '<img alt="' + local + '" src="../assets/' + stop.slug + '.jpg">' : '') +
      '<p>' + source(stop.image) + '</p><p>' + stop.caption + '</p>' +
      (local ? 'Photo courtesy of The Metropolitan Museum of Art, CC0. ' : 'View at the source. The host’s terms apply. ') + read;
  } else {
    const list = keys => '<ul>' + keys.map(k => '<li>' + source(k) + '</li>').join('') + '</ul>';
    panel.innerHTML = '<p><strong>Compare the evidence</strong></p><p>' + stop.research.compare + '</p>' +
      list(stop.research.studies) + '<strong>Sources for this stop</strong>' + list(stop.refs) + read;
  }
}

function locate() {
  drawMap(byId('map'), stops, current, view, i => navigate(i));
}

function render() {
  const params = new URLSearchParams(location.hash.slice(1));
  const i = Math.max(0, stops.findIndex(s => s.slug === params.get('stop')));
  const mode = params.get('view') === 'globe' ? 'globe' : 'map';
  const redraw = i !== current || mode !== view;
  current = i;
  view = mode;
  tab = tabs.includes(params.get('tab')) ? params.get('tab') : 'Maps';
  const stop = stops[i], file = number(i) + '-' + stop.slug;
  for (const key of ['date','place','title','story','question']) byId(key).textContent = stop[key];
  const [paper, url] = sources[stop.research.studies[0]];
  byId('paper').textContent = paper.split(' · ')[0];
  byId('paper').href = url;
  byId('finding').textContent = stop.research.finding;
  byId('notes').href = references + '#' + stop.slug + '-research';
  byId('prev').disabled = i === 0;
  byId('next').disabled = i === stops.length - 1;
  byId('jump').value = i;
  [...byId('route').children].forEach((button, index) => {
    if (index === i) button.setAttribute('aria-current', 'step');
    else button.removeAttribute('aria-current');
  });
  byId('flat').setAttribute('aria-pressed', view === 'map');
  byId('round').setAttribute('aria-pressed', view === 'globe');
  byId('hint').textContent = view === 'map' ? 'Choose a point or use the timeline. Some places recur.' :
    'Drag or use arrow keys to rotate. Home recenters the globe.';
  byId('study').innerHTML = built ?
    link('Read chapter ' + number(i), '../book/' + file + '.html') + link('Run in JupyterLite', '../lite/lab/index.html?path=' + file + '.ipynb') :
    link('Chapter ' + number(i) + ' · notebook', '../book/' + file + '.ipynb') + link('Build the Lab', '../README.md#run-the-atlas');
  showResources(stop, file);
  if (redraw) locate();
}

window.addEventListener('hashchange', render);
window.addEventListener('resize', locate);
render();
