import { documentationUrl } from '../domain/project-links.js';
import { downloadButtons } from './downloads.js';
import { dateLabel, esc, loc, number, t } from '../home/format.js';
import { lastUpdate, total } from '../domain/project-metrics.js';
function art(p) {
    return `<div class="official-art"><div class="icon-halo" style="--icon-glow:${p.color}"></div><div class="mod-icon"><span aria-hidden="true">${esc(p.initials)}</span><img data-mod="${esc(p.id)}" src="${esc(p.icon)}" alt="${esc(loc(p.name))}"></div><span class="art-label">ORIGINAL / ARTWORK</span></div>`;
}
const dlIcon = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/></svg>';
const calIcon = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18"/></svg>';
function statsMarkup(p) {
    const cfDownloads = p.cfId ? p.downloads : null;
    const hasDownloads = cfDownloads != null || (p.mrSlug && p.mrDownloads != null);
    const isPartial = (p.cfId && cfDownloads == null) || (p.mrSlug && p.mrDownloads == null);
    const downloads = hasDownloads ? number(total(p)) + (isPartial ? '+' : '') : '—';
    return `<div class="mod-stats"><div class="stat-pill">${dlIcon}<div><strong>${downloads}</strong><small>${t('downloads')}</small></div></div><div class="stat-pill">${calIcon}<div><strong><time datetime="${esc(lastUpdate(p))}">${dateLabel(lastUpdate(p))}</time></strong><small>${t('updated')}</small></div></div></div><div class="platform-mini">${p.cfId ? `<span>CurseForge ${cfDownloads == null ? '—' : number(cfDownloads)}</span>` : ''}${p.mrSlug ? `<span>Modrinth ${p.mrDownloads == null ? '—' : number(p.mrDownloads)}</span>` : ''}</div>`;
}

const book = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15"/></svg>';

function projectActions(p) {
    const wiki = documentationUrl(p);
    const buttons = downloadButtons(p, esc, t('download'));
    return `<div class="mod-actions">
        ${buttons || (p.github ? `<a class="mod-action" href="${esc(p.github)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>` : '')}
        ${wiki ? `<a class="mod-action mod-docs" href="${wiki}" aria-label="${t('documentation')} · ${esc(loc(p.name))}">${book}${t('documentation')}</a>` : ''}
    </div>`;
}

function projectLinks(p, extra = '') {
    const links = [[p.status !== 'in-progress' && p.github, 'GitHub'], [p.discord, p.discordStudio ? t('studioDiscord') : 'Discord']]
        .filter(([url]) => url)
        .map(([url, label]) => `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`).join('');
    return links || extra ? `<div class="mod-extras">${links}${extra}</div>` : '';
}
export { art, dlIcon, calIcon, statsMarkup, projectActions, projectLinks };
