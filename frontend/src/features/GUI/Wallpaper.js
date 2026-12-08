import {useEffect, useRef} from "react";

// Desktop wallpaper: a generative flow field, drawn once per visit. Thousands of particles follow a
// smooth noise field and leave faint blue trails on black, like a long-exposure photo of light.
// Each page load, and each return to the tab, gets a new seed, so no two visits draw the same picture.

const PALETTE = [
    [30, 58, 138],   // deep navy
    [37, 99, 235],   // trust blue
    [56, 189, 248],  // sky
    [14, 116, 144],  // teal-blue
];
const HIGHLIGHT = [224, 242, 254]; // the rare near-white thread

// Small seeded random generator (mulberry32), so a seed fully describes a picture.
const rng = (seed) => () => {
    seed |= 0;
    seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// A smooth angle field: a few layered sine waves with random phases and frequencies.
const makeField = (rand) => {
    const waves = Array.from({length: 4}, (_, i) => ({
        fx: (0.6 + rand() * 1.6) * (i + 1) * 0.0011,
        fy: (0.6 + rand() * 1.6) * (i + 1) * 0.0011,
        px: rand() * Math.PI * 2,
        py: rand() * Math.PI * 2,
        amp: 1 / (i + 1),
    }));
    const twist = 1.4 + rand() * 1.6;
    return (x, y) => {
        let v = 0;
        for (const w of waves) v += w.amp * Math.sin(x * w.fx + w.px + Math.cos(y * w.fy + w.py) * twist);
        return v * Math.PI;
    };
};

const isTestEnv = () => typeof navigator !== 'undefined' && /jsdom/i.test(navigator.userAgent);

function draw(canvas, seed, animate) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return () => {};
    // At least 1.5x the screen's resolution, so hairline strands stay smooth on ordinary displays too.
    const dpr = Math.min(Math.max(window.devicePixelRatio || 1, 1.5), 2);
    const w = canvas.clientWidth, h = canvas.clientHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const rand = rng(seed);
    const field = makeField(rand);

    // Black base with a faint blue glow off-centre, placed by the seed.
    ctx.fillStyle = '#03050a';
    ctx.fillRect(0, 0, w, h);
    const gx = w * (0.55 + rand() * 0.3), gy = h * (0.2 + rand() * 0.4);
    const glow = ctx.createRadialGradient(gx, gy, 0, gx, gy, Math.max(w, h) * 0.7);
    glow.addColorStop(0, 'rgba(37, 99, 235, 0.16)');
    glow.addColorStop(0.5, 'rgba(30, 58, 138, 0.06)');
    glow.addColorStop(1, 'rgba(3, 5, 10, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    // Particles start more densely near the glow, so the light has a centre of gravity.
    const count = Math.round(Math.min(2600, (w * h) / 650));
    const particles = Array.from({length: count}, () => {
        const near = rand() < 0.55;
        const x = near ? gx + (rand() - 0.5) * w * 0.9 : rand() * w;
        const y = near ? gy + (rand() - 0.5) * h * 0.9 : rand() * h;
        const highlight = rand() < 0.012;
        const [r, g, b] = highlight ? HIGHLIGHT : PALETTE[Math.floor(rand() * PALETTE.length)];
        return {
            x, y, life: 60 + Math.floor(rand() * 160),
            speed: 0.8 + rand() * 1.4,
            width: highlight ? 1.1 : 0.4 + rand() * 0.8,
            color: `rgba(${r}, ${g}, ${b}, ${highlight ? 0.7 : 0.09 + rand() * 0.2})`,
        };
    });

    ctx.globalCompositeOperation = 'lighter';
    // Flat ends and one continuous line per strand per frame: overlapping round ends doubled the
    // brightness at every join and made the strands look beaded.
    ctx.lineCap = 'butt';
    ctx.lineJoin = 'round';
    // Advance every strand by up to `steps`, drawing each strand's new stretch as a single line.
    const advance = (steps) => {
        let alive = 0;
        for (const p of particles) {
            if (p.life <= 0) continue;
            ctx.strokeStyle = p.color;
            ctx.lineWidth = p.width;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            for (let i = 0; i < steps && p.life > 0; i++, p.life--) {
                const a = field(p.x, p.y);
                p.x += Math.cos(a) * p.speed;
                p.y += Math.sin(a) * p.speed;
                ctx.lineTo(p.x, p.y);
            }
            ctx.stroke();
            if (p.life > 0) alive++;
        }
        return alive;
    };

    if (!animate) {
        advance(Infinity); // the whole picture at once, every strand one unbroken line
        return () => {};
    }
    // A few steps per frame, so the trails grow in over a few seconds and then stop.
    let frame;
    const tick = () => {
        if (advance(3)) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
}

const CODE = [
    '// mishal.config.js',
    'export default {',
    '    type: "individual",',
    '    resilient: true,',
    '    faultTolerant: true,',
    '    parameters: 300_000,',
    '    memory: "databases",',
    '    compute: "coffee",',
    '    answers: "retrieved, not hallucinated",',
    '    retries: Infinity,',
    '};',
].join('\n');

const Wallpaper = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas || isTestEnv()) return;
        const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        const newSeed = () => Math.floor(Math.random() * 2 ** 31);
        let seed = newSeed();
        let stop = draw(canvas, seed, !reduced);
        // Coming back to the tab draws a brand-new picture, growing in again.
        const onVisible = () => {
            if (document.visibilityState !== 'visible') return;
            stop();
            seed = newSeed();
            stop = draw(canvas, seed, !reduced);
        };
        // Redraw the same picture (same seed) at the new size, without animating again.
        let timer;
        const onResize = () => {
            clearTimeout(timer);
            timer = setTimeout(() => {
                stop();
                stop = draw(canvas, seed, false);
            }, 200);
        };
        document.addEventListener('visibilitychange', onVisible);
        window.addEventListener('resize', onResize);
        return () => {
            stop();
            clearTimeout(timer);
            document.removeEventListener('visibilitychange', onVisible);
            window.removeEventListener('resize', onResize);
        };
    }, []);

    return (
        <div className='wallpaper' aria-hidden='true'>
            <canvas ref={canvasRef} className='wallpaperCanvas'/>
            <div className='wallpaperShade'/>
            <pre className='wallpaperCode'>{CODE}</pre>
            <div className='wallpaperTagline'>
                <span>front-end &amp; full-stack engineer · system design · technical leadership · amman, jordan</span>
                <span>graphic designer by degree · tech 💻 · ai 🤖 · research 🔬 · gaming 🎮 · art 🎨</span>
            </div>
        </div>
    );
};

export default Wallpaper;
