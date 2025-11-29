import React from 'react';
import { SceneItem, SceneLayoutMode } from '../types';

interface IllustrationAreaProps {
  backgroundImage: string;
  items: SceneItem[];
  placedItemIds: string[];
  baseDescription: string;
  character?: 'kid-dressing' | 'meal-table';
  layoutMode?: SceneLayoutMode;
}

const InteractiveKidSVG = ({ placedItemIds }: { placedItemIds: string[] }) => {
  const getOpacity = (id: string) => placedItemIds.includes(id) ? 1 : 0;
  const transitionStyle = { transition: 'opacity 0.5s ease-in-out' };

  return (
    <svg width="100%" height="100%" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-xl">
      {/* Base kid - always visible */}
      <g id="base-kid">
        {/* Head */}
        <circle cx="512" cy="280" r="100" fill="#ffdbac" />
        {/* Eyes */}
        <circle cx="485" cy="270" r="8" fill="#333" />
        <circle cx="539" cy="270" r="8" fill="#333" />
        {/* Smile */}
        <path d="M 480 300 Q 512 315 544 300" stroke="#333" strokeWidth="3" fill="none" strokeLinecap="round" />
        {/* Neck */}
        <rect x="492" y="370" width="40" height="30" fill="#ffdbac" />
        {/* Body (torso) */}
        <rect x="432" y="400" width="160" height="200" rx="20" fill="#ffd4a3" />
        {/* Arms */}
        <rect x="352" y="420" width="80" height="30" rx="15" fill="#ffdbac" />
        <rect x="592" y="420" width="80" height="30" rx="15" fill="#ffdbac" />
        {/* Hands */}
        <circle cx="352" cy="435" r="25" fill="#ffdbac" />
        <circle cx="672" cy="435" r="25" fill="#ffdbac" />
        {/* Legs */}
        <rect x="452" y="600" width="50" height="180" rx="10" fill="#ffdbac" />
        <rect x="522" y="600" width="50" height="180" rx="10" fill="#ffdbac" />
        {/* Feet base */}
        <ellipse cx="477" cy="790" rx="30" ry="15" fill="#ffdbac" />
        <ellipse cx="547" cy="790" rx="30" ry="15" fill="#ffdbac" />
      </g>

      {/* Brief (underwear) - visible only when pants are NOT placed */}
      <g id="underwear" style={{ ...transitionStyle, opacity: placedItemIds.includes('pants') ? 0 : 1 }}>
        <path 
          d="M 442 580 L 442 620 Q 445 640 460 645 L 564 645 Q 579 640 582 620 L 582 580 Z" 
          fill="#ffffff" 
          stroke="#e0e0e0" 
          strokeWidth="2"
        />
        {/* Leg openings */}
        <path d="M 460 645 Q 470 635 477 620" stroke="#e0e0e0" strokeWidth="2" fill="none" />
        <path d="M 564 645 Q 554 635 547 620" stroke="#e0e0e0" strokeWidth="2" fill="none" />
        {/* Waistband */}
        <rect x="442" y="575" width="140" height="8" rx="4" fill="#e0e0e0" />
      </g>

      {/* Shirt */}
      <g id="shirt" style={{ ...transitionStyle, opacity: getOpacity('shirt') }}>
        <rect x="432" y="400" width="160" height="200" rx="20" fill="#4a90e2" />
        {/* Sleeves */}
        <rect x="352" y="420" width="80" height="30" rx="15" fill="#4a90e2" />
        <rect x="592" y="420" width="80" height="30" rx="15" fill="#4a90e2" />
        {/* Collar */}
        <path d="M 492 400 L 480 420 L 492 420 Z" fill="#fff" />
        <path d="M 532 400 L 544 420 L 532 420 Z" fill="#fff" />
      </g>

      {/* Pants */}
      <g id="pants" style={{ ...transitionStyle, opacity: getOpacity('pants') }}>
        <rect x="452" y="600" width="50" height="150" rx="10" fill="#2d5986" />
        <rect x="522" y="600" width="50" height="150" rx="10" fill="#2d5986" />
        {/* Pockets */}
        <rect x="460" y="620" width="20" height="25" rx="3" fill="#1e3a5f" opacity="0.5" />
        <rect x="540" y="620" width="20" height="25" rx="3" fill="#1e3a5f" opacity="0.5" />
      </g>

      {/* Socks */}
      <g id="socks" style={{ ...transitionStyle, opacity: getOpacity('socks') }}>
        <rect x="452" y="750" width="50" height="40" rx="5" fill="#fff" />
        <rect x="522" y="750" width="50" height="40" rx="5" fill="#fff" />
        {/* Stripes */}
        <line x1="452" y1="760" x2="502" y2="760" stroke="#e74c3c" strokeWidth="3" />
        <line x1="452" y1="770" x2="502" y2="770" stroke="#e74c3c" strokeWidth="3" />
        <line x1="522" y1="760" x2="572" y2="760" stroke="#e74c3c" strokeWidth="3" />
        <line x1="522" y1="770" x2="572" y2="770" stroke="#e74c3c" strokeWidth="3" />
      </g>

      {/* Shoes */}
      <g id="shoes" style={{ ...transitionStyle, opacity: getOpacity('shoes') }}>
        {/* Left shoe */}
        <ellipse cx="477" cy="790" rx="35" ry="20" fill="#e74c3c" />
        <ellipse cx="470" cy="790" rx="25" ry="15" fill="#c0392b" />
        <circle cx="485" cy="785" r="3" fill="#fff" />
        {/* Right shoe */}
        <ellipse cx="547" cy="790" rx="35" ry="20" fill="#e74c3c" />
        <ellipse cx="540" cy="790" rx="25" ry="15" fill="#c0392b" />
        <circle cx="555" cy="785" r="3" fill="#fff" />
      </g>

      {/* Tie */}
      <g id="tie" style={{ ...transitionStyle, opacity: getOpacity('tie') }}>
        <polygon points="512,410 502,410 495,500 512,520 529,500 522,410" fill="#8b0000" />
        {/* Knot */}
        <rect x="502" y="400" width="20" height="15" fill="#a00000" />
        {/* Stripes */}
        <line x1="505" y1="440" x2="519" y2="440" stroke="#ffdb58" strokeWidth="2" />
        <line x1="503" y1="460" x2="521" y2="460" stroke="#ffdb58" strokeWidth="2" />
        <line x1="500" y1="480" x2="524" y2="480" stroke="#ffdb58" strokeWidth="2" />
      </g>

      {/* Cap (Replaces Backpack) */}
      <g id="cap" style={{ ...transitionStyle, opacity: getOpacity('cap') }}>
        {/* Cap bill/visor */}
        <ellipse cx="512" cy="230" rx="80" ry="25" fill="#e74c3c" />
        {/* Cap crown/dome */}
        <ellipse cx="512" cy="210" rx="70" ry="50" fill="#e74c3c" />
        {/* Cap top button */}
        <circle cx="512" cy="180" r="8" fill="#c0392b" />
        {/* Cap panels (decorative lines) */}
        <line x1="512" y1="180" x2="470" y2="220" stroke="#c0392b" strokeWidth="2" />
        <line x1="512" y1="180" x2="554" y2="220" stroke="#c0392b" strokeWidth="2" />
      </g>
    </svg>
  );
};

