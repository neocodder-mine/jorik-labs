import { test } from 'node:test';
import assert from 'node:assert/strict';
import { projects } from '../src/data/projects.js';
import { wikiData } from '../src/data/wiki.js';
import { documentationUrl, downloadOptions } from '../src/domain/project-links.js';

test('each documented project opens its own wiki catalog', () => {
    for (const project of projects.filter(p => p.documentation)) {
        const url = new URL(documentationUrl(project), 'https://example.org/studio/');
        assert.equal(url.pathname, '/studio/wiki.html');
        assert.equal(url.searchParams.get('mod'), project.id);
        assert.ok(wikiData.mods.some(m => m.id === project.id));
        assert.ok(wikiData.articles.some(a => a.mod === project.id));
    }
});

test('Reliquified Goety links to file lists on both platforms', () => {
    const project = projects.find(p => p.id === 'reliquified');
    assert.deepEqual(downloadOptions(project), [
        {platform:'CurseForge', url:'https://www.curseforge.com/minecraft/mc-mods/reliquified-goety/files/all'},
        {platform:'Modrinth', url:'https://modrinth.com/mod/reliquified-goety/versions'}
    ]);
});

test('single-platform projects only show the available download option', () => {
    const cf = { cfId: 123, url: 'https://www.curseforge.com/minecraft/mc-mods/sample/' };
    const mr = { mrSlug: 'other', url: 'https://modrinth.com/mod/other' };
    assert.deepEqual(downloadOptions(cf), [
        {platform:'CurseForge', url:'https://www.curseforge.com/minecraft/mc-mods/sample/files/all'}
    ]);
    assert.deepEqual(downloadOptions(mr), [
        {platform:'Modrinth', url:'https://modrinth.com/mod/other/versions'}
    ]);
    assert.equal(documentationUrl(mr), '');
    assert.deepEqual(downloadOptions({}), []);
});
