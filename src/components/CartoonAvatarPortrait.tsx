import { useMemo } from 'react';
import type { CharacterClassId } from '../data/fantasyData';

interface CartoonAvatarPortraitProps {
  name: string;
  classId: CharacterClassId;
  ancestry?: string;
  seed: number;
}

interface ClassPalette {
  bgTop: string;
  bgBottom: string;
  aura: string;
  armorPrimary: string;
  armorShadow: string;
  armorTrim: string;
  cloak: string;
  cloakShadow: string;
  accentGlow: string;
}

const CLASS_PALETTES: Record<CharacterClassId, ClassPalette> = {
  warrior: {
    bgTop: '#2A1A1A',
    bgBottom: '#11141B',
    aura: '#D97736',
    armorPrimary: '#6B7482',
    armorShadow: '#3D4450',
    armorTrim: '#C99746',
    cloak: '#7C2D2D',
    cloakShadow: '#4D1818',
    accentGlow: '#F59E0B',
  },
  mage: {
    bgTop: '#16213E',
    bgBottom: '#0E121E',
    aura: '#E5A93C',
    armorPrimary: '#243B6B',
    armorShadow: '#162445',
    armorTrim: '#E2A83B',
    cloak: '#1D2D50',
    cloakShadow: '#101B33',
    accentGlow: '#FBBF24',
  },
  rogue: {
    bgTop: '#182226',
    bgBottom: '#0D1117',
    aura: '#4F9D8F',
    armorPrimary: '#2E343D',
    armorShadow: '#1B1F26',
    armorTrim: '#B5893D',
    cloak: '#232830',
    cloakShadow: '#13161C',
    accentGlow: '#F59E0B',
  },
  ranger: {
    bgTop: '#1A2B22',
    bgBottom: '#0E1512',
    aura: '#76A868',
    armorPrimary: '#5A4332',
    armorShadow: '#38281D',
    armorTrim: '#94A86D',
    cloak: '#2E4C36',
    cloakShadow: '#1B3021',
    accentGlow: '#D99B26',
  },
  paladin: {
    bgTop: '#2B2218',
    bgBottom: '#12131A',
    aura: '#F5C451',
    armorPrimary: '#C4CCD8',
    armorShadow: '#7F8A9C',
    armorTrim: '#E5B03B',
    cloak: '#8F242D',
    cloakShadow: '#581319',
    accentGlow: '#FDE68A',
  },
  cleric: {
    bgTop: '#2B251A',
    bgBottom: '#121319',
    aura: '#F2B84B',
    armorPrimary: '#D8D2C5',
    armorShadow: '#9B9384',
    armorTrim: '#C98A32',
    cloak: '#4E5A6E',
    cloakShadow: '#2E3746',
    accentGlow: '#FCD34D',
  },
  bard: {
    bgTop: '#2E1826',
    bgBottom: '#11121A',
    aura: '#E07A5F',
    armorPrimary: '#7C2948',
    armorShadow: '#4E172C',
    armorTrim: '#E5B44B',
    cloak: '#3B2336',
    cloakShadow: '#21121F',
    accentGlow: '#FDBA74',
  },
  warlock: {
    bgTop: '#201A2C',
    bgBottom: '#0D0E14',
    aura: '#D97724',
    armorPrimary: '#292736',
    armorShadow: '#171620',
    armorTrim: '#B9873B',
    cloak: '#1F1D2B',
    cloakShadow: '#111018',
    accentGlow: '#FB923C',
  },
};

const SKIN_TONES = [
  { base: '#F2C9A8', shadow: '#D39F7B', highlight: '#FCE0C9' },
  { base: '#E4B18B', shadow: '#BF845E', highlight: '#F3C8A8' },
  { base: '#C68B62', shadow: '#9B623D', highlight: '#DBA37C' },
  { base: '#8D583B', shadow: '#653A23', highlight: '#A86E4E' },
  { base: '#623A28', shadow: '#442416', highlight: '#7D4E38' },
];

const ORC_SKIN_TONES = [
  { base: '#7B936B', shadow: '#546A46', highlight: '#97B087' },
  { base: '#667E5D', shadow: '#45593E', highlight: '#829C78' },
];

