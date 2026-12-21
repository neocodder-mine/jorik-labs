import React, { lazy, Suspense, useState, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { store } from './state';
import { relicArticles } from '../data/wiki/reliquified-goety';

const Scene = lazy(() => import('./scene.jsx'));
const items = [
    ['absorption_ring', '#ffd580'],
    ['soul_healer', '#7c9fff'],
    ['scalk_mask', '#5beced'],
    ['boots_of_swiftness', '#85caff'],
    ['compulsion_pearl', '#d892ff']
].map(([id,tint]) => ({ id, tint, title: relicArticles.find(r => r.id === id).title }));
const path = item => './assets/relics/' + item.id + '.png';
const root = createRoot(document.getElementById('viewer'));
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

function supportsScene() {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return false;
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
}

class Fallback extends React.Component {
    state = { failed: false };
    static getDerivedStateFromError() { return { failed: true }; }
    render() { return this.state.failed ? this.props.poster : this.props.children; }
}

function Viewer({ ru, paused }) {
    const [index, select] = useState(0);
    const [visible, setVisible] = useState(true);
    const [interactive] = useState(supportsScene);
    const angle = useRef(0);
    const drag = useRef(null);
    const draw = useRef(null);
    const item = items[index];
    const label = ru ? 'Жорик с реликвией' : 'Jorik with a relic';
    const instructions = ru ? 'Вращайте мышью или стрелками. Home возвращает исходную позу.' :
        'Drag or use the arrow keys to rotate. Press Home to reset.';
    const poster = <img className="poster" src={'./assets/jorik/' + item.id + '.png'} alt="" draggable="false"/>;

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
        observer.observe(document.getElementById('viewer'));
        return () => observer.disconnect();
    }, []);

    function rotate(value) {
        angle.current = value;
        draw.current?.();
    }
    function pick(i) {
        rotate(0);
        select((i + items.length) % items.length);
    }
    function keyDown(e) {
        if (e.key === 'ArrowLeft') rotate(angle.current - Math.PI / 12);
        else if (e.key === 'ArrowRight') rotate(angle.current + Math.PI / 12);
        else if (e.key === 'Home') rotate(0);
        else return;
        e.preventDefault();
    }
    return <>
        <div className="stage" role="group" tabIndex={interactive ? 0 : undefined}
            aria-label={interactive ? label + '. ' + instructions : label}
            onKeyDown={keyDown}
            onPointerDown={e => {
                if (!interactive || !e.isPrimary || e.button !== 0) return;
                drag.current = e.clientX;
                e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onLostPointerCapture={() => drag.current = null}
            onPointerMove={e => {
                if (drag.current === null || !e.isPrimary) return;
                rotate(angle.current + (e.clientX - drag.current) * .012);
                drag.current = e.clientX;
            }}>
            {interactive ? <Fallback poster={poster}>
                <Suspense fallback={poster}>
                    <Scene tint={item.tint} draw={draw} src={path(item)} angle={angle}
                        visible={visible} paused={paused} poster={poster}/>
                </Suspense>
            </Fallback> : poster}
        </div>
        <div className="picker">
            <button onClick={() => pick(index-1)} aria-label={ru ? 'Назад' : 'Previous'}>←</button>
            {items.map((r,i) => <button key={r.id} aria-pressed={i===index}
                aria-label={r.title[+ru]} onClick={() => pick(i)}>
                <img alt="" src={path(r)}/>
            </button>)}
            <button onClick={() => pick(index+1)} aria-label={ru ? 'Далее' : 'Next'}>→</button>
        </div>
        <div className="caption" aria-live="polite">
            <a href={'wiki.html?mod=reliquified&article=' + item.id}>{item.title[+ru]} ↗</a>
            <span>/</span> Reliquified Goety
        </div>
    </>;
}
export function showViewer() {
    root.render(<Viewer ru={store.language==='ru'} paused={store.motionOff || reduced.matches}/>);
}
reduced.addEventListener('change', showViewer);
