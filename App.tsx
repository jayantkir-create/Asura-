
import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import { Competitor, GameFeature, DifficultyLevel, Narrative, AudioFeature, CustomizationFeature, CombatFeature } from './types';
import { COMPETITOR_DATA, FEATURE_DATA, DIFFICULTY_DATA, NARRATIVE_DATA, AUDIO_DATA, CUSTOMIZATION_DATA, COMBAT_DATA } from './constants';

// Sub-component for displaying competitor information
const CompetitorCard: React.FC<{ competitor: Competitor }> = ({ competitor }) => (
  <div className="bg-white/80 dark:bg-gray-800/50 backdrop-blur-sm border border-amber-300/60 dark:border-yellow-400/20 p-6 rounded-lg shadow-lg transform hover:scale-105 hover:shadow-amber-200 dark:hover:shadow-yellow-400/20 transition-all duration-300 h-full">
    <h3 className="text-xl font-bold text-amber-600 dark:text-yellow-400 mb-2">{competitor.name}</h3>
    <p className="text-stone-700 dark:text-gray-300 mb-4 text-sm">{competitor.description}</p>
    <div className="border-t border-stone-200 dark:border-gray-600 pt-3">
        <p className="text-red-600 dark:text-red-400 text-xs italic"><span className="font-semibold not-italic text-red-700 dark:text-red-300">AC Perspective:</span> {competitor.analysis}</p>
    </div>
  </div>
);

// Sub-component for displaying a key game feature
const FeatureCard: React.FC<{ feature: GameFeature }> = ({ feature }) => (
  <div className="flex flex-col items-center text-center p-6 bg-white/60 dark:bg-gray-900/40 border border-stone-200 dark:border-gray-700 rounded-xl shadow-md hover:border-amber-400 dark:hover:border-yellow-500/50 transition-colors duration-300 h-full">
    <div className="text-amber-500 dark:text-yellow-400 mb-4" title={feature.title}>
      {feature.icon}
    </div>
    <h3 className="text-lg font-semibold text-amber-600 dark:text-yellow-500 mb-2">{feature.title}</h3>
    <p className="text-stone-600 dark:text-gray-400 text-sm leading-relaxed">{feature.description}</p>
  </div>
);

// Sub-component for displaying an audio feature
const AudioCard: React.FC<{ feature: AudioFeature }> = ({ feature }) => (
  <div className="flex flex-col items-center text-center p-6 bg-white/60 dark:bg-gray-900/40 border border-stone-200 dark:border-gray-700 rounded-xl shadow-md hover:border-cyan-400 dark:hover:border-cyan-500/50 transition-colors duration-300 h-full">
    <div className="text-cyan-500 dark:text-cyan-400 mb-4" title={feature.title}>
      {feature.icon}
    </div>
    <h3 className="text-lg font-semibold text-cyan-600 dark:text-cyan-500 mb-2">{feature.title}</h3>
    <p className="text-stone-600 dark:text-gray-400 text-sm leading-relaxed">{feature.description}</p>
  </div>
);

// Sub-component for displaying a customization feature
const CustomizationCard: React.FC<{ feature: CustomizationFeature }> = ({ feature }) => (
  <div className="flex flex-col items-center text-center p-6 bg-white/60 dark:bg-gray-900/40 border border-stone-200 dark:border-gray-700 rounded-xl shadow-md hover:border-purple-400 dark:hover:border-purple-500/50 transition-colors duration-300 h-full">
    <div className="text-purple-500 dark:text-purple-400 mb-4" title={feature.title}>
      {feature.icon}
    </div>
    <h3 className="text-lg font-semibold text-purple-600 dark:text-purple-500 mb-2">{feature.title}</h3>
    <p className="text-stone-600 dark:text-gray-400 text-sm leading-relaxed">{feature.description}</p>
  </div>
);

// Sub-component for displaying a combat feature
const CombatCard: React.FC<{ feature: CombatFeature }> = ({ feature }) => (
  <div className="flex flex-col items-center text-center p-6 bg-white/60 dark:bg-gray-900/40 border border-stone-200 dark:border-gray-700 rounded-xl shadow-md hover:border-orange-400 dark:hover:border-orange-500/50 transition-colors duration-300 h-full">
    <div className="text-orange-500 dark:text-orange-400 mb-4" title={feature.title}>
      {feature.icon}
    </div>
    <h3 className="text-lg font-semibold text-orange-600 dark:text-orange-500 mb-2">{feature.title}</h3>
    <p className="text-stone-600 dark:text-gray-400 text-sm leading-relaxed">{feature.description}</p>
  </div>
);