const InteractiveMealTableSVG = ({ placedItemIds }: { placedItemIds: string[] }) => {
  const getOpacity = (id: string) => placedItemIds.includes(id) ? 1 : 0;
  const transitionStyle = { transition: 'opacity 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)' };

  return (
    <svg width="100%" height="100%" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-lg">
      {/* Base Table */}
      <g id="base-table">
        <rect width="1024" height="1024" fill="#8B7355"/>
        <rect x="50" y="50" width="924" height="924" fill="#A0826D" rx="20"/>
      </g>

      {/* Plate - large white circle in center */}
      <g id="plate">
        <circle cx="512" cy="512" r="358" fill="#FFFFFF"/>
        <circle cx="512" cy="512" r="358" fill="none" stroke="#E0E0E0" strokeWidth="3"/>
        <circle cx="512" cy="512" r="340" fill="none" stroke="#F5F5F5" strokeWidth="2"/>
      </g>

      {/* Fork - left side, larger and more prominent */}
      <g id="cutlery-fork">
        <rect x="65" y="430" width="20" height="200" rx="4" fill="#D5D5D5"/>
        <rect x="45" y="430" width="14" height="100" rx="3" fill="#D5D5D5"/>
        <rect x="63" y="430" width="14" height="100" rx="3" fill="#D5D5D5"/>
        <rect x="81" y="430" width="14" height="100" rx="3" fill="#D5D5D5"/>
        <rect x="99" y="430" width="14" height="100" rx="3" fill="#D5D5D5"/>
        <rect x="45" y="430" width="68" height="12" rx="3" fill="#BEBEBE"/>
      </g>

      {/* Knife - right side, larger and more prominent */}
      <g id="cutlery-knife">
        <rect x="895" y="430" width="22" height="200" rx="4" fill="#D5D5D5"/>
        <path d="M 906 380 L 885 430 L 927 430 Z" fill="#E5E5E5"/>
        <rect x="895" y="380" width="22" height="50" fill="#C5C5C5"/>
        <line x1="906" y1="390" x2="906" y2="425" stroke="#AAAAAA" strokeWidth="2"/>
      </g>

      {/* Bread - top rim */}
      <g id="item-bread" style={{ ...transitionStyle, opacity: getOpacity('item-bread') }}>
        <ellipse cx="512" cy="200" rx="50" ry="35" fill="#DEB887"/>
        <ellipse cx="512" cy="200" rx="45" ry="30" fill="#F5DEB3"/>
        <circle cx="495" cy="195" r="3" fill="#8B7355" opacity="0.3"/>
        <circle cx="512" cy="190" r="3" fill="#8B7355" opacity="0.3"/>
        <circle cx="525" cy="198" r="3" fill="#8B7355" opacity="0.3"/>
        <circle cx="505" cy="205" r="3" fill="#8B7355" opacity="0.3"/>
        <circle cx="520" cy="207" r="3" fill="#8B7355" opacity="0.3"/>
      </g>

      {/* Egg - upper right, larger with better contrast */}
      <g id="item-egg" style={{ ...transitionStyle, opacity: getOpacity('item-egg') }}>
        <circle cx="730" cy="270" r="65" fill="#F5F5F5"/>
        <circle cx="730" cy="270" r="63" fill="#FFFFFF"/>
        <circle cx="730" cy="270" r="36" fill="#FFA500"/>
        <circle cx="730" cy="270" r="32" fill="#FFD700"/>
        <circle cx="738" cy="262" r="10" fill="#FFFFFF" opacity="0.6"/>
        <circle cx="722" cy="278" r="5" fill="#FF8C00" opacity="0.4"/>
      </g>

      {/* Apple - lower right, much bigger */}
      <g id="item-apple" style={{ ...transitionStyle, opacity: getOpacity('item-apple') }}>
        <circle cx="730" cy="750" r="60" fill="#B91C1C"/>
        <circle cx="730" cy="750" r="58" fill="#DC2626"/>
        <ellipse cx="715" cy="735" rx="22" ry="30" fill="#EF4444" opacity="0.5"/>
        <rect x="725" y="680" width="10" height="30" rx="5" fill="#92400E"/>
        <ellipse cx="745" cy="695" rx="22" ry="14" fill="#16A34A" transform="rotate(-25 745 695)"/>
        <ellipse cx="755" cy="700" rx="14" ry="8" fill="#15803D" opacity="0.7" transform="rotate(-25 755 700)"/>
      </g>

      {/* Carrot - lower left, much bigger */}
      <g id="item-carrot" style={{ ...transitionStyle, opacity: getOpacity('item-carrot') }}>
        <path d="M 300 720 L 265 770 L 273 780 L 282 776 L 291 786 L 300 782 L 309 792 L 318 788 L 327 796 L 345 778 Z" fill="#EA580C"/>
        <path d="M 300 720 L 345 778 L 318 788 L 300 782 L 282 776 Z" fill="#F97316"/>
        <path d="M 300 720 L 327 796 L 318 788 L 309 792 L 300 782 Z" fill="#FB923C"/>
        <line x1="290" y1="720" x2="282" y2="700" stroke="#16A34A" strokeWidth="4"/>
        <line x1="300" y1="720" x2="298" y2="698" stroke="#16A34A" strokeWidth="4"/>
        <line x1="310" y1="720" x2="316" y2="700" stroke="#16A34A" strokeWidth="4"/>
        <line x1="275" y1="745" x2="270" y2="741" stroke="#C2410C" strokeWidth="2" opacity="0.6"/>
        <line x1="288" y1="758" x2="283" y2="754" stroke="#C2410C" strokeWidth="2" opacity="0.6"/>
        <line x1="305" y1="772" x2="300" y2="768" stroke="#C2410C" strokeWidth="2" opacity="0.6"/>
        <line x1="322" y1="786" x2="317" y2="782" stroke="#C2410C" strokeWidth="2" opacity="0.6"/>
      </g>

      {/* Milk - glass with milk, clearly separate from plate */}
      <g id="item-milk" style={{ ...transitionStyle, opacity: getOpacity('item-milk') }}>
        <path d="M 770 160 L 782 250 L 858 250 L 870 160 Z" fill="#DBEAFE" opacity="0.3"/>
        <path d="M 770 160 L 782 250 L 858 250 L 870 160 Z" fill="none" stroke="#93C5FD" strokeWidth="4"/>
        <path d="M 772 185 L 782 250 L 858 250 L 868 185 Z" fill="#FFFFFF"/>
        <ellipse cx="820" cy="185" rx="48" ry="10" fill="#F8FAFC"/>
        <ellipse cx="820" cy="160" rx="50" ry="12" fill="none" stroke="#93C5FD" strokeWidth="4"/>
        <ellipse cx="820" cy="160" rx="50" ry="12" fill="#DBEAFE" opacity="0.3"/>
        <ellipse cx="820" cy="250" rx="38" ry="10" fill="#CBD5E1" opacity="0.3"/>
        <line x1="790" y1="165" x2="796" y2="242" stroke="#FFFFFF" strokeWidth="3" opacity="0.7"/>
        <ellipse cx="800" cy="175" rx="8" ry="12" fill="#FFFFFF" opacity="0.4"/>
      </g>
    </svg>
  );
};

