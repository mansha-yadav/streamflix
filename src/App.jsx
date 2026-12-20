import React, { useState, useRef, useEffect } from 'react';
import {
  Play,
  Plus,
  Check,
  Info,
  Search,
  Bell,
  ChevronLeft,
  ChevronRight,
  X,
  Volume2,
  VolumeX,
  Star,
  ThumbsUp,
  Share2,
  Subtitles,
  Pause,
  Maximize2,
  Film,
  Tv,
  Sparkles,
  Flame,
  Bookmark
} from 'lucide-react';

// --- MOCK CATALOG DATA ---
const MEDIA_CATALOG = [
  {
    id: 1,
    title: 'CYBER HORIZON: 2099',
    type: 'movie',
    tagline: 'In a city ruled by algorithms, one rogue memory changes everything.',
    description:
      'When a neural-archivist uncovers an encrypted memory shard from before the Great Blackout, she becomes the prime target of Neo-Kyoto’s ruthless syndicate and must team up with an exiled android detective.',
    backdrop:
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1920&q=85',
    poster:
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80',
    rating: '8.9',
    match: '98% Match',
    year: 2026,
    duration: '2h 24m',
    maturity: '16+',
    quality: '4K Ultra HD',
    genres: ['Sci-Fi', 'Cyberpunk', 'Action'],
    trendingRank: 1,
    isNew: true,
    isFeatured: true,
    cast: ['Elena Vance', 'Kenji Sato', 'Marcus Thorne', 'Aria Chen'],
    director: 'Denis Kurosawa',
    accentColor: '#e50914'
  },
  {
    id: 2,
    title: 'THE CROWN OF ASHES',
    type: 'series',
    tagline: 'Empires fall. Bloodlines endure.',
    description:
      'Set across three warring coastal kingdoms, a deposed strategist forms an unlikely alliance with a pirate queen to reclaim an ancient obsidian throne before winter seals the straits.',
    backdrop:
      'https://images.unsplash.com/photo-1519074069444-1ba4fff66d16?auto=format&fit=crop&w=1920&q=85',
    poster:
      'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=600&q=80',
    rating: '9.2',
    match: '99% Match',
    year: 2025,
    duration: '3 Seasons',
    maturity: '18+',
    quality: '4K HDR',
    genres: ['Drama', 'Fantasy', 'Thriller'],
    trendingRank: 2,
    isNew: false,
    isFeatured: true,
    cast: ['Julian Mercer', 'Freya Lindqvist', 'Idris Sterling', 'Clara Moreau'],
    director: 'Harriet Vance',
    seasons: 3,
    episodes: [
      { ep: 1, title: 'The Obsidian Oath', duration: '58m', desc: 'A royal banquet turns deadly when an exiled heir returns with a fleet.' },
      { ep: 2, title: 'Salt & Iron', duration: '54m', desc: 'Lady Mara negotiates a perilous truce in the smuggler ports of Vael.' },
      { ep: 3, title: 'Whispers in the Keep', duration: '61m', desc: 'A spy inside the high council leaks the king’s northern battle plans.' },
      { ep: 4, title: 'Winter’s Edge', duration: '65m', desc: 'Both armies clash at the frozen causeway under a blood eclipse.' }
    ]
  },
  {
    id: 3,
    title: 'VOID RUNNERS',
    type: 'movie',
    tagline: 'Beyond Jupiter, nobody hears the distress signal.',
    description:
      'A deep-space salvage crew boards an abandoned luxury starliner drifting near Europa, only to discover its AI has evolved into a sentient predator.',
    backdrop:
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1920&q=85',
    poster:
      'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=600&q=80',
    rating: '8.5',
    match: '95% Match',
    year: 2026,
    duration: '2h 08m',
    maturity: '16+',
    quality: 'Dolby Vision',
    genres: ['Sci-Fi', 'Horror', 'Thriller'],
    trendingRank: 3,
    isNew: true,
    isFeatured: true,
    cast: ['Liam O’Connor', 'Zoe Saldana-Cruz', 'Dev Patel-Rao'],
    director: 'Rian Castellano',
    episodes: []
  },
  {
    id: 4,
    title: 'MIDNIGHT IN MUMBAI',
    type: 'series',
    tagline: 'Every neon street hides a billion-dollar secret.',
    description:
      'An ambitious investigative journalist and a disillusioned narcotics detective untangle a high-stakes financial conspiracy stretching from Colaba penthouses to underground docks.',
    backdrop:
      'https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=1920&q=85',
    poster:
      'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=600&q=80',
    rating: '9.0',
    match: '97% Match',
    year: 2026,
    duration: '2 Seasons',
    maturity: '16+',
    quality: '4K Ultra HD',
    genres: ['Crime', 'Drama', 'Mystery'],
    trendingRank: 4,
    isNew: true,
    cast: ['Vikramaditya Sen', 'Meera Kapoor', 'Kabir Bedi-Jr', 'Ananya Roy'],
    director: 'Zoya Merchant',
    episodes: [
      { ep: 1, title: 'Monsoon Ledger', duration: '49m', desc: 'A whistleblower vanishes hours before handing over offshore bank keys.' },
      { ep: 2, title: 'Marine Drive Shadows', duration: '52m', desc: 'Inspector Rao connects three seemingly unrelated harbour accidents.' },
      { ep: 3, title: 'The Syndicate', duration: '47m', desc: 'Anya goes undercover at an exclusive charity auction.' }
    ]
  },
  {
    id: 5,
    title: 'APEX VELOCITY',
    type: 'movie',
    tagline: '350 km/h. Zero margin for error.',
    description:
      'After a career-threatening crash, a former Formula champion returns to mentor a reckless street-racing prodigy for the ultimate endurance race across the Swiss Alps.',
    backdrop:
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1920&q=85',
    poster:
      'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=600&q=80',
    rating: '8.4',
    match: '93% Match',
    year: 2025,
    duration: '2h 15m',
    maturity: '13+',
    quality: '4K Ultra HD',
    genres: ['Action', 'Sports', 'Drama'],
    trendingRank: 5,
    isNew: false,
    cast: ['Lucas Rossi', 'Noah Becker', 'Sienna Brooks'],
    director: 'Matteo Conti'
  },
  {
    id: 6,
    title: 'ECHOES OF SILENCE',
    type: 'series',
    tagline: 'Some memories refuse to stay buried.',
    description:
      'In a remote Norwegian fjord town, the sudden reappearance of a missing linguist triggers eerie acoustic anomalies that reveal a decades-old cold war experiment.',
    backdrop:
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=85',
    poster:
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80',
    rating: '8.8',
    match: '96% Match',
    year: 2025,
    duration: '1 Season',
    maturity: '16+',
    quality: '4K HDR',
    genres: ['Mystery', 'Sci-Fi', 'Drama'],
    trendingRank: 6,
    isNew: false,
    cast: ['Astrid Holm', 'Soren Lind', 'Mads Thomsen'],
    director: 'Anders Solberg',
    episodes: [
      { ep: 1, title: 'Frequency 19', duration: '56m', desc: 'Strange radio broadcasts interrupt emergency channels across the valley.' },
      { ep: 2, title: 'Sub-Zero', duration: '51m', desc: 'Dr. Holm discovers a sealed bunker beneath the weather station.' },
      { ep: 3, title: 'Resonance', duration: '59m', desc: 'Townspeople begin experiencing shared dreams from 1984.' }
    ]
  },
  {
    id: 7,
    title: 'SAMURAI OF THE RED MOON',
    type: 'movie',
    tagline: 'One blade against an empire of shadows.',
    description:
      'During the twilight of the Edo period, a blind swordsmith must escort a young cartographer carrying maps that could prevent a devastating civil war.',
    backdrop:
      'https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&w=1920&q=85',
    poster:
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80',
    rating: '9.1',
    match: '98% Match',
    year: 2024,
    duration: '2h 32m',
    maturity: '16+',
    quality: '4K Ultra HD',
    genres: ['Action', 'Drama', 'Historical'],
    isNew: false,
    cast: ['Hiroshi Takeda', 'Hana Mori', 'Ren Watanabe'],
    director: 'Takeshi Shinoda'
  },
  {
    id: 8,
    title: 'SILICON HEIST',
    type: 'series',
    tagline: 'Code is the new gold.',
    description:
      'Four brilliant MIT dropouts engineer an untraceable quantum algorithm to expose a corrupt tech billionaire, sparking an international cyber-manhunt.',
    backdrop:
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1920&q=85',
    poster:
      'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=600&q=80',
    rating: '8.7',
    match: '94% Match',
    year: 2026,
    duration: '2 Seasons',
    maturity: '13+',
    quality: '4K Ultra HD',
    genres: ['Thriller', 'Crime', 'Drama'],
    isNew: true,
    cast: ['Ethan Park', 'Maya Lin', 'Caleb Vance', 'Nadia Al-Mansoor'],
    director: 'Sam Esmail-inspired',
    episodes: [
      { ep: 1, title: 'Zero Day', duration: '45m', desc: 'A 48-hour hackathon turns into a real-world infiltration.' },
      { ep: 2, title: 'Air-Gapped', duration: '48m', desc: 'The crew must physically breach a Swiss data vault.' },
      { ep: 3, title: 'Kernel Panic', duration: '50m', desc: 'Federal agents trace an IP address back to their safe house.' }
    ]
  },
  {
    id: 9,
    title: 'SOLARIS DRIFT',
    type: 'movie',
    tagline: 'Light takes eight minutes. Hope takes a lifetime.',
    description:
      'An astrophysicist aboard a solar observation station races to stabilize a failing magnetic shield before a massive coronal ejection strikes Earth.',
    backdrop:
      'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1920&q=85',
    poster:
      'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?auto=format&fit=crop&w=600&q=80',
    rating: '8.6',
    match: '92% Match',
    year: 2024,
    duration: '2h 11m',
    maturity: '13+',
    quality: 'Dolby Vision',
    genres: ['Sci-Fi', 'Drama'],
    isNew: false,
    cast: ['Claire Bennett', 'Omar Sharif-Jr', 'David Cross'],
    director: 'Alfonso Vega'
  },
  {
    id: 10,
    title: 'VELVET NOIR',
    type: 'series',
    tagline: 'Jazz, smoke, and murder in 1950s Paris.',
    description:
      'A charismatic nightclub singer teams up with an American expat private eye to solve high-society disappearances in post-war Paris.',
    backdrop:
      'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1920&q=85',
    poster:
      'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80',
    rating: '8.9',
    match: '96% Match',
    year: 2025,
    duration: '2 Seasons',
    maturity: '16+',
    quality: '4K HDR',
    genres: ['Crime', 'Mystery', 'Drama'],
    isNew: false,
    cast: ['Camille Laurent', 'Jack Miller', 'Henri Cassel'],
    director: 'Lucie Delacroix',
    episodes: [
      { ep: 1, title: 'Blue Note Blues', duration: '53m', desc: 'A famed painter leaves a cryptic sketch on a cocktail napkin before vanishing.' },
      { ep: 2, title: 'Left Bank Secrets', duration: '55m', desc: 'Camille infiltrates an underground art smuggling ring.' }
    ]
  },
  {
    id: 11,
    title: 'WILDERNESS PROTOCOL',
    type: 'movie',
    tagline: 'Nature doesn’t negotiate.',
    description:
      'Stranded in the Alaskan backcountry after a helicopter crash, two estranged brothers must survive sub-zero blizzards and a relentless pack of apex predators.',
    backdrop:
      'https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?auto=format&fit=crop&w=1920&q=85',
    poster:
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=600&q=80',
    rating: '8.3',
    match: '91% Match',
    year: 2025,
    duration: '1h 58m',
    maturity: '16+',
    quality: '4K Ultra HD',
    genres: ['Action', 'Thriller'],
    isNew: false,
    cast: ['Chris Hemsworth-style', 'Tom Hardy-style'],
    director: 'Alejandro Torres'
  },
  {
    id: 12,
    title: 'CHEF’S TABLE: TOKYO NIGHTS',
    type: 'series',
    tagline: 'Perfection served at 2:00 AM.',
    description:
      'An intimate, mouth-watering culinary journey inside Tokyo’s hidden late-night ramen alleys, Michelin-starred sushi counters, and third-generation izakayas.',
    backdrop:
      'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1920&q=85',
    poster:
      'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=600&q=80',
    rating: '9.4',
    match: '99% Match',
    year: 2026,
    duration: '1 Season',
    maturity: 'G',
    quality: '4K Dolby Vision',
    genres: ['Documentary', 'Drama'],
    isNew: true,
    cast: ['Chef Jiro Takahashi', 'Chef Mei Watanabe'],
    director: 'David Gelb-inspired',
    episodes: [
      { ep: 1, title: 'The 40-Year Broth', duration: '42m', desc: 'Inside Shinjuku’s tiniest six-seat ramen counter.' },
      { ep: 2, title: 'Knife & Soul', duration: '46m', desc: 'A master bladesmith and a sushi chef collaborate on precision.' }
    ]
  }
];