// Sub-component for displaying difficulty level
const DifficultyCard: React.FC<{ difficulty: DifficultyLevel }> = ({ difficulty }) => (
  <div className="flex flex-col bg-white/80 dark:bg-gray-800/50 backdrop-blur-sm border border-red-300/60 dark:border-red-500/20 p-6 rounded-lg shadow-lg hover:shadow-red-200 dark:hover:shadow-red-400/20 transition-all duration-300 h-full">
    <div className="flex items-center gap-4 mb-4">
      <div className="text-red-600 dark:text-red-400" title={difficulty.title}>{difficulty.icon}</div>
      <div>
        <h3 className="text-2xl font-bold text-red-600 dark:text-red-400">{difficulty.level}</h3>
        <p className="text-md text-stone-700 dark:text-gray-300 italic">{difficulty.title}</p>
      </div>
    </div>
    <p className="text-stone-600 dark:text-gray-400 mb-4 text-sm flex-grow">{difficulty.description}</p>
    <div className="space-y-3 text-xs border-t border-stone-200 dark:border-gray-700 pt-4">
      <p><strong className="font-semibold text-stone-800 dark:text-gray-200">Enemy AI:</strong> {difficulty.mechanics.ai}</p>
      <p><strong className="font-semibold text-stone-800 dark:text-gray-200">Resources:</strong> {difficulty.mechanics.resources}</p>
      <p><strong className="font-semibold text-stone-800 dark:text-gray-200">Missions:</strong> {difficulty.mechanics.missions}</p>
    </div>
  </div>
);

// Theme Switcher Component
const ThemeSwitcher: React.FC<{ theme: string; toggleTheme: () => void }> = ({ theme, toggleTheme }) => (
  <button
    onClick={toggleTheme}
    className="fixed top-4 right-4 z-50 p-2 rounded-full bg-white/50 dark:bg-gray-800/50 text-amber-600 dark:text-yellow-400 backdrop-blur-sm shadow-lg border border-stone-300 dark:border-gray-600 hover:scale-110 transition-transform duration-200"
    aria-label="Toggle theme"
    title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
  >
    {theme === 'dark' ? (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ) : (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
      </svg>
    )}
  </button>
);


