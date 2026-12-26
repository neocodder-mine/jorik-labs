import { safeUrl } from '../home/format.js';
import { store } from '../home/state.js';
import { renderTeam } from '../home/team.js';
import { projects } from '../data/projects.js';
import { updateModrinthProjects } from './modrinth-projects.js';
import { render, renderFeature } from '../home/catalog.js';
import { renderModal } from '../components/project-modal.js';
const api = async (path) => {
    const r = await fetch('https://api.modrinth.com/' + path, { signal: AbortSignal.timeout(8000) });
    if (!r.ok) {
        throw Error('Modrinth ' + r.status);
    }
    return r.json();
};
async function refreshMR() {
    store.mrComplete = false;
    try {
        const org = await api('v3/organization/mirrors');
        const id = encodeURIComponent(org.id || 'mirrors');
        const [ps, ms] = await Promise.allSettled([api('v3/organization/' + id + '/projects'), Array.isArray(org.members) ? Promise.resolve(org.members) : api('v3/organization/' + id + '/members').catch(() => api('v3/team/' + encodeURIComponent(org.team_id) + '/members'))]);
        if (ms.status === 'fulfilled' && Array.isArray(ms.value) && ms.value.length) {
            const next = ms.value.filter(x => x.user && x.accepted !== false).map(x => ({
                name: x.user.username, role: x.role || 'Member', avatar: safeUrl(x.user.avatar_url), url: 'https://modrinth.com/user/' + encodeURIComponent(x.user.id || x.user.username)
            }));
            if (next.length) {
                store.members = next;
                store.teamLive = true;
                store.teamIndex %= store.members.length;
                renderTeam();
            }
        }
        if (ps.status === 'fulfilled' && Array.isArray(ps.value)) {
            store.mrComplete = updateModrinthProjects(projects, ps.value);
        }
    }
    catch {
    }
    renderFeature();
    render();
    if (store.current) {
        renderModal();
    }
}
export { api, refreshMR };
