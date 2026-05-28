// import { useEffect, useRef, useState } from 'react';
// import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
// import Navbar from '@components/Navbar';
// import Footer from '@components/Footer';
// import Breadcrumb from '@components/Breadcrumb';
// import { usePageTheme } from '@context/ThemeContext';
// import { images } from '@data/images';

// /** 
//  * Cinema Background Engine for the whole About Story page
//  */
// const FRAMES_COUNT = 240;
// const IMAGE_BASE_PATH = '/assets/about3d/ezgif-frame-';

// /* ── Original Story section data ─────────────────────────── */
// const STORY_SECTIONS = [
//     {
//         id: 'fragmented-age',
//         title: 'THE FRAGMENTED AGE',
//         subtitle: 'If the modern gaming world is anything, it is this.',
//         layout: 'video-left',
//         body: `There was once a time when gaming had one simple purpose: play and be entertained.\n\nBut something happened along the way. The gaming world expanded rapidly — new platforms, new genres, new communities, new careers. And with that growth came fragmentation.\n\nGamers found themselves scattered across dozens of platforms. Progress felt invisible. Communities became noise.\n\nThe gaming experience, despite being global, started feeling deeply alone.`,
//         emphasis: 'But gaming was never meant to be lonely.',
//         imageKey: 'valorant',
//     },
//     {
//         id: 'idea-of-unity',
//         title: 'THE IDEA OF UNITY',
//         subtitle: 'What if every gamer had a single, unified presence?',
//         layout: 'two-col-text',
//         bodyLeft: `Somewhere between these scattered experiences, an idea formed. What if there was one place — a single ecosystem — where a gamer's identity, journey, and contributions were recognized and unified?\n\nNot just another platform. Not another leaderboard. Not another social feed.`,
//         bodyRight: `But a space that actually understood how gamers think, grow, and connect with each other. A space where gaming culture could be taken seriously.\n\nWhere effort translated into something real. Where community wasn't just noise, but a living, breathing network of people who shared the same passion.\n\nThat idea became the foundation of GzoneSphere.`,
//         bold: `GzoneSphere knows that every current conclusion reaches this — that this is the time to build something different.`,
//     },
//     {
//         id: 'living-ecosystem',
//         title: 'A LIVING ECOSYSTEM',
//         subtitle: 'GzoneSphere is not a product. It is a system.',
//         layout: 'text-gallery',
//         body: `Think about this: the most powerful ecosystems in the world don't just connect people on the surface — they create infrastructure. They give every participant a reason to stay, to grow, and to contribute.\n\nGzoneSphere is designed around that same principle. It is being built to become the infrastructure that gaming culture has always needed but never had.\n\nThe ecosystem grows with its users. Each phase introduces new dimensions — not because we planned it all upfront, but because we are listening to what the community actually needs.`,
//     },
//     {
//         id: 'built-in-layers',
//         title: 'BUILT IN LAYERS',
//         subtitle: 'The infrastructure that holds it all together.',
//         layout: 'zigzag',
//         blocks: [
//             {
//                 side: 'right',
//                 body: `GzoneSphere is being constructed in layers — each layer building upon the last, creating a structure that is both stable and flexible.\n\nThe first layer is identity. Before anything else, every gamer needs a space that recognizes who they are and what they bring to the table.\n\nThe second layer is community. Real community — not just followers and likes, but connections that are meaningful, structured, and purposeful.`,
//                 image: images.esportsHero,
//             },
//             {
//                 side: 'left',
//                 body: `There is a certain kind of loneliness that only gamers understand. The gap between passion and recognition. The frustration of effort going unseen.\n\nFrom gaming rooms, Discord servers, livestreams — from here, we build the third layer: opportunity. Career pathways, competitive stages, creative showcases — a place where gaming becomes more than just play.\n\nFrom gaming rooms. Discord servers. Cam stream — from here.`,
//                 image: images.aboutHero,
//             },
//         ],
//     },
//     {
//         id: 'new-gaming-era',
//         title: 'A NEW GAMING ERA',
//         subtitle: 'GzoneSphere is here for the next 10 years of gaming.',
//         layout: 'centered',
//         body: `We are not building GzoneSphere for today's gaming industry. We are building it for the gaming culture of tomorrow — where millions of people will look back and remember this as the moment the infrastructure caught up to the passion.`,
//         contact: {
//             label: 'Get in touch',
//             items: [
//                 { type: 'Email', value: 'gzonesphere@gmail.com' },
//                 { type: 'Instagram', value: '@gzonesphere' },
//                 { type: 'Discord', value: 'discord.gg/gzonesphere' },
//             ],
//         },
//     },
// ];