// Main Application Component
const App: React.FC = () => {
  const [logoImageUrl, setLogoImageUrl] = useState<string | null>(null);
  const [isLoadingLogo, setIsLoadingLogo] = useState<boolean>(false);
  const [logoError, setLogoError] = useState<string | null>(null);

  const [conceptArtUrl, setConceptArtUrl] = useState<string | null>(null);
  const [isLoadingArt, setIsLoadingArt] = useState<boolean>(false);
  const [artError, setArtError] = useState<string | null>(null);

  const [parallaxOffset, setParallaxOffset] = useState({ x: 0, y: 0 });

  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined' && window.localStorage) {
      const storedTheme = window.localStorage.getItem('theme');
      if (storedTheme) {
        return storedTheme;
      }
      if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
          return 'dark';
      }
    }
    return 'dark'; // Default to dark
  });

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    localStorage.setItem('theme', theme);
  }, [theme]);
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 40; // Parallax intensity
      const y = (e.clientY / innerHeight - 0.5) * 40;
      setParallaxOffset({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'dark' ? 'light' : 'dark'));
  };


  const generateLogo = async () => {
    setIsLoadingLogo(true);
    setLogoError(null);
    setLogoImageUrl(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: "A logo for a mobile game called 'Project Asura'. It should incorporate elements of Indian mythology and Assassin's Creed style, with a color palette of deep blues, golds, and reds. It should be clean, modern, and suitable for a mobile game icon. The logo should be on a dark, solid background.",
        config: {
          numberOfImages: 1,
          outputMimeType: 'image/jpeg',
          aspectRatio: '1:1',
        },
      });

      const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
      const imageUrl = `data:image/jpeg;base64,${base64ImageBytes}`;
      setLogoImageUrl(imageUrl);
    } catch (err) {
      console.error(err);
      setLogoError('Failed to generate logo. Please try again.');
    } finally {
      setIsLoadingLogo(false);
    }
  };
  
  const generateConceptArt = async () => {
    setIsLoadingArt(true);
    setArtError(null);
    setConceptArtUrl(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: "Concept art for a mobile game 'Project Asura'. Visualize the blend of historical India and mythic elements. Focus on character design for the protagonist, showcasing traditional Indian attire with a modern, stealth-oriented twist. Beside the protagonist, include a mythical creature inspired by Indian folklore like a Yali or a Makara. Use a dark, atmospheric color palette with highlights of gold and red. Cinematic, digital painting style.",
        config: {
          numberOfImages: 1,
          outputMimeType: 'image/jpeg',
          aspectRatio: '16:9',
        },
      });

      const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
      const imageUrl = `data:image/jpeg;base64,${base64ImageBytes}`;
      setConceptArtUrl(imageUrl);
    } catch (err) {
      console.error(err);
      setArtError('Failed to generate concept art. Please try again.');
    } finally {
      setIsLoadingArt(false);
    }
  };

  return (
    <div className="bg-amber-50 text-stone-800 dark:bg-[#120e0a] dark:text-gray-200 min-h-screen transition-colors duration-500">
      
      <ThemeSwitcher theme={theme} toggleTheme={toggleTheme} />
      
      {/* Hero Section */}
      <header className="h-screen min-h-[600px] flex flex-col justify-center items-center text-center p-8 relative overflow-hidden">
        <div
            className="absolute inset-[-20px] bg-cover bg-center transition-transform duration-300 ease-out"
            style={{
              backgroundImage: theme === 'dark'
                ? "url(https://picsum.photos/1920/1080?random=1&grayscale)"
                : "url(https://picsum.photos/1920/1080?random=1)",
              transform: `translate(${parallaxOffset.x}px, ${parallaxOffset.y}px) scale(1.05)`
            }}
          ></div>
        <div className="absolute inset-0"
            style={{
              backgroundImage: theme === 'dark' 
                ? "linear-gradient(rgba(18, 14, 10, 0.8), rgba(18, 14, 10, 1))"
                : "linear-gradient(rgba(255, 251, 235, 0.6), rgba(255, 251, 235, 1))"
            }}
        ></div>
        <div className="relative z-10 animate-fade-in-up">
            <h1 className="text-6xl md:text-8xl font-bold text-stone-900 dark:text-white tracking-wider drop-shadow-lg">
                Project Asura
            </h1>
            <p className="mt-4 text-lg md:text-xl text-amber-600 dark:text-yellow-400 max-w-2xl mx-auto drop-shadow-md">
                An Assassin's Creed experience reborn in the heart of mythic India.
            </p>
        </div>
      </header>

      <main className="container mx-auto px-6 py-16 md:py-24 space-y-24">
        
        {/* Logo Generation Section */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-amber-600 dark:text-yellow-500 mb-2">AI-Generated Logo Concept</h2>
            <p className="text-lg text-stone-600 dark:text-gray-400 max-w-3xl mx-auto">Click the button to generate a unique logo concept for Project Asura using generative AI.</p>
          </div>
          <div className="flex flex-col items-center gap-8">
            <button
              onClick={generateLogo}
              disabled={isLoadingLogo}
              className="bg-amber-500 text-white dark:bg-yellow-500 dark:text-gray-900 font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-amber-600 dark:hover:bg-yellow-400 disabled:bg-gray-400 dark:disabled:bg-gray-600 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 active:scale-95 disabled:scale-100"
              aria-live="polite"
            >
              {isLoadingLogo ? 'Generating...' : 'Generate Logo'}
            </button>
            
            {isLoadingLogo && (
              <div className="flex items-center gap-4 text-amber-600 dark:text-yellow-400" role="status">
                <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Crafting the symbol...</span>
              </div>
            )}

            {logoError && <p className="text-red-500">{logoError}</p>}
            
            {logoImageUrl && (
              <div className="mt-4 bg-white dark:bg-gray-900/40 border border-amber-300 dark:border-yellow-500/50 p-4 rounded-xl shadow-2xl">
                <img 
                  src={logoImageUrl} 
                  alt="AI-generated logo for Project Asura" 
                  className="w-64 h-64 rounded-lg object-cover"
                />
              </div>
            )}
          </div>
        </section>

        {/* Concept Art Generation Section */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-amber-600 dark:text-yellow-500 mb-2">AI-Generated Concept Art</h2>
            <p className="text-lg text-stone-600 dark:text-gray-400 max-w-3xl mx-auto">Generate visual concepts for characters and creatures, blending history with mythology.</p>
          </div>
          <div className="flex flex-col items-center gap-8">
            <button
              onClick={generateConceptArt}
              disabled={isLoadingArt}
              className="bg-amber-500 text-white dark:bg-yellow-500 dark:text-gray-900 font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-amber-600 dark:hover:bg-yellow-400 disabled:bg-gray-400 dark:disabled:bg-gray-600 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 active:scale-95 disabled:scale-100"
              aria-live="polite"
            >
              {isLoadingArt ? 'Visualizing...' : 'Generate Concept Art'}
            </button>
            
            {isLoadingArt && (
              <div className="flex items-center gap-4 text-amber-600 dark:text-yellow-400" role="status">
                <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Summoning mythic visions...</span>
              </div>
            )}

            {artError && <p className="text-red-500">{artError}</p>}
            
            {conceptArtUrl && (
              <div className="mt-4 bg-white dark:bg-gray-900/40 border border-amber-300 dark:border-yellow-500/50 p-4 rounded-xl shadow-2xl">
                <img 
                  src={conceptArtUrl} 
                  alt="AI-generated concept art for Project Asura" 
                  className="max-w-full md:max-w-2xl rounded-lg object-contain"
                />
              </div>
            )}
          </div>
        </section>

        {/* The Vision Section */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-amber-600 dark:text-yellow-500 mb-2">The Vision: An Indian Creed</h2>
            <p className="text-lg text-stone-600 dark:text-gray-400 max-w-3xl mx-auto">Core features that fuse the iconic Assassin's Creed formula with the rich tapestry of Indian history and mythology for a compelling mobile experience.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {FEATURE_DATA.map(feature => (
              <FeatureCard key={feature.title} feature={feature} />
            ))}
          </div>
        </section>

        {/* Narrative Section */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-amber-600 dark:text-yellow-500 mb-2">The Asura's Vow</h2>
            <p className="text-lg text-stone-600 dark:text-gray-400 max-w-3xl mx-auto">An epic tale of honor, revenge, and the clash between human ambition and divine power.</p>
          </div>
          <div className="max-w-4xl mx-auto bg-white/60 dark:bg-gray-900/40 border border-amber-300/70 dark:border-yellow-500/30 rounded-xl shadow-lg p-8 space-y-8">
            <div>
              <h3 className="text-2xl font-semibold text-amber-600 dark:text-yellow-400 mb-2">{NARRATIVE_DATA.synopsis.title}</h3>
              <p className="text-stone-700 dark:text-gray-300 leading-relaxed">{NARRATIVE_DATA.synopsis.content}</p>
            </div>
             <div className="border-t border-amber-200 dark:border-yellow-800/50"></div>
            <div>
              <h3 className="text-2xl font-semibold text-amber-600 dark:text-yellow-400 mb-2">{NARRATIVE_DATA.protagonist.title}</h3>
              <p className="text-stone-700 dark:text-gray-300 leading-relaxed">{NARRATIVE_DATA.protagonist.content}</p>
            </div>
             <div className="border-t border-amber-200 dark:border-yellow-800/50"></div>
            <div>
              <h3 className="text-2xl font-semibold text-amber-600 dark:text-yellow-400 mb-2">{NARRATIVE_DATA.conflict.title}</h3>
              <p className="text-stone-700 dark:text-gray-300 leading-relaxed">{NARRATIVE_DATA.conflict.content}</p>
            </div>
          </div>
        </section>
        
        {/* Customization Section */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-purple-600 dark:text-purple-500 mb-2">Forge Your Legend</h2>
            <p className="text-lg text-stone-600 dark:text-gray-400 max-w-3xl mx-auto">Define your own version of the Asura through deep customization of appearance, skills, and gear.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {CUSTOMIZATION_DATA.map(feature => (
              <CustomizationCard key={feature.title} feature={feature} />
            ))}
          </div>
        </section>

        {/* Combat Mechanics Section */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-orange-600 dark:text-orange-500 mb-2">The Dance of Deception & Destruction</h2>
            <p className="text-lg text-stone-600 dark:text-gray-400 max-w-3xl mx-auto">A fluid combat system that blends graceful strikes, tactical defense, and supernatural power.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {COMBAT_DATA.map(feature => (
              <CombatCard key={feature.title} feature={feature} />
            ))}
          </div>
        </section>

        {/* Audio Design Section */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-cyan-600 dark:text-cyan-500 mb-2">The Sound of Asura</h2>
            <p className="text-lg text-stone-600 dark:text-gray-400 max-w-3xl mx-auto">A dynamic audio experience designed to immerse players in the world of mythic India.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {AUDIO_DATA.map(feature => (
              <AudioCard key={feature.title} feature={feature} />
            ))}
          </div>
        </section>

        {/* Difficulty Levels Section */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-red-700 dark:text-red-500 mb-2">Choose Your Challenge</h2>
            <p className="text-lg text-stone-600 dark:text-gray-400 max-w-3xl mx-auto">Tailor the experience to your playstyle, from a story-driven journey to a punishing test of skill.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {DIFFICULTY_DATA.map(level => (
              <DifficultyCard key={level.level} difficulty={level} />
            ))}
          </div>
        </section>
        
        {/* Market Analysis Section */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-amber-600 dark:text-yellow-500 mb-2">Market Landscape</h2>
            <p className="text-lg text-stone-600 dark:text-gray-400 max-w-3xl mx-auto">Analysis of existing games with Indian settings and their relation to our vision.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {COMPETITOR_DATA.map(competitor => (
              <CompetitorCard key={competitor.name} competitor={competitor} />
            ))}
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-stone-200/50 dark:bg-black/30 mt-16 py-8">
        <div className="container mx-auto px-6 text-center text-stone-600 dark:text-gray-500">
          <p className="font-display text-lg text-amber-700 dark:text-yellow-600">Project Asura</p>
          <p className="text-sm">Game Design Concept &copy; {new Date().getFullYear()}</p>
        </div>
      </footer>
      
    </div>
  );
};

export default App;
