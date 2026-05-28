import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

/** 
 * Scrollytelling Component for About Page
 * Features Canvas image sequence (240 frames)
 * Synced overlay content with Awwwards-level design
 */
const SCROLL_HEIGHT = '900vh'; 
const FRAMES_COUNT = 240;      
const IMAGE_BASE_PATH = '/assets/about-sequence/ezgif-frame-'; 

const AboutHero = () => {
    const sectionRef = useRef(null);
    const canvasRef = useRef(null);
    
    // ── Scroll Progress & Transform ──────────
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end end"]
    });

    // ── Preloading Logic ──────────
    const [images, setImages] = useState([]);
    const [imagesLoaded, setImagesLoaded] = useState(false);

    useEffect(() => {
        const preloadImages = async () => {
            const promises = [];
            for (let i = 1; i <= FRAMES_COUNT; i++) {
                const frameNum = i.toString().padStart(3, '0');
                const img = new Image();
                img.src = `${IMAGE_BASE_PATH}${frameNum}.jpg`; 
                const promise = new Promise((resolve) => {
                    img.onload = () => resolve(img);
                    img.onerror = () => resolve(null);
                });
                promises.push(promise);
            }
            const results = await Promise.all(promises);
            setImages(results.filter(img => img !== null));
            setImagesLoaded(true);
        };
        preloadImages();
    }, []);

    // ── Canvas Rendering Logic ──────────
    const rawFrame = useTransform(scrollYProgress, [0, 1], [0, FRAMES_COUNT - 1]);
    const smoothFrameIndex = useSpring(rawFrame, { damping: 30, stiffness: 150 });

    useEffect(() => {
        if (!imagesLoaded || !canvasRef.current || images.length === 0) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let requestRef;

        const render = () => {
            const index = Math.min(Math.max(Math.round(smoothFrameIndex.get()), 0), images.length - 1);
            const image = images[index];
            
            if (image) {
                const canvasAspect = canvas.width / canvas.height;
                const imageAspect = image.width / image.height;
                let drawW, drawH, drawX, drawY;

                if (canvasAspect > imageAspect) {
                    drawW = canvas.width;
                    drawH = canvas.width / imageAspect;
                    drawX = 0;
                    drawY = (canvas.height - drawH) / 2;
                } else {
                    drawW = canvas.height * imageAspect;
                    drawH = canvas.height;
                    drawX = (canvas.width - drawW) / 2;
                    drawY = 0;
                }

                ctx.clearRect(0, 0, canvas.width, canvas.height);
                ctx.drawImage(image, drawX, drawY, drawW, drawH);
            }
            requestRef = requestAnimationFrame(render);
        };

        requestRef = requestAnimationFrame(render);
        return () => cancelAnimationFrame(requestRef);
    }, [imagesLoaded, images, smoothFrameIndex]);

    // Handle Resize
    useEffect(() => {
        const resize = () => {
            if (canvasRef.current) {
                canvasRef.current.width = window.innerWidth;
                canvasRef.current.height = window.innerHeight;
            }
        };
        resize();
        window.addEventListener('resize', resize);
        return () => window.removeEventListener('resize', resize);
    }, []);

    // ── Content Sections ──────────
    const sections = [
        { progress: [0.02, 0.18], title: "Our Story", text: "From a single spark of passion to a global ecosystem.", align: "center" },
        { progress: [0.22, 0.38], title: "The Fragmented Age", text: "Gaming today is scattered. Identity is a ghost. We saw the cracks in the world we love.", align: "left" },
        { progress: [0.42, 0.58], title: "The Idea of Unity", text: "A single sphere where your history lives. Evolving as you compete, create, and connect.", align: "right" },
        { progress: [0.62, 0.78], title: "Built in Layers", text: "Every skill verified. Every achievement stacked. Built for a legacy that never fades.", align: "left" },
        { progress: [0.82, 0.98], title: "The Final Era", text: "Welcome to GzoneSphere. Your Gaming Identity, Defined.", align: "center", cta: true }
    ];

    return (
        <section ref={sectionRef} className="relative bg-[#00A3FF]" style={{ height: SCROLL_HEIGHT }}>
            {/* Global Style Override for Navbar Blur */}
            <style dangerouslySetInnerHTML={{ __html: `
                nav {
                    background-color: rgba(0, 87, 255, 0.1) !important;
                    backdrop-filter: blur(16px) saturate(180%) !important;
                    -webkit-backdrop-filter: blur(16px) saturate(180%) !important;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.1) !important;
                    transition: all 0.5s ease;
                }
                nav a, nav button, nav span { color: white !important; }
                nav img { filter: brightness(0) invert(1); }
            `}} />

            {/* Sticky Canvas Container */}
            <div className="sticky top-0 w-full h-screen overflow-hidden bg-gradient-to-b from-[#00A3FF] to-[#0057FF]">
                {!imagesLoaded && (
                    <div className="absolute inset-0 flex items-center justify-center z-50 bg-black/20 backdrop-blur-xl">
                         <div className="flex flex-col items-center gap-4">
                            <motion.div 
                                animate={{ rotate: 360 }}
                                transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                                className="w-16 h-16 border-4 border-white/10 border-t-white rounded-full shadow-[0_0_20px_rgba(255,255,255,0.3)]"
                            />
                            <p className="text-white text-[10px] font-black uppercase tracking-[0.4em]">Initializing Core...</p>
                         </div>
                    </div>
                )}
                <canvas 
                    ref={canvasRef} 
                    className="w-full h-full block object-cover" 
                />
                
                {/* Bottom Gradient Fade for seamless transition to next section */}
                <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-[#0057FF] to-transparent pointer-events-none" />
            </div>

            {/* Content Overlays */}
            <div className="relative z-10">
                {sections.map((section, index) => (
                   <StorySection 
                        key={index} 
                        {...section} 
                        scrollYProgress={scrollYProgress} 
                   />
                ))}
            </div>
        </section>
    );
};

