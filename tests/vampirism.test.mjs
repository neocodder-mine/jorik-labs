import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { wikiData } from '../src/data/wiki.js';
import { projects } from '../src/data/projects.js';
import { cap, statValue } from '../src/domain/relic-math.ts';
import { downloadOptions } from '../src/domain/project-links.js';
import { projectStatus } from '../src/components/project-status.js';

const id = 'reliquified-vampirism';
const project = projects.find(p => p.id === id);
const articles = wikiData.articles.filter(a => a.mod === id);

test('Vampirism is released with CurseForge downloads, documentation and source', () => {
    assert.equal(project.status, 'released');
    assert.equal(projectStatus(id), '');
    assert.equal(project.cfId, 1919528);
    assert.deepEqual(downloadOptions(project), [
        { platform: 'CurseForge', url: 'https://www.curseforge.com/minecraft/mc-mods/reliquified-vampirism/files/all' }
    ]);
    assert.ok(project.documentation);
    assert.equal(project.github, 'https://github.com/neocodder-mine/' + wikiData.mods.find(m => m.id === id).repo);
    assert.ok(existsSync('public/' + project.icon));
});

test('all eleven quality rolls affect each starting stat, including shorter cooldowns', () => {
    for (const { progression: p } of articles) {
        const end = cap(p, p.maxRank);
        for (const stat of p.abilities[0].stats) {
            const values = Array.from({ length: 11 }, (_, q) => statValue(stat, 0, q, end));
            assert.equal(new Set(values).size, 11);
            assert.equal(values[0], stat.first);
            assert.equal(values[10], stat.best);
        }
    }
});

test('Vampirism has complete research, progression and loot for both factions', () => {
    const targets = {crimson_signet: [5, 8], vesper_brooch: [8, 18], dawn_sight: [6, 9], garlic_censer: [7, 10, 16]};
    assert.deepEqual(articles.map(a => a.id).sort(), Object.keys(targets).sort());
    for (const article of articles) {
        const p = article.progression;
        const [ability] = p.abilities;
        assert.deepEqual(ability.modifiers.map(m => m.rank), [1, 3, 5]);
        const end = cap(p, p.maxRank);
        assert.equal(end, 35);
        assert.deepEqual(ability.stats.map(s => statValue(s, end, 10, end)), targets[article.id]);
        assert.ok(existsSync('public/' + article.icon));
        assert.ok(existsSync('public/' + article.icon.replace('.png', '.gif')));
        assert.ok(existsSync('public/assets/relics/' + ability.card + '.png'));
        const { coordinates, edges } = ability.research;
        assert.ok(coordinates.every(([x,y]) => x >= 0 && x < 22 && y >= 0 && y < 31));
        assert.deepEqual(new Set(edges.flat()), new Set(coordinates.keys()));
        for (const lang of [0, 1]) {
            assert.ok(p.qualityHint[lang]);
            assert.match(article.sections[0].body[lang], /20%.*250/);
            assert.equal(article.sections[0].body[lang].match(/vampirism:chests\//g).length, 2);
            assert.deepEqual([...ability.description[lang].matchAll(/\{(\d+)\}/g)].map(m => Number(m[1])), [...ability.stats.keys()]);
        }
    }
});
