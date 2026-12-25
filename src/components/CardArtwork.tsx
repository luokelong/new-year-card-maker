import React from 'react';
import type {
  CardDesignId,
  CardDesignOption,
  ThemeId,
  ThemeOption,
} from '../types/print';

export const CARD_DESIGN_OPTIONS: CardDesignOption[] = [
  {
    id: 'star-garland',
    name: 'Star Garland',
    shortLabel: 'Star Garland',
    caption: 'Hanging stars & festive year',
  },
  {
    id: 'satin-bow',
    name: 'Satin Bow',
    shortLabel: 'Satin Bow',
    caption: 'Classic ribbon & bold serif',
  },
  {
    id: 'calligraphy-script',
    name: 'Calligraphy Script',
    shortLabel: 'Calligraphy',
    caption: 'Cascading italic & swashes',
  },
  {
    id: 'editorial-frame',
    name: 'Editorial Frame',
    shortLabel: 'Editorial',
    caption: 'Bold NEW / YEAR poster type',
  },
  {
    id: 'festive-heart',
    name: 'Festive Heart',
    shortLabel: 'Festive Heart',
    caption: 'Centered heart & modern sans',
  },
  {
    id: 'cheers-toast',
    name: 'Cheers Toast',
    shortLabel: 'Cheers Toast',
    caption: 'Line-art glasses & serif type',
  },
];

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Crisp black & white cards for low-ink home printing',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#18181B]', 'bg-[#94A3B8]'],
  },
  {
    id: 'studio-pastels',
    name: 'Studio Pastels',
    description: 'Curated blush, sage, ice blue, dove gray & gold set',
    isPro: true,
    swatchClasses: ['bg-[#FBD7E0]', 'bg-[#C7D1C2]', 'bg-[#C5A03F]'],
  },
  {
    id: 'champagne-gold',
    name: 'Champagne Gold',
    description: 'Warm ivory cardstock with antique gold & espresso ink',
    isPro: true,
    swatchClasses: ['bg-[#FAF6EE]', 'bg-[#B68F40]', 'bg-[#2B231B]'],
  },
  {
    id: 'midnight-foil',
    name: 'Midnight Foil',
    description: 'Deep midnight navy panels with warm gold & ivory type',
    isPro: true,
    swatchClasses: ['bg-[#132238]', 'bg-[#D9B66B]', 'bg-[#F8F5EE]'],
  },
];

export interface CardColorPalette {
  cardBg: string;
  inkPrimary: string;
  inkSecondary: string;
  inkMuted: string;
  accentMain: string;
  accentSoft: string;
  accentHighlight: string;
  heartText: string;
  ribbonBase: string;
  ribbonHighlight: string;
  ribbonShadow: string;
  guideStroke: string;
  cardBorderStroke: string | null;
}

