import { createPortal, flushSync } from 'react-dom';
import React, { Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { BrowserRouter, Routes, Route, Link, NavLink, useLocation, useNavigate, useParams } from 'react-router-dom';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, Center } from '@react-three/drei';
import * as THREE from 'three';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ArrowRight, ArrowDown, Menu, X, Plus, Minus, MoveUpRight, MousePointer2, ChevronLeft, Copy, Check, Instagram, Dribbble } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const work = [
  { id: '01', slug: 'orbit-culture', title: 'ORBIT CULTURE', type: 'IDENTITY / DIGITAL', year: '2026', theme: 'orange', image: '/images/01_orbit-culture.jpg', imageName: '01_orbit-culture.jpg', note: 'A visual identity and digital home for the next wave of culture.', summary: 'A striking conceptual identity for a new cultural platform. One energetic visual rule, expressed in every size and format.', scope: 'Creative direction, identity, digital experience' },
  { id: '02', slug: 'formation', title: 'FORMATION', type: 'WEB / PLATFORM', year: '2026', theme: 'lime', image: '/images/02_formation.jpg', imageName: '02_formation.jpg', note: 'An intuitive digital platform built for clarity, speed and a premium user experience.', summary: 'A concept interface for an ambitious design technology product, where structure and surprise work together.', scope: 'UX, interaction design, development' },
  { id: '03', slug: 'echo-objects', title: 'ECHO OBJECTS', type: 'BRANDING / CAMPAIGN', year: '2026', theme: 'purple', image: '/images/03_echo-objects.jpg', imageName: '03_echo-objects.jpg', note: 'A flexible brand identity system built for expressive campaigns.', summary: 'A conceptual product world that takes typography, movement and shape into one memorable identity system.', scope: 'Strategy, visual identity, campaign' },
  { id: '04', slug: 'horizon-audio', title: 'HORIZON AUDIO', type: 'WEB / MOTION', year: '2026', theme: 'blue', image: '/images/04_horizon-audio.jpg', imageName: '04_horizon-audio.jpg', note: 'An immersive website with motion-led product storytelling.', summary: 'A bold music-led landing concept with oversized photography, sharp information design and considered motion.', scope: 'Web design, motion, art direction' }
];

const services = [
  { n: '01', name: 'MOTION & 3D', small: 'MOVEMENT WITH MEANING', copy: 'Motion-led storytelling, 3D scenes and interactive visuals that give digital work more presence.', tags: ['3D experiences', 'Motion systems', 'Interactive scenes'] },
  { n: '02', name: 'WEB DEVELOPMENT', small: 'BUILT TO PERFORM', copy: 'Fast, responsive websites where design polish and front-end performance move together.', tags: ['Web development', 'Responsive build', 'UI / UX'] },
  { n: '03', name: 'CAMPAIGN WORLDS', small: 'IDEAS WITH PRESENCE', copy: 'Launch moments and visual systems designed to travel across platforms without losing impact.', tags: ['Creative direction', 'Campaign systems', 'Content rollout'] },
  { n: '04', name: 'BRAND STRATEGY', small: 'CLARITY BEFORE EVERYTHING', copy: 'Define what makes you different and give every design decision a purpose.', tags: ['Positioning', 'Naming direction', 'Identity systems'] }
];
const chapters = [
  { eyebrow: 'CHAPTER 01 / STRATEGY', line: 'WE QUESTION', accent: 'THE OBVIOUS.', side: 'left', description: 'A better answer starts with a braver question.' },
  { eyebrow: 'CHAPTER 02 / IDENTITY', line: 'WE SHAPE', accent: 'THE UNSEEN.', side: 'right', description: 'From an idea to a brand with its own gravity.' },
  { eyebrow: 'CHAPTER 03 / DIGITAL', line: 'WE MAKE', accent: 'IT MATTER.', side: 'left', description: 'Every experience deserves to be effortless and memorable.' },
  { eyebrow: 'CHAPTER 04 / MOTION', line: 'WE GIVE', accent: 'IT ENERGY.', side: 'right', description: 'Movement with purpose. Details with personality.' },
  { eyebrow: 'CHAPTER 05 / IMPACT', line: 'WE BRING', accent: 'IT TO LIGHT.', side: 'left', description: 'The result is work people genuinely want to explore.' }
];

