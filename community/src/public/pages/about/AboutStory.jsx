import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import Navbar from '@components/Navbar';
import Breadcrumb from '@components/Breadcrumb';
import { usePageTheme } from '@context/ThemeContext';
import { images } from '@data/images';

/** 
 * Cinema Experience - Global Site-Wide Font Sync
 * Headings: 'Impact' (Global Heading)
 * Body: 'Inter' (Global Body)
 */
const FRAMES_COUNT = 240;      
const IMAGE_BASE_PATH = '/assets/about3d/ezgif-frame-'; 

const STORY_SECTIONS = [
    {
        id: 'fragmented-age',
        title: 'The Fragmented Age',
        subtitle: 'If the modern gaming world is anything, it is this.',
        body: `There was once a time when gaming had one simple purpose: play and be entertained.\n\nBut something happened along the way. The gaming world expanded rapidly — new platforms, new genres, new communities, new careers. And with that growth came Fragmentation.\n\nGamers found themselves scattered across platforms. Progress felt invisible. Communities became noise.`,
    },
    {
        id: 'idea-of-unity',
        title: 'The Idea of Unity',
        subtitle: 'What if every gamer had a single, unified presence?',
        body: `Somewhere between these scattered experiences, an idea formed. What if there was one place — a single Ecosystem — where a gamer's Identity, Journey, and Contributions were recognized and unified?\n\nNot just another platform. Not another leaderboard. Not another social feed.\n\nBut a space that actually understood how gamers think, grow, and connect.`,
    },
    {
        id: 'living-ecosystem',
        title: 'A Living Ecosystem',
        subtitle: 'GzoneSphere is not a product. It is a system.',
        body: `Think about this: the most powerful ecosystems in the world don't just connect people on the surface — they create infrastructure. They give every participant a reason to stay, to grow, and to contribute.\n\nGzoneSphere is designed around that same principle. It is being built to become the infrastructure that gaming culture has always needed.`,
    },
    {
        id: 'built-in-layers',
        title: 'Built In Layers',
        subtitle: 'The infrastructure that holds it all together.',
        body: `GzoneSphere is being constructed in Layers — each layer building upon the last, creating a structure that is both stable and flexible.\n\nThe first layer is IDENTITY. Before anything else, every gamer needs a space that recognizes who they are.\n\nThe second layer is COMMUNITY. Real connections that are meaningful, structured, and purposeful.`,
    },
    {
        id: 'new-gaming-era',
        title: 'A New Gaming Era',
        subtitle: 'Welcome to the Next 10 Years.',
        body: `We are not building GzoneSphere for today's industry. We are building it for the gaming culture of Tomorrow — where millions will look back and remember this as the moment the infrastructure caught up to the passion.\n\nStart your Legacy. Today.`,
    },
];

