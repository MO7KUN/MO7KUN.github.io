// Only the portfolio owner publishes this selection. New repositories start hidden.
const catalog = {
  // Indices match the stable note URLs and thumbnail filenames.
  notes: [
    "CampusBot",
    "Football-Player-Market-Value-Prediction",
    "Footy",
    "Games-predictor",
    "Hotel-Price-Prediction-and-Tourism-Analytics",
    "MO7KUN",
    "MO7KUN.github.io",
    "Smart-Spell-Checker",
    "Soubai-Shop",
    "UniversiBot"
  ],
  async selection() {
    const response = await fetch('/repositories.json', {cache: 'no-store', signal: AbortSignal.timeout(10000)});
    if (!response.ok) throw new Error('Could not load the portfolio selection.');
    return this.parse(await response.json());
  },

  parse(names) {
    if (!Array.isArray(names) || !names.every(name => typeof name === 'string' && /^[a-z0-9_.-]+$/i.test(name) && !/^\.{1,2}$/.test(name))) {
      throw new Error('Invalid repository selection.');
    }
    return new Set(names.map(name => name.toLowerCase()));
  },

  async publicRepositories() {
    const repos = [];
    for (let page = 1; ; page++) {
      const response = await fetch('https://api.github.com/users/MO7KUN/repos?per_page=100&page=' + page, {
        cache: 'no-cache', signal: AbortSignal.timeout(12000)
      });
      if (!response.ok) throw new Error('Could not load public repositories from GitHub.');
      const batch = await response.json();
      if (!Array.isArray(batch)) throw new Error('Invalid repository list.');
      repos.push(...batch.filter(repo => repo.private === false && repo.owner.login.toLowerCase() === 'mo7kun'));
      if (batch.length < 100) return repos;
    }
  }
};
