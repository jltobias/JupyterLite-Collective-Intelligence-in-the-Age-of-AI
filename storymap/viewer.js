'use strict';

// Archives are local. A stream is requested from Commons only on playback.
function initViewer() {
  const dialog = byId('viewer'), sheet = byId('sheet');
  function setZoom(enabled) {
    sheet.classList.toggle('zoomed', enabled);
    byId('zoom').textContent = enabled ? 'Fit to window' : 'Zoom in';
    sheet.scrollTo(0, 0);
  }
  byId('zoom').onclick = byId('enlarged').onclick = () => setZoom(!sheet.classList.contains('zoomed'));
  byId('close-viewer').onclick = () => dialog.close();
  dialog.onclose = () => setZoom(false);
}

function archiveLink(item, text) {
  const anchor = document.createElement('a');
  anchor.href = item.url;
  anchor.textContent = text;
  return anchor;
}

function showImage(item) {
  const button = document.createElement('button');
  button.className = 'open-image';
  const image = new Image();
  image.src = '../assets/' + item.file;
  image.alt = item.title;
  const label = document.createElement('span');
  label.textContent = 'Enlarge';
  label.className = 'enlarge-label';
  button.append(image, label);
  button.onclick = () => {
    byId('enlarged').src = byId('full-file').href = image.src;
    byId('enlarged').alt = byId('viewer-title').textContent = item.title;
    byId('viewer').showModal();
  };
  byId('screen').append(button);
}

function showVideo(item) {
  const screen = byId('screen');
  const video = document.createElement('video');
  video.controls = true;
  video.preload = 'none';
  video.playsInline = true;
  video.setAttribute('aria-label', item.title);
  if (item.file) video.poster = '../assets/' + item.file;
  video.onerror = () => {
    const fallback = archiveLink(item, 'Watch on Wikimedia Commons ↗');
    fallback.className = 'stream-start';
    screen.replaceChildren(fallback);
  };
  if (item.file) {
    video.src = item.play;
    screen.append(video);
  } else {
    // Keep screen recordings and participant close-ups at the host until requested.
    const play = document.createElement('button');
    play.className = 'stream-start';
    play.textContent = '▶  Play video from Wikimedia';
    play.onclick = () => {
      screen.replaceChildren(video);
      video.src = item.play;
      video.focus({preventScroll:true});
      video.play().catch(() => { /* Native controls remain available if autoplay is disabled. */ });
    };
    screen.append(play);
  }
}

function showArchive(stop, panel) {
  const records = archive[stop.slug];
  const screen = byId('screen'), hint = byId('hint');
  const isGallery = tab === 'Videos' || tab === 'Images';
  const media = isGallery || view === 'archive';
  const entries = records.filter(r => r.tab === (isGallery ? tab : 'Maps'));
  const previous = screen.querySelector('video');
  if (previous) previous.pause();
  screen.replaceChildren();
  byId('modes').hidden = isGallery;
  byId('map').hidden = media;
  screen.hidden = !media;
  hint.classList.toggle('media', media);
  byId('historic').setAttribute('aria-pressed', view === 'archive');
  const credits = link('CC0 sources and credits', references + '#' + stop.slug + '-media');

  function display(index) {
    const item = entries[index];
    screen.replaceChildren();
    if (isGallery) byId('place').textContent = item.title;
    if (item.tab === 'Videos') showVideo(item);
    else showImage(item);
    hint.replaceChildren(archiveLink(item, isGallery ? 'View original ↗' : item.title));
    if (entries.length > 1) {
      const more = document.createElement('button');
      more.textContent = (index + 1) + ' / ' + entries.length + ' · Next ' + (isGallery ? 'image' : 'map') + ' →';
      more.onclick = () => {
        display((index + 1) % entries.length);
        hint.querySelector('button').focus({preventScroll:true});
      };
      hint.append(more);
    } else hint.append('CC0 1.0');
    if (isGallery || tab === 'Maps') {
      const note = document.createElement('p'), credit = document.createElement('p');
      note.textContent = item.note;
      credit.className = 'catalog';
      credit.textContent = item.credit;
      panel.replaceChildren(note, credit);
      panel.insertAdjacentHTML('beforeend', credits);
    }
  }
  if (media) display(0);
  if (tab === 'Maps' && !media) {
    const entry = document.createElement('div'), open = document.createElement('button');
    const thumb = new Image();
    entry.className = 'archive-entry';
    thumb.src = '../assets/' + entries[0].file;
    thumb.alt = '';
    open.textContent = entries[0].title;
    open.onclick = () => navigate(current, 'archive', 'Maps');
    entry.append(thumb, open);
    panel.prepend(entry);
  }
  if (tab === 'Maps' && ['review','orbit'].includes(stop.slug)) {
    panel.insertAdjacentHTML('beforeend', '<p>' + link('Explore the fictional 3D flood map', 'relief.html') + '</p>');
  }
  if (tab === 'Data') {
    const record = records.find(r => r.tab === 'Data');
    const entry = document.createElement('div');
    const note = document.createElement('p');
    note.textContent = record.note;
    entry.append(archiveLink(record, record.title + ' ↗'), note);
    entry.insertAdjacentHTML('beforeend', credits + '<hr>');
    panel.prepend(entry);
  }
  if (tab === 'References') panel.insertAdjacentHTML('afterbegin', '<p>' + credits + '</p>');
}