export function resolveCardColors(
  themeId: ThemeId,
  designId: CardDesignId
): CardColorPalette {
  if (themeId === 'ink-saver') {
    return {
      cardBg: '#FFFFFF',
      inkPrimary: '#141414',
      inkSecondary: '#383838',
      inkMuted: '#5C5C5C',
      accentMain: '#1E1E1E',
      accentSoft: '#D9D9D9',
      accentHighlight: '#F4F4F5',
      heartText: '#141414',
      ribbonBase: '#1F1F1F',
      ribbonHighlight: '#5A5A5A',
      ribbonShadow: '#0A0A0A',
      guideStroke: '#94A3B8',
      cardBorderStroke: '#D4D4D8',
    };
  }

  if (themeId === 'champagne-gold') {
    return {
      cardBg: '#FAF6EE',
      inkPrimary: '#2B231B',
      inkSecondary: '#5A4B3C',
      inkMuted: '#786756',
      accentMain: '#B68F40',
      accentSoft: '#DEC78E',
      accentHighlight: '#F2E5C4',
      heartText: '#3A2B1D',
      ribbonBase: '#9C7832',
      ribbonHighlight: '#CFAF66',
      ribbonShadow: '#74561F',
      guideStroke: '#C2B39B',
      cardBorderStroke: '#E6DCC9',
    };
  }

  if (themeId === 'midnight-foil') {
    return {
      cardBg: '#132238',
      inkPrimary: '#F8F5EE',
      inkSecondary: '#E2D8C4',
      inkMuted: '#B8C4D4',
      accentMain: '#D9B66B',
      accentSoft: '#9C7E3F',
      accentHighlight: '#F0DBA6',
      heartText: '#132238',
      ribbonBase: '#D9B66B',
      ribbonHighlight: '#F2DFB0',
      ribbonShadow: '#9B7B3A',
      guideStroke: '#64748B',
      cardBorderStroke: '#243856',
    };
  }

  // studio-pastels (per-design signature palette faithful to reference set)
  switch (designId) {
    case 'star-garland':
      return {
        cardBg: '#FFFFFF',
        inkPrimary: '#232323',
        inkSecondary: '#4A4A4A',
        inkMuted: '#646464',
        accentMain: '#C7A23E',
        accentSoft: '#DFC574',
        accentHighlight: '#F5E8BE',
        heartText: '#232323',
        ribbonBase: '#C7A23E',
        ribbonHighlight: '#E3CA7E',
        ribbonShadow: '#997926',
        guideStroke: '#94A3B8',
        cardBorderStroke: '#E2E8F0',
      };
    case 'satin-bow':
      return {
        cardBg: '#D9DADB',
        inkPrimary: '#111111',
        inkSecondary: '#303235',
        inkMuted: '#4B4E52',
        accentMain: '#151515',
        accentSoft: '#3D4044',
        accentHighlight: '#62666B',
        heartText: '#FFFFFF',
        ribbonBase: '#141414',
        ribbonHighlight: '#474A4F',
        ribbonShadow: '#050505',
        guideStroke: '#94A3B8',
        cardBorderStroke: '#C6C8CA',
      };
    case 'calligraphy-script':
      return {
        cardBg: '#E7F3FC',
        inkPrimary: '#121820',
        inkSecondary: '#2C3A48',
        inkMuted: '#465666',
        accentMain: '#121820',
        accentSoft: '#B9D6EC',
        accentHighlight: '#F4FAFF',
        heartText: '#121820',
        ribbonBase: '#121820',
        ribbonHighlight: '#3B4C5E',
        ribbonShadow: '#0A0E14',
        guideStroke: '#94A3B8',
        cardBorderStroke: '#D0E4F4',
      };
    case 'editorial-frame':
      return {
        cardBg: '#C7D1C2',
        inkPrimary: '#141914',
        inkSecondary: '#2E362E',
        inkMuted: '#424C42',
        accentMain: '#141914',
        accentSoft: '#AAB7A4',
        accentHighlight: '#DCE3D8',
        heartText: '#141914',
        ribbonBase: '#141914',
        ribbonHighlight: '#3E473E',
        ribbonShadow: '#0A0D0A',
        guideStroke: '#8F9C8A',
        cardBorderStroke: '#B5C2AF',
      };
    case 'festive-heart':
      return {
        cardBg: '#FBD6DF',
        inkPrimary: '#47252F',
        inkSecondary: '#E76886',
        inkMuted: '#633B46',
        accentMain: '#F17893',
        accentSoft: '#F699AE',
        accentHighlight: '#FDE1E8',
        heartText: '#8E1D40',
        ribbonBase: '#E76886',
        ribbonHighlight: '#F6A4B8',
        ribbonShadow: '#C24666',
        guideStroke: '#C998A6',
        cardBorderStroke: '#F2C0CD',
      };
    case 'cheers-toast':
      return {
        cardBg: '#FFFFFF',
        inkPrimary: '#141414',
        inkSecondary: '#2F2F2F',
        inkMuted: '#525252',
        accentMain: '#141414',
        accentSoft: '#D4D4D8',
        accentHighlight: '#F4F4F5',
        heartText: '#141414',
        ribbonBase: '#141414',
        ribbonHighlight: '#474747',
        ribbonShadow: '#080808',
        guideStroke: '#94A3B8',
        cardBorderStroke: '#E2E8F0',
      };
  }
}

const FONT_SERIF = '"Times", Georgia, serif';
const FONT_SANS = '"Helvetica", Arial, sans-serif';

/**
 * Deterministic multi-line SVG word wrapper using conservative character width budgets
 * so customized wishes and inside notes never overflow card safe margins in PDF output.
 */
export function wrapSvgLines(
  rawText: string,
  maxCharsPerLine: number,
  maxLines: number
): string[] {
  const cleaned = rawText.replace(/\s+/g, ' ').trim();
  if (!cleaned) {
    return [];
  }

  const words = cleaned.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxCharsPerLine) {
      current = candidate;
      continue;
    }

    if (current) {
      lines.push(current);
      if (lines.length === maxLines) {
        break;
      }
      current = word.length > maxCharsPerLine ? word.slice(0, maxCharsPerLine) : word;
    } else {
      lines.push(word.slice(0, maxCharsPerLine));
      if (lines.length === maxLines) {
        current = '';
        break;
      }
      current = word.slice(maxCharsPerLine, maxCharsPerLine * 2);
    }
  }

  if (current && lines.length < maxLines) {
    lines.push(current);
  }

  // Add ellipsis if content was truncated past maxLines
  const joinedLength = lines.join(' ').length;
  if (joinedLength < cleaned.length && lines.length > 0) {
    const lastIdx = lines.length - 1;
    const trimmed = lines[lastIdx].slice(0, Math.max(1, maxCharsPerLine - 1)).trimEnd();
    lines[lastIdx] = `${trimmed}…`;
  }

  return lines;
}

function starPolygonPoints(cx: number, cy: number, outerR: number, innerR: number): string {
  const coords: string[] = [];
  for (let i = 0; i < 10; i += 1) {
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    const r = i % 2 === 0 ? outerR : innerR;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    coords.push(`${x.toFixed(2)},${y.toFixed(2)}`);
  }
  return coords.join(' ');
}

function sparklePath(cx: number, cy: number, r: number): string {
  const ir = r * 0.28;
  return [
    `M ${cx} ${cy - r}`,
    `Q ${cx + ir} ${cy - ir} ${cx + r} ${cy}`,
    `Q ${cx + ir} ${cy + ir} ${cx} ${cy + r}`,
    `Q ${cx - ir} ${cy + ir} ${cx - r} ${cy}`,
    `Q ${cx - ir} ${cy - ir} ${cx} ${cy - r} Z`,
  ].join(' ');
}

