import { test } from 'node:test';
import assert from 'node:assert/strict';
import { wikiData } from '../src/data/wiki.js';
import { projects } from '../src/data/projects.js';
import { downloadOptions } from '../src/domain/project-links.js';
import { updateModrinthProjects } from '../src/services/modrinth-projects.js';

test('only exact platform IDs can refresh curated projects, even after repeated syncs', () => {
    const catalog = structuredClone(projects);
    const records = catalog.filter(p => p.mrId).map(p => ({
        id: p.mrId, slug: p.mrSlug, downloads: 123, status: 'approved',
        name: 'External name', description: '![image](url)', updated: '2026-12-25T01:00:00Z'
    }));
    assert.equal(new Set(records.map(r => r.id)).size, records.length);
    records.push(
        { id: 'rih0gzjz', slug: 'reliquified-christmas', title: 'Reliquified Christmas', downloads: 999, status: 'approved' },
        { id: 'bogus', slug: 'unknown', title: 'A Just a Backpack', downloads: 999, status: 'approved' },
        { id: 'new', slug: 'other', downloads: 999, status: 'approved' }
    );
    for (let i = 0; i < 2; i++) assert.equal(updateModrinthProjects(catalog, records), true);
    assert.deepEqual(catalog, projects.map(p => p.mrId ? { ...p, mrDownloads: 123, mrUpdated: '2026-12-25' } : p));
});

test('missing, hidden or malformed records keep local data and flag incomplete totals', () => {
    const catalog = structuredClone(projects);
    assert.equal(updateModrinthProjects(catalog, [
        { id: '406HdE7Y', status: 'draft', downloads: 1 },
        { id: 'ANcvRvcn', status: 'approved', downloads: -1 }
    ]), false);
    assert.deepEqual(catalog, projects);
});

test('Christmas has both download options and keeps its GIF when the slug changes', () => {
    const p = structuredClone(projects.find(p => p.id === 'reliquified-christmas'));
    assert.deepEqual(downloadOptions(p).map(x => x.platform), ['CurseForge', 'Modrinth']);
    assert.equal(updateModrinthProjects([p], [{
        id: 'rIH0GzJz', status: 'approved', slug: 'new-slug', downloads: 0, icon_url: 'https://example.org/still.png'
    }]), true);
    assert.match(p.icon, /\.gif$/);
    assert.equal(downloadOptions(p)[1].url, 'https://modrinth.com/mod/new-slug/versions');
});

test('Frame Fix links both platforms and shares the animated project logo with the wiki', () => {
    const p = structuredClone(projects.find(p => p.id === 'relics-frame-fix'));
    assert.deepEqual(downloadOptions(p), [
        { platform: 'CurseForge', url: 'https://www.curseforge.com/minecraft/mc-mods/relics-frame-fix/files/all' },
        { platform: 'Modrinth', url: 'https://modrinth.com/mod/relics-frame-fix/versions' }
    ]);
    const icon = 'https://example.org/icon.gif';
    assert.equal(updateModrinthProjects([p], [{ id: 'ANcvRvcn', icon_url: icon, downloads: 89, status: 'approved' }]), true);
    assert.equal(p.icon, 'assets/icons/relics-frame-fix.gif');
    assert.equal(wikiData.mods.find(m => m.id === p.id).icon, p.icon);
});
