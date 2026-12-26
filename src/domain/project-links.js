export function safeUrl(value) {
    try {
        const url = new URL(value);
        return url.protocol === 'https:' ? url.href : '';
    }
    catch {
        return '';
    }
}

export function downloadOptions(project) {
    const links = [];
    if (project.cfId && project.url) {
        links.push({ platform: 'CurseForge', url: project.url.replace(/\/$/, '') + '/files/all' });
    }
    if (project.mrSlug) {
        links.push({ platform: 'Modrinth', url: 'https://modrinth.com/mod/' + encodeURIComponent(project.mrSlug) + '/versions' });
    }
    return links;
}

export function documentationUrl(project) {
    return project.documentation ? 'wiki.html?mod=' + encodeURIComponent(project.id) : '';
}