interface CardFrontContentProps {
  designId: CardDesignId;
  themeId: ThemeId;
  x: number;
  y: number;
  width: number;
  height: number;
  year: string;
  greeting: string;
  wish: string;
}

/**
 * Renders one of the 6 New Year card front designs on a normalized 240 × 336 artboard
 * uniformly scaled and centered inside (x, y, width, height).
 */
export function CardFrontArtwork({
  designId,
  themeId,
  x,
  y,
  width,
  height,
  year,
  greeting,
  wish,
}: CardFrontContentProps) {
  const colors = resolveCardColors(themeId, designId);
  const safeGreeting = greeting.trim() || 'Happy New Year';
  const safeYear = year.trim();
  const wishLines = wrapSvgLines(wish, 36, 3);

  const artW = 240;
  const artH = 336;
  const scale = Math.min(width / artW, height / artH);
  const offsetX = x + (width - artW * scale) / 2;
  const offsetY = y + (height - artH * scale) / 2;

  const isDefaultHappyNewYear =
    safeGreeting.toLowerCase().replace(/\s+/g, ' ') === 'happy new year';
  const greetingWords = safeGreeting.split(/\s+/).filter(Boolean);

  return (
    <g>
      {/* Full card panel background */}
      <rect x={x} y={y} width={width} height={height} fill={colors.cardBg} />

      {/* Ribbon full-bleed strip for Satin Bow so it spans edge-to-edge on any card aspect */}
      {designId === 'satin-bow' ? (
        <g>
          <rect
            x={x}
            y={offsetY + 55 * scale}
            width={width}
            height={16 * scale}
            fill={colors.ribbonBase}
          />
          <rect
            x={x}
            y={offsetY + 59.5 * scale}
            width={width}
            height={2.6 * scale}
            fill={colors.ribbonHighlight}
          />
          <rect
            x={x}
            y={offsetY + 66.5 * scale}
            width={width}
            height={1.8 * scale}
            fill={colors.ribbonShadow}
          />
        </g>
      ) : null}

      {/* Uniformly scaled 240 × 336 pure vector artboard */}
      <g transform={`translate(${offsetX.toFixed(2)}, ${offsetY.toFixed(2)}) scale(${scale.toFixed(4)})`}>
        {/* DESIGN 1: STAR GARLAND */}
        {designId === 'star-garland' ? (
          <g>
            {/* Draped top garlands */}
            <path
              d="M 10 0 Q 62 34 114 4"
              fill="none"
              stroke={colors.accentMain}
              strokeWidth={0.85}
            />
            <path
              d="M 108 0 Q 168 38 230 2"
              fill="none"
              stroke={colors.accentMain}
              strokeWidth={0.85}
            />
            <path
              d="M 38 0 Q 120 48 202 0"
              fill="none"
              stroke={colors.accentSoft}
              strokeWidth={0.75}
            />

            {/* Hanging strings & 5-pointed stars */}
            {[
              { sx: 36, sy: 50, r: 6.5 },
              { sx: 64, sy: 30, r: 7.5 },
              { sx: 176, sy: 44, r: 7.5 },
              { sx: 204, sy: 64, r: 8.5 },
            ].map((star, idx) => (
              <g key={idx}>
                <line
                  x1={star.sx}
                  y1={0}
                  x2={star.sx}
                  y2={star.sy - star.r * 0.6}
                  stroke={colors.accentMain}
                  strokeWidth={0.75}
                />
                <polygon
                  points={starPolygonPoints(star.sx, star.sy, star.r, star.r * 0.42)}
                  fill={colors.accentMain}
                />
              </g>
            ))}

            {/* Delicate garland beads */}
            {[
              { cx: 52, cy: 19, r: 1.8 },
              { cx: 92, cy: 13, r: 1.5 },
              { cx: 120, cy: 25, r: 2.1 },
              { cx: 150, cy: 22, r: 1.6 },
              { cx: 192, cy: 18, r: 1.9 },
              { cx: 48, cy: 40, r: 1.2 },
              { cx: 188, cy: 56, r: 1.2 },
            ].map((dot, idx) => (
              <circle
                key={idx}
                cx={dot.cx}
                cy={dot.cy}
                r={dot.r}
                fill={colors.accentMain}
              />
            ))}

            {/* Small dark accent dots & sparkles framing lettering */}
            <circle cx={68} cy={88} r={1.6} fill={colors.inkPrimary} />
            <circle cx={176} cy={92} r={1.4} fill={colors.inkPrimary} />
            <path d={sparklePath(179, 118, 5.2)} fill={colors.inkPrimary} />
            <path d={sparklePath(82, 134, 4.6)} fill="none" stroke={colors.inkPrimary} strokeWidth={1.1} />
            <path d={sparklePath(62, 206, 5.2)} fill="none" stroke={colors.inkPrimary} strokeWidth={1.1} />
            <circle cx={192} cy={196} r={1.8} fill={colors.accentMain} />

            {/* Decorative sweeping flourish framing the stacked lettering */}
            <path
              d="M 52 162 C 36 174 34 218 58 224 C 76 228 84 214 84 196"
              fill="none"
              stroke={colors.accentMain}
              strokeWidth={2.6}
              strokeLinecap="round"
            />
            <path
              d="M 48 166 C 32 178 30 222 58 228"
              fill="none"
              stroke={colors.inkPrimary}
              strokeWidth={0.95}
              strokeLinecap="round"
            />
            <path
              d="M 164 148 C 190 148 198 172 184 196 C 176 210 186 226 196 220 C 204 215 201 204 193 206"
              fill="none"
              stroke={colors.accentMain}
              strokeWidth={2.6}
              strokeLinecap="round"
            />
            <path
              d="M 74 137 Q 120 143 166 135"
              fill="none"
              stroke={colors.accentMain}
              strokeWidth={1.6}
              strokeLinecap="round"
            />

            {/* Main stacked display greeting */}
            {isDefaultHappyNewYear ? (
              <g>
                <text
                  x={120}
                  y={96}
                  fill={colors.inkPrimary}
                  fontFamily={FONT_SANS}
                  fontSize={12.5}
                  fontWeight={700}
                  letterSpacing={2.4}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  HAPPY
                </text>
                <text
                  x={120}
                  y={132}
                  fill={colors.accentMain}
                  fontFamily={FONT_SANS}
                  fontSize={36}
                  fontWeight={700}
                  letterSpacing={2}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  NEW
                </text>
                <text
                  x={120}
                  y={176}
                  fill={colors.accentMain}
                  fontFamily={FONT_SANS}
                  fontSize={38}
                  fontWeight={700}
                  letterSpacing={2}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  YEAR
                </text>
              </g>
            ) : (
              (() => {
                const gLines = wrapSvgLines(safeGreeting.toUpperCase(), 12, 3);
                const startY = gLines.length === 1 ? 152 : gLines.length === 2 ? 132 : 114;
                return (
                  <g>
                    {gLines.map((line, i) => (
                      <text
                        key={i}
                        x={120}
                        y={startY + i * 32}
                        fill={i === 0 && gLines.length > 2 ? colors.inkPrimary : colors.accentMain}
                        fontFamily={FONT_SANS}
                        fontSize={i === 0 && gLines.length > 2 ? 14 : 28}
                        fontWeight={700}
                        letterSpacing={2}
                        textAnchor="middle"
                        dominantBaseline="alphabetic"
                      >
                        {line}
                      </text>
                    ))}
                  </g>
                );
              })()
            )}

            {/* Year */}
            {safeYear ? (
              <text
                x={124}
                y={214}
                fill={colors.inkPrimary}
                fontFamily={FONT_SANS}
                fontSize={22}
                fontWeight={700}
                letterSpacing={2.6}
                textAnchor="middle"
                dominantBaseline="alphabetic"
              >
                {safeYear}
              </text>
            ) : null}
          </g>
        ) : null}

        {/* DESIGN 2: SATIN BOW */}
        {designId === 'satin-bow' ? (
          <g>
            {/* Satin Bow Tails */}
            <path
              d="M 113 68 L 93 114 L 104 106 L 111 116 L 120 71 Z"
              fill={colors.ribbonBase}
            />
            <path
              d="M 127 68 L 147 114 L 136 106 L 129 116 L 120 71 Z"
              fill={colors.ribbonBase}
            />
            {/* Flat tonal highlights on tails */}
            <path
              d="M 113 74 L 98 108 L 103 105 L 115 76 Z"
              fill={colors.ribbonHighlight}
            />
            <path
              d="M 127 74 L 142 108 L 137 105 L 125 76 Z"
              fill={colors.ribbonHighlight}
            />

            {/* Left Bow Loop */}
            <path
              d="M 114 60 C 98 34 74 36 74 58 C 74 82 96 86 114 67 Z"
              fill={colors.ribbonBase}
            />
            <path
              d="M 110 61 C 97 44 82 46 82 58 C 82 70 96 74 110 64 Z"
              fill={colors.ribbonShadow}
            />
            <path
              d="M 105 56 C 95 47 86 48 85 55 C 92 52 99 54 105 58 Z"
              fill={colors.ribbonHighlight}
            />

            {/* Right Bow Loop */}
            <path
              d="M 126 60 C 142 34 166 36 166 58 C 166 82 144 86 126 67 Z"
              fill={colors.ribbonBase}
            />
            <path
              d="M 130 61 C 143 44 158 46 158 58 C 158 70 144 74 130 64 Z"
              fill={colors.ribbonShadow}
            />
            <path
              d="M 135 56 C 145 47 154 48 155 55 C 148 52 141 54 135 58 Z"
              fill={colors.ribbonHighlight}
            />

            {/* Center Knot */}
            <rect
              x={111.5}
              y={53.5}
              width={17}
              height={19}
              rx={5}
              fill={colors.ribbonBase}
            />
            <path
              d="M 115 58 Q 120 62 125 58"
              fill="none"
              stroke={colors.ribbonHighlight}
              strokeWidth={1.3}
              strokeLinecap="round"
            />
            <path
              d="M 115 67 Q 120 64 125 67"
              fill="none"
              stroke={colors.ribbonShadow}
              strokeWidth={1.3}
              strokeLinecap="round"
            />

            {/* Classic Bold Serif Greeting */}
            {isDefaultHappyNewYear ? (
              <g>
                <text
                  x={120}
                  y={170}
                  fill={colors.inkPrimary}
                  fontFamily={FONT_SERIF}
                  fontSize={34}
                  fontWeight={700}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  Happy
                </text>
                <text
                  x={120}
                  y={210}
                  fill={colors.inkPrimary}
                  fontFamily={FONT_SERIF}
                  fontSize={34}
                  fontWeight={700}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  New Year
                </text>
              </g>
            ) : (
              (() => {
                const gLines = wrapSvgLines(safeGreeting, 14, 3);
                const startY = gLines.length === 1 ? 188 : gLines.length === 2 ? 172 : 158;
                return (
                  <g>
                    {gLines.map((line, i) => (
                      <text
                        key={i}
                        x={120}
                        y={startY + i * 36}
                        fill={colors.inkPrimary}
                        fontFamily={FONT_SERIF}
                        fontSize={30}
                        fontWeight={700}
                        textAnchor="middle"
                        dominantBaseline="alphabetic"
                      >
                        {line}
                      </text>
                    ))}
                  </g>
                );
              })()
            )}

            {safeYear ? (
              <g>
                <line
                  x1={92}
                  y1={232}
                  x2={106}
                  y2={232}
                  stroke={colors.inkMuted}
                  strokeWidth={0.7}
                />
                <text
                  x={120}
                  y={235}
                  fill={colors.inkSecondary}
                  fontFamily={FONT_SERIF}
                  fontSize={10.5}
                  fontWeight={400}
                  letterSpacing={2.2}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  {safeYear}
                </text>
                <line
                  x1={134}
                  y1={232}
                  x2={148}
                  y2={232}
                  stroke={colors.inkMuted}
                  strokeWidth={0.7}
                />
              </g>
            ) : null}
          </g>
        ) : null}

        {/* DESIGN 3: CALLIGRAPHY SCRIPT */}
        {designId === 'calligraphy-script' ? (
          <g>
            {/* Graceful calligraphic entry & cross swashes */}
            <path
              d="M 28 74 C 16 48 56 20 88 22 C 110 24 96 58 76 74"
              fill="none"
              stroke={colors.accentMain}
              strokeWidth={1.35}
              strokeLinecap="round"
            />
            <path
              d="M 38 118 C 68 108 134 102 184 114"
              fill="none"
              stroke={colors.accentMain}
              strokeWidth={1.1}
              strokeLinecap="round"
            />
            <path
              d="M 60 198 C 94 176 154 166 208 182"
              fill="none"
              stroke={colors.accentMain}
              strokeWidth={1.1}
              strokeLinecap="round"
            />
            <path
              d="M 118 248 C 148 260 192 252 214 232"
              fill="none"
              stroke={colors.accentMain}
              strokeWidth={1.15}
              strokeLinecap="round"
            />

            {isDefaultHappyNewYear ? (
              <g>
                <text
                  x={108}
                  y={104}
                  fill={colors.inkPrimary}
                  fontFamily={FONT_SERIF}
                  fontSize={44}
                  fontStyle="italic"
                  fontWeight={400}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  Happy
                </text>
                <text
                  x={116}
                  y={168}
                  fill={colors.inkPrimary}
                  fontFamily={FONT_SERIF}
                  fontSize={44}
                  fontStyle="italic"
                  fontWeight={400}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  New
                </text>
                <text
                  x={152}
                  y={230}
                  fill={colors.inkPrimary}
                  fontFamily={FONT_SERIF}
                  fontSize={44}
                  fontStyle="italic"
                  fontWeight={400}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  Year
                </text>
              </g>
            ) : (
              (() => {
                const gLines = wrapSvgLines(safeGreeting, 11, 3);
                const offsets = [-14, 0, 18];
                const startY = gLines.length === 1 ? 162 : gLines.length === 2 ? 136 : 108;
                return (
                  <g>
                    {gLines.map((line, i) => (
                      <text
                        key={i}
                        x={120 + (offsets[i] ?? 0)}
                        y={startY + i * 54}
                        fill={colors.inkPrimary}
                        fontFamily={FONT_SERIF}
                        fontSize={38}
                        fontStyle="italic"
                        fontWeight={400}
                        textAnchor="middle"
                        dominantBaseline="alphabetic"
                      >
                        {line}
                      </text>
                    ))}
                  </g>
                );
              })()
            )}

            {safeYear ? (
              <text
                x={62}
                y={236}
                fill={colors.inkSecondary}
                fontFamily={FONT_SERIF}
                fontSize={11}
                fontStyle="italic"
                letterSpacing={2}
                textAnchor="middle"
                dominantBaseline="alphabetic"
              >
                {safeYear}
              </text>
            ) : null}
          </g>
        ) : null}

        {/* DESIGN 4: EDITORIAL FRAME */}
        {designId === 'editorial-frame' ? (
          <g>
            {/* Top monumental serif anchor */}
            <text
              x={120}
              y={84}
              fill={colors.inkPrimary}
              fontFamily={FONT_SERIF}
              fontSize={44}
              fontWeight={700}
              letterSpacing={4}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {isDefaultHappyNewYear
                ? 'NEW'
                : (greetingWords[0] || 'NEW').toUpperCase().slice(0, 8)}
            </text>

            {/* Centered editorial italic greeting + year + wish in middle third */}
            <text
              x={120}
              y={154}
              fill={colors.inkPrimary}
              fontFamily={FONT_SERIF}
              fontSize={20}
              fontStyle="italic"
              fontWeight={400}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {safeGreeting}
            </text>

            {safeYear ? (
              <text
                x={120}
                y={173}
                fill={colors.inkSecondary}
                fontFamily={FONT_SANS}
                fontSize={9}
                fontWeight={400}
                letterSpacing={3}
                textAnchor="middle"
                dominantBaseline="alphabetic"
              >
                {safeYear}
              </text>
            ) : null}

            <line
              x1={86}
              y1={182}
              x2={154}
              y2={182}
              stroke={colors.inkMuted}
              strokeWidth={0.6}
            />

            {wishLines.map((line, i) => (
              <text
                key={i}
                x={120}
                y={199 + i * 12}
                fill={colors.inkSecondary}
                fontFamily={FONT_SANS}
                fontSize={8}
                fontWeight={400}
                textAnchor="middle"
                dominantBaseline="alphabetic"
              >
                {line}
              </text>
            ))}

            {/* Bottom monumental serif anchor */}
            <text
              x={120}
              y={292}
              fill={colors.inkPrimary}
              fontFamily={FONT_SERIF}
              fontSize={44}
              fontWeight={700}
              letterSpacing={4}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {isDefaultHappyNewYear
                ? 'YEAR'
                : (greetingWords[greetingWords.length - 1] || 'YEAR')
                    .toUpperCase()
                    .slice(0, 8)}
            </text>
          </g>
        ) : null}

        {/* DESIGN 5: FESTIVE HEART */}
        {designId === 'festive-heart' ? (
          <g>
            {/* Layered flat-fill heart (100% svg2pdf.js safe, zero filters) */}
            <path
              d="M 120 198 C 118 196 42 152 42 100 C 42 66 68 48 94 48 C 108 48 116 56 120 66 C 124 56 132 48 146 48 C 172 48 198 66 198 100 C 198 152 122 196 120 198 Z"
              fill={colors.accentMain}
            />
            {/* Soft inner tonal silhouette */}
            <path
              d="M 120 188 C 118 186 52 146 52 101 C 52 72 73 57 94 57 C 106 57 115 64 120 73 C 125 64 134 57 146 57 C 167 57 188 72 188 101 C 188 146 122 186 120 188 Z"
              fill={colors.accentSoft}
            />
            {/* Flat luminous crescent highlights */}
            <path
              d="M 152 63 C 170 65 182 80 181 101 C 180 112 175 123 169 131 C 174 114 173 94 166 80 C 162 72 157 67 152 63 Z"
              fill={colors.accentHighlight}
            />
            <ellipse
              cx={82}
              cy={80}
              rx={10}
              ry={5.5}
              transform="rotate(-28 82 80)"
              fill={colors.accentHighlight}
            />

            {/* Cursive-style italic overlay inside heart */}
            <path
              d="M 88 122 Q 118 110 152 117"
              fill="none"
              stroke={colors.heartText}
              strokeWidth={0.85}
              strokeLinecap="round"
            />
            <text
              x={120}
              y={132}
              fill={colors.heartText}
              fontFamily={FONT_SERIF}
              fontSize={27}
              fontStyle="italic"
              fontWeight={400}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {isDefaultHappyNewYear
                ? 'Happy'
                : (greetingWords[0] || 'Happy').slice(0, 12)}
            </text>

            {/* Bold modern sans greeting underneath */}
            <text
              x={120}
              y={236}
              fill={themeId === 'studio-pastels' ? colors.inkSecondary : colors.accentMain}
              fontFamily={FONT_SANS}
              fontSize={27}
              fontWeight={700}
              letterSpacing={0.6}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {isDefaultHappyNewYear
                ? 'New Year'
                : (greetingWords.slice(1).join(' ') || safeGreeting).slice(0, 18)}
            </text>

            {safeYear ? (
              <text
                x={120}
                y={258}
                fill={colors.inkMuted}
                fontFamily={FONT_SANS}
                fontSize={10}
                fontWeight={700}
                letterSpacing={3}
                textAnchor="middle"
                dominantBaseline="alphabetic"
              >
                {safeYear}
              </text>
            ) : null}
          </g>
        ) : null}

        {/* DESIGN 6: CHEERS TOAST */}
        {designId === 'cheers-toast' ? (
          <g>
            {/* Clink sparkle rays above rims */}
            <line
              x1={117}
              y1={24}
              x2={115}
              y2={14}
              stroke={colors.accentMain}
              strokeWidth={1.1}
              strokeLinecap="round"
            />
            <line
              x1={124}
              y1={26}
              x2={129}
              y2={17}
              stroke={colors.accentMain}
              strokeWidth={1.1}
              strokeLinecap="round"
            />
            <line
              x1={109}
              y1={28}
              x2={103}
              y2={21}
              stroke={colors.accentMain}
              strokeWidth={1.1}
              strokeLinecap="round"
            />

            {/* Left tilted wine glass + minimalist fine-line hand */}
            <g
              fill="none"
              stroke={colors.inkPrimary}
              strokeWidth={1.35}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {/* Left glass bowl */}
              <ellipse
                cx={86}
                cy={40}
                rx={17}
                ry={5}
                transform="rotate(14 86 40)"
              />
              <path d="M 69 36 C 58 66 58 92 75 98 C 92 103 102 80 103 44" />
              {/* Liquid curve */}
              <path d="M 64 62 Q 80 68 99 66" strokeWidth={0.95} />
              {/* Stem & base */}
              <line x1={74} y1={98} x2={64} y2={142} />
              <line x1={77} y1={99} x2={68} y2={143} />
              <ellipse
                cx={64}
                cy={146}
                rx={16}
                ry={4.8}
                transform="rotate(14 64 146)"
              />
              {/* Left minimalist hand holding glass */}
              <path d="M 28 164 C 28 134 32 104 42 82 C 47 72 56 72 58 84 C 60 94 54 102 68 102 C 80 102 90 95 96 86 C 102 77 109 74 111 80 C 113 88 104 102 94 114 C 86 124 81 136 74 146" />
              <path d="M 55 103 C 62 110 74 112 85 107" />
              <path d="M 54 114 C 62 120 72 121 82 117" />
              <path d="M 54 125 C 61 130 70 130 78 127" />
            </g>

            {/* Right tilted wine glass + minimalist fine-line hand */}
            <g
              fill="none"
              stroke={colors.inkPrimary}
              strokeWidth={1.35}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {/* Right glass bowl */}
              <ellipse
                cx={146}
                cy={40}
                rx={18}
                ry={5.2}
                transform="rotate(-17 146 40)"
              />
              <path d="M 129 45 C 132 82 145 102 162 96 C 179 90 177 62 163 35" />
              {/* Liquid curve */}
              <path d="M 134 67 Q 154 67 171 58" strokeWidth={0.95} />
              {/* Stem & base */}
              <line x1={161} y1={96} x2={175} y2={139} />
              <line x1={164} y1={95} x2={179} y2={138} />
              <ellipse
                cx={179}
                cy={142}
                rx={16}
                ry={4.8}
                transform="rotate(-17 179 142)"
              />
              {/* Right minimalist hand holding glass */}
              <path d="M 212 162 C 212 132 206 106 192 98 C 181 92 174 96 164 96 C 152 96 138 89 128 84 C 122 81 119 86 125 91 C 134 99 146 108 158 112 C 166 115 174 126 184 140" />
              <path d="M 132 95 C 142 102 154 104 166 101" />
              <path d="M 144 106 C 154 111 164 112 174 108" />
              <path d="M 154 117 C 163 121 171 120 179 116" />
            </g>

            {/* Expressive mixed-scale typography */}
            {isDefaultHappyNewYear ? (
              <g>
                {/* Sweeping calligraphic initial N */}
                <path
                  d="M 42 254 L 62 192 L 76 244 L 94 188 C 110 176 138 176 156 184"
                  fill="none"
                  stroke={colors.inkPrimary}
                  strokeWidth={2.3}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <text
                  x={152}
                  y={218}
                  fill={colors.inkPrimary}
                  fontFamily={FONT_SERIF}
                  fontSize={28}
                  fontWeight={400}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  Happy
                </text>
                <text
                  x={142}
                  y={246}
                  fill={colors.inkPrimary}
                  fontFamily={FONT_SERIF}
                  fontSize={26}
                  fontWeight={400}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  ew Year
                </text>
              </g>
            ) : (
              (() => {
                const gLines = wrapSvgLines(safeGreeting, 15, 2);
                const startY = gLines.length === 1 ? 228 : 214;
                return (
                  <g>
                    {gLines.map((line, i) => (
                      <text
                        key={i}
                        x={120}
                        y={startY + i * 30}
                        fill={colors.inkPrimary}
                        fontFamily={FONT_SERIF}
                        fontSize={26}
                        fontWeight={400}
                        textAnchor="middle"
                        dominantBaseline="alphabetic"
                      >
                        {line}
                      </text>
                    ))}
                  </g>
                );
              })()
            )}

            {safeYear ? (
              <text
                x={120}
                y={266}
                fill={colors.inkMuted}
                fontFamily={FONT_SERIF}
                fontSize={9.5}
                letterSpacing={3}
                textAnchor="middle"
                dominantBaseline="alphabetic"
              >
                {safeYear}
              </text>
            ) : null}
          </g>
        ) : null}

        {/* Bottom Wish Copy (all designs except Editorial Frame which places wish in center) */}
        {designId !== 'editorial-frame' && wishLines.length > 0 ? (
          <g>
            {wishLines.map((line, idx) => (
              <text
                key={idx}
                x={120}
                y={290 + idx * 12}
                fill={colors.inkMuted}
                fontFamily={FONT_SANS}
                fontSize={8.2}
                fontWeight={400}
                textAnchor="middle"
                dominantBaseline="alphabetic"
              >
                {line}
              </text>
            ))}
          </g>
        ) : null}
      </g>
    </g>
  );
}