// const GALLERY_IMAGES = [images.valorant, images.fifa, images.pc, images.playstation, images.esportsHero];
// const BREADCRUMB_ITEMS = [{ label: 'Home', to: '/' }, { label: 'About', to: '/about' }, { label: 'Our Story' }];

// const AboutStory = () => {
//     usePageTheme('about');
//     const containerRef = useRef(null);
//     const canvasRef = useRef(null);

//     // ── Unified Scroll Tracker ──────────
//     const { scrollYProgress } = useScroll({
//         target: containerRef,
//         offset: ["start start", "end end"]
//     });

//     // We make the frame transition buttery smooth with a spring
//     const rawFrame = useTransform(scrollYProgress, [0, 1], [0, FRAMES_COUNT - 1]);
//     const smoothFrameIndex = useSpring(rawFrame, { damping: 40, stiffness: 100 });

//     const [imagesList, setImagesList] = useState([]);
//     const [imagesLoaded, setImagesLoaded] = useState(false);

//     useEffect(() => {
//         const preload = async () => {
//             const promises = [];
//             for (let i = 1; i <= FRAMES_COUNT; i++) {
//                 const img = new Image();
//                 img.src = `${IMAGE_BASE_PATH}${i.toString().padStart(3, '0')}.jpg`;
//                 promises.push(new Promise((resolve) => {
//                     img.onload = () => resolve(img);
//                     img.onerror = () => resolve(null);
//                 }));
//             }
//             const results = await Promise.all(promises);
//             setImagesList(results.filter(img => img !== null));
//             setImagesLoaded(true);
//         };
//         preload();
//     }, []);

//     // ── Permanent Background Renderer ──────────
//     useEffect(() => {
//         if (!imagesLoaded || !canvasRef.current || imagesList.length === 0) return;
//         const canvas = canvasRef.current;
//         const ctx = canvas.getContext('2d');
//         let requestRef;
//         const render = () => {
//             const index = Math.min(Math.max(Math.round(smoothFrameIndex.get()), 0), imagesList.length - 1);
//             const image = imagesList[index];
//             if (image) {
//                 const canvasAspect = canvas.width / canvas.height;
//                 const imageAspect = image.width / image.height;
//                 let drawW, drawH, drawX, drawY;
//                 if (canvasAspect > imageAspect) { drawW = canvas.width; drawH = canvas.width / imageAspect; drawX = 0; drawY = (canvas.height - drawH) / 2; }
//                 else { drawW = canvas.height * imageAspect; drawH = canvas.height; drawX = (canvas.width - drawW) / 2; drawY = 0; }
//                 ctx.clearRect(0, 0, canvas.width, canvas.height);
//                 ctx.drawImage(image, drawX, drawY, drawW, drawH);
//             }
//             requestRef = requestAnimationFrame(render);
//         };
//         requestRef = requestAnimationFrame(render);
//         return () => cancelAnimationFrame(requestRef);
//     }, [imagesLoaded, imagesList, smoothFrameIndex]);

//     useEffect(() => {
//         const resize = () => { if (canvasRef.current) { canvasRef.current.width = window.innerWidth; canvasRef.current.height = window.innerHeight; } };
//         resize();
//         window.addEventListener('resize', resize);
//         return () => window.removeEventListener('resize', resize);
//     }, []);

//     return (
//         <div ref={containerRef} className="relative bg-[#B3E5FC] min-h-screen overflow-x-hidden">

//             <Navbar />

//             {/* ── Fixed Cinematic Background Layer ────────── */}
//             <div className="fixed inset-0 w-full h-full z-0 overflow-hidden bg-gradient-to-br from-[#E0F7FF] to-[#B3E5FC]">
//                 {!imagesLoaded && (
//                     <div className="absolute inset-0 flex items-center justify-center z-10 bg-white/20 backdrop-blur-3xl">
//                         <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }} className="w-16 h-16 border-4 border-[#0057FF]/10 border-t-[#0057FF] rounded-full" />
//                     </div>
//                 )}
//                 <canvas ref={canvasRef} className="w-full h-full block object-cover" />
//                 <div className="absolute inset-0 bg-white/5 pointer-events-none" />
//             </div>