const AboutStory = () => {
    usePageTheme('about');
    const containerRef = useRef(null);
    const canvasRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });
    const rawFrame = useTransform(scrollYProgress, [0, 1], [0, FRAMES_COUNT - 1]);
    const smoothFrameIndex = useSpring(rawFrame, { damping: 40, stiffness: 100 });

    const [imagesList, setImagesList] = useState([]);
    const [imagesLoaded, setImagesLoaded] = useState(false);

    useEffect(() => {
        const preload = async () => {
            const promises = [];
            for (let i = 1; i <= FRAMES_COUNT; i++) {
                const img = new Image();
                img.src = `${IMAGE_BASE_PATH}${i.toString().padStart(3, '0')}.jpg`;
                promises.push(new Promise((resolve) => { img.onload = () => resolve(img); img.onerror = () => resolve(null); }));
            }
            const results = await Promise.all(promises);
            setImagesList(results.filter(img => img !== null));
            setImagesLoaded(true);
        };
        preload();
    }, []);

    useEffect(() => {
        if (!imagesLoaded || !canvasRef.current || imagesList.length === 0) return;
        const canvas = canvasRef.current; const ctx = canvas.getContext('2d');
        let requestRef;
        const render = () => {
            const index = Math.min(Math.max(Math.round(smoothFrameIndex.get()), 0), imagesList.length - 1);
            const image = imagesList[index];
            if (image) {
                const canvasAspect = canvas.width / canvas.height; const imageAspect = image.width / image.height;
                let drawW, drawH, drawX, drawY;
                if (canvasAspect > imageAspect) { drawW = canvas.width; drawH = canvas.width / imageAspect; drawX = 0; drawY = (canvas.height - drawH) / 2; } 
                else { drawW = canvas.height * imageAspect; drawH = canvas.height; drawX = (canvas.width - drawW) / 2; drawY = 0; }
                ctx.clearRect(0, 0, canvas.width, canvas.height); ctx.drawImage(image, drawX, drawY, drawW, drawH);
            }
            requestRef = requestAnimationFrame(render);
        };
        requestRef = requestAnimationFrame(render);
        return () => cancelAnimationFrame(requestRef);
    }, [imagesLoaded, imagesList, smoothFrameIndex]);

    useEffect(() => {
        const resize = () => { if (canvasRef.current) { canvasRef.current.width = window.innerWidth; canvasRef.current.height = window.innerHeight; } };
        window.addEventListener('resize', resize); resize(); return () => window.removeEventListener('resize', resize);
    }, []);

    return (
        <div ref={containerRef} className="relative bg-[#B3E5FC] min-h-screen overflow-x-hidden font-body" style={{ fontFamily: "var(--font-body)" }}>
            
            {/* ── Fixed Navigation ────────── */}
            <div className="fixed top-0 left-0 right-0 z-[100] w-full">
                <Navbar />
            </div>

            <div className="fixed inset-0 w-full h-full z-0 overflow-hidden bg-gradient-to-br from-[#E0F7FF] to-[#B3E5FC]">
                <canvas ref={canvasRef} className="w-full h-full block object-cover" />
            </div>

            <div className="relative z-10 w-full pt-[20vh] pb-[40vh]">
                {/* HERO */}
                <section className="h-[80vh] flex flex-col items-center justify-center text-center px-6 mb-[25vh]">
                    <motion.div initial={{ opacity: 0, scale: 0.98 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2 }} className="max-w-4xl">
                        <span className="inline-block mb-10 px-8 py-3 rounded-full text-xs font-black tracking-[0.5em] uppercase bg-white/50 text-[#001C3D] border border-white/60 shadow-xl backdrop-blur-2xl">
                            The Origin Experience
                        </span>
                        <h1 className="text-7xl sm:text-8xl md:text-9xl lg:text-[10rem] font-black uppercase tracking-tighter text-[#001C3D] italic leading-[0.8] mb-10 drop-shadow-[0_20px_50px_rgba(0,0,28,0.2)]" style={{ fontFamily: "var(--font-heading)" }}>
                            GzoneSphere
                        </h1>
                        <p className="text-[#0057FF]/80 text-lg sm:text-2xl font-black uppercase tracking-[0.5em] drop-shadow-md">
                            You Played. You Belonged.
                        </p>
                    </motion.div>
                </section>

                {STORY_SECTIONS.map((section, idx) => (
                    <NarrativeSegment key={section.id} section={section} idx={idx} />
                ))}
            </div>
        </div>
    );
};

const NarrativeSegment = ({ section, idx }) => {
    const isLeft = idx % 2 === 0;
    
    return (
        <section className={`min-h-[70vh] flex flex-col justify-center px-6 md:px-12 lg:px-24 mb-[40vh] ${isLeft ? 'items-start' : 'items-end'}`}>
            <motion.div 
                initial={{ opacity: 0, x: isLeft ? -100 : 100 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ margin: "-100px", once: false }}
                className={`max-w-xl md:max-w-2xl lg:max-w-4xl space-y-10 ${isLeft ? 'text-left' : 'text-right'}`}
            >
                <div className="space-y-6">
                    <div className={`flex items-center gap-4 ${isLeft ? 'justify-start' : 'justify-end'}`}>
                        <div className="w-12 h-[1px] bg-[#001C3D]/20" />
                        <span className="text-[#0057FF] font-black text-xs uppercase tracking-[0.6em] block drop-shadow-sm">Beat 0{idx+1}</span>
                    </div>
                    <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-[#001C3D] tracking-tighter italic leading-none mb-4 drop-shadow-[0_15px_40px_rgba(0,28,61,0.15)]" style={{ fontFamily: "var(--font-heading)" }}>
                        {section.title}
                    </h2>
                    <p className="text-[#0057FF] text-xs font-black uppercase tracking-[0.4em] opacity-90 px-6 py-2 border border-[#0057FF]/10 inline-block rounded-xl bg-white/20 backdrop-blur-md">
                        {section.subtitle}
                    </p>
                </div>

                <div className="space-y-8">
                    <p className="text-[#002D62] text-2xl md:text-3xl lg:text-[2.2rem] leading-tight font-bold drop-shadow-[0_4px_1px_rgba(255,255,255,1)]" style={{ fontFamily: "var(--font-body)" }}>
                        {section.body}
                    </p>
                    <div className={`h-[5px] w-24 bg-gradient-to-r from-[#0057FF] to-[#001C3D] shadow-lg rounded-full ${isLeft ? 'mr-auto' : 'ml-auto'}`} />
                </div>
            </motion.div>
        </section>
    );
};

export default AboutStory;
