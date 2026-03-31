// readme.js — README.md generator

export class ReadmeBuilder {
  constructor() {
    this._name = '';
    this._description = '';
    this._badges = [];
    this._sections = [];
    this._installation = '';
    this._usage = '';
    this._api = [];
    this._license = '';
    this._author = '';
    this._contributing = '';
  }

  name(n) { this._name = n; return this; }
  description(d) { this._description = d; return this; }
  author(a) { this._author = a; return this; }

  badge(label, url, link) {
    this._badges.push({ label, url, link });
    return this;
  }

  npmBadge(pkg) { return this.badge(`npm`, `https://img.shields.io/npm/v/${pkg}`, `https://www.npmjs.com/package/${pkg}`); }
  licenseBadge(license) { return this.badge('license', `https://img.shields.io/badge/license-${license}-blue`, ''); }
  buildBadge(repo) { return this.badge('build', `https://github.com/${repo}/actions/workflows/ci.yml/badge.svg`, `https://github.com/${repo}/actions`); }

  installation(text) { this._installation = text; return this; }
  usage(text) { this._usage = text; return this; }
  contributing(text) { this._contributing = text; return this; }
  license(text) { this._license = text; return this; }

  apiMethod(name, description, params = [], returns = '') {
    this._api.push({ name, description, params, returns });
    return this;
  }

  section(title, content) {
    this._sections.push({ title, content });
    return this;
  }

  build() {
    const lines = [];

    // Title
    lines.push(`# ${this._name}`);
    if (this._description) lines.push('', this._description);

    // Badges
    if (this._badges.length > 0) {
      lines.push('');
      lines.push(this._badges.map(b => b.link ? `[![${b.label}](${b.url})](${b.link})` : `![${b.label}](${b.url})`).join(' '));
    }

    // Installation
    if (this._installation) {
      lines.push('', '## Installation', '', this._installation);
    }

    // Usage
    if (this._usage) {
      lines.push('', '## Usage', '', this._usage);
    }

    // API
    if (this._api.length > 0) {
      lines.push('', '## API', '');
      for (const method of this._api) {
        lines.push(`### \`${method.name}\``);
        lines.push('', method.description);
        if (method.params.length > 0) {
          lines.push('', '**Parameters:**', '');
          for (const p of method.params) lines.push(`- \`${p.name}\` — ${p.description}`);
        }
        if (method.returns) lines.push('', `**Returns:** ${method.returns}`);
        lines.push('');
      }
    }

    // Custom sections
    for (const s of this._sections) {
      lines.push('', `## ${s.title}`, '', s.content);
    }

    // Contributing
    if (this._contributing) {
      lines.push('', '## Contributing', '', this._contributing);
    }

    // License
    if (this._license) {
      lines.push('', '## License', '', this._license);
    }

    // Author
    if (this._author) {
      lines.push('', '---', '', `Made by ${this._author}`);
    }

    return lines.join('\n');
  }
}

export function readme() {
  return new ReadmeBuilder();
}