const articles = [
  { slug: 'design-in-the-light', title: 'DESIGN IN THE LIGHT.', meta: 'PERSPECTIVE / 4 MIN', image: '/images/05_design-in-the-light.jpg', imageName: '05_design-in-the-light.jpg', label: 'THINK.', body: 'Digital storytelling is about directing attention. Effective websites do not need to shout all the time. They need the right reveal, at the right moment, with the right feeling.' },
  { slug: 'less-noise-more-intent', title: 'LESS NOISE. MORE INTENT.', meta: 'STUDIO / 3 MIN', image: '/images/06_less-noise-more-intent.jpg', imageName: '06_less-noise-more-intent.jpg', label: 'FEEL.', body: 'Premium digital experiences start with clarity. We remove the unnecessary until every line, space, type size and interaction has a role.' },
  { slug: 'motion-means-something', title: 'MOTION MEANS SOMETHING.', meta: 'THINKING / 5 MIN', image: '/images/07_motion-means-something.jpg', imageName: '07_motion-means-something.jpg', label: 'MOVE.', body: 'The best interface motion makes a relationship clear. It leads people naturally from one moment to the next and never gets in the way of the story.' }
];
const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const smooth = t => { t = clamp(t); return t * t * (3 - 2 * t) };
const lerp = (a, b, t) => a + (b - a) * t;
function at(p, a, b) { return smooth((p - a) / (b - a)) }
function useMotion(path) {
  useEffect(() => {
    if (reduced()) return;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: .94 });
    let frame = 0;
    const tick = t => { lenis.raf(t); frame = requestAnimationFrame(tick) };
    frame = requestAnimationFrame(tick); lenis.on('scroll', ScrollTrigger.update);
    const ctx = gsap.context(() => {
      // Never animate the incoming page's above-the-fold content.
      // The shutter is the sole route-entry animation.
      const revealSelectors = '[data-in],.project-card .project-art,.project-card .project-under,.service-row,.journal-card,.process-grid>div,.agency-grid>p,.case-body .case-columns>*,.contact form>label,.contact .form-pair,.contact .form-submit,.statement-bottom>*';
      const already = new Set();
      document.querySelectorAll(revealSelectors).forEach(el => {
        if (already.has(el) || el.closest('.journey')) return;
        already.add(el);
        const offset = el.getBoundingClientRect().top;
        // The current viewport never fades/slides in on navigation.
        if (offset < window.innerHeight * 1.03) return;
        gsap.fromTo(el, { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: .7, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 91%', once: true } });
      });
      document.querySelectorAll('[data-word-reveal]').forEach(el => gsap.fromTo(el, { backgroundSize: '0% 100%' }, { backgroundSize: '100% 100%', ease: 'none', scrollTrigger: { trigger: el, start: 'top 90%', end: 'bottom 40%', scrub: true } }));
    });
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('resize', refresh); requestAnimationFrame(refresh);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('resize', refresh); ctx.revert(); lenis.destroy() };
  }, [path])
}
function ScrollTop() { const { pathname } = useLocation(); useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); ScrollTrigger.refresh() }, [pathname]); return null }
function Logo() { return <Link to="/" className="logo" aria-label="REFORM home"><span className="logo-symbol" aria-hidden="true"><span className="logo-ray" /><span className="logo-ray logo-ray-b" /><span className="logo-dot" /></span><span className="logo-word">REFORM<sup>®</sup></span></Link> }
function Header() { const [menu, setMenu] = useState(false); const { pathname } = useLocation(); useEffect(() => setMenu(false), [pathname]); return <><header className="nav"><Logo /><nav className="nav-links" aria-label="Main navigation">{[['Home', '/'], ['Work', '/work'], ['Studio', '/agency'], ['Services', '/expertise'], ['Journal', '/journal']].map(([name, url]) => <NavLink key={url} to={url}>{name}</NavLink>)}</nav><Link className="nav-cta" to="/contact"><span>LET'S TALK</span><span className="nav-cta-icon"><ArrowUpRight size={15} /></span></Link><button className="nav-toggle" aria-label="Toggle menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button></header><div className={'mobile-nav ' + (menu ? 'open' : '')}>{[['Home', '/'], ['Work', '/work'], ['Studio', '/agency'], ['Services', '/expertise'], ['Journal', '/journal'], ['Contact', '/contact']].map(([name, url], i) => <Link key={url} onClick={() => setMenu(false)} to={url}><small>0{i + 1}</small>{name}<ArrowUpRight /></Link>)}</div></> }
function OutlineButton({ to, children, dark = false }) { return <Link to={to} className={'pill ' + (dark ? 'pill-light' : 'pill-dark')}><span>{children}</span><span className="pill-icon"><ArrowUpRight size={17} /></span></Link> }
function SectionLabel({ index, title, dark = false }) { return <div className={'section-label ' + (dark ? 'section-label-dark' : '')}><span>{index} / {title}</span><span>REFORM® — INDEPENDENT CREATIVE COMPANY</span></div> }
function MaskAsset({ progress, mouse, phase, onLoaded }) {
  const { scene } = useGLTF('/models/joy-mask.glb'); const cloned = useMemo(() => scene.clone(true), [scene]); const rig = useRef(); const key = useRef(); const rim = useRef(); const fill = useRef(); const cueLeft = useRef(); const cueRight = useRef(); const values = useRef({ x: 1.15, y: -.12, z: 0, s: 1.0, r: 0.2, rx: 0 }); useEffect(() => { onLoaded?.() }, [onLoaded]);
  useFrame(({ camera, clock, size }, dt) => {
    const p = progress.current;
    const narrow = size.width <= 760;
    const mobilePortrait = narrow && size.height > size.width * 0.95;
    const tablet = size.width > 760 && size.width <= 1100;
    const tabletPortrait = tablet && size.height > size.width * 1.12;
    const portraitStory = mobilePortrait || tabletPortrait;
    const targetFov = mobilePortrait ? (size.width < 390 ? 44 : 41) : (tabletPortrait ? 39 : tablet ? 37 : 32);
    if (Math.abs(camera.fov - targetFov) > .1) { camera.fov = targetFov; camera.updateProjectionMatrix(); }
    const pose = { x: 0, y: portraitStory ? .08 : -.12, z: 0, s: mobilePortrait ? 1.00 : tabletPortrait ? 1.08 : 1.22, r: 0, rx: 0 };
    const move1 = at(p, .10, .25); pose.x = lerp(pose.x, portraitStory ? -.04 : -1.93, move1); pose.s = lerp(pose.s, mobilePortrait ? .89 : tabletPortrait ? .97 : 1.25, move1); pose.r = lerp(pose.r, -.34, move1); pose.y = lerp(pose.y, portraitStory ? .83 : -.09, move1);
    const move2 = at(p, .26, .36); pose.x = lerp(pose.x, 0, move2); pose.s = lerp(pose.s, mobilePortrait ? 1.00 : tabletPortrait ? 1.06 : 1.65, move2); pose.r = lerp(pose.r, 0, move2); pose.y = lerp(pose.y, portraitStory ? .85 : -.18, move2);
    const eye = at(p, .82, .998);
    pose.s = lerp(pose.s, portraitStory ? 2.18 : 2.44, eye); pose.r = lerp(pose.r, .03, eye); pose.x = lerp(pose.x, 0, eye); pose.y = lerp(pose.y, -.18, eye);
    // Mouse interaction belongs only to the hero. Use viewport-relative coordinates
    // so the mask responds to the full hero area, including the lower part.
    const hero = 1 - at(p, .105, .145);
    const lerpFactor = 1 - Math.pow(.00001, dt);
    const followSpeed = mouse.current.active ? 7.2 : 2.1;
    const mouseEase = 1 - Math.exp(-followSpeed * dt);
    mouse.current.x = lerp(mouse.current.x, mouse.current.tx, mouseEase);
    mouse.current.y = lerp(mouse.current.y, mouse.current.ty, mouseEase);
    const mouseX = mouse.current.x * hero;
    const mouseY = mouse.current.y * hero;
    if (rig.current) {
      const v = values.current;
      for (const k of ['x', 'y', 'z', 's', 'r', 'rx']) v[k] = lerp(v[k], pose[k], lerpFactor);
      rig.current.position.set(
        v.x + mouseX * .26,
        v.y + mouseY * .24 + Math.sin(clock.elapsedTime * .38) * .018,
        v.z
      );
      rig.current.scale.setScalar(v.s);
      rig.current.rotation.set(
        v.rx - mouseY * .26,
        v.r + mouseX * .48,
        Math.sin(clock.elapsedTime * .25) * .012
      );
    }
    const eyeDepth = at(p, .84, .998);
    camera.position.x = lerp(camera.position.x, 0.82 * eyeDepth, .08);
    camera.position.y = lerp(camera.position.y, 0.28 * eyeDepth, .08);
    camera.position.z = lerp(camera.position.z, lerp(7.2, .16, eyeDepth), .075);
    camera.lookAt(0.82 * eyeDepth, 0.28 * eyeDepth, 0);
    const black = at(p, .28, .36) * (1 - at(p, .992, 1));
    const whiteStage = 1 - at(p, .27, .35);
    const chapterIndex = phase >= 3 && phase <= 7 ? phase - 3 : -1;
    const chapterSide = chapterIndex >= 0 ? chapters[chapterIndex]?.side : null;
    if (key.current) {
      const lightEase = 1 - Math.exp(-3.0 * dt);
      key.current.position.x = lerp(key.current.position.x, mouseX * 3.6, lightEase);
      key.current.position.y = lerp(key.current.position.y, 1.05 + mouseY * 2.6, lightEase);
      key.current.intensity = lerp(key.current.intensity, lerp(42, 7, black), .06);
    }
    if (fill.current) {
      fill.current.intensity = lerp(fill.current.intensity, lerp(17, 3, black) * whiteStage, .06);
      fill.current.position.x = lerp(fill.current.position.x, 1.85 + mouseX * 1.25, .05);
      fill.current.position.y = lerp(fill.current.position.y, -.35 + mouseY * 1.1, .05);
    }
    if (rim.current) {
      rim.current.intensity = lerp(rim.current.intensity, lerp(29, 7, black) * lerp(1.1, .85, whiteStage), .06);
    }
    if (cueLeft.current) {
      cueLeft.current.intensity = lerp(cueLeft.current.intensity, chapterSide === 'left' ? 10 : 0, .09);
    }
    if (cueRight.current) {
      cueRight.current.intensity = lerp(cueRight.current.intensity, chapterSide === 'right' ? 10 : 0, .09);
    }
  });
  return <><ambientLight intensity={.74} /><hemisphereLight args={['#f0ffcd', '#242424', .6]} /><spotLight ref={key} position={[0.4, 2.1, 4.9]} angle={.58} penumbra={1} color="#fbffe8" distance={18} intensity={42} /><pointLight ref={fill} color="#fff8cf" intensity={17} position={[1.85, -.35, 3.9]} /><pointLight ref={rim} color="#bcff00" intensity={29} position={[-3.5, -1.5, 2]} /><pointLight ref={cueLeft} color="#d9ff72" intensity={0} position={[-4.2, .35, 2.9]} /><pointLight ref={cueRight} color="#d9ff72" intensity={0} position={[4.2, .35, 2.9]} /><directionalLight color="#ffffff" position={[-3, 4, -3]} intensity={1.3} /><Suspense fallback={null}><group ref={rig}><Center><primitive object={cloned} /></Center></group></Suspense></>
}
useGLTF.preload('/models/joy-mask.glb');
function MaskCanvas({ progress, mouse, phase }) { const [loaded, setLoaded] = useState(false); return <div className="mask-canvas" aria-hidden="true"><img className={"model-poster " + (loaded ? "poster-hidden" : "")} src="/mask-preview.webp" alt="" /><Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 7.2], fov: typeof window !== 'undefined' && window.innerWidth <= 430 ? 44 : typeof window !== 'undefined' && window.innerWidth <= 760 ? 39 : 32, near: .02, far: 100 }} gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}><Suspense fallback={null}><MaskAsset progress={progress} mouse={mouse} phase={phase} onLoaded={() => setLoaded(true)} /></Suspense></Canvas></div> }
function Journey() {
  const root = useRef(null); const progress = useRef(0); const mouse = useRef({ x: 0, y: 0, tx: 0, ty: 0, active: 0, blend: 0 }); const [phase, setPhase] = useState(0); const [flash, setFlash] = useState(false); const lastPhase = useRef(-1); useEffect(() => { const el = root.current; if (!el) return; const update = () => { const box = el.getBoundingClientRect(); const max = el.offsetHeight - innerHeight; const p = clamp(-box.top / Math.max(max, 1)); progress.current = p; el.style.setProperty('--black', String(at(p, .27, .35) * (1 - at(p, .992, 1)))); el.style.setProperty('--eye', String(at(p, .987, .999))); el.style.setProperty('--progress-height', `${p * 100}%`); el.style.setProperty('--hero-shift', `${-at(p, .06, .24) * 120}vh`); el.style.setProperty('--hero-opacity', '1'); el.style.setProperty('--idea-opacity', String(at(p, .185, .225))); if (p > .145) { mouse.current.active = 0; mouse.current.tx = 0; mouse.current.ty = 0; } const ch = p < .14 ? 0 : p < .29 ? 1 : p < .34 ? 2 : p < .44 ? 3 : p < .54 ? 4 : p < .64 ? 5 : p < .74 ? 6 : p < .83 ? 7 : 8; if (ch !== lastPhase.current) { lastPhase.current = ch; setPhase(ch) } }; const st = ScrollTrigger.create({ trigger: el, start: 'top top', end: 'bottom bottom', onUpdate: update, onRefresh: update }); update(); return () => st.kill() }, []);
  const trackMouse = e => { if (progress.current > .145) { mouse.current.active = 0; mouse.current.tx = 0; mouse.current.ty = 0; return; } const sticky = root.current?.querySelector('.journey-sticky'); const box = sticky?.getBoundingClientRect() || { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight }; mouse.current.tx = clamp((e.clientX - box.left) / box.width) * 2 - 1; mouse.current.ty = -(clamp((e.clientY - box.top) / box.height) * 2 - 1); mouse.current.active = 1 };
  const leave = () => { mouse.current.active = 0; mouse.current.tx = 0; mouse.current.ty = 0 };
  return <div ref={root} className="journey" onPointerMove={trackMouse} onPointerLeave={leave}><div className="journey-sticky"><div className="journey-base" /><div className="journey-black" /><div className="journey-guides" /><MaskCanvas progress={progress} mouse={mouse} phase={phase} />
    <section className={'journey-hero journey-scene ' + (phase <= 1 ? 'scene-visible' : '')}><span className="journey-kicker">INDEPENDENT CREATIVE AGENCY / EST. 2026</span><div className="hero-word hero-word-top"><span className="hero-word-inner">THINK WIDER.</span></div><div className="hero-word hero-word-bottom"><span className="hero-word-inner">STAY DISTINCT.</span></div><div className="hero-bottom"><p>DESIGN THAT MOVES PEOPLE.</p><span>SCROLL TO EXPLORE <ArrowDown size={17} /></span></div><div className="lime-sun" /></section>
    <div className={'journey-hero journey-scene hero-outline-layer ' + (phase <= 1 ? 'scene-visible' : '')}><div className="hero-word hero-word-left"><span className="hero-word-inner">BUILD BOLD.</span></div><div className="hero-word hero-word-right"><span className="hero-word-inner">GO BEYOND.</span></div></div>
    <section className={'journey-idea journey-scene ' + (phase === 1 ? 'scene-visible' : '')}><div className="idea-right"><span className="micro">01 / THE SHIFT</span><h2>WE DON'T<br />FOLLOW<br /><em>THE LINE.</em></h2><p>We move brands beyond the expected through sharper ideas, digital craft and a little controlled chaos.</p></div><span className="edge-caption">FROM POSSIBILITY TO PRESENCE</span></section>
    <section className={'journey-darkcopy journey-scene ' + (phase >= 2 && phase <= 8 ? 'scene-visible' : '')}><div className="darkcopy-heading"><span>02 / INSIDE THE THINKING</span><span>SCROLL THROUGH FIVE IDEAS</span></div>{chapters.map((c, i) => <article key={i} className={'mask-chapter ' + (phase === i + 3 ? 'chapter-active' : '') + ' chapter-' + c.side}><span className="micro">{c.eyebrow}</span><h2>{c.line}<br /><em>{c.accent}</em></h2><p>{c.description}</p></article>)}<div className={'mask-intro ' + (phase === 2 ? 'chapter-active' : '')}><span className="micro">02 / OUR PHILOSOPHY</span><h2>GET<br /><em>CLOSER.</em></h2><p>Not everything needs more noise. Sometimes it just needs a new point of view.</p></div><div className={'mask-exit-label ' + (phase === 8 ? 'chapter-active' : '')}><span>THE NEXT PERSPECTIVE</span><h2>LOOK<br />BEYOND.</h2><small>KEEP SCROLLING</small></div><div className="dark-bottom"><span>MOVE TO REVEAL</span><span>STRATEGY / DESIGN / DIGITAL / MOTION</span></div></section>
    <div className="eye-flash" /><div className="journey-progress"><span>00</span><div><i style={{ height: `${progress.current * 100}%` }} /></div><span>08</span></div>
  </div></div>
}
function Magnetic({ children, to, light = false }) { const btn = useRef(); function move(e) { if (!btn.current || matchMedia('(pointer:coarse)').matches) return; const r = btn.current.getBoundingClientRect(); btn.current.style.setProperty('--bx', `${(e.clientX - r.left - r.width / 2) * .13}px`); btn.current.style.setProperty('--by', `${(e.clientY - r.top - r.height / 2) * .15}px`) } function reset() { btn.current?.style.setProperty('--bx', '0px'); btn.current?.style.setProperty('--by', '0px') } return <Link to={to} ref={btn} onPointerMove={move} onPointerLeave={reset} className={'magnetic ' + (light ? 'magnetic-light' : '')}>{children}<ArrowUpRight size={18} /></Link> }
function DualRibbon() { return <div className="ribbons" aria-label="Agency expertise"><div className="ribbon ribbon-l"><div className="ribbon-track">STRATEGY — DESIGN — DIGITAL — MOTION — 3D — STRATEGY — DESIGN — DIGITAL — MOTION — 3D — </div></div><div className="ribbon ribbon-r"><div className="ribbon-track">MAKE PEOPLE FEEL SOMETHING — MAKE PEOPLE FEEL SOMETHING — MAKE PEOPLE FEEL SOMETHING — </div></div></div> }
function ProjectArt({ p }) {
  return <div className={'project-art art-' + p.theme}>
    <img className="art-image" src={p.image} alt={p.title + " visual"} />
  </div>
}
function Projects({ compact = false }) { return <section className="projects section-white"><div className="wrap"><SectionLabel index="03" title="SELECTED WORK" /><div className="section-header" data-in><h2>MADE TO<br /><span>MAKE AN IMPACT.</span></h2><Magnetic to="/work">ALL PROJECTS</Magnetic></div><div className={'project-grid ' + (compact ? 'compact' : '')}>{work.slice(0, compact ? 3 : 4).map((p, i) => <Link to={'/work/' + p.slug} className={'project-card project-' + i} key={p.slug} data-in><ProjectArt p={p} /><div className="project-under"><div><h3>{p.title}</h3><span>{p.type}</span></div><span className="project-open"><ArrowUpRight /></span></div></Link>)}</div></div></section> }
function ServiceList() { const [open, setOpen] = useState(0); return <section className="services section-black"><div className="wrap"><SectionLabel index="04" title="CAPABILITIES" dark /><div className="services-layout"><div data-in><h2>ONE IDEA.<br /><span>EVERY ANGLE.</span></h2><p>Strategy to screen. A complete creative point of view.</p><Magnetic to="/expertise" light>VIEW EXPERTISE</Magnetic></div><div className="service-list">{services.map((s, i) => <article className={'service-row ' + (open === i ? 'open' : '')} key={s.n}><button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}><span>{s.n}</span><strong>{s.name}</strong>{open === i ? <Minus /> : <Plus />}</button>{open === i && <div className="service-answer"><p>{s.copy}</p><div>{s.tags.map(t => <span key={t}>{t}</span>)}</div></div>}</article>)}</div></div></div></section> }
function Statement() { return <section className="statement section-lime"><div className="wrap"><SectionLabel index="05" title="WHY WE EXIST" /><p className="micro">BOLD THINKING. MEANINGFUL EXPERIENCES.</p><h2 data-word-reveal>WE SHAPE<br />WHAT'S NEXT.<br />AND MAKE IT<br /><em>FEEL REAL.</em></h2><div className="statement-bottom"><p>From distinctive brands to immersive websites, we craft digital experiences that connect, inspire and move people.</p><Magnetic to="/agency">MEET OUR STUDIO</Magnetic></div></div></section> }
function JournalPreview() { return <section className="journal section-white"><div className="wrap"><SectionLabel index="06" title="JOURNAL" /><div className="section-header" data-in><h2>THINGS ON<br /><span>OUR MIND.</span></h2><Magnetic to="/journal">READ ALL</Magnetic></div><div className="journal-grid">{articles.map((a, i) => <Link to={'/journal/' + a.slug} className="journal-card" key={a.slug} data-in><div className={'journal-visual jv-' + i}><img src={a.image} alt={a.title + " visual"} /></div><span className="micro">{a.meta}</span><h3>{a.title}</h3><ArrowUpRight size={21} /></Link>)}</div></div></section> }
function Footer() { return <footer className="footer"><div className="wrap"><span className="micro">GOT SOMETHING IN MIND?</span><Link to="/contact" className="footer-title">LET'S MAKE<br /><span>IT REAL.</span><ArrowUpRight /></Link><div className="footer-bottom"><Logo /><span>© 2026 REFORM. INDEPENDENT CREATIVE STUDIO.</span><nav><Link to="/work">WORK</Link><Link to="/agency">AGENCY</Link><Link to="/contact">CONTACT</Link></nav><button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>BACK TO TOP ↑</button></div></div></footer> }
function Home() { return <><Journey /><DualRibbon /><Projects compact /><ServiceList /><Statement /><JournalPreview /></> }
function PageHero({ tag, first, second, light = false, sub }) { return <section className={'page-hero ' + (light ? 'section-white' : 'section-black')}><div className="wrap"><SectionLabel index="REFORM" title={tag} dark={!light} /><h1 data-in>{first}<br /><span>{second}</span></h1><p data-in>{sub}</p></div></section> }
function WorkPage() { const [filter, setFilter] = useState('ALL'); const types = ['ALL', 'IDENTITY', 'DIGITAL', 'CAMPAIGN', 'WEB']; const visible = work.filter(w => filter === 'ALL' || w.type.includes(filter)); return <><PageHero tag="PROJECTS / PORTFOLIO" first="WORK THAT" second="GETS NOTICED." sub="Original conceptual explorations demonstrating our visual direction, digital thinking and interactive ambition." /><section className="projects section-white"><div className="wrap"><div className="filters">{types.map(t => <button className={filter === t ? 'active' : ''} onClick={() => setFilter(t)} key={t}>{t}</button>)}</div><div className="project-grid">{visible.map(p => <Link className="project-card" to={'/work/' + p.slug} key={p.slug}><ProjectArt p={p} /><div className="project-under"><div><h3>{p.title}</h3><span>{p.type}</span></div><ArrowUpRight /></div></Link>)}</div></div></section></> }
function CaseStudy() { const { slug } = useParams(); const p = work.find(x => x.slug === slug); if (!p) return <NotFound />; const next = work[(work.indexOf(p) + 1) % work.length]; return <><section className="case-top section-black"><div className="wrap"><Link className="backlink" to="/work"><ChevronLeft size={17} /> ALL PROJECTS</Link><span className="micro">{p.type} / {p.year}</span><h1>{p.title}</h1><p>{p.note}</p></div></section><section className="case-image"><ProjectArt p={p} /></section><section className="case-body section-white"><div className="wrap"><SectionLabel index="01" title="THE CONCEPT" /><div className="case-columns"><h2>NEW WAYS<br />TO SEE IT.</h2><div><p>{p.summary}</p><dl><dt>DISCIPLINES</dt><dd>{p.scope}</dd><dt>PROJECT TYPE</dt><dd>Independent creative concept — not a commissioned client project</dd></dl></div></div></div></section><Link className="next-project" to={'/work/' + next.slug}><span>NEXT PROJECT →</span><strong>{next.title}</strong></Link></> }
function Expertise() { return <><PageHero light tag="WHAT WE DO" first="EVERYTHING" second="CONNECTED." sub="A sharp team of creative disciplines, working together to build complete brand experiences." /><ServiceList /><section className="process section-white"><div className="wrap"><SectionLabel index="02" title="HOW WE WORK" /><h2>FIVE STEPS.<br />NO SHORTCUTS.</h2><div className="process-grid">{[['01', 'DISCOVER', 'Learn what the problem really is.'], ['02', 'DEFINE', 'Create the strategic direction.'], ['03', 'DESIGN', 'Make the system distinctive.'], ['04', 'DEVELOP', 'Bring the experience to life.'], ['05', 'REFINE', 'Make every interaction count.']].map(([n, t, d]) => <div key={n} data-in><span>{n}</span><h3>{t}</h3><p>{d}</p></div>)}</div></div></section></> }
function Agency() { return <><PageHero tag="THE AGENCY" first="INDEPENDENT" second="BY DESIGN." sub="A concept-led creative agency with one obsession: make the work impossible to ignore." /><section className="agency section-white"><div className="wrap"><SectionLabel index="01" title="OUR POINT OF VIEW" /><h2 data-in>WE'RE NOT HERE<br />TO MAKE MORE<br /><span>OF THE SAME.</span></h2><div className="agency-grid"><p>We create distinctive brand systems, high-impact websites and interactive experiences designed around a clear idea. Every scroll, shape and message should have a reason to be there.</p><p>We combine research, identity, interface design, development and motion into one connected creative process.</p></div></div></section><Statement /></> }
function Journal() { return <><PageHero light tag="THE JOURNAL" first="GOOD IDEAS" second="NEVER REST." sub="Notes on branding, digital craft, web design and creative technology." /><JournalPreview /></> }
function Article() { const { slug } = useParams(); const article = articles.find(a => a.slug === slug); if (!article) return <NotFound />; return <><section className="article-head section-black"><div className="wrap"><Link className="backlink" to="/journal"><ChevronLeft size={16} /> ALL JOURNAL</Link><span className="micro">{article.meta}</span><h1>{article.title}</h1></div></section><section className="article-body section-white"><div className="wrap"><p>{article.body}</p><p>We believe a better web experience begins when creativity and usability work together. The result should not just look good — it should make people curious enough to stay.</p><Magnetic to="/contact">START A CONVERSATION</Magnetic></div></section></> }
function Contact() { const [data, setData] = useState({ name: '', email: '', project: 'Website / Digital', budget: 'Not decided', message: '' }); const [status, setStatus] = useState('idle'); const busy = useRef(false); useEffect(() => { if (status !== 'success' && status !== 'error') return; const timeout = setTimeout(() => setStatus('idle'), 7000); return () => clearTimeout(timeout); }, [status]); async function submit(e) { e.preventDefault(); if (busy.current) return; busy.current = true; setStatus('sending'); try { const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ service_id: 'service_9dqt5e7', template_id: 'template_un4vrls', user_id: 'FVfpaxZXdpt4BWAI-', template_params: { from_name: data.name.trim(), from_email: data.email.trim(), project_type: data.project, budget: data.budget, message: data.message.trim() } }) }); if (!response.ok) throw new Error('EmailJS request failed'); setStatus('success'); setData({ name: '', email: '', project: 'Website / Digital', budget: 'Not decided', message: '' }); } catch { setStatus('error'); } finally { busy.current = false; } } return <><PageHero tag="LET'S WORK TOGETHER" first="YOUR NEXT" second="BIG MOVE." sub="Planning a website, rebrand or interactive launch? Tell us about your project. Let’s make it real." /><section className="contact section-white"><div className="wrap contact-grid"><div><SectionLabel index="01" title="NEW ENQUIRY" /><h2>START WITH<br /><span>A THOUGHT.</span></h2><p>Share your website, branding or interactive experience brief. Tell us what you have in mind and we’ll be in touch.</p></div><form onSubmit={submit}><label>Your name<input value={data.name} onChange={e => setData({ ...data, name: e.target.value })} placeholder="Name" required /></label><label>Email address<input type="email" value={data.email} onChange={e => setData({ ...data, email: e.target.value })} placeholder="you@company.com" required /></label><div className="form-pair"><label>Project type<select value={data.project} onChange={e => setData({ ...data, project: e.target.value })}>{['Website / Digital', 'Brand identity', 'Campaign', '3D / Interactive', 'Something else'].map(t => <option key={t}>{t}</option>)}</select></label><label>Budget<select value={data.budget} onChange={e => setData({ ...data, budget: e.target.value })}>{['Not decided', 'Under $5k', '$5k – $15k', '$15k – $50k', '$50k+'].map(t => <option key={t}>{t}</option>)}</select></label></div><label>Your idea<textarea rows="5" minLength="10" value={data.message} onChange={e => setData({ ...data, message: e.target.value })} placeholder="Tell us what you're imagining" required /></label><button type="submit" className="form-submit" disabled={status === 'sending'}>{status === 'sending' ? 'SENDING…' : 'SEND YOUR ENQUIRY'} <ArrowUpRight /></button></form></div></section>{(status === 'success' || status === 'error') && createPortal(<div className="enquiry-toast" data-state={status} role={status === 'error' ? 'alert' : 'status'} aria-live={status === 'error' ? 'assertive' : 'polite'}><div className="enquiry-toast-icon">{status === 'success' ? <Check size={23} /> : <X size={23} />}</div><div className="enquiry-toast-copy"><strong>{status === 'success' ? 'Enquiry sent.' : 'Unable to send.'}</strong><p>{status === 'success' ? "We’ll be in touch soon." : 'Please try again.'}</p></div><button type="button" aria-label="Dismiss notification" onClick={() => setStatus('idle')}><X size={18} /></button></div>, document.body)}</> }
function NotFound() { return <div className="notfound"><h1>WRONG TURN.</h1><OutlineButton to="/">BACK HOME</OutlineButton></div> }
function SiteLoader({ leaving }) {
  return <div className={'site-loader ' + (leaving ? 'loader-leaving' : '')} role="status" aria-live="polite" aria-label="Loading REFORM creative studio">
    <div className="loader-background" aria-hidden="true"><span /><span /><span /></div>
    <div className="loader-center"><div className="loader-index">EST. 2026 <span>INDEPENDENT CREATIVE STUDIO</span></div>
      <div className="loader-word"><span>RE</span><em>FORM</em><sup>®</sup></div>
      <div className="loader-sub">SHAPING DIGITAL EXPERIENCES <span>WITH PURPOSE.</span></div>
      <div className="loader-progress"><span className="loader-progress-track"><i /></span><b>BRINGING IDEAS TO LIGHT</b></div>
    </div>
  </div>
}
function PageWave({ waveRef }) {
  return createPortal(<div ref={waveRef} className="page-wave" aria-hidden="true"><div className="route-shutter"><div className="route-shutter-mark">RE<span>FORM</span><sup>®</sup></div></div></div>, document.body);
}
function Shell() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const waveRef = useRef(null);
  const transitionRef = useRef(null);
  const pendingRef = useRef(null);
  const transitioning = useRef(false);
  const [ready, setReady] = useState(false);
  const [hasNavigated, setHasNavigated] = useState(false);
  const [showLoader, setShowLoader] = useState(true);
  useMotion(pathname);
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const enter = setTimeout(() => setReady(true), 1950);
    const clear = setTimeout(() => setShowLoader(false), 2630);
    return () => {
      clearTimeout(enter); clearTimeout(clear);
      document.body.style.overflow = '';
      transitionRef.current?.kill();
      if (pendingRef.current?.frame) cancelAnimationFrame(pendingRef.current.frame);
      pendingRef.current = null; transitioning.current = false;
    };
  }, []);
  useEffect(() => { if (ready) document.body.style.overflow = ''; }, [ready]);

  // Keep the opaque shutter in place until the new route is committed and painted.
  useLayoutEffect(() => {
    const pending = pendingRef.current;
    if (!pending || pathname !== pending.pathname) return;
    window.scrollTo({ top: 0, behavior: 'instant' });
    const wave = waveRef.current;
    const shutter = wave.querySelector('.route-shutter');
    gsap.set(shutter, { y: 0, yPercent: 0, force3D: false });
    gsap.set(wave, { autoAlpha: 1, pointerEvents: 'auto', backgroundColor: '#0b0d09' });
    pending.frame = requestAnimationFrame(() => {
      pending.frame = requestAnimationFrame(() => {
        if (pendingRef.current !== pending) return;
        pendingRef.current = null;
        // The shutter itself is now fully opaque; remove only the safety backing.
        gsap.set(wave, { backgroundColor: 'transparent' });
        transitionRef.current = gsap.to(shutter, {
          y: 0, yPercent: 105, duration: .58, ease: 'power3.inOut', onComplete: () => {
            gsap.set(wave, { autoAlpha: 0, pointerEvents: 'none' }); transitioning.current = false; transitionRef.current = null; ScrollTrigger.refresh();
          }
        });
      });
    });
    return () => { if (pending.frame) cancelAnimationFrame(pending.frame); };
  }, [pathname]);

  const beginWave = (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    const anchor = e.target?.closest?.('a[href]');
    if (!anchor || anchor.hasAttribute('download') || (anchor.target && anchor.target !== '_self')) return;
    const url = new URL(anchor.href, window.location.href);
    if (url.origin !== window.location.origin) return;
    const destination = url.pathname + url.search + url.hash;
    if (url.pathname === window.location.pathname) return;
    e.preventDefault();
    e.stopPropagation();
    if (transitioning.current) return;
    if (!ready || reduced()) {
      setHasNavigated(true);
      navigate(destination);
      window.scrollTo(0, 0);
      return;
    }
    const wave = waveRef.current;
    if (!wave) { setHasNavigated(true); navigate(destination); return; }
    transitioning.current = true;
    transitionRef.current?.kill();
    const shutter = wave.querySelector('.route-shutter');
    gsap.set(wave, { autoAlpha: 1, pointerEvents: 'auto', backgroundColor: 'transparent' });
    gsap.set(shutter, { y: 0, yPercent: -105, autoAlpha: 1, force3D: false });
    transitionRef.current = gsap.to(shutter, {
      y: 0, yPercent: 0, duration: .46, ease: 'power3.inOut',
      onComplete: () => {
        // Guarantee full coverage before React Router is allowed to swap pages.
        gsap.set(shutter, { y: 0, yPercent: 0, force3D: false });
        gsap.set(wave, { backgroundColor: '#0b0d09' });
        const pending = { pathname: url.pathname, frame: 0 }; pendingRef.current = pending;
        pending.frame = requestAnimationFrame(() => {
          pending.frame = requestAnimationFrame(() => {
            if (pendingRef.current !== pending) return;
            flushSync(() => { setHasNavigated(true); navigate(destination); });
          });
        });
      }
    });
  };
  return <div className={(ready ? 'site-ready' : 'site-loading') + (hasNavigated ? ' site-returning' : '')} onClickCapture={beginWave}>
    {showLoader && <SiteLoader leaving={ready} />}
    <ScrollTop /><Header /><PageWave waveRef={waveRef} />
    <main key={pathname}><Routes><Route path="/" element={<Home />} /><Route path="/work" element={<WorkPage />} /><Route path="/work/:slug" element={<CaseStudy />} /><Route path="/expertise" element={<Expertise />} /><Route path="/agency" element={<Agency />} /><Route path="/journal" element={<Journal />} /><Route path="/journal/:slug" element={<Article />} /><Route path="/contact" element={<Contact />} /><Route path="*" element={<NotFound />} /></Routes></main><Footer />
  </div>;
}
export default function App() { return <BrowserRouter><Shell /></BrowserRouter> }
