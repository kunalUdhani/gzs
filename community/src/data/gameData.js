import placeholderWhite from '@assets/images/placeholderWhite.svg';
import gameposthero from '@assets/images/gameposthero.png';

/* ============================================================
   GAME POST DUMMY DATA
   Each game object includes a `theme` object — these values
   come from the admin color picker (hero image based) and will
   be stored in the database when backend is connected.
   ============================================================ */

export const GAMES = {
    valorant: {
        meta: {
            slug: "valorant",
            status: "published",
            publish_at: "2026-01-25",
        },
        theme: {
            primary: "#e53935",
            primaryDark: "#c62828",
            primaryLight: "#ef5350",
            bgPage: "#fff5f5",
            bgSection: "#ffebee",
            border: "#ffcdd2",
            textHeading: "#c62828",
        },
        hero: {
            game_title: "VALORANT",
            game_desc_short: "A competitive 5v5 tactical shooter where precision gunplay meets unique agent abilities.",
            background_img: gameposthero,
        },
        game_info: {
            developer: "Riot Games",
            publisher: "Riot Games",
            release_date: "June 2, 2020",
            genres: "Tactical · Shooter · Multiplayer",
            platforms: "PC",
            profile_size_photo: placeholderWhite,
        },
        storyline: {
            paragraphs: "In the near future, Earth is permanently altered by a mysterious global event known as First Light. This awakens latent abilities in select individuals across the world, transforming them into powerful agents with unique skills. A shadowy organization known as Kingdom Corporation has risen to power, controlling a new energy source called Radianite. You are an agent of the VALORANT Protocol — fight for what you believe in.",
        },
        gameplay: [
            { gameplay_title: "PRECISION GUNPLAY", gameplay_title_desc: "Shooting mechanics reward accuracy and recoil control.", paragraph: "Every bullet matters. Learn each gun's recoil pattern and adapt your style." },
            { gameplay_title: "AGENT ABILITIES", gameplay_title_desc: "Each agent brings unique tactical skills to dominate the map.", paragraph: "Combine abilities with gunplay to create devastating combos." },
        ],
        quick_control_overview: [
            { qco_title: "MOVEMENT", qco_title_desc: "Use W, A, S, D to move. Shift to walk silently." },
            { qco_title: "COMBAT", qco_title_desc: "Left click to fire. Right click to aim down sights." },
            { qco_title: "ABILITY", qco_title_desc: "Q / E / C / X to use agent abilities." },
            { qco_title: "SPIKE", qco_title_desc: "4 to equip spike. Hold F to plant or defuse." },
        ],
        system_requirement: {
            os_min: "Windows 10 64-bit", os_rec: "Windows 11 64-bit",
            processor_min: "Intel i3-4150", processor_rec: "Intel i5-4460",
            memory_min: "4 GB RAM", memory_rec: "8 GB RAM",
            graphics_min: "Intel HD 4000", graphics_rec: "GTX 1050 Ti",
            storage_min: "30 GB", storage_rec: "30 GB",
            directx_min: "DirectX 11", directx_rec: "DirectX 12",
        },
        expert_reviews: [
            { site: "IGN", quote: "Outstanding tactical shooter with excellent agent variety.", rating: 9, max_rating: 10 },
            { site: "GameSpot", quote: "A near-perfect blend of CS and Overwatch-style abilities.", rating: 8, max_rating: 10 },
            { site: "PCGamer", quote: "Crisp, competitive, and absolutely worth your time.", rating: 88, max_rating: 100 },
        ],
        user_reviews: [
            { username: "ProPlayer99", comment: "Highly competitive. The skill ceiling is insane.", rating: 9 },
            { username: "CasualGamer", comment: "Great free game. Takes time to master each agent.", rating: 8 },
            { username: "TacShooterFan", comment: "Best tactical shooter since early CS days.", rating: 9 },
        ],
        modes: [
            { mode_title: "UNRATED" },
            { mode_title: "COMPETITIVE" },
            { mode_title: "SPIKE RUSH" },
            { mode_title: "DEATHMATCH" },
        ],
        awards_and_achievements: [
            { aa_pt: "Best Multiplayer — The Game Awards 2021" },
            { aa_pt: "Most Played FPS — Steam Charts 2022" },
        ],
        get_game: { affiliate_links: "https://playvalorant.com" },
    },

    cyberpunk: {
        meta: { slug: "cyberpunk-2077", status: "published", publish_at: "2026-01-10" },
        theme: {
            primary: "#f59e0b",
            primaryDark: "#d97706",
            primaryLight: "#fbbf24",
            bgPage: "#1a1a2e",
            bgSection: "#16213e",
            border: "#f59e0b",
            textHeading: "#f59e0b",
        },
        hero: {
            game_title: "CYBERPUNK 2077",
            game_desc_short: "An open-world RPG set in Night City — a megalopolis of ambition and fatal danger.",
            background_img: placeholderWhite,
        },
        game_info: {
            developer: "CD Projekt Red",
            publisher: "CD Projekt",
            release_date: "December 10, 2020",
            genres: "RPG · Open World · Action",
            platforms: "PC · PS5 · Xbox",
            profile_size_photo: placeholderWhite,
        },
        storyline: { paragraphs: "You play as V, a mercenary outlaw going after a one-of-a-kind implant that is the key to immortality. With the chip in your head comes a digital ghost in the form of Johnny Silverhand — a legendary rockerboy played by Keanu Reeves." },
        gameplay: [
            { gameplay_title: "OPEN WORLD RPG", gameplay_title_desc: "Build V your way with stats, cyberware, and playstyle choices.", paragraph: "" },
            { gameplay_title: "CYBERPUNK COMBAT", gameplay_title_desc: "Hack, slash, or blast your way through Night City.", paragraph: "" },
        ],
        quick_control_overview: [
            { qco_title: "MOVEMENT", qco_title_desc: "WASD to move. Space to dodge. Shift to sprint." },
            { qco_title: "HACKING", qco_title_desc: "Hold Tab to access quickhack menu." },
        ],
        system_requirement: {
            os_min: "Windows 10 64-bit", os_rec: "Windows 11 64-bit",
            processor_min: "Intel i5-3570K", processor_rec: "AMD Ryzen 5 3600",
            memory_min: "8 GB RAM", memory_rec: "16 GB RAM",
            graphics_min: "GTX 970", graphics_rec: "RTX 3080",
            storage_min: "70 GB SSD", storage_rec: "70 GB NVMe SSD",
            directx_min: "DirectX 12", directx_rec: "DirectX 12",
        },
        expert_reviews: [
            { site: "PCGamer", quote: "The best open world RPG in years after the path 2.0 update.", rating: 92, max_rating: 100 },
        ],
        user_reviews: [
            { username: "NightCityFan", comment: "Absolutely stunning after the 2.0 update.", rating: 10 },
        ],
        modes: [{ mode_title: "STORY MODE" }, { mode_title: "HARD MODE" }],
        awards_and_achievements: [{ aa_pt: "Best Narrative — BAFTA 2021" }],
        get_game: { affiliate_links: "https://www.gog.com/game/cyberpunk_2077" },
    },
    "uncharted-4": {
        meta: { slug: "uncharted-4", status: "published", publish_at: "2026-01-20" },
        theme: {
            primary: "#c29b38",
            primaryDark: "#9c7924",
            primaryLight: "#dcb754",
            bgPage: "#fcf9f2",
            bgSection: "#f7f0e1",
            border: "#e6d5b8",
            textHeading: "#8b6d17",
        },
        hero: {
            game_title: "UNCHARTED 4: A THIEF'S END",
            game_desc_short: "Several years after his last adventure, retired fortune hunter Nathan Drake is forced back into the world of thieves.",
            background_img: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1200&q=80",
        },
        game_info: {
            developer: "Naughty Dog",
            publisher: "Sony Interactive Entertainment",
            release_date: "May 10, 2016",
            genres: "Action-Adventure · Third-Person Shooter",
            platforms: "PS4 · PS5 · PC",
            profile_size_photo: placeholderWhite,
        },
        storyline: { paragraphs: "Retired from fortune hunting, Nathan Drake is suddenly forced back into the world of thieves. With the stakes much more personal, Drake embarks on a globe-trotting journey in pursuit of a historical conspiracy behind a fabled pirate treasure. His greatest adventure will test his physical limits, his resolve, and ultimately what he's willing to sacrifice to save the ones he loves." },
        gameplay: [
            { gameplay_title: "CLIMBING & EXPLORATION", gameplay_title_desc: "Scale massive ruins and swing across treacherous chasms.", paragraph: "Use Drake's rope hook and piton to find new traversal paths." },
            { gameplay_title: "DYNAMIC COMBAT", gameplay_title_desc: "Use stealth, gunplay, and melee to tackle enemies in open arenas.", paragraph: "Move dynamically between cover and use verticality to outsmart opponents." },
        ],
        quick_control_overview: [
            { qco_title: "TRAVERSAL", qco_title_desc: "L-Stick to move. X to Jump. L1 to throw grapple hook." },
            { qco_title: "COMBAT", qco_title_desc: "L2 to Aim. R2 to Shoot. Square to Punch." },
        ],
        system_requirement: {
            os_min: "Windows 10 64-bit", os_rec: "Windows 11 64-bit",
            processor_min: "Intel i5-4770", processor_rec: "Intel i7-4770",
            memory_min: "8 GB RAM", memory_rec: "16 GB RAM",
            graphics_min: "GTX 960", graphics_rec: "GTX 1060",
            storage_min: "126 GB SSD", storage_rec: "126 GB SSD",
            directx_min: "DirectX 12", directx_rec: "DirectX 12",
        },
        expert_reviews: [
            { site: "IGN", quote: "A masterpiece of storytelling, design, and graphical prowess.", rating: 10, max_rating: 10 },
        ],
        user_reviews: [
            { username: "DrakeFanatic", comment: "The best ending to a legendary franchise.", rating: 10 },
        ],
        modes: [{ mode_title: "CAMPAIGN" }, { mode_title: "MULTIPLAYER" }],
        awards_and_achievements: [{ aa_pt: "Best Narrative — The Game Awards 2016" }],
        get_game: { affiliate_links: "https://www.playstation.com/en-us/games/uncharted-4-a-thiefs-end/" },
    },
    "detroit-human": {
        meta: { slug: "detroit-human", status: "published", publish_at: "2026-01-22" },
        theme: {
            primary: "#007acc",
            primaryDark: "#005999",
            primaryLight: "#3394db",
            bgPage: "#f2f7fa",
            bgSection: "#e6eff5",
            border: "#bcd6e7",
            textHeading: "#005999",
        },
        hero: {
            game_title: "DETROIT: BECOME HUMAN",
            game_desc_short: "Detroit 2038. Technology has evolved to a point where human-like androids are everywhere.",
            background_img: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80",
        },
        game_info: {
            developer: "Quantic Dream",
            publisher: "Sony Interactive / Quantic Dream",
            release_date: "May 25, 2018",
            genres: "Adventure · Interactive Storytelling",
            platforms: "PS4 · PC",
            profile_size_photo: placeholderWhite,
        },
        storyline: { paragraphs: "Detroit 2038. Technology has evolved to a point where human-like androids are everywhere. They speak, move and behave like human beings, but they are only machines in service of humans. Play three distinct androids and see a world at the brink of chaos – perhaps our future – through their eyes." },
        gameplay: [
            { gameplay_title: "CHOICE-DRIVEN NARRATIVE", gameplay_title_desc: "Every choice you make shapes a branching storyline with thousands of paths.", paragraph: "Consequences are permanent, and characters can live or die based on your actions." },
            { gameplay_title: "INVESTIGATION & ANALYSIS", gameplay_title_desc: "Reconstruct crime scenes as Connor, the advanced prototype investigator.", paragraph: "Scan for clues, run bio-chemical analysis, and reconstruct past events in real-time." },
        ],
        quick_control_overview: [
            { qco_title: "CHOICES", qco_title_desc: "Mouse/Right-Stick to choose dialogue and action choices." },
            { qco_title: "QTE", qco_title_desc: "Press prompt buttons in quick succession during action scenes." },
        ],
        system_requirement: {
            os_min: "Windows 10 64-bit", os_rec: "Windows 10 64-bit",
            processor_min: "Intel i5-2300", processor_rec: "Intel i5-6600",
            memory_min: "8 GB RAM", memory_rec: "16 GB RAM",
            graphics_min: "GTX 780", graphics_rec: "GTX 1060",
            storage_min: "55 GB", storage_rec: "55 GB",
            directx_min: "DirectX 11", directx_rec: "DirectX 11",
        },
        expert_reviews: [
            { site: "GameSpot", quote: "A compelling story with an astonishing level of detail.", rating: 8, max_rating: 10 },
        ],
        user_reviews: [
            { username: "Android99", comment: "Connor is the best character ever. Absolute masterpiece.", rating: 9 },
        ],
        modes: [{ mode_title: "CASUAL" }, { mode_title: "EXPERIENCED" }],
        awards_and_achievements: [{ aa_pt: "Best Soundtrack — Game Critics Awards 2018" }],
        get_game: { affiliate_links: "https://store.steampowered.com/app/1150640/Detroit_Become_Human/" },
    },
    "a-way-out": {
        meta: { slug: "a-way-out", status: "published", publish_at: "2026-01-25" },
        theme: {
            primary: "#ff5722",
            primaryDark: "#e64a19",
            primaryLight: "#ff7043",
            bgPage: "#121212",
            bgSection: "#1a1a1a",
            border: "#2c2c2c",
            textHeading: "#ff5722",
        },
        hero: {
            game_title: "A WAY OUT",
            game_desc_short: "An exclusively co-op adventure where you play the role of one of two prisoners making their daring escape.",
            background_img: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80",
        },
        game_info: {
            developer: "Hazelight Studios",
            publisher: "Electronic Arts",
            release_date: "March 23, 2018",
            genres: "Co-op · Action-Adventure",
            platforms: "PC · PS4 · Xbox One",
            profile_size_photo: placeholderWhite,
        },
        storyline: { paragraphs: "A Way Out is an exclusively co-op adventure where you play the role of one of two prisoners making their daring escape from prison. What begins as a thrilling breakout quickly turns into an unpredictable, emotional adventure unlike anything seen or played before." },
        gameplay: [
            { gameplay_title: "EXCLUSIVE CO-OP", gameplay_title_desc: "Designed entirely to be played with a friend, locally or online.", paragraph: "Work together to solve puzzles, distract guards, and overcome obstacles." },
            { gameplay_title: "SPLIT-SCREEN NARRATIVE", gameplay_title_desc: "Watch the story unfold from both perspectives at the same time.", paragraph: "Coordinate actions and execute precise timing to succeed." },
        ],
        quick_control_overview: [
            { qco_title: "MOVEMENT", qco_title_desc: "WASD to move. Space to jump." },
            { qco_title: "COOP ACTION", qco_title_desc: "Hold E to interact with teammate or shared objects." },
        ],
        system_requirement: {
            os_min: "Windows 7 64-bit", os_rec: "Windows 10 64-bit",
            processor_min: "Intel i3-2100", processor_rec: "Intel i5-3570K",
            memory_min: "8 GB RAM", memory_rec: "8 GB RAM",
            graphics_min: "GTX 650 Ti", graphics_rec: "GTX 960",
            storage_min: "25 GB", storage_rec: "25 GB",
            directx_min: "DirectX 11", directx_rec: "DirectX 11",
        },
        expert_reviews: [
            { site: "PCGamer", quote: "A brilliant co-op experiment that everyone should play.", rating: 85, max_rating: 100 },
        ],
        user_reviews: [
            { username: "CoopFan", comment: "Amazing story, played it with my brother. We cried.", rating: 10 },
        ],
        modes: [{ mode_title: "LOCAL CO-OP" }, { mode_title: "ONLINE CO-OP" }],
        awards_and_achievements: [{ aa_pt: "BAFTA Games Award for Multiplayer 2019" }],
        get_game: { affiliate_links: "https://www.ea.com/games/a-way-out" },
    },
    "spiderman-remastered": {
        meta: { slug: "spiderman-remastered", status: "published", publish_at: "2026-01-28" },
        theme: {
            primary: "#e53935",
            primaryDark: "#b71c1c",
            primaryLight: "#ef5350",
            bgPage: "#fbebeb",
            bgSection: "#f7d5d5",
            border: "#f0b2b2",
            textHeading: "#b71c1c",
        },
        hero: {
            game_title: "MARVEL'S SPIDER-MAN REMASTERED",
            game_desc_short: "In Marvel’s Spider-Man Remastered, the worlds of Peter Parker and Spider-Man collide in an original action-packed story.",
            background_img: "https://images.unsplash.com/photo-1608889175123-8ec330b86f84?auto=format&fit=crop&w=1200&q=80",
        },
        game_info: {
            developer: "Insomniac Games",
            publisher: "Sony Interactive Entertainment",
            release_date: "August 12, 2022 (PC)",
            genres: "Action · Open World · Adventure",
            platforms: "PS5 · PC",
            profile_size_photo: placeholderWhite,
        },
        storyline: { paragraphs: "In Marvel's Spider-Man Remastered, we meet an experienced Peter Parker who's more masterful at fighting big crime in Marvel's New York. At the same time, he’s struggling to balance his chaotic personal life and career while the fate of Marvel's New York rests upon his shoulders." },
        gameplay: [
            { gameplay_title: "DYNAMIC WEB SWINGING", gameplay_title_desc: "Feel the rush of high-speed traversal through Marvel's New York.", paragraph: "Use webs, parkour, and acrobatics to navigate the skyline effortlessly." },
            { gameplay_title: "CINEMATIC COMBAT", gameplay_title_desc: "Improvise combat combos using webs, environmental hazards, and gadgets.", paragraph: "Dodge attacks using Spidey-sense and execute spectacular finishers." },
        ],
        quick_control_overview: [
            { qco_title: "SWINGING", qco_title_desc: "Hold Shift to web swing. Space to jump/web zip." },
            { qco_title: "COMBAT", qco_title_desc: "Left-click to attack. Right-click to dodge. E to use gadgets." },
        ],
        system_requirement: {
            os_min: "Windows 10 64-bit", os_rec: "Windows 10 64-bit",
            processor_min: "Intel i3-4160", processor_rec: "Intel i5-4670",
            memory_min: "8 GB RAM", memory_rec: "16 GB RAM",
            graphics_min: "GTX 950", graphics_rec: "GTX 1060",
            storage_min: "75 GB SSD", storage_rec: "75 GB SSD",
            directx_min: "DirectX 12", directx_rec: "DirectX 12",
        },
        expert_reviews: [
            { site: "IGN", quote: "Spider-Man Remastered is a beautiful showcase on PC.", rating: 9, max_rating: 10 },
        ],
        user_reviews: [
            { username: "SpideyFan", comment: "Web-swinging feels absolutely amazing.", rating: 10 },
        ],
        modes: [{ mode_title: "FRIENDLY NEIGHBORHOOD" }, { mode_title: "AMAZING" }, { mode_title: "SPECTACULAR" }, { mode_title: "ULTIMATE" }],
        awards_and_achievements: [{ aa_pt: "Best Action Game Nominee — TGA 2018" }],
        get_game: { affiliate_links: "https://store.steampowered.com/app/1817070/Marvels_SpiderMan_Remastered/" },
    },
};

// Default export — Valorant is the featured game
export const gamePostData = GAMES.valorant;