//             {/* ── Content Layer (Normal Scroll) ────────── */}
//             <div className="relative z-10 w-full">

//                 {/* HERO SECTION */}
//                 <section className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-6">
//                     <motion.div
//                         initial={{ opacity: 0, y: 30 }}
//                         whileInView={{ opacity: 1, y: 0 }}
//                         className="max-w-4xl"
//                     >
//                         <span className="inline-block mb-6 px-5 py-1.5 rounded-full text-[10px] font-black tracking-[0.4em] uppercase bg-[#0057FF]/10 text-[#0057FF] border border-[#0057FF]/20">
//                             The Origin Experience
//                         </span>
//                         <h1 className="text-6xl sm:text-8xl md:text-9xl font-black uppercase text-neutral-900 tracking-tighter italic leading-[0.8] mb-8">
//                             THE GZONESPHERE
//                         </h1>
//                         <p className="text-neutral-600 text-sm sm:text-lg font-bold uppercase tracking-[0.3em]">
//                             YOU PLAYED. YOU CONNECTED. YOU BELONGED.
//                         </p>
//                     </motion.div>
//                 </section>

//                 {/* BREADCRUMB + INTRO */}
//                 <div className="container-global pt-8 pb-4">
//                     <Breadcrumb items={BREADCRUMB_ITEMS} className="opacity-40" />
//                 </div>

//                 <section className="section-padding">
//                     <div className="container-global grid lg:grid-cols-2 gap-16 items-center p-12 md:p-20 rounded-[3rem] bg-white/40 backdrop-blur-xl border border-white shadow-2xl">
//                         <div className="space-y-6 text-neutral-700 text-base md:text-lg leading-relaxed">
//                             <p className="text-2xl font-black text-neutral-900 italic tracking-tight">
//                                 There is a certain kind of loneliness that only gamers understand.
//                             </p>
//                             <p>
//                                 Gamers faced a landscape that needed them, used them, and yet never truly saw them. The platforms grew but the players felt smaller.
//                             </p>
//                             <div className="pl-6 border-l-2 border-[#0057FF] py-2">
//                                 <p className="font-bold text-neutral-900 uppercase tracking-widest text-sm">
//                                     From gaming rooms. Discord servers. Cam stream — from here.
//                                 </p>
//                             </div>
//                         </div>
//                         <div className="h-64 md:h-80 rounded-[2.5rem] overflow-hidden shadow-xl border border-white/50">
//                             <img src={images.aboutStory} className="w-full h-full object-cover" alt="origin" />
//                         </div>
//                     </div>
//                 </section>

//                 {/* DYNAMIC STORY SECTIONS */}
//                 {STORY_SECTIONS.map((section, idx) => (
//                     <section key={section.id} className="py-24 md:py-32">
//                         <div className="container-global">

//                             <motion.div
//                                 initial={{ opacity: 0, y: 50 }}
//                                 whileInView={{ opacity: 1, y: 0 }}
//                                 transition={{ duration: 0.8 }}
//                                 viewport={{ margin: "-100px" }}
//                                 className="p-10 md:p-20 rounded-[4rem] bg-white/40 backdrop-blur-2xl border border-white shadow-[0_40px_100px_rgba(0,0,0,0.08)]"
//                             >
//                                 <div className="text-center mb-16">
//                                     <span className="text-[#0057FF] font-black text-xs uppercase tracking-[0.5em] mb-4 block">Section 0{idx + 1}</span>
//                                     <h2 className="text-4xl md:text-7xl font-black uppercase text-neutral-900 mb-6 tracking-tighter italic leading-none">
//                                         {section.title}
//                                     </h2>
//                                     <p className="text-neutral-500 text-sm md:text-lg max-w-2xl mx-auto uppercase tracking-widest font-bold">
//                                         {section.subtitle}
//                                     </p>
//                                 </div>

