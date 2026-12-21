import { downloadOptions } from '../domain/project-links.js';
import '../styles/downloads.css';

const icon = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/></svg>';

export function downloadButtons(project, esc, label) {
    return downloadOptions(project).map(({ platform, url }) => `
        <a class="mod-action ${platform.toLowerCase()}" href="${esc(url)}" target="_blank" rel="noopener noreferrer"
           aria-label="${esc(label)} · ${platform} · ${esc(project.name)}">${icon}${platform}</a>`).join('');
}
