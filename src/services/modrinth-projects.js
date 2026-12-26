import { safeUrl } from '../domain/project-links.js';

export function updateModrinthProjects(catalog, records) {
    const byId = new Map(records.filter(x => x && ['approved', 'listed'].includes(x.status))
        .map(x => [x.id, x]));
    let complete = true;
    for (const project of catalog) {
        if (!project.mrId) continue;
        const record = byId.get(project.mrId);
        if (!record || !Number.isSafeInteger(record.downloads) || record.downloads < 0) {
            complete = false;
            continue;
        }
        project.mrDownloads = record.downloads;
        if (typeof record.slug === 'string' && /^[a-zA-Z0-9_-]+$/.test(record.slug)) {
            project.mrSlug = record.slug;
        }
        const date = record.updated || record.date_modified;
        if (typeof date === 'string' && Number.isFinite(Date.parse(date))) {
            project.mrUpdated = date.slice(0, 10);
        }
        const icon = safeUrl(record.icon_url);
        if (icon && !/\.gif(?:[?#]|$)/i.test(project.icon)) {
            project.icon = icon;
        }
        const links = record.link_urls || {};
        const source = safeUrl(record.source_url || links.source?.url || links.source);
        const discord = safeUrl(record.discord_url || links.discord?.url || links.discord);
        if (source && !project.github) project.github = source;
        if (discord && !project.discord) project.discord = discord;
    }
    return complete;
}