const TIEFLING_SKIN_TONES = [
  { base: '#B9544F', shadow: '#873532', highlight: '#D4716C' },
  { base: '#965A76', shadow: '#683950', highlight: '#B57693' },
  { base: '#D17A63', shadow: '#9E513E', highlight: '#E59782' },
];

const DRAGONBORN_SKIN_TONES = [
  { base: '#B55B3D', shadow: '#7D3822', highlight: '#D47A5B' },
  { base: '#5E7C8A', shadow: '#3D5460', highlight: '#7C9BA9' },
  { base: '#B59347', shadow: '#806428', highlight: '#D3B267' },
];

const HAIR_COLORS = [
  { base: '#242024', shadow: '#131014', highlight: '#433D45' }, // Raven
  { base: '#5A3522', shadow: '#3A1F12', highlight: '#7D4F36' }, // Chestnut
  { base: '#A6542B', shadow: '#753414', highlight: '#C97244' }, // Copper
  { base: '#D4A84F', shadow: '#9E7628', highlight: '#EBD07C' }, // Gold
  { base: '#C8CED6', shadow: '#8A93A1', highlight: '#E9EEF5' }, // Silver
  { base: '#7A2A32', shadow: '#4E171D', highlight: '#A1404A' }, // Crimson
];

const EYE_COLORS = ['#E5A93C', '#5AB2D6', '#69B578', '#D97757', '#C084FC', '#F8FAFC'];

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function CartoonAvatarPortrait({
  name,
  classId,
  ancestry = 'Human',
  seed,
}: CartoonAvatarPortraitProps) {
  const traits = useMemo(() => {
    const baseHash = hashString(`${name}::${classId}::${ancestry}`);
    const variantHash = hashString(`${name}::${classId}::variant:${seed}`);
    const palette = CLASS_PALETTES[classId];

    const lowerAncestry = ancestry.toLowerCase();
    const isElf = lowerAncestry.includes('elf');
    const isOrc = lowerAncestry.includes('orc');
    const isTiefling = lowerAncestry.includes('tiefling');
    const isDragonborn = lowerAncestry.includes('dragonborn');
    const isDwarf = lowerAncestry.includes('dwarf');

    const skinPool = isOrc
      ? ORC_SKIN_TONES
      : isTiefling
        ? TIEFLING_SKIN_TONES
        : isDragonborn
          ? DRAGONBORN_SKIN_TONES
          : SKIN_TONES;

    const skin = skinPool[(baseHash + seed * 3) % skinPool.length];
    const hair = HAIR_COLORS[(baseHash + seed * 5) % HAIR_COLORS.length];
    const eyeColor = EYE_COLORS[(variantHash + 2) % EYE_COLORS.length];

    const hairStyle = (variantHash >> 2) % 5; // 0..4
    const expression = (variantHash >> 5) % 4; // 0: confident smirk, 1: determined frown, 2: calm serene, 3: bold grin
    const headgear = (variantHash >> 8) % 3; // 0: none/hair shown, 1: class hood/helm/hat, 2: circlet/bandana
    const hasBeard =
      isDwarf ||
      ((classId === 'warrior' || classId === 'mage' || classId === 'ranger') &&
        ((variantHash >> 10) % 2 === 0));
    const hasScar = (variantHash >> 12) % 3 === 0;
    const bgPattern = (variantHash >> 14) % 3; // 0: arcane ring, 1: radial burst, 2: crest shield
    const flipLight = (variantHash >> 16) % 2 === 1;

    return {
      palette,
      skin,
      hair,
      eyeColor,
      isElf,
      isOrc,
      isTiefling,
      isDragonborn,
      isDwarf,
      hairStyle,
      expression,
      headgear,
      hasBeard,
      hasScar,
      bgPattern,
      flipLight,
      uid: `${classId}-${seed}-${baseHash % 9999}`,
    };
  }, [name, classId, ancestry, seed]);

  const { palette, skin, hair, eyeColor } = traits;
  const ink = '#0B0E14';

  return (
    <svg
      viewBox="0 0 400 400"
      className="h-full w-full select-none"
      role="img"
      aria-label={`Cartoon video game style portrait of ${name}, ${classId}`}
    >
      <defs>
        <radialGradient id={`bg-${traits.uid}`} cx="50%" cy="42%" r="65%">
          <stop offset="0%" stopColor={palette.bgTop} />
          <stop offset="100%" stopColor={palette.bgBottom} />
        </radialGradient>
        <radialGradient id={`aura-${traits.uid}`} cx="50%" cy="48%" r="46%">
          <stop offset="0%" stopColor={palette.aura} stopOpacity="0.34" />
          <stop offset="65%" stopColor={palette.aura} stopOpacity="0.08" />
          <stop offset="100%" stopColor={palette.aura} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`rim-${traits.uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={palette.accentGlow} stopOpacity="0.22" />
          <stop offset="50%" stopColor={palette.accentGlow} stopOpacity="0" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.35" />
        </linearGradient>
      </defs>

      {/* 1. Background Canvas */}
      <rect width="400" height="400" fill={`url(#bg-${traits.uid})`} />
      <circle cx="200" cy="185" r="175" fill={`url(#aura-${traits.uid})`} />

      {/* 2. Background Game Motif (Ring, Starburst, or Crest) */}
      {traits.bgPattern === 0 && (
        <g opacity="0.22" stroke={palette.aura} fill="none">
          <circle cx="200" cy="175" r="132" strokeWidth="2.5" strokeDasharray="12 8" />
          <circle cx="200" cy="175" r="112" strokeWidth="1.5" />
          <polygon points="200,34 214,62 186,62" fill={palette.aura} stroke="none" />
        </g>
      )}
      {traits.bgPattern === 1 && (
        <g opacity="0.16" stroke={palette.aura} strokeWidth="2">
          <line x1="200" y1="20" x2="200" y2="320" />
          <line x1="50" y1="175" x2="350" y2="175" />
          <line x1="90" y1="65" x2="310" y2="285" />
          <line x1="310" y1="65" x2="90" y2="285" />
          <circle cx="200" cy="175" r="95" fill="none" strokeWidth="2" />
        </g>
      )}
      {traits.bgPattern === 2 && (
        <path
          d="M200 44 L310 88 L295 215 Q282 285 200 326 Q118 285 105 215 L90 88 Z"
          fill="none"
          stroke={palette.aura}
          strokeWidth="3"
          opacity="0.18"
        />
      )}

      {/* 3. Class Weapon / Back Prop Layer (Behind Shoulders) */}
      {(classId === 'warrior' || classId === 'paladin') && (
        <g stroke={ink} strokeWidth="4" strokeLinejoin="round">
          <path d="M292 48 L314 58 L272 232 L250 222 Z" fill="#9AA5B4" />
          <path d="M303 53 L261 227" stroke="#E2E8F0" strokeWidth="2" />
          <rect x="275" y="138" width="44" height="10" rx="4" transform="rotate(18 297 143)" fill={palette.armorTrim} />
          <circle cx="315" cy="88" r="8" fill={palette.armorTrim} />
        </g>
      )}

      {classId === 'mage' && (
        <g stroke={ink} strokeWidth="4" strokeLinejoin="round">
          <path d="M84 115 L98 395 L112 395 L98 115 Z" fill="#6E492D" />
          <path d="M74 115 Q91 82 108 115 Q91 128 74 115 Z" fill="#543620" />
          <polygon points="91,58 106,86 91,110 76,86" fill={palette.accentGlow} />
          <polygon points="91,66 99,86 91,102" fill="#FEF3C7" stroke="none" opacity="0.7" />
        </g>
      )}

      {classId === 'ranger' && (
        <g stroke={ink} strokeWidth="4" strokeLinejoin="round">
          <path d="M286 58 Q336 145 304 260" fill="none" stroke="#6B462B" strokeWidth="10" strokeLinecap="round" />
          <path d="M286 58 Q336 145 304 260" fill="none" stroke="#9C6B43" strokeWidth="4" strokeLinecap="round" />
          <line x1="286" y1="62" x2="304" y2="256" stroke="#CBD5E1" strokeWidth="2" />
          {/* Quiver & Fletching */}
          <path d="M78 135 L118 245 L140 236 L98 126 Z" fill="#6B4429" />
          <polygon points="75,112 88,134 70,136" fill="#D97736" />
          <polygon points="92,106 102,129 84,130" fill="#E5E7EB" />
        </g>
      )}

      {classId === 'bard' && (
        <g stroke={ink} strokeWidth="4" strokeLinejoin="round">
          <path d="M276 62 L300 70 L256 225 L234 218 Z" fill="#8C5835" />
          <rect x="276" y="48" width="28" height="22" rx="4" transform="rotate(16 290 59)" fill="#5C361E" />
          <circle cx="272" cy="54" r="3" fill={palette.armorTrim} stroke="none" />
          <circle cx="304" cy="64" r="3" fill={palette.armorTrim} stroke="none" />
        </g>
      )}

      {classId === 'warlock' && (
        <g opacity="0.85">
          <circle cx="96" cy="112" r="24" fill="none" stroke={palette.accentGlow} strokeWidth="2.5" strokeDasharray="5 4" />
          <polygon points="96,92 114,124 78,124" fill="none" stroke={palette.accentGlow} strokeWidth="2" />
          <circle cx="96" cy="112" r="6" fill={palette.accentGlow} />
        </g>
      )}

      {/* 4. Back Hair / Hood Drape Layer */}
      {traits.headgear === 1 && (classId === 'rogue' || classId === 'mage' || classId === 'warlock' || classId === 'ranger') ? (
        <path
          d="M110 210 Q106 86 200 76 Q294 86 290 210 L272 250 L128 250 Z"
          fill={palette.cloakShadow}
          stroke={ink}
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d={
            traits.hairStyle === 0
              ? 'M128 190 Q122 108 200 102 Q278 108 272 190 L264 235 L136 235 Z'
              : traits.hairStyle === 3
                ? 'M116 238 Q112 102 200 94 Q288 102 284 238 Q244 258 200 258 Q156 258 116 238 Z'
                : 'M134 180 Q132 108 200 102 Q268 108 266 180 Z'
          }
          fill={hair.shadow}
          stroke={ink}
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
      )}

      {/* 5. Shoulders, Cloak & Class Armor */}
      <g stroke={ink} strokeWidth="4.5" strokeLinejoin="round">
        {/* Cloak / Mantle Base */}
        <path
          d="M54 400 Q62 292 135 266 L265 266 Q338 292 346 400 Z"
          fill={palette.cloak}
        />
        {/* Cloak Right-Side Cel Shadow */}
        <path
          d="M210 266 L265 266 Q338 292 346 400 L228 400 Z"
          fill={palette.cloakShadow}
          stroke="none"
        />

        {/* Chest Tunic / Armor Plate */}
        <path
          d="M108 400 L126 276 Q200 296 274 276 L292 400 Z"
          fill={palette.armorPrimary}
        />
        <path
          d="M204 288 Q242 286 274 276 L292 400 L204 400 Z"
          fill={palette.armorShadow}
          stroke="none"
        />
        {/* Re-stroke tunic outline cleanly */}
        <path
          d="M108 400 L126 276 Q200 296 274 276 L292 400"
          fill="none"
          stroke={ink}
          strokeWidth="4.5"
        />

        {/* Class-Specific Shoulder Pauldrons & Straps */}
        {(classId === 'warrior' || classId === 'paladin') && (
          <>
            <path d="M62 342 Q76 262 146 270 L138 334 Q96 346 62 342 Z" fill={palette.armorPrimary} />
            <path d="M338 342 Q324 262 254 270 L262 334 Q304 346 338 342 Z" fill={palette.armorShadow} />
            <path d="M138 292 L262 368" stroke={palette.armorTrim} strokeWidth="10" />
            <path d="M138 292 L262 368" stroke={ink} strokeWidth="2.5" />
            <circle cx="155" cy="304" r="9" fill={palette.armorTrim} />
          </>
        )}

        {(classId === 'mage' || classId === 'warlock') && (
          <>
            <path d="M120 282 L148 242 L176 286 Z" fill={palette.cloak} />
            <path d="M280 282 L252 242 L224 286 Z" fill={palette.cloakShadow} />
            <path d="M148 282 L200 388 L252 282" fill="none" stroke={palette.armorTrim} strokeWidth="5" />
            <polygon points="200,308 214,324 200,342 186,324" fill={palette.accentGlow} />
          </>
        )}

        {(classId === 'rogue' || classId === 'ranger') && (
          <>
            <path d="M126 278 L254 396" stroke="#4D3322" strokeWidth="18" />
            <path d="M126 278 L254 396" stroke={ink} strokeWidth="3" />
            <rect x="170" y="316" width="22" height="16" rx="3" transform="rotate(42 181 324)" fill={palette.armorTrim} />
            <path d="M112 284 Q152 326 200 326 Q248 326 288 284" fill="none" stroke={palette.cloak} strokeWidth="14" />
            <path d="M112 284 Q152 326 200 326 Q248 326 288 284" fill="none" stroke={ink} strokeWidth="3.5" />
          </>
        )}

        {classId === 'cleric' && (
          <>
            <path d="M74 334 Q90 264 148 272 L140 328 Z" fill={palette.armorTrim} />
            <path d="M326 334 Q310 264 252 272 L260 328 Z" fill="#9E6A22" />
            <circle cx="200" cy="336" r="20" fill={palette.armorTrim} />
            <circle cx="200" cy="336" r="10" fill={palette.accentGlow} />
          </>
        )}

        {classId === 'bard' && (
          <>
            <path d="M142 274 L200 368 L258 274" fill="#1F242E" />
            <path d="M142 274 L178 334 L152 342 Z" fill={palette.armorTrim} />
            <path d="M258 274 L222 334 L248 342 Z" fill={palette.armorTrim} />
            <circle cx="200" cy="348" r="6" fill={palette.armorTrim} />
          </>
        )}
      </g>

      {/* 6. Neck */}
      <path
        d="M174 246 L174 288 Q200 304 226 288 L226 246 Z"
        fill={skin.shadow}
        stroke={ink}
        strokeWidth="4.5"
        strokeLinejoin="round"
      />

      {/* 7. Ears (Elven pointed vs Human/Dwarf) */}
      {traits.isElf ? (
        <g stroke={ink} strokeWidth="4" strokeLinejoin="round">
          <path d="M138 186 L104 166 L132 204 Z" fill={skin.base} />
          <path d="M262 186 L296 166 L268 204 Z" fill={skin.shadow} />
        </g>
      ) : (
        <g stroke={ink} strokeWidth="4" strokeLinejoin="round">
          <ellipse cx="136" cy="196" rx="12" ry="18" fill={skin.base} />
          <ellipse cx="264" cy="196" rx="12" ry="18" fill={skin.shadow} />
        </g>
      )}

      {/* 8. Tiefling / Dragonborn Horns */}
      {traits.isTiefling && (
        <g stroke={ink} strokeWidth="4" strokeLinejoin="round">
          <path d="M156 124 Q130 82 146 46 Q162 78 174 114 Z" fill="#3B2930" />
          <path d="M244 124 Q270 82 254 46 Q238 78 226 114 Z" fill="#26191E" />
        </g>
      )}
      {traits.isDragonborn && (
        <g stroke={ink} strokeWidth="4" strokeLinejoin="round">
          <path d="M158 118 L138 66 L176 106 Z" fill={palette.armorTrim} />
          <path d="M242 118 L262 66 L224 106 Z" fill={palette.armorTrim} />
        </g>
      )}

      {/* 9. Head / Face Contour */}
      <path
        d={
          traits.isDwarf || traits.isOrc
            ? 'M136 164 Q136 104 200 104 Q264 104 264 164 L258 226 Q244 266 200 268 Q156 266 142 226 Z'
            : 'M138 166 Q138 104 200 104 Q262 104 262 166 L254 222 Q238 264 200 268 Q162 264 146 222 Z'
        }
        fill={skin.base}
        stroke={ink}
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      {/* Face Cel-Shading Shadow */}
      <path
        d="M214 108 Q258 116 258 166 L251 220 Q236 260 200 264 Q224 236 226 184 Q228 134 214 108 Z"
        fill={skin.shadow}
        opacity="0.45"
      />
      {/* Left Cheek Rim Highlight */}
      <path
        d="M148 168 Q148 122 184 114"
        fill="none"
        stroke={skin.highlight}
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.65"
      />

      {/* 10. Optional Scar */}
      {traits.hasScar && (
        <path
          d="M156 154 L176 192"
          stroke={skin.shadow}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      )}

      {/* 11. Eyes & Expressive Brows */}
      <g>
        {/* Sclera */}
        <ellipse cx="174" cy="182" rx="13" ry="9" fill="#F8FAFC" stroke={ink} strokeWidth="3" />
        <ellipse cx="226" cy="182" rx="13" ry="9" fill="#F8FAFC" stroke={ink} strokeWidth="3" />

        {/* Iris & Pupil */}
        <circle cx="175" cy="182" r="5.5" fill={eyeColor} stroke={ink} strokeWidth="2" />
        <circle cx="225" cy="182" r="5.5" fill={eyeColor} stroke={ink} strokeWidth="2" />
        <circle cx="175" cy="182" r="2.2" fill={ink} />
        <circle cx="225" cy="182" r="2.2" fill={ink} />
        {/* Crisp Cartoon Eye Specular Spark */}
        <circle cx="177.5" cy="179.5" r="2" fill="#FFFFFF" />
        <circle cx="227.5" cy="179.5" r="2" fill="#FFFFFF" />

        {/* Brows */}
        {traits.expression === 1 ? (
          <>
            <path d="M156 164 L188 172" stroke={hair.shadow} strokeWidth="5.5" strokeLinecap="round" />
            <path d="M244 164 L212 172" stroke={hair.shadow} strokeWidth="5.5" strokeLinecap="round" />
          </>
        ) : traits.expression === 0 ? (
          <>
            <path d="M156 168 Q172 160 188 168" stroke={hair.shadow} strokeWidth="5" strokeLinecap="round" fill="none" />
            <path d="M212 164 Q228 158 244 166" stroke={hair.shadow} strokeWidth="5" strokeLinecap="round" fill="none" />
          </>
        ) : (
          <>
            <path d="M156 166 Q172 160 188 166" stroke={hair.shadow} strokeWidth="5" strokeLinecap="round" fill="none" />
            <path d="M212 166 Q228 160 244 166" stroke={hair.shadow} strokeWidth="5" strokeLinecap="round" fill="none" />
          </>
        )}
      </g>

      {/* 12. Stylized Nose */}
      <path
        d="M200 184 L194 208 Q200 212 208 208"
        fill="none"
        stroke={ink}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* 13. Beard Layer (if applicable) */}
      {traits.hasBeard && (
        <g stroke={ink} strokeWidth="4" strokeLinejoin="round">
          <path
            d={
              traits.isDwarf || classId === 'mage'
                ? 'M144 212 Q146 276 200 296 Q254 276 256 212 Q232 232 200 230 Q168 232 144 212 Z'
                : 'M146 210 Q154 264 200 272 Q246 264 254 210 Q230 226 200 224 Q170 226 146 210 Z'
            }
            fill={hair.base}
          />
          <path
            d="M174 226 Q200 220 226 226 Q214 238 200 238 Q186 238 174 226 Z"
            fill={hair.highlight}
            stroke="none"
            opacity="0.4"
          />
        </g>
      )}

      {/* 14. Mouth & Orc Tusks */}
      <g>
        {traits.expression === 0 && (
          <path d="M184 230 Q204 236 220 224" fill="none" stroke={ink} strokeWidth="3.5" strokeLinecap="round" />
        )}
        {traits.expression === 1 && (
          <path d="M184 234 Q200 228 216 234" fill="none" stroke={ink} strokeWidth="3.5" strokeLinecap="round" />
        )}
        {traits.expression === 2 && (
          <path d="M186 230 Q200 236 214 230" fill="none" stroke={ink} strokeWidth="3.5" strokeLinecap="round" />
        )}
        {traits.expression === 3 && (
          <path d="M182 228 Q200 244 218 228 Z" fill="#F8FAFC" stroke={ink} strokeWidth="3" strokeLinejoin="round" />
        )}

        {traits.isOrc && (
          <g fill="#FEF3C7" stroke={ink} strokeWidth="2.5" strokeLinejoin="round">
            <polygon points="180,232 185,218 190,231" />
            <polygon points="210,231 215,218 220,232" />
          </g>
        )}
      </g>

      {/* 15. Front Hair & Headgear Layer */}
      {traits.headgear === 1 && (classId === 'rogue' || classId === 'mage' || classId === 'warlock' || classId === 'ranger') ? (
        /* Stylized Class Hood */
        <g stroke={ink} strokeWidth="4.5" strokeLinejoin="round">
          <path
            d="M126 214 Q120 96 200 84 Q280 96 274 214 Q264 134 200 124 Q136 134 126 214 Z"
            fill={palette.cloak}
          />
          <path
            d="M148 134 Q200 116 252 134"
            fill="none"
            stroke={palette.armorTrim}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </g>
      ) : (
        /* Expressive Cartoon Hair Silhouette */
        <g stroke={ink} strokeWidth="4.2" strokeLinejoin="round">
          {traits.hairStyle === 0 && (
            <path
              d="M132 174 Q130 96 200 90 Q270 96 268 174 Q248 134 212 136 Q192 120 168 142 Q144 146 132 174 Z"
              fill={hair.base}
            />
          )}
          {traits.hairStyle === 1 && (
            <path
              d="M134 166 Q128 100 198 86 Q266 94 266 164 Q242 126 196 132 Q162 126 134 166 Z"
              fill={hair.base}
            />
          )}
          {traits.hairStyle === 2 && (
            <path
              d="M134 162 Q140 88 200 84 Q260 88 266 162 Q238 122 200 128 Q162 122 134 162 Z"
              fill={hair.base}
            />
          )}
          {traits.hairStyle === 3 && (
            <path
              d="M132 182 Q126 96 200 88 Q274 96 268 182 Q246 130 200 132 Q154 130 132 182 Z"
              fill={hair.base}
            />
          )}
          {traits.hairStyle === 4 && (
            <path
              d="M134 168 Q138 92 200 90 Q262 92 266 168 Q232 138 200 122 Q168 138 134 168 Z"
              fill={hair.base}
            />
          )}
          {/* Hair Specular Highlight */}
          <path
            d="M164 114 Q198 102 232 114"
            fill="none"
            stroke={hair.highlight}
            strokeWidth="4.5"
            strokeLinecap="round"
            opacity="0.7"
          />

          {/* Circlet / Browband / Feather Cap Accent */}
          {(traits.headgear === 2 || (traits.headgear === 1 && (classId === 'paladin' || classId === 'cleric' || classId === 'bard' || classId === 'warrior'))) && (
            <g>
              <path
                d="M138 136 Q200 122 262 136 L260 148 Q200 134 140 148 Z"
                fill={palette.armorTrim}
              />
              <polygon points="200,122 208,136 200,148 192,136" fill={palette.accentGlow} />
            </g>
          )}
        </g>
      )}

      {/* 16. Ambient Foreground Video-Game Particles */}
      {(classId === 'mage' || classId === 'warlock' || classId === 'cleric' || classId === 'paladin') && (
        <g fill={palette.accentGlow} opacity="0.85">
          <circle cx="72" cy="212" r="3.5" />
          <circle cx="328" cy="166" r="4" />
          <circle cx="304" cy="242" r="2.5" />
          <circle cx="98" cy="272" r="3" />
        </g>
      )}
      {(classId === 'ranger' || classId === 'bard' || classId === 'rogue' || classId === 'warrior') && (
        <g fill={palette.accentGlow} opacity="0.75">
          <polygon points="78,194 82,202 90,206 82,210 78,218 74,210 66,206 74,202" />
          <circle cx="326" cy="196" r="3" />
          <circle cx="294" cy="96" r="2.5" />
        </g>
      )}

      {/* Subtle Rim Gloss Vignette */}
      <rect width="400" height="400" fill={`url(#rim-${traits.uid})`} pointerEvents="none" />
    </svg>
  );
}
