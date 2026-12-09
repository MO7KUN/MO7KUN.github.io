'use strict';
const get = selector => document.querySelector(selector);
const filters = [...document.querySelectorAll('[data-filter]')];
const dialog = get('dialog');
const fileURL = 'https://api.github.com/repos/MO7KUN/MO7KUN.github.io/contents/repositories.json';
let rows = [];
let original = new Set();
let selected = new Set();
let fileSha;
let filter = 'all';
let saving = false;

async function load() {
  get('#retry').hidden = true;
  get('#state').textContent = 'Loading public repositories…';
  try {
    const [repos, file] = await Promise.all([
      catalog.publicRepositories(),
      fetch(fileURL + '?ref=main', {cache:'no-store'})
    ]);
    if (!file.ok) throw new Error('Could not read the portfolio. Try again later.');
    const config = await file.json();
    original = catalog.parse(JSON.parse(atob(config.content)));
    fileSha = config.sha;
    selected = new Set(original);
    const notes = new Map(catalog.notes.map((name, id) => [name.toLowerCase(), id]));
    rows = repos.sort((a,b) => a.name.localeCompare(b.name,'en')).map(repo => {
      const key = repo.name.toLowerCase();
      const note = notes.get(key);
      const li = document.createElement('li');
      const img = document.createElement('img');
      img.src = '/assets/studio/' + (note ?? 6) + '.webp';
      img.alt = '';
      const info = document.createElement('div');
      const link = document.createElement('a');
      link.href = 'https://github.com/MO7KUN/' + encodeURIComponent(repo.name);
      link.target = '_blank';
      link.rel = 'noopener';
      link.textContent = repo.name + ' ↗';
      const detail = document.createElement('small');
      detail.textContent = note === undefined ? 'My Work' : 'My Work · Journal';
      info.append(link, detail);
      const toggle = document.createElement('button');
      toggle.className = 'switch';
      toggle.setAttribute('role','switch');
      toggle.setAttribute('aria-label', 'Show ' + repo.name + ' on portfolio');
      toggle.onclick = () => {
        if (selected.has(key)) selected.delete(key);
        else selected.add(key);
        render();
        if (li.hidden) get('[aria-pressed=true]').focus();
      };
      li.append(img, info, toggle);
      return {key, name:repo.name, li, toggle};
    });
    get('#repos').replaceChildren(...rows.map(row => row.li));
    get('#state').textContent = '';
    render();
  } catch (error) {
    get('#state').textContent = error.message;
    get('#retry').hidden = false;
  }
}

function changes() {
  return rows.filter(row => original.has(row.key) !== selected.has(row.key));
}

function render() {
  const query = get('#search').value.trim().toLowerCase();
  let matched = 0;
  let shown = 0;
  for (const row of rows) {
    const visible = selected.has(row.key);
    row.toggle.setAttribute('aria-checked', String(visible));
    row.toggle.textContent = visible ? 'Shown' : 'Hidden';
    row.li.hidden = !row.key.includes(query) || (filter !== 'all' && visible !== (filter === 'shown'));
    if (!row.li.hidden) matched++;
    if (visible) shown++;
  }
  const totals = {all:rows.length, shown, hidden:rows.length - shown};
  for (const button of filters) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
    button.querySelector('span').textContent = totals[button.dataset.filter];
  }
  get('#none').hidden = matched > 0;
  const count = changes().length;
  get('#count').textContent = count ? count + (count === 1 ? ' pending change' : ' pending changes') : shown + ' of ' + rows.length + ' shown';
  get('#undo').disabled = get('#review').disabled = count === 0;
}

get('#search').oninput = render;
get('#retry').onclick = load;
for (const button of filters) {
  button.onclick = () => {
    filter = button.dataset.filter;
    render();
  };
}
get('#undo').onclick = () => {
  selected = new Set(original);
  render();
};
get('#review').onclick = () => {
  get('#changes').replaceChildren(...changes().map(row => {
    const line = document.createElement('li');
    line.textContent = (selected.has(row.key) ? 'Show · ' : 'Hide · ') + row.name;
    return line;
  }));
  get('textarea').value = JSON.stringify(rows.filter(row => selected.has(row.key)).map(row => row.name), null, 2) + '\n';
  get('#result').textContent = '';
  get('#copy').textContent = 'Copy list';
  dialog.showModal();
};
get('#copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText(get('textarea').value);
    get('#copy').textContent = 'Copied';
  } catch {
    get('textarea').select();
    get('#copy').textContent = 'Select Copy on your device';
  }
};
get('#cancel').onclick = () => dialog.close();
dialog.oncancel = event => { if (saving) event.preventDefault(); };
dialog.onclose = () => { get('#token').value = ''; };
window.onbeforeunload = event => {
  if (changes().length) event.preventDefault();
};

get('#publish').onsubmit = async event => {
  event.preventDefault();
  if (saving || !changes().length) return;
  const token = get('#token').value.trim();
  get('#token').value = '';
  if (!token) return;
  saving = true;
  get('#save').disabled = get('#cancel').disabled = true;
  get('#result').textContent = 'Saving on GitHub…';
  try {
    const response = await fetch(fileURL, {
      method: 'PUT', redirect: 'error', credentials: 'omit', signal: AbortSignal.timeout(30000),
      headers: {Authorization: 'Bearer ' + token, 'Content-Type': 'application/json'},
      body: JSON.stringify({
        message: 'Update portfolio repository visibility',
        content: btoa(get('textarea').value), sha: fileSha, branch: 'main'
      })
    });
    if ([409,422].includes(response.status)) throw new Error('Save conflict. Reload to review the latest selection before retrying.');
    if (!response.ok) throw new Error('GitHub rejected the update (' + response.status + '). Check your token and repository access.');
    const result = await response.json();
    fileSha = result.content.sha;
    original = new Set(selected);
    dialog.close();
    render();
    get('#state').textContent = 'Saved to GitHub. The site will update after GitHub Pages finishes deploying.';
    get('#count').textContent = 'Saved · deployment pending';
  } catch (error) {
    get('#result').textContent = error.name === 'Error' ? error.message : 'Save unconfirmed. Check GitHub before retrying.';
  } finally {
    saving = false;
    get('#save').disabled = get('#cancel').disabled = false;
  }
};
load();
