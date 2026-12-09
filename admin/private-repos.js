(() => {
  'use strict';
  const owner = 'mo7kun';
  const api = 'https://api.github.com';
  const form = document.querySelector('#private-access');
  const input = document.querySelector('#private-token');
  const load = document.querySelector('#load-private');
  const clear = document.querySelector('#clear-private');
  const list = document.querySelector('#private-list');
  const status = document.querySelector('#private-state');
  let pending;
  class GitHubError extends Error {}

  function reset(message = '') {
    pending?.abort();
    pending = undefined;
    input.value = '';
    list.replaceChildren();
    status.textContent = message;
    load.disabled = false;
    clear.hidden = true;
  }

  async function request(path, token, signal) {
    const response = await fetch(api + path, {
      method: 'GET',
      headers: {Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + token},
      signal: AbortSignal.any([signal, AbortSignal.timeout(12000)]),
      credentials: 'omit',
      redirect: 'error',
      cache: 'no-store',
      referrerPolicy: 'no-referrer'
    });
    if ([401, 403].includes(response.status)) {
      throw new GitHubError('GitHub denied access. Check the token, its expiration, and repository access.');
    }
    if (!response.ok) throw new GitHubError('GitHub could not load the list. Try again.');
    return {data: await response.json(), hasNext: /;\s*rel="next"/.test(response.headers.get('Link') || '')};
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (pending) return;
    const token = input.value.trim();
    reset();
    if (!token) return;
    if (!/^github_pat_[A-Za-z0-9_]+$/.test(token)) {
      status.textContent = 'Use a fine-grained GitHub token (starts with github_pat_).';
      return;
    }

    const current = new AbortController();
    pending = current;
    load.disabled = true;
    clear.hidden = false;
    status.textContent = 'Loading private repositories from GitHub…';
    try {
      const {data: user} = await request('/user', token, current.signal);
      if (user?.login?.toLowerCase() !== owner) throw new GitHubError('Use a token from the MO7KUN account.');
      const names = new Map();
      for (let page = 1; ; page++) {
        const {data, hasNext} = await request('/user/repos?visibility=private&affiliation=owner&per_page=100&page=' + page, token, current.signal);
        if (!Array.isArray(data)) throw new GitHubError('GitHub returned an unexpected repository list.');
        for (const repo of data) {
          if (repo?.private !== true || repo?.owner?.login?.toLowerCase() !== owner ||
              typeof repo.name !== 'string' || !/^[a-z0-9_.-]+$/i.test(repo.name) || /^\.{1,2}$/.test(repo.name)) continue;
          names.set(repo.name.toLowerCase(), repo.name);
        }
        if (!hasNext) break;
      }
      if (pending !== current) return;
      list.replaceChildren(...[...names.values()].sort((a, b) => a.localeCompare(b, 'en')).map(name => {
        const row = document.createElement('li');
        const link = document.createElement('a');
        link.href = 'https://github.com/MO7KUN/' + encodeURIComponent(name);
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = name + ' ↗';
        const badge = document.createElement('span');
        badge.textContent = 'Private';
        row.append(link, badge);
        return row;
      }));
      status.textContent = names.size
        ? names.size + (names.size === 1 ? ' private repository' : ' private repositories')
        : 'No private repositories are available to this token. Check which repositories it can access.';
    } catch (error) {
      if (pending === current) {
        status.textContent = error instanceof GitHubError ? error.message : 'Could not load private repositories. Try again.';
      }
    } finally {
      if (pending === current) {
        pending = undefined;
        load.disabled = false;
        clear.hidden = !list.childElementCount;
      }
    }
  });

  clear.addEventListener('click', () => {
    reset('Private list cleared.');
    input.focus();
  });
  window.addEventListener('pagehide', () => reset());
  load.disabled = false;
})();
