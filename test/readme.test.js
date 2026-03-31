import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readme } from '../src/index.js';

describe('Basic README', () => {
  it('should generate title', () => {
    const md = readme().name('My Project').build();
    assert.ok(md.startsWith('# My Project'));
  });
  it('should include description', () => {
    const md = readme().name('Test').description('A test project').build();
    assert.ok(md.includes('A test project'));
  });
});

describe('Badges', () => {
  it('should add custom badge', () => {
    const md = readme().name('Test').badge('build', 'url', 'link').build();
    assert.ok(md.includes('[![build]'));
  });
  it('should add npm badge', () => {
    const md = readme().name('Test').npmBadge('my-pkg').build();
    assert.ok(md.includes('npmjs.com'));
  });
  it('should add license badge', () => {
    const md = readme().name('Test').licenseBadge('MIT').build();
    assert.ok(md.includes('MIT'));
  });
});

describe('Sections', () => {
  it('should include installation', () => {
    const md = readme().name('Test').installation('```bash\nnpm install test\n```').build();
    assert.ok(md.includes('## Installation'));
    assert.ok(md.includes('npm install'));
  });
  it('should include usage', () => {
    const md = readme().name('Test').usage('Use it like this').build();
    assert.ok(md.includes('## Usage'));
  });
  it('should include custom sections', () => {
    const md = readme().name('Test').section('Features', '- Fast\n- Lightweight').build();
    assert.ok(md.includes('## Features'));
    assert.ok(md.includes('- Fast'));
  });
});

describe('API', () => {
  it('should generate API docs', () => {
    const md = readme().name('Test')
      .apiMethod('add(a, b)', 'Adds two numbers', [{ name: 'a', description: 'First number' }, { name: 'b', description: 'Second number' }], 'number')
      .build();
    assert.ok(md.includes('## API'));
    assert.ok(md.includes('`add(a, b)`'));
    assert.ok(md.includes('**Parameters:**'));
    assert.ok(md.includes('**Returns:**'));
  });
});

describe('Footer', () => {
  it('should include license', () => {
    const md = readme().name('Test').license('MIT License').build();
    assert.ok(md.includes('## License'));
  });
  it('should include author', () => {
    const md = readme().name('Test').author('Henry').build();
    assert.ok(md.includes('Made by Henry'));
  });
  it('should include contributing', () => {
    const md = readme().name('Test').contributing('PRs welcome!').build();
    assert.ok(md.includes('## Contributing'));
  });
});

describe('Full README', () => {
  it('should generate complete README', () => {
    const md = readme()
      .name('awesome-lib')
      .description('An awesome library for doing awesome things')
      .npmBadge('awesome-lib')
      .licenseBadge('MIT')
      .installation('```bash\nnpm install awesome-lib\n```')
      .usage('```js\nimport { awesome } from "awesome-lib";\n```')
      .apiMethod('awesome()', 'Does something awesome', [], 'Promise<void>')
      .section('Features', '- Zero dependencies\n- TypeScript support\n- 100% test coverage')
      .contributing('PRs welcome!')
      .license('MIT')
      .author('Henry')
      .build();

    assert.ok(md.includes('# awesome-lib'));
    assert.ok(md.includes('## Installation'));
    assert.ok(md.includes('## Usage'));
    assert.ok(md.includes('## API'));
    assert.ok(md.includes('## Features'));
    assert.ok(md.includes('## Contributing'));
    assert.ok(md.includes('## License'));
    assert.ok(md.includes('Made by Henry'));
  });
});