const IllustrationArea: React.FC<IllustrationAreaProps> = ({
  backgroundImage,
  items,
  placedItemIds,
  baseDescription,
  character,
  layoutMode = 'relative-container'
}) => {
  return (
    // If character mode is active, we use a simpler container that fits the square SVG
    <div className={`relative mx-auto bg-gray-100 rounded-3xl overflow-hidden shadow-inner border-4 border-white ring-4 ring-brand-green/20 ${character ? 'w-[min(70vw,420px)] aspect-square' : 'w-full aspect-[4/3]'}`}>
      {/* Background Image - Only render if provided */}
      {backgroundImage && (
        <img
          src={backgroundImage}
          alt={baseDescription}
          className={`w-full h-full object-cover transition-opacity duration-700 ${character ? 'opacity-40 blur-[2px]' : 'opacity-80'}`}
        />
      )}

      {/* --- MODE 1: Interactive Unified SVG (Kid Dressing) --- */}
      {character === 'kid-dressing' && (
        <div className="absolute inset-0 z-10 p-4">
          <InteractiveKidSVG placedItemIds={placedItemIds} />
        </div>
      )}

      {/* --- MODE 2: Interactive Meal Table SVG --- */}
      {character === 'meal-table' && (
        <div className="absolute inset-0 z-10 p-4">
          <InteractiveMealTableSVG placedItemIds={placedItemIds} />
        </div>
      )}

      {/* --- MODE 3: Standard Item Placement (Scatter) --- */}
      {/* Only render this overlay loop if we are NOT in character mode */}
      {!character && (
        <>
          <div className="absolute inset-0 bg-white/30 pointer-events-none"></div>
          {items.map((item) => {
            const isPlaced = placedItemIds.includes(item.id);
            const zIndex = item.zIndex || 10;
            const scale = item.scale || 1;

            // Standard coordinate system (Percentage)
            return (
              <div
                key={item.id}
                className={`absolute transition-all duration-500 ease-elastic-out flex flex-col items-center justify-center transform origin-center ${isPlaced ? 'opacity-100' : 'opacity-0'}`}
                style={{
                  left: `${item.position.x}%`,
                  top: `${item.position.y}%`,
                  zIndex: isPlaced ? zIndex : 0,
                  transform: `translate(-50%, -50%) scale(${isPlaced ? scale : 0})`,
                }}
              >
                <div className={`w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full shadow-xl border-4 border-white bg-white/90 flex items-center justify-center text-4xl sm:text-5xl ${item.color} ${isPlaced && 'animate-bounce-short'}`}>
                  <span role="img" aria-label={item.wordEnglish}>{item.emoji}</span>
                </div>
                <span className="mt-2 px-3 py-1 bg-white/90 rounded-full shadow-sm text-gray-700">
                  {item.wordForeign}
                </span>
              </div>
            );
          })}
        </>
      )}
    </div>
  );
};

export default IllustrationArea;