// --- HELPER: SIMULATED TRAILER PLAYER ---
const TrailerPlayer = ({ item, onClose }) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(18);
  const [subtitles, setSubtitles] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 0.5));
    }, 250);
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div className="relative w-full aspect-video bg-black overflow-hidden select-none group">
      {/* Animated Ken Burns Backdrop simulating 4K video playback */}
      <img
        src={item.backdrop}
        alt={item.title}
        className={`w-full h-full object-cover transition-transform duration-[12000ms] ease-linear ${
          isPlaying ? 'scale-110 brightness-75' : 'scale-100 brightness-50'
        }`}
      />

      {/* Cinematic Vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60" />

      {/* Top Overlay Bar */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-20">
        <div className="flex items-center gap-2.5 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
          <span className="w-2 h-2 rounded-full bg-red-600 animate-ping" />
          <span className="text-xs font-semibold tracking-wider uppercase text-white/90">
            Official Trailer • {item.quality}
          </span>
        </div>

        {onClose && (
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-black/70 hover:bg-red-600 text-white transition"
            title="Exit Trailer"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Center Play/Pause Overlay */}
      <button
        onClick={() => setIsPlaying(!isPlaying)}
        className="absolute inset-0 flex items-center justify-center z-10 group/btn"
      >
        <div
          className={`w-16 h-16 rounded-full bg-red-600/90 flex items-center justify-center text-white shadow-2xl shadow-red-600/40 transition-all duration-300 ${
            isPlaying ? 'opacity-0 group-hover/btn:opacity-100 scale-90 group-hover/btn:scale-100' : 'opacity-100 scale-100'
          }`}
        >
          {isPlaying ? <Pause className="w-7 h-7 fill-white" /> : <Play className="w-7 h-7 fill-white ml-1" />}
        </div>
      </button>

      {/* Dynamic Subtitles Simulation */}
      {subtitles && (
        <div className="absolute bottom-16 left-0 right-0 flex justify-center px-6 pointer-events-none z-20">
          <p className="bg-black/75 text-white/95 text-sm md:text-base px-4 py-1.5 rounded font-medium tracking-wide text-center max-w-xl shadow-lg">
            {progress < 33
              ? `"${item.tagline}"`
              : progress < 66
              ? `[Dramatic orchestral score swells] — Directed by ${item.director}`
              : `Streaming exclusively on STREAMFLIX in ${item.quality}.`}
          </p>
        </div>
      )}

      {/* Bottom Controls Bar */}
      <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/95 to-transparent z-20">
        {/* Progress Scrubber */}
        <div
          className="w-full h-1.5 bg-white/25 rounded-full cursor-pointer mb-3 overflow-hidden group/bar"
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const clickPct = ((e.clientX - rect.left) / rect.width) * 100;
            setProgress(Math.max(0, Math.min(100, clickPct)));
          }}
        >
          <div
            className="h-full bg-red-600 relative transition-all duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex items-center justify-between text-white">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsPlaying(!isPlaying)} className="hover:text-red-500 transition">
              {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-current" />}
            </button>
            <button onClick={() => setIsMuted(!isMuted)} className="hover:text-red-500 transition">
              {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            </button>
            <span className="text-xs text-zinc-400 font-mono">
              00:{String(Math.floor((progress / 100) * 59)).padStart(2, '0')} / 02:15
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Audio Equalizer Animation */}
            {isPlaying && !isMuted && (
              <div className="flex items-end gap-0.5 h-3.5 mr-2">
                <span className="w-0.5 bg-red-500 animate-pulse h-full" />
                <span className="w-0.5 bg-red-500 animate-bounce h-2/3" />
                <span className="w-0.5 bg-red-500 animate-pulse h-4/5" />
              </div>
            )}
            <button
              onClick={() => setSubtitles(!subtitles)}
              className={`p-1.5 rounded transition ${subtitles ? 'text-red-500 bg-white/10' : 'text-zinc-400 hover:text-white'}`}
              title="Toggle Subtitles"
            >
              <Subtitles className="w-4 h-4" />
            </button>
            <Maximize2 className="w-4 h-4 text-zinc-400 hover:text-white cursor-pointer" />
          </div>
        </div>
      </div>
    </div>
  );
};