//                                 {section.layout === 'video-left' && (
//                                     <div className="grid lg:grid-cols-2 gap-12 items-start">
//                                         <div className="h-64 md:h-96 rounded-[3rem] overflow-hidden border border-white shadow-xl">
//                                             <img src={images[section.imageKey] || images.valorant} className="w-full h-full object-cover" alt="story" />
//                                         </div>
//                                         <div className="space-y-6">
//                                             <p className="text-neutral-600 text-lg md:text-xl leading-relaxed whitespace-pre-line font-medium">
//                                                 {section.body}
//                                             </p>
//                                             {section.emphasis && (
//                                                 <div className="p-8 rounded-[2rem] bg-[#0057FF] text-white shadow-lg">
//                                                     <p className="font-black italic text-xl uppercase tracking-tighter">
//                                                         {section.emphasis}
//                                                     </p>
//                                                 </div>
//                                             )}
//                                         </div>
//                                     </div>
//                                 )}

//                                 {section.layout === 'two-col-text' && (
//                                     <div className="space-y-12">
//                                         <div className="grid lg:grid-cols-2 gap-12">
//                                             <p className="text-neutral-600 text-lg leading-relaxed whitespace-pre-line">
//                                                 {section.bodyLeft}
//                                             </p>
//                                             <p className="text-neutral-600 text-lg leading-relaxed whitespace-pre-line">
//                                                 {section.bodyRight}
//                                             </p>
//                                         </div>
//                                         {section.bold && (
//                                             <div className="p-10 rounded-[3rem] bg-neutral-900 text-white text-center shadow-xl">
//                                                 <p className="font-black text-xl md:text-2xl uppercase tracking-tight italic">
//                                                     {section.bold}
//                                                 </p>
//                                             </div>
//                                         )}
//                                     </div>
//                                 )}

//                                 {section.layout === 'text-gallery' && (
//                                     <div className="space-y-16">
//                                         <p className="max-w-3xl mx-auto text-neutral-600 text-lg leading-relaxed whitespace-pre-line text-center font-medium">
//                                             {section.body}
//                                         </p>
//                                         <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6">
//                                             {GALLERY_IMAGES.map((src, i) => (
//                                                 <div key={i} className="h-32 md:h-44 rounded-3xl overflow-hidden border border-white shadow-md hover:scale-105 transition-all">
//                                                     <img src={src} className="w-full h-full object-cover" alt="gallery" />
//                                                 </div>
//                                             ))}
//                                         </div>
//                                     </div>
//                                 )}

//                                 {section.layout === 'zigzag' && section.blocks && (
//                                     <div className="space-y-20 md:space-y-24">
//                                         {section.blocks.map((block, bi) => (
//                                             <div key={bi} className={`grid lg:grid-cols-2 gap-16 items-center ${block.side === 'left' ? 'lg:[&>*:first-child]:order-2 lg:[&>*:last-child]:order-1' : ''}`}>
//                                                 <div className="space-y-6">
//                                                     <p className="text-neutral-600 text-lg leading-relaxed whitespace-pre-line font-medium">
//                                                         {block.body}
//                                                     </p>
//                                                     <div className="w-16 h-1 bg-[#0057FF]" />
//                                                 </div>
//                                                 <div className="h-64 md:h-[400px] rounded-[3rem] overflow-hidden shadow-lg border border-white">
//                                                     <img src={block.image} className="w-full h-full object-cover" alt="layer" />
//                                                 </div>
//                                             </div>
//                                         ))}
//                                     </div>
//                                 )}

//                                 {section.layout === 'centered' && (
//                                     <div className="max-w-4xl mx-auto text-center space-y-16">
//                                         <p className="text-neutral-900 text-2xl md:text-5xl font-black italic tracking-tighter leading-tight">
//                                             {section.body}
//                                         </p>
//                                         {section.contact && (
//                                             <div className="pt-12 border-t border-neutral-200">
//                                                 <p className="text-[10px] font-black uppercase tracking-[0.5em] text-neutral-400 mb-8">
//                                                     {section.contact.label}
//                                                 </p>
//                                                 <div className="flex flex-wrap gap-4 justify-center">
//                                                     {section.contact.items.map((item) => (
//                                                         <a key={item.type} href="#" className="px-8 py-4 rounded-full text-xs font-black uppercase tracking-widest bg-white border border-neutral-200 text-neutral-900 hover:bg-neutral-900 hover:text-white transition-all shadow-md">
//                                                             {item.type}: {item.value}
//                                                         </a>
//                                                     ))}
//                                                 </div>
//                                             </div>
//                                         )}
//                                     </div>
//                                 )}

//                             </motion.div>
//                         </div>
//                     </section>
//                 ))}

//                 <Footer />
//             </div>
//         </div>
//     );
// };

// export default AboutStory;
