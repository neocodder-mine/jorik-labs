import '../components/header.js';
import { store } from './state.js';
import { t } from './format.js';
import { grid, overlay, search } from './dom.js';
import { render, renderFeature } from './catalog.js';
import { closeProject, openProject, renderModal } from '../components/project-modal.js';
import { bindTeam, renderTeam } from './team.js';

import { showViewer } from './viewer.jsx';
import { refreshStats } from '../services/statistics.js';

function applyLanguage() {
    document.documentElement.lang = store.language;
    document.querySelectorAll('[data-i]').forEach(el => el.textContent = t(el.dataset.i));
    document.getElementById('lang').textContent = store.language === 'en' ? 'RU' : 'EN';
    document.getElementById('close').setAttribute('aria-label', store.language === 'ru' ? 'Закрыть' : 'Close');
    search.placeholder = t('search') + '…';
    document.getElementById('motion').textContent = t(store.motionOff ? 'motionOff' : 'motion');
    renderFeature();
    showViewer();
    render();
    if (store.current) {
        renderModal();
    }
    renderTeam();
}
function applyMotion() {
    document.body.classList.toggle('motion-off', store.motionOff);
    document.getElementById('motion').setAttribute('aria-pressed', String(store.motionOff));
    document.getElementById('motion').textContent = t(store.motionOff ? 'motionOff' : 'motion');
}
document.getElementById('filters').addEventListener('click', e => {
    const b = e.target.closest('[data-filter]');
    if (!b) {
        return;
    }
    store.filter = b.dataset.filter;
    render();
    document.querySelector(`[data-filter="${store.filter}"]`)?.focus();
});
grid.addEventListener('click', e => {
    const b = e.target.closest('[data-project]');
    if (b) {
        openProject(b.dataset.project);
    }
});
search.addEventListener('input', render);
document.getElementById('close').onclick = closeProject;
overlay.addEventListener('click', e => {
    if (e.target === overlay) {
        closeProject();
    }
});
document.addEventListener('keydown', e => {
    if (!store.current) {
        return;
    }
    if (e.key === 'Escape') {
        closeProject();
    }
    if (e.key === 'Tab') {
        const a = [...overlay.querySelectorAll('button,a[href]')];
        if (e.shiftKey && document.activeElement === a[0]) {
            e.preventDefault();
            a.at(-1).focus();
        }
        else if (!e.shiftKey && document.activeElement === a.at(-1)) {
            e.preventDefault();
            a[0].focus();
        }
    }
});
document.getElementById('lang').onclick = () => {
    store.language = store.language === 'en' ? 'ru' : 'en';
    try {
        localStorage.setItem('mirror-language', store.language);
    }
    catch {
    }
    applyLanguage();
};
document.getElementById('motion').onclick = () => {
    store.motionOff = !store.motionOff;
    try {
        localStorage.setItem('mirror-motion', store.motionOff ? 'off' : 'on');
    }
    catch {
    }
    applyMotion();
    showViewer();
};
const menu = document.getElementById('menu'), mobileLinks = document.getElementById('mobileLinks');
menu.onclick = () => {
    const open = mobileLinks.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
};
mobileLinks.addEventListener('click', () => {
    mobileLinks.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
});
const sectionLinks = [...document.querySelectorAll('.navlinks a[href^="#"], .mobile-links a[href^="#"]')];
const sections = ['projects', 'team', 'about'].map(id => document.getElementById(id));
let activeSection;
function updateNavigation() {
    const marker = document.querySelector('.nav-shell').offsetHeight + 48;
    const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    const current = atEnd ? 'about' : sections.findLast(section => section.getBoundingClientRect().top <= marker)?.id || 'home';
    if (activeSection === current) return;
    activeSection = current;
    for (const link of sectionLinks) {
        const active = link.hash === '#' + current;
        link.classList.toggle('active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
    }
}
window.addEventListener('scroll', updateNavigation, { passive: true });
window.addEventListener('resize', updateNavigation);
new ResizeObserver(updateNavigation).observe(grid);
bindTeam();
applyLanguage();
applyMotion();
document.getElementById('refreshStats').addEventListener('click', refreshStats);
refreshStats();
setInterval(() => {
    if (!document.hidden) {
        refreshStats();
    }
}, 300000);