// --- MEDIA CARD COMPONENT ---
const MediaCard = ({ item, inWatchlist, onToggleWatchlist, onSelect, rank }) => {
  return (
    <div
      onClick={() => onSelect(item)}
      className="group relative flex-none w-[170px] sm:w-[210px] md:w-[240px] rounded-lg overflow-hidden bg-zinc-900 cursor-pointer transition-all duration-300 hover:scale-105 hover:z-20 hover:shadow-2xl hover:shadow-black/90 border border-white/5 hover:border-white/20"
    >
      {/* Poster / Thumbnail */}
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <img
          src={item.backdrop}
          alt={item.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

        {/* Top Badges */}
        <div className="absolute top-2 left-2 right-2 flex items-center justify-between">
          {rank ? (
            <span className="px-2 py-0.5 text-[11px] font-black bg-red-600 text-white rounded shadow">
              TOP #{rank}
            </span>
          ) : item.isNew ? (
            <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-red-600 text-white rounded shadow">
              New
            </span>
          ) : (
            <span />
          )}

          <span className="px-1.5 py-0.5 text-[10px] font-semibold bg-black/70 backdrop-blur-sm text-zinc-200 rounded border border-white/10">
            {item.type === 'series' ? 'SERIES' : 'MOVIE'}
          </span>
        </div>

        {/* Hover Quick Play Circle */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="w-11 h-11 rounded-full bg-white/95 text-black flex items-center justify-center shadow-lg transform scale-75 group-hover:scale-100 transition-transform">
            <Play className="w-5 h-5 fill-black ml-0.5" />
          </div>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-bold text-sm text-white truncate group-hover:text-red-500 transition-colors">
            {item.title}
          </h3>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleWatchlist(item.id);
            }}
            className={`p-1.5 rounded-full border transition shrink-0 ${
              inWatchlist
                ? 'bg-red-600 border-red-600 text-white'
                : 'bg-zinc-800/90 border-white/20 text-zinc-300 hover:border-white hover:text-white'
            }`}
            title={inWatchlist ? 'Remove from My List' : 'Add to My List'}
          >
            {inWatchlist ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* Meta Row */}
        <div className="flex items-center gap-2 mt-1.5 text-[11px] font-medium">
          <span className="text-emerald-400 font-bold">{item.match}</span>
          <span className="px-1 border border-zinc-600 text-zinc-400 rounded text-[10px]">
            {item.maturity}
          </span>
          <span className="text-zinc-400">{item.duration}</span>
        </div>

        {/* Genre Pills */}
        <div className="flex items-center gap-1.5 mt-2 overflow-hidden">
          {item.genres.slice(0, 3).map((genre, idx) => (
            <span key={genre} className="text-[11px] text-zinc-400 flex items-center gap-1.5 truncate">
              {idx > 0 && <span className="w-1 h-1 rounded-full bg-zinc-600" />}
              {genre}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

// --- HORIZONTAL CAROUSEL ROW ---
const ContentRow = ({ title, icon: Icon, items, watchlist, onToggleWatchlist, onSelect, showRank = false }) => {
  const rowRef = useRef(null);

  if (!items || items.length === 0) return null;

  const scroll = (direction) => {
    if (!rowRef.current) return;
    const { scrollLeft, clientWidth } = rowRef.current;
    const scrollAmount = direction === 'left' ? -clientWidth * 0.8 : clientWidth * 0.8;
    rowRef.current.scrollTo({ left: scrollLeft + scrollAmount, behavior: 'smooth' });
  };

  return (
    <section className="relative group/row py-3">
      <div className="flex items-center justify-between px-4 md:px-12 mb-3">
        <div className="flex items-center gap-2">
          {Icon && <Icon className="w-5 h-5 text-red-600" />}
          <h2 className="text-lg md:text-xl font-bold text-white tracking-tight">{title}</h2>
          <span className="text-xs text-zinc-500 font-medium ml-1">({items.length})</span>
        </div>
      </div>

      <div className="relative">
        {/* Left Scroll Arrow */}
        <button
          onClick={() => scroll('left')}
          className="hidden md:flex items-center justify-center absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-black/90 to-transparent text-white opacity-0 group-hover/row:opacity-100 transition-opacity z-30 hover:text-red-500"
          aria-label="Scroll Left"
        >
          <ChevronLeft className="w-8 h-8" />
        </button>

        {/* Scrollable Cards Track */}
        <div
          ref={rowRef}
          className="flex gap-3.5 md:gap-4 overflow-x-auto px-4 md:px-12 pb-4 pt-1 scroll-smooth no-scrollbar"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {items.map((item, index) => (
            <MediaCard
              key={item.id}
              item={item}
              rank={showRank ? index + 1 : null}
              inWatchlist={watchlist.includes(item.id)}
              onToggleWatchlist={onToggleWatchlist}
              onSelect={onSelect}
            />
          ))}
        </div>

        {/* Right Scroll Arrow */}
        <button
          onClick={() => scroll('right')}
          className="hidden md:flex items-center justify-center absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-black/90 to-transparent text-white opacity-0 group-hover/row:opacity-100 transition-opacity z-30 hover:text-red-500"
          aria-label="Scroll Right"
        >
          <ChevronRight className="w-8 h-8" />
        </button>
      </div>
    </section>
  );
};

// --- DETAIL & TRAILER MODAL ---
const DetailModal = ({ item, inWatchlist, onToggleWatchlist, onClose, onSelectRelated }) => {
  const [playingTrailer, setPlayingTrailer] = useState(false);
  const [liked, setLiked] = useState(false);
  const [activeEpisode, setActiveEpisode] = useState(1);

  useEffect(() => {
    setPlayingTrailer(false);
    setActiveEpisode(1);
  }, [item]);

  if (!item) return null;

  const relatedItems = MEDIA_CATALOG.filter(
    (m) => m.id !== item.id && m.genres.some((g) => item.genres.includes(g))
  ).slice(0, 3);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-3 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#181818] text-white rounded-2xl overflow-hidden shadow-2xl border border-white/10 my-auto animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        {!playingTrailer && (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-30 w-9 h-9 rounded-full bg-black/70 hover:bg-red-600 text-white flex items-center justify-center transition"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        {/* Top Banner or Interactive Trailer */}
        {playingTrailer ? (
          <TrailerPlayer item={item} onClose={() => setPlayingTrailer(false)} />
        ) : (
          <div className="relative h-[260px] sm:h-[380px] w-full">
            <img
              src={item.backdrop}
              alt={item.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-[#181818]/40 to-transparent" />

            <div className="absolute bottom-6 left-6 right-6">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-red-600 font-black tracking-widest text-xs uppercase">
                  STREAMFLIX {item.type === 'series' ? 'ORIGINAL SERIES' : 'ORIGINAL FILM'}
                </span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-black tracking-tight mb-4">
                {item.title}
              </h2>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={() => setPlayingTrailer(true)}
                  className="flex items-center gap-2 bg-white hover:bg-zinc-200 text-black font-bold px-6 py-2.5 rounded-md transition shadow-lg"
                >
                  <Play className="w-5 h-5 fill-black" />
                  Play Trailer
                </button>

                <button
                  onClick={() => onToggleWatchlist(item.id)}
                  className="flex items-center gap-2 bg-zinc-800/90 hover:bg-zinc-700 text-white font-semibold px-4 py-2.5 rounded-md border border-white/20 transition"
                >
                  {inWatchlist ? (
                    <>
                      <Check className="w-5 h-5 text-emerald-400" />
                      In My List
                    </>
                  ) : (
                    <>
                      <Plus className="w-5 h-5" />
                      My List
                    </>
                  )}
                </button>

                <button
                  onClick={() => setLiked(!liked)}
                  className={`p-2.5 rounded-full border transition ${
                    liked
                      ? 'bg-red-600/20 border-red-500 text-red-500'
                      : 'bg-zinc-800/80 border-white/20 text-zinc-300 hover:text-white'
                  }`}
                  title="Rate this title"
                >
                  <ThumbsUp className="w-5 h-5" />
                </button>

                <button
                  onClick={() => navigator.clipboard?.writeText(window.location.href)}
                  className="p-2.5 rounded-full bg-zinc-800/80 border border-white/20 text-zinc-300 hover:text-white transition"
                  title="Copy Link"
                >
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Details Body */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Left Synopsis */}
            <div className="md:col-span-2 space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-sm">
                <span className="text-emerald-400 font-bold">{item.match}</span>
                <span className="text-zinc-300">{item.year}</span>
                <span className="px-1.5 py-0.5 border border-zinc-600 text-xs rounded text-zinc-300">
                  {item.maturity}
                </span>
                <span className="text-zinc-300">{item.duration}</span>
                <span className="px-1.5 py-0.5 bg-white/10 text-xs font-semibold rounded text-zinc-200">
                  {item.quality}
                </span>
                <span className="flex items-center gap-1 text-amber-400 font-semibold">
                  <Star className="w-4 h-4 fill-amber-400" /> {item.rating}
                </span>
              </div>

              <p className="text-zinc-200 text-sm sm:text-base leading-relaxed">
                {item.description}
              </p>
            </div>

            {/* Right Metadata */}
            <div className="space-y-2.5 text-sm bg-zinc-900/70 p-4 rounded-xl border border-white/5">
              <div>
                <span className="text-zinc-500">Cast: </span>
                <span className="text-zinc-200">{item.cast.join(', ')}</span>
              </div>
              <div>
                <span className="text-zinc-500">Genres: </span>
                <span className="text-zinc-200">{item.genres.join(', ')}</span>
              </div>
              <div>
                <span className="text-zinc-500">Director: </span>
                <span className="text-zinc-200">{item.director}</span>
              </div>
            </div>
          </div>

          {/* Episodes List (if TV Series) */}
          {item.type === 'series' && item.episodes && item.episodes.length > 0 && (
            <div className="pt-4 border-t border-white/10">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold">Episodes</h3>
                <span className="text-xs text-zinc-400">{item.duration}</span>
              </div>
              <div className="space-y-2.5">
                {item.episodes.map((episode) => (
                  <div
                    key={episode.ep}
                    onClick={() => {
                      setActiveEpisode(episode.ep);
                      setPlayingTrailer(true);
                    }}
                    className={`flex items-center gap-4 p-3.5 rounded-xl cursor-pointer transition border ${
                      activeEpisode === episode.ep
                        ? 'bg-zinc-800/90 border-red-600/50'
                        : 'bg-zinc-900/50 hover:bg-zinc-800/60 border-white/5'
                    }`}
                  >
                    <span className="text-lg font-bold text-zinc-500 w-6 text-center">
                      {episode.ep}
                    </span>
                    <div className="w-10 h-10 rounded-lg bg-red-600/20 text-red-500 flex items-center justify-center shrink-0">
                      <Play className="w-4 h-4 fill-current" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="font-semibold text-sm text-white truncate">
                          {episode.title}
                        </h4>
                        <span className="text-xs text-zinc-400 shrink-0">{episode.duration}</span>
                      </div>
                      <p className="text-xs text-zinc-400 line-clamp-1 mt-1">{episode.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* More Like This */}
          {relatedItems.length > 0 && (
            <div className="pt-4 border-t border-white/10">
              <h3 className="text-lg font-bold mb-3">More Like This</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {relatedItems.map((rel) => (
                  <div
                    key={rel.id}
                    onClick={() => onSelectRelated(rel)}
                    className="bg-zinc-900 rounded-lg overflow-hidden border border-white/5 hover:border-white/20 cursor-pointer group transition"
                  >
                    <div className="relative aspect-video">
                      <img
                        src={rel.backdrop}
                        alt={rel.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute top-2 right-2 text-[10px] font-bold bg-black/75 px-1.5 py-0.5 rounded">
                        {rel.duration}
                      </span>
                    </div>
                    <div className="p-3">
                      <h4 className="font-bold text-sm truncate group-hover:text-red-500 transition">
                        {rel.title}
                      </h4>
                      <p className="text-xs text-zinc-400 line-clamp-2 mt-1">{rel.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// --- MAIN STREAMFLIX APPLICATION ---
export default function App() {
  const [activeNav, setActiveNav] = useState('Home');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [watchlist, setWatchlist] = useState([2, 4]); // Pre-populated sample favorites
  const [selectedMedia, setSelectedMedia] = useState(null);
  const [heroIndex, setHeroIndex] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  const featuredItems = MEDIA_CATALOG.filter((item) => item.isFeatured);
  const currentHero = featuredItems[heroIndex % featuredItems.length];

  // Navbar background transition on scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Auto-rotate hero spotlight every 9 seconds
  useEffect(() => {
    if (selectedMedia || searchQuery) return;
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % featuredItems.length);
    }, 9000);
    return () => clearInterval(timer);
  }, [featuredItems.length, selectedMedia, searchQuery]);

  const toggleWatchlist = (id) => {
    setWatchlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Filtered Catalog based on Nav Tab, Genre, and Search
  const filteredCatalog = MEDIA_CATALOG.filter((item) => {
    const matchesNav =
      activeNav === 'Home'
        ? true
        : activeNav === 'TV Shows'
        ? item.type === 'series'
        : activeNav === 'Movies'
        ? item.type === 'movie'
        : activeNav === 'New & Popular'
        ? item.isNew || item.trendingRank
        : activeNav === 'My List'
        ? watchlist.includes(item.id)
        : true;

    const matchesGenre =
      selectedGenre === 'All' || item.genres.includes(selectedGenre);

    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.genres.some((g) => g.toLowerCase().includes(q)) ||
      item.cast.some((c) => c.toLowerCase().includes(q));

    return matchesNav && matchesGenre && matchesSearch;
  });

  const allGenres = ['All', 'Sci-Fi', 'Action', 'Drama', 'Thriller', 'Crime', 'Mystery'];

  const navLinks = [
    { name: 'Home', icon: null },
    { name: 'TV Shows', icon: Tv },
    { name: 'Movies', icon: Film },
    { name: 'New & Popular', icon: Flame },
    { name: 'My List', icon: Bookmark }
  ];

  return (
    <div className="min-h-screen bg-[#141414] text-white font-sans selection:bg-red-600 selection:text-white pb-16">
      {/* --- STICKY GLASSMORPHIC NAVBAR --- */}
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled || searchQuery || activeNav !== 'Home'
            ? 'bg-[#141414]/95 backdrop-blur-md shadow-lg border-b border-white/5'
            : 'bg-gradient-to-b from-black/90 via-black/50 to-transparent'
        }`}
      >
        <div className="flex items-center justify-between px-4 md:px-12 h-16 md:h-20">
          {/* Left: Brand Logo + Navigation */}
          <div className="flex items-center gap-8">
            <button
              onClick={() => {
                setActiveNav('Home');
                setSelectedGenre('All');
                setSearchQuery('');
              }}
              className="flex items-center gap-1.5 text-2xl md:text-3xl font-black tracking-tighter text-red-600 hover:opacity-90 transition"
            >
              <span>STREAM</span>
              <span className="text-white">FLIX</span>
            </button>

            <nav className="hidden lg:flex items-center gap-6">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => setActiveNav(link.name)}
                  className={`text-sm font-medium transition flex items-center gap-1.5 ${
                    activeNav === link.name
                      ? 'text-white font-bold'
                      : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  {link.name}
                  {link.name === 'My List' && watchlist.length > 0 && (
                    <span className="px-1.5 py-0.2 text-[10px] font-bold bg-red-600 text-white rounded-full">
                      {watchlist.length}
                    </span>
                  )}
                </button>
              ))}
            </nav>
          </div>

          {/* Right: Search, Notifications, Profile */}
          <div className="flex items-center gap-3 md:gap-5">
            {/* Expandable Search Input */}
            <div
              className={`flex items-center transition-all duration-300 rounded-full border ${
                searchOpen || searchQuery
                  ? 'w-48 sm:w-64 bg-black/80 border-white/30 px-3 py-1.5'
                  : 'w-9 h-9 justify-center border-transparent hover:bg-white/10'
              }`}
            >
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="text-zinc-200 hover:text-white shrink-0"
                aria-label="Search"
              >
                <Search className="w-4 h-4" />
              </button>
              {(searchOpen || searchQuery) && (
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Titles, genres, cast..."
                  autoFocus
                  className="bg-transparent text-sm text-white placeholder-zinc-400 focus:outline-none ml-2 w-full"
                />
              )}
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="text-zinc-400 hover:text-white ml-1"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <button
              onClick={() => setActiveNav('New & Popular')}
              className="relative p-2 text-zinc-300 hover:text-white transition hidden sm:block"
              title="New Releases"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-600" />
            </button>

            {/* User Profile Avatar */}
            <div className="flex items-center gap-2 cursor-pointer group">
              <div className="w-8 h-8 rounded-md bg-gradient-to-br from-red-600 to-rose-900 flex items-center justify-center font-bold text-sm shadow-md group-hover:ring-2 ring-white/50 transition">
                S
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Bottom-of-Header Nav Pills */}
        <div className="flex lg:hidden items-center gap-2 overflow-x-auto px-4 pb-2.5 no-scrollbar">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => setActiveNav(link.name)}
              className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition ${
                activeNav === link.name
                  ? 'bg-red-600 text-white'
                  : 'bg-white/10 text-zinc-300 hover:bg-white/20'
              }`}
            >
              {link.name}
              {link.name === 'My List' && watchlist.length > 0 ? ` (${watchlist.length})` : ''}
            </button>
          ))}
        </div>
      </header>

      {/* --- FEATURED HERO BANNER (Shown on Home when not searching) --- */}
      {activeNav === 'Home' && !searchQuery && selectedGenre === 'All' && (
        <section className="relative w-full h-[72vh] sm:h-[82vh] overflow-hidden">
          <img
            src={currentHero.backdrop}
            alt={currentHero.title}
            className="w-full h-full object-cover object-center transition-all duration-1000 scale-105"
          />

          {/* Multi-layered Netflix Vignette Gradients */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#141414] via-[#141414]/65 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-black/40" />

          {/* Hero Content */}
          <div className="absolute inset-0 flex flex-col justify-end pb-14 sm:pb-24 px-4 md:px-12 max-w-3xl">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="px-2 py-0.5 bg-red-600 text-white text-[11px] font-black tracking-widest uppercase rounded">
                #1 IN MOVIES TODAY
              </span>
              <span className="text-xs font-semibold text-zinc-300 uppercase tracking-wider">
                {currentHero.quality}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-white leading-[1.05] drop-shadow-lg">
              {currentHero.title}
            </h1>

            <div className="flex flex-wrap items-center gap-3 mt-3 text-xs sm:text-sm font-semibold">
              <span className="text-emerald-400">{currentHero.match}</span>
              <span className="text-zinc-300">{currentHero.year}</span>
              <span className="px-1.5 py-0.5 border border-zinc-500 text-zinc-200 rounded text-xs">
                {currentHero.maturity}
              </span>
              <span className="text-zinc-300">{currentHero.duration}</span>
              <span className="flex items-center gap-1 text-amber-400">
                <Star className="w-3.5 h-3.5 fill-amber-400" /> {currentHero.rating}
              </span>
            </div>

            <p className="text-zinc-200 text-sm sm:text-base line-clamp-3 mt-3 max-w-xl leading-relaxed drop-shadow">
              {currentHero.description}
            </p>

            {/* Hero Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 mt-6">
              <button
                onClick={() => setSelectedMedia(currentHero)}
                className="flex items-center gap-2.5 bg-white hover:bg-zinc-200 text-black font-bold px-6 sm:px-8 py-2.5 sm:py-3 rounded-md transition shadow-xl text-sm sm:text-base"
              >
                <Play className="w-5 h-5 fill-black" />
                Play Trailer
              </button>

              <button
                onClick={() => toggleWatchlist(currentHero.id)}
                className="flex items-center gap-2 bg-zinc-700/75 hover:bg-zinc-600/80 backdrop-blur-md text-white font-semibold px-5 sm:px-6 py-2.5 sm:py-3 rounded-md border border-white/15 transition text-sm sm:text-base"
              >
                {watchlist.includes(currentHero.id) ? (
                  <>
                    <Check className="w-5 h-5 text-emerald-400" />
                    Added to List
                  </>
                ) : (
                  <>
                    <Plus className="w-5 h-5" />
                    My List
                  </>
                )}
              </button>

              <button
                onClick={() => setSelectedMedia(currentHero)}
                className="flex items-center gap-2 bg-black/50 hover:bg-black/75 backdrop-blur-md text-zinc-200 font-semibold px-4 py-2.5 sm:py-3 rounded-md border border-white/15 transition text-sm sm:text-base"
              >
                <Info className="w-5 h-5" />
                More Info
              </button>
            </div>
          </div>

          {/* Hero Spotlight Switcher Dots */}
          <div className="absolute bottom-6 right-6 md:right-12 flex items-center gap-2 z-20">
            {featuredItems.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => setHeroIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === heroIndex ? 'w-8 bg-red-600' : 'w-3 bg-white/40 hover:bg-white/70'
                }`}
                aria-label={`Spotlight ${item.title}`}
              />
            ))}
          </div>
        </section>
      )}

      {/* --- GENRE FILTER BAR --- */}
      <div
        className={`px-4 md:px-12 flex items-center gap-2 overflow-x-auto no-scrollbar ${
          activeNav === 'Home' && !searchQuery && selectedGenre === 'All'
            ? '-mt-6 relative z-30 mb-4'
            : 'pt-28 lg:pt-24 mb-6'
        }`}
      >
        {allGenres.map((genre) => (
          <button
            key={genre}
            onClick={() => setSelectedGenre(genre)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition whitespace-nowrap border ${
              selectedGenre === genre
                ? 'bg-white text-black border-white shadow'
                : 'bg-zinc-900/90 text-zinc-300 border-white/10 hover:border-white/30 hover:text-white'
            }`}
          >
            {genre}
          </button>
        ))}
      </div>

      {/* --- CONTENT ROWS OR FILTERED GRID --- */}
      {searchQuery || activeNav !== 'Home' || selectedGenre !== 'All' ? (
        <main className="px-4 md:px-12 pt-2">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl md:text-2xl font-bold">
              {searchQuery
                ? `Search results for "${searchQuery}"`
                : activeNav === 'My List'
                ? 'My Watchlist'
                : `${activeNav}${selectedGenre !== 'All' ? ` • ${selectedGenre}` : ''}`}
            </h2>
            <span className="text-sm text-zinc-400">{filteredCatalog.length} titles</span>
          </div>

          {filteredCatalog.length === 0 ? (
            <div className="text-center py-24 bg-zinc-900/40 rounded-2xl border border-white/5">
              <p className="text-zinc-400 text-lg font-medium">
                {activeNav === 'My List'
                  ? 'Your watchlist is empty. Click + on any movie or series to save it here!'
                  : 'No movies or series matched your filter.'}
              </p>
              <button
                onClick={() => {
                  setActiveNav('Home');
                  setSelectedGenre('All');
                  setSearchQuery('');
                }}
                className="mt-4 px-5 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-bold rounded-md transition"
              >
                Explore All Titles
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {filteredCatalog.map((item) => (
                <div key={item.id} className="w-full">
                  <MediaCard
                    item={item}
                    inWatchlist={watchlist.includes(item.id)}
                    onToggleWatchlist={toggleWatchlist}
                    onSelect={setSelectedMedia}
                  />
                </div>
              ))}
            </div>
          )}
        </main>
      ) : (
        <main className="space-y-4">
          {/* Watchlist Row (if user has saved titles) */}
          {watchlist.length > 0 && (
            <ContentRow
              title="My List"
              icon={Bookmark}
              items={MEDIA_CATALOG.filter((m) => watchlist.includes(m.id))}
              watchlist={watchlist}
              onToggleWatchlist={toggleWatchlist}
              onSelect={setSelectedMedia}
            />
          )}

          <ContentRow
            title="Trending Now"
            icon={Flame}
            items={MEDIA_CATALOG.filter((m) => m.trendingRank).sort(
              (a, b) => a.trendingRank - b.trendingRank
            )}
            watchlist={watchlist}
            onToggleWatchlist={toggleWatchlist}
            onSelect={setSelectedMedia}
            showRank={true}
          />

          <ContentRow
            title="Top Rated Movies"
            icon={Film}
            items={MEDIA_CATALOG.filter((m) => m.type === 'movie')}
            watchlist={watchlist}
            onToggleWatchlist={toggleWatchlist}
            onSelect={setSelectedMedia}
          />

          <ContentRow
            title="Popular TV Series"
            icon={Tv}
            items={MEDIA_CATALOG.filter((m) => m.type === 'series')}
            watchlist={watchlist}
            onToggleWatchlist={toggleWatchlist}
            onSelect={setSelectedMedia}
          />

          <ContentRow
            title="Sci-Fi & Action Blockbusters"
            icon={Sparkles}
            items={MEDIA_CATALOG.filter(
              (m) => m.genres.includes('Sci-Fi') || m.genres.includes('Action')
            )}
            watchlist={watchlist}
            onToggleWatchlist={toggleWatchlist}
            onSelect={setSelectedMedia}
          />

          <ContentRow
            title="Award-Winning Dramas & Thrillers"
            items={MEDIA_CATALOG.filter(
              (m) => m.genres.includes('Drama') || m.genres.includes('Thriller')
            )}
            watchlist={watchlist}
            onToggleWatchlist={toggleWatchlist}
            onSelect={setSelectedMedia}
          />
        </main>
      )}

      {/* --- FOOTER --- */}
      <footer className="mt-20 border-t border-white/10 pt-10 px-4 md:px-12 text-zinc-500 text-xs">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-red-600 font-black text-base tracking-tighter">STREAMFLIX</span>
            <span>• Built with React & Tailwind CSS</span>
          </div>
          <div className="flex flex-wrap gap-6">
            <span className="hover:text-zinc-300 cursor-pointer">Audio & Subtitles</span>
            <span className="hover:text-zinc-300 cursor-pointer">Help Center</span>
            <span className="hover:text-zinc-300 cursor-pointer">Terms of Use</span>
            <span className="hover:text-zinc-300 cursor-pointer">Privacy</span>
          </div>
        </div>
      </footer>

      {/* --- DETAIL & TRAILER MODAL --- */}
      <DetailModal
        item={selectedMedia}
        inWatchlist={selectedMedia ? watchlist.includes(selectedMedia.id) : false}
        onToggleWatchlist={toggleWatchlist}
        onClose={() => setSelectedMedia(null)}
        onSelectRelated={(item) => setSelectedMedia(item)}
      />
    </div>
  );
}