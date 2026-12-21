import '@fontsource-variable/manrope';
import '../styles/identity.css';

// Optional animated mark, e.g. ./assets/studio.gif
const studioLogo = '';
const backups = {
    reliquified:'reliquified.gif',
    backpacks:'backpacks.png',
    cinematic:'cinematic.png',
};
document.addEventListener('error', event=>{
    const img=event.target;
    if(!(img instanceof HTMLImageElement))return;
    const file=backups[img.dataset.mod];
    if(!img.hasAttribute("data-mod"))return;
    if(!file || img.dataset.retried){img.hidden=true;return;}
    img.dataset.retried='1';
    img.hidden=false;
    img.src='./assets/icons/'+file;
},true);

const navigation = [
    { href: '#home', key: 'home', label: 'Home' },
    { href: '#projects', key: 'projects', label: 'Projects' },
    { href: '#team', key: 'team', label: 'Team' },
    { href: 'wiki.html', key: 'documentation', label: 'Wiki' },
    { href: '#about', key: 'about', label: 'About' },
];

const curseForgeUrl = 'https://www.curseforge.com/members/neocodder/projects';

function navigationLinks() {
    return navigation.map(({ href, key, label }) => `
        <a href="${href}" data-i="${key}">${label}</a>
    `).join('');
}

function headerMarkup() {
    return `
        <header class="nav-shell wrap">
            <nav class="nav glass refract" aria-label="Main navigation">
                <a class="brand" href="#home" aria-label="Jorik Labs">
                    <span class="brand-mark"><img src="./assets/jl.svg" alt="" width="100" height="84"></span>
                    <img class="brand-name" src="./assets/jorik-labs-type.svg" alt="Jorik Labs" width="430" height="67">
                </a>
                <div class="navlinks">${navigationLinks()}</div>
                <div class="navtools">
                    <button class="lang" id="lang" aria-label="Switch language">RU</button>
                    <a class="btn primary small" href="${curseForgeUrl}" target="_blank" rel="noopener">CurseForge <span class="arrow">↗</span></a>
                    <button class="mobile-nav" id="menu" aria-label="Menu" aria-expanded="false">☰</button>
                </div>
            </nav>
            <div class="mobile-links" id="mobileLinks">
                ${navigationLinks()}
                <a href="${curseForgeUrl}" target="_blank" rel="noopener">CurseForge ↗</a>
            </div>
        </header>
    `;
}

function mountHeader() {
    const isWiki = document.body.dataset.page === 'wiki';
    const template = document.createElement('template');
    template.innerHTML = headerMarkup().trim();
    const header = template.content.firstElementChild;

    if(studioLogo){
        const logo=new Image();
        logo.alt='';
        logo.onload=()=>header.querySelector('.brand-mark').replaceChildren(logo);
        logo.src=studioLogo;
    }
    for (const anchor of header.querySelectorAll('a')) {
        const href = anchor.getAttribute('href');
        if (isWiki && href.startsWith('#')) {
            anchor.setAttribute('href', 'index.html' + href);
        }
        const active = isWiki ? href === 'wiki.html' : href === '#home';
        if (active && !anchor.classList.contains('brand')) {
            anchor.classList.add('active');
            anchor.setAttribute('aria-current', 'page');
        }
    }

    document.getElementById('headerMount').replaceWith(header);
}

mountHeader();