interface CardBackPanelProps {
  designId: CardDesignId;
  themeId: ThemeId;
  x: number;
  y: number;
  width: number;
  height: number;
  year: string;
  fromLine: string;
}

/**
 * Clean minimalist Back Cover panel for Folded Cards (small centered emblem & optional year/sender).
 */
export function CardBackPanel({
  designId,
  themeId,
  x,
  y,
  width,
  height,
  year,
  fromLine,
}: CardBackPanelProps) {
  const colors = resolveCardColors(themeId, designId);
  const cx = x + width / 2;
  const cy = y + height * 0.78;
  const safeYear = year.trim();
  const safeFrom = fromLine.trim();

  return (
    <g>
      <rect x={x} y={y} width={width} height={height} fill={colors.cardBg} />

      {/* Subtle centered back colophon emblem */}
      <polygon
        points={starPolygonPoints(cx, cy - 16, 6, 2.5)}
        fill={colors.accentMain}
      />

      {safeYear ? (
        <text
          x={cx}
          y={cy + 3}
          fill={colors.inkMuted}
          fontFamily={FONT_SERIF}
          fontSize={8.5}
          letterSpacing={2.2}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {`NEW YEAR · ${safeYear}`}
        </text>
      ) : null}

      {safeFrom ? (
        <text
          x={cx}
          y={cy + 17}
          fill={colors.inkSecondary}
          fontFamily={FONT_SERIF}
          fontSize={8.5}
          fontStyle="italic"
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {safeFrom.slice(0, 40)}
        </text>
      ) : null}
    </g>
  );
}

