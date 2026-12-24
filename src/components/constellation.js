import { enabled, relic } from '../wiki/state.js';
const sprite = {};
const abilityBackgrounds = new Map();
let animId = 0, visibleCanvases = [], loaded = false;
const { coordinates, edges } = relic?.research ?? {
    coordinates: [[10, 2], [10, 28], [10, 18], [2, 18], [19, 18]],
    edges: [[0, 2], [2, 3], [2, 4], [2, 1]]
};
const getImg = name => new Promise((res, rej) => {
    let im = new Image();
    im.onload = () => res(im);
    im.onerror = rej;
    im.src = 'assets/relics/' + name + '.png';
});
async function loadConstellation() {
    if (!relic) {
        return;
    }
    try {
        const [bg, star, line] = await Promise.all(['missing', 'star', 'line'].map(getImg));
        Object.assign(sprite, { bg, star, line });
    } catch {
        return;
    }

    await Promise.all(relic.abilities.map(async ({ card }) => {
        if (card) {
            const image = await getImg(card).catch(() => sprite.bg);
            abilityBackgrounds.set(card, image);
        }
    }));
    loaded = true;
    startAnimation();
}
function paint(canvas, t) {
    if (!loaded) {
        return;
    }
    const index = Number(canvas.closest('[data-ability-card]').dataset.abilityCard);
    const ability = relic.abilities[index];
    const research = ability.research ?? { coordinates, edges };
    const background = abilityBackgrounds.get(ability.card) ?? sprite.bg;
    const starSize = ability.research ? 24 : 42;
    let c = canvas.getContext('2d'), scale = 8;
    let frame = Math.floor(t / 100);
    c.clearRect(0, 0, 176, 248);
    c.imageSmoothingEnabled = false;
    c.drawImage(background, 0, 0, 176, 248);
    for (let [a, b] of research.edges) {
        let [x, y] = research.coordinates[a].map(v => v * scale), [xx, yy] = research.coordinates[b].map(v => v * scale), len = Math.hypot(xx - x, yy - y);
        c.save();
        c.translate(x, y);
        c.rotate(Math.atan2(yy - y, xx - x));
        c.beginPath();
        c.rect(0, -4, len, 8);
        c.clip();
        for (let u = 0; u < len; u += 12)
            c.drawImage(sprite.line, 0, (frame % 6) * 4, 6, 4, u, -4, 12, 8);
        c.restore();
    }
    for (let i = 0; i < research.coordinates.length; i++) {
        const [x, y] = research.coordinates[i].map(v => v * scale);
        c.save();
        c.translate(x, y);
        const size = starSize * (1 + Math.sin(t / 450 + i) * .06);
        if (enabled()) {
            c.rotate((i % 2 ? -1 : 1) * t / 1800);
        }
        c.shadowColor = '#ed34ff';
        c.shadowBlur = 7;
        c.drawImage(sprite.star, 0, (frame % 8) * 17, 17, 17, -size / 2, -size / 2, size, size);
        c.restore();
    }
}
function startAnimation() {
    cancelAnimationFrame(animId);
    const canvases = [...document.querySelectorAll('.constellation-canvas')];
    visibleCanvases = canvases;
    if (!loaded || !canvases.length) {
        return;
    }
    let last = -1;
    const loop = t => {
        if (!document.hidden && Math.floor(t / 50) !== last) {
            last = Math.floor(t / 50);
            for (const cv of visibleCanvases) {
                const r = cv.getBoundingClientRect();
                if (r.bottom >= 0 && r.top <= innerHeight) {
                    paint(cv, t);
                }
            }
        }
        if (enabled()) {
            animId = requestAnimationFrame(loop);
        }
    };
    canvases.forEach(cv => paint(cv, 0));
    if (enabled()) {
        animId = requestAnimationFrame(loop);
    }
}
export { sprite, animId, visibleCanvases, loaded, coordinates, edges, getImg, paint, startAnimation, loadConstellation };
