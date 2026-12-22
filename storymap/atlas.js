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
byId('historic').onclick = () => navigate(current, 'archive', 'Maps');
initViewer();
byId('jump').onchange = event => navigate(+event.target.value);
stops.forEach((stop, i) => {
  const button = document.createElement('button');
  button.innerHTML = '<span>' + number(i) + '</span>' + stop.short;
  button.title = stop.date + ' · ' + stop.place;
  button.onclick = () => navigate(i);
  byId('route').append(button);
  byId('jump').add(new Option(number(i) + ' · ' + stop.date + ' · ' + stop.short, i));
});

function selectTab(name) {
  navigate(current, name === 'Maps' ? 'archive' : view, name);
}

tabs.forEach((name, i) => {
  const button = document.createElement('button');
  button.id = 'tab-' + name;
  button.setAttribute('role', 'tab');
  button.setAttribute('aria-controls', 'detail');
  button.textContent = name;
  button.onclick = () => selectTab(name);
  button.onkeydown = event => {
    const dest = {ArrowLeft:(i + tabs.length - 1) % tabs.length, ArrowRight:(i + 1) % tabs.length,
      Home:0, End:tabs.length - 1}[event.key];
    if (dest === undefined) return;
    event.preventDefault();
    byId('tab-' + tabs[dest]).focus();
    selectTab(tabs[dest]);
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
  panel.replaceChildren();
  const read = link('Sources and credits for this stop', references + '#' + stop.slug);
  const relief = link('Explore the fictional 3D flood map', 'relief.html');
  panel.setAttribute('aria-labelledby', 'tab-' + tab);
  for (const button of byId('tabs').children) {
    const selected = button.textContent === tab;
    button.tabIndex = selected ? 0 : -1;
    button.setAttribute('aria-selected', selected);
  }
  if (tab === 'Maps' && view !== 'archive') {
    const note = stop.lat == null ? 'This distributed study has no single map pin.' :
      'Approximate locator · ' + stop.lat + '° latitude, ' + stop.lon + '° longitude. Small islands can disappear at this scale.';
    panel.innerHTML = '<p>' + note + '</p>' + read;
  } else if (tab === 'Data') {
    panel.innerHTML = '<p>' + stop.data + '</p>' + link('Download the exercise and its data', '../book/' + file + '.ipynb');
    if (built) panel.querySelector('a').href = '../lite/files/' + file + '.ipynb';
    if (stop.slug === 'crowd') plotGuesses(panel);
    if (stop.slug === 'review' || stop.slug === 'orbit') panel.innerHTML += '<p>' + relief + '</p>';
  } else if (tab === 'References') {
    const list = keys => '<ul>' + keys.map(k => '<li>' + source(k) + '</li>').join('') + '</ul>';
    panel.innerHTML = '<p><strong>Compare the evidence</strong></p><p>' + stop.research.compare + '</p>' +
      list(stop.research.studies) + '<strong>Sources for this stop</strong>' + list(stop.refs) + read;
  }
  showArchive(stop, panel);
}

function locate() {
  if (byId('map').hidden) return;
  drawMap(byId('map'), stops, current, view, i => navigate(i));
}

function render() {
  const params = new URLSearchParams(location.hash.slice(1));
  const i = Math.max(0, stops.findIndex(s => s.slug === params.get('stop')));
  // Open the stop's own map in the main frame. Honor saved locator and globe views.
  const mode = ['map', 'globe'].includes(params.get('view')) ? params.get('view') : 'archive';
  const redraw = i !== current || mode !== view || byId('map').hidden;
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