interface CardInsidePanelProps {
  designId: CardDesignId;
  themeId: ThemeId;
  x: number;
  y: number;
  width: number;
  height: number;
  year: string;
  insideMessage: string;
  fromLine: string;
  rotated180?: boolean;
  isBlankSide?: boolean;
}

/**
 * Inside Greeting Panel (used in Quarter-Fold top panels rotated 180° or 2-Up Flat Back Page upright).
 */
export function CardInsidePanel({
  designId,
  themeId,
  x,
  y,
  width,
  height,
  year,
  insideMessage,
  fromLine,
  rotated180 = false,
  isBlankSide = false,
}: CardInsidePanelProps) {
  const colors = resolveCardColors(themeId, designId);
  // Keep inside writing surface light & easy to write on with a pen (even on Midnight Foil)
  const insideBg = themeId === 'champagne-gold' ? '#FAF6EE' : '#FFFFFF';
  const insideInk = themeId === 'champagne-gold' ? '#2B231B' : '#1E293B';
  const insideMuted = themeId === 'champagne-gold' ? '#786756' : '#64748B';
  const insideAccent =
    themeId === 'midnight-foil'
      ? '#132238'
      : themeId === 'ink-saver'
        ? '#1E1E1E'
        : colors.accentMain;

  const cx = x + width / 2;
  const cy = y + height / 2;
  const messageLines = wrapSvgLines(insideMessage, 32, 6);
  const safeFrom = fromLine.trim();
  const safeYear = year.trim();

  const innerContent = (
    <g>
      <rect x={x} y={y} width={width} height={height} fill={insideBg} />

      {isBlankSide ? (
        <g>
          {/* Minimalist understated top flourish leaving generous room for handwriting */}
          <line
            x1={cx - 18}
            y1={y + height * 0.16}
            x2={cx + 18}
            y2={y + height * 0.16}
            stroke={insideAccent}
            strokeWidth={0.7}
          />
          {safeYear ? (
            <text
              x={cx}
              y={y + height * 0.16 - 8}
              fill={insideMuted}
              fontFamily={FONT_SERIF}
              fontSize={8.5}
              letterSpacing={2.5}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {safeYear}
            </text>
          ) : null}
        </g>
      ) : (
        <g>
          {/* Small matching top ornament */}
          <path d={sparklePath(cx, y + height * 0.24, 5.5)} fill={insideAccent} />
          <line
            x1={cx - 26}
            y1={y + height * 0.24}
            x2={cx - 10}
            y2={y + height * 0.24}
            stroke={insideAccent}
            strokeWidth={0.65}
          />
          <line
            x1={cx + 10}
            y1={y + height * 0.24}
            x2={cx + 26}
            y2={y + height * 0.24}
            stroke={insideAccent}
            strokeWidth={0.65}
          />

          {/* Centered inside greeting message */}
          {messageLines.map((line, idx) => (
            <text
              key={idx}
              x={cx}
              y={y + height * 0.37 + idx * 15}
              fill={insideInk}
              fontFamily={FONT_SERIF}
              fontSize={10.5}
              fontWeight={400}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {line}
            </text>
          ))}

          {/* Sender signature */}
          {safeFrom ? (
            <text
              x={cx}
              y={y + height * 0.37 + Math.max(messageLines.length, 1) * 15 + 20}
              fill={insideInk}
              fontFamily={FONT_SERIF}
              fontSize={11.5}
              fontStyle="italic"
              fontWeight={400}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {safeFrom}
            </text>
          ) : null}

          {/* Subtle bottom year mark */}
          {safeYear ? (
            <text
              x={cx}
              y={y + height * 0.86}
              fill={insideMuted}
              fontFamily={FONT_SANS}
              fontSize={7.5}
              letterSpacing={2.5}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {safeYear}
            </text>
          ) : null}
        </g>
      )}
    </g>
  );

  if (rotated180) {
    return (
      <g transform={`rotate(180 ${cx.toFixed(2)} ${cy.toFixed(2)})`}>
        {innerContent}
      </g>
    );
  }

  return innerContent;
}
