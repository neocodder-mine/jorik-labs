import { projectStatus } from '../components/project-status.js';
import { projects } from '../data/projects.js';
import { lastUpdate, popularity, topProject, total } from '../domain/project-metrics.js';
import { art, projectActions, projectLinks, statsMarkup } from '../components/project-card.js';
import { dateLabel, esc, loc, number, t } from './format.js';
import { openProject } from '../components/project-modal.js';
import { grid, search } from './dom.js';
import { store } from './state.js';
function renderFeature() {
    const p = topProject();
    const el = document.getElementById('featureArt');
    if (el.dataset.icon !== p.icon) {
        el.innerHTML = art(p);
        el.dataset.icon = p.icon;
    }
    const details = `<button id="featureDetail">${t('details')} →</button>`;
    document.getElementById('featureCopy').innerHTML = `
        <div class="meta"><span>${esc(p.version)}</span></div>
        <h3>${esc(loc(p.name))}</h3>
        <p>${esc(loc(p.desc))}</p>
        ${statsMarkup(p)}
        ${projectActions(p)}
        ${projectLinks(p, details)}`;
    document.getElementById('featureDetail').onclick = () => openProject(p.id);
}
function render() {
    const q = search.value.trim().toLowerCase();
    const sorters = {
        popular: popularity, recent: (a, b) => lastUpdate(b).localeCompare(lastUpdate(a)) || popularity(a, b), az: (a, b) => loc(a.name).localeCompare(loc(b.name))
    };
    const list = projects.filter(p => [p.id, loc(p.name), ...p.desc, ...p.category, p.version].join(' ').toLowerCase().includes(q)).sort(sorters[store.filter] || popularity);
    document.getElementById('projectCount').textContent = String(list.length).padStart(2, '0') + ' / ' + t('count');
    document.getElementById('filters').innerHTML = ['popular', 'recent', 'az'].map(f => `<button class="filter ${f === store.filter ? 'active' : ''}" data-filter="${f}" aria-pressed="${f === store.filter}">${t(f)}</button>`).join('');
    grid.innerHTML = list.length ? list.map(p => `
        <article class="project glass">
            <div class="project-visual" style="--cardGlow:${p.color}28">${art(p)}</div>
            <div class="project-body">
                <h3><button data-project="${esc(p.id)}" aria-haspopup="dialog" aria-label="${esc(loc(p.name))} · ${t('details')}">
                    ${esc(loc(p.name))}<span aria-hidden="true">›</span>
                </button></h3>
                <small>${esc(p.version)} ${projectStatus(p.id)}</small>
            </div>
            <p>${esc(loc(p.desc))}</p>
            ${projectActions(p)}
        </article>`).join('') : `<div class="empty glass">${t('empty')}</div>`;
    const cfComplete = projects.every(p => !p.cfId || p.downloads != null);
    document.getElementById('totalDownloads').textContent = number(projects.reduce((n, p) => n + total(p), 0)) + (store.mrComplete && cfComplete ? '' : '+');
    document.getElementById('cfTotal').textContent = number(projects.reduce((n, p) => n + (p.downloads || 0), 0)) + (cfComplete ? '' : '+');
    document.getElementById('mrTotal').textContent = number(projects.reduce((n, p) => n + (p.mrDownloads || 0), 0)) + (store.mrComplete ? '' : '+');
    document.getElementById('statsDate').textContent = t(store.statsSource === 'api' ? 'synced' : 'snapshot') + ': ' + dateLabel(store.statsAsOf) + ' · ' + (store.mrComplete ? t('mrLive') : t('mrPartial'));
}
export { renderFeature, render };