const StorySection = ({ title, text, progress, align, scrollYProgress, cta }) => {
    const opacity = useTransform(scrollYProgress, [progress[0], progress[0] + 0.05, progress[1] - 0.05, progress[1]], [0, 1, 1, 0]);
    const y = useTransform(scrollYProgress, [progress[0], progress[1]], [60, -60]);
    const scale = useTransform(scrollYProgress, [progress[0], progress[0] + 0.1], [0.9, 1]);

    const alignmentClasses = {
        center: "items-center text-center",
        left: "items-start text-left ml-0 md:ml-12 lg:ml-24",
        right: "items-end text-right mr-0 md:mr-12 lg:mr-24"
    };

    return (
        <div className={`h-screen flex flex-col justify-center sticky top-0 pointer-events-none px-6 sm:px-12 ${alignmentClasses[align]}`}>
            <motion.div 
                style={{ opacity, y, scale }}
                className="max-w-3xl"
            >
                <div className="relative group">
                    <h2 className="text-6xl sm:text-8xl lg:text-9xl font-black uppercase tracking-tighter text-white italic drop-shadow-2xl leading-[0.8] mb-8">
                        {title}
                        <motion.span 
                            initial={{ scaleX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            className="absolute -bottom-2 left-0 w-full h-2 bg-white/20 origin-left"
                        />
                    </h2>
                </div>
                <p className="text-xl sm:text-2xl font-bold uppercase tracking-[0.2em] text-white/80 leading-relaxed max-w-2xl drop-shadow-md">
                    {text}
                </p>
                {cta && (
                    <motion.div
                        className="mt-12 pointer-events-auto"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <button className="px-12 py-5 bg-white text-[#0057FF] text-xs font-black uppercase tracking-[0.3em] rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.3)] hover:bg-[#F3F4F6] transition-all">
                            EXPLORE THE SPHERE
                        </button>
                    </motion.div>
                )}
            </motion.div>
        </div>
    );
};

export default AboutHero;
