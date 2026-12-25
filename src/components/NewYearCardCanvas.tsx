import React from 'react';
import type {
  CardDesignId,
  CardFormState,
  HostTier,
  PaperConfig,
} from '../types/print';
import {
  CARD_DESIGN_OPTIONS,
  CardBackPanel,
  CardFrontArtwork,
  CardInsidePanel,
  THEME_OPTIONS,
  resolveCardColors,
} from './CardArtwork';

const FONT_SANS = '"Helvetica", Arial, sans-serif';
const FONT_MONO = '"Courier", monospace';

export interface SheetPageDescriptor {
  id: string;
  label: string;
  kind: 'folded' | 'two-up-front' | 'two-up-back';
  designs: CardDesignId[];
}

export function buildSheetPages(formState: CardFormState): SheetPageDescriptor[] {
  const selectedDesigns: CardDesignId[] =
    formState.packMode === 'all-six'
      ? CARD_DESIGN_OPTIONS.map((item) => item.id)
      : [formState.designId];

  if (formState.layoutMode === 'folded') {
    return selectedDesigns.map((designId) => {
      const option = CARD_DESIGN_OPTIONS.find((item) => item.id === designId);
      return {
        id: `folded-${designId}`,
        label: `Folded Card · ${option?.name ?? designId}`,
        kind: 'folded',
        designs: [designId],
      };
    });
  }

  // 2-Up Flat Cards: pair designs 2 per page (or 2 identical cards in single mode)
  const pairs: [CardDesignId, CardDesignId][] =
    formState.packMode === 'single'
      ? [[selectedDesigns[0], selectedDesigns[0]]]
      : [
          [selectedDesigns[0], selectedDesigns[1]],
          [selectedDesigns[2], selectedDesigns[3]],
          [selectedDesigns[4], selectedDesigns[5]],
        ];

  const pages: SheetPageDescriptor[] = [];
  pairs.forEach((pair, idx) => {
    pages.push({
      id: `two-up-front-${idx}-${pair[0]}-${pair[1]}`,
      label: formState.includeInside ? '2-Up Flat Cards · Front' : '2-Up Flat Cards',
      kind: 'two-up-front',
      designs: pair,
    });

    if (formState.includeInside) {
      // Mirror order horizontally so flip-on-long-edge duplex aligns each back behind its front
      pages.push({
        id: `two-up-back-${idx}-${pair[1]}-${pair[0]}`,
        label: '2-Up Flat Cards · Back Side',
        kind: 'two-up-back',
        designs: [pair[1], pair[0]],
      });
    }
  });

  return pages;
}

function CropMarks({
  x,
  y,
  width,
  height,
  stroke,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  stroke: string;
}) {
  const len = 8;
  const gap = 3;
  const x2 = x + width;
  const y2 = y + height;

  return (
    <g stroke={stroke} strokeWidth={0.6} fill="none">
      {/* Top-left */}
      <line x1={x - gap - len} y1={y} x2={x - gap} y2={y} />
      <line x1={x} y1={y - gap - len} x2={x} y2={y - gap} />
      {/* Top-right */}
      <line x1={x2 + gap} y1={y} x2={x2 + gap + len} y2={y} />
      <line x1={x2} y1={y - gap - len} x2={x2} y2={y - gap} />
      {/* Bottom-left */}
      <line x1={x - gap - len} y1={y2} x2={x - gap} y2={y2} />
      <line x1={x} y1={y2 + gap} x2={x} y2={y2 + gap + len} />
      {/* Bottom-right */}
      <line x1={x2 + gap} y1={y2} x2={x2 + gap + len} y2={y2} />
      <line x1={x2} y1={y2 + gap} x2={x2} y2={y2 + gap + len} />
    </g>
  );
}

export interface NewYearCardCanvasProps {
  formState: CardFormState;
  pages: SheetPageDescriptor[];
  paper: PaperConfig;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

export function NewYearCardCanvas({
  formState,
  pages,
  paper,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: NewYearCardCanvasProps) {
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === formState.themeId) ?? THEME_OPTIONS[0];
  // Conditional Watermark Rule: Free theme + non-Pro host tier ONLY (never on Pro themes)
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt, heightPt, marginPt } = paper;
  const innerX = marginPt;
  const innerY = marginPt;
  const innerW = widthPt - marginPt * 2;
  const innerH = heightPt - marginPt * 2;
  const footerReserve = 18;
  const usableH = innerH - footerReserve;
  const footerY = innerY + innerH - 3;
  const centerX = widthPt / 2;

  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';

  return (
    <>
      {pages.map((page, pageIndex) => {
        const pageNumber = pageIndex + 1;

        // Folded Quarter-Fold geometry (4 portrait panels inside safe area)
        const quadW = innerW / 2;
        const quadH = usableH / 2;
        const midX = innerX + quadW;
        const midY = innerY + quadH;

        // 2-Up Flat Cards geometry (2 upright 5:7 portrait cards side-by-side)
        const flatGutter = 20;
        const flatCardW = (innerW - flatGutter) / 2;
        const flatCardH = Math.min(usableH - 48, flatCardW * 1.4);
        const flatStartY = innerY + (usableH - flatCardH) / 2;
        const flatLeftX = innerX;
        const flatRightX = innerX + flatCardW + flatGutter;

        const guideStroke = '#94A3B8';

        return (
          <div
            key={`${paper.id}-${page.id}`}
            className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
          >
            <svg
              ref={(el) => onRegisterSvg(pageIndex, el)}
              xmlns="http://www.w3.org/2000/svg"
              width={widthPt}
              height={heightPt}
              viewBox={`0 0 ${widthPt} ${heightPt}`}
              preserveAspectRatio="xMidYMid meet"
              className="w-full h-auto block"
              role="img"
              aria-label={`New Year Card Sheet - ${page.label} - Page ${pageNumber} of ${pages.length}`}
            >
              {/* Pure white printable sheet base */}
              <rect x={0} y={0} width={widthPt} height={heightPt} fill="#FFFFFF" />

              {/* FOLDED QUARTER-FOLD SHEET */}
              {page.kind === 'folded' ? (() => {
                const designId = page.designs[0];
                const panelColors = resolveCardColors(formState.themeId, designId);

                return (
                  <g>
                    {/* Top-Left (180°): becomes Inside-Right when folded horizontally then vertically */}
                    <CardInsidePanel
                      designId={designId}
                      themeId={formState.themeId}
                      x={innerX}
                      y={innerY}
                      width={quadW}
                      height={quadH}
                      year={formState.year}
                      insideMessage={formState.insideMessage}
                      fromLine={formState.fromLine}
                      rotated180={true}
                      isBlankSide={!formState.includeInside}
                    />

                    {/* Top-Right (180°): becomes Inside-Left (blank writing panel) */}
                    <CardInsidePanel
                      designId={designId}
                      themeId={formState.themeId}
                      x={midX}
                      y={innerY}
                      width={quadW}
                      height={quadH}
                      year={formState.year}
                      insideMessage=""
                      fromLine=""
                      rotated180={true}
                      isBlankSide={true}
                    />

                    {/* Bottom-Left (0°): Back Cover */}
                    <CardBackPanel
                      designId={designId}
                      themeId={formState.themeId}
                      x={innerX}
                      y={midY}
                      width={quadW}
                      height={quadH}
                      year={formState.year}
                      fromLine={formState.fromLine}
                    />

                    {/* Bottom-Right (0°): Front Cover (upright) */}
                    <CardFrontArtwork
                      designId={designId}
                      themeId={formState.themeId}
                      x={midX}
                      y={midY}
                      width={quadW}
                      height={quadH}
                      year={formState.year}
                      greeting={formState.greeting}
                      wish={formState.wish}
                    />

                    {/* Subtle fold & trim guides */}
                    {formState.showGuides ? (
                      <g>
                        {/* Outer safe trim rectangle */}
                        <rect
                          x={innerX}
                          y={innerY}
                          width={innerW}
                          height={usableH}
                          fill="none"
                          stroke={panelColors.cardBorderStroke ?? '#CBD5E1'}
                          strokeWidth={0.6}
                        />
                        {/* Center horizontal fold line */}
                        <line
                          x1={innerX}
                          y1={midY}
                          x2={innerX + innerW}
                          y2={midY}
                          stroke={guideStroke}
                          strokeWidth={0.65}
                          strokeDasharray="4 4"
                        />
                        {/* Center vertical fold line */}
                        <line
                          x1={midX}
                          y1={innerY}
                          x2={midX}
                          y2={innerY + usableH}
                          stroke={guideStroke}
                          strokeWidth={0.65}
                          strokeDasharray="4 4"
                        />
                        {/* Discreet fold orientation ticks along outer margin */}
                        <text
                          x={innerX + 6}
                          y={midY - 5}
                          fill="#94A3B8"
                          fontFamily={FONT_SANS}
                          fontSize={6.5}
                          dominantBaseline="alphabetic"
                        >
                          FOLD 1 (HORIZONTAL)
                        </text>
                        <text
                          x={midX + 6}
                          y={innerY + 11}
                          fill="#94A3B8"
                          fontFamily={FONT_SANS}
                          fontSize={6.5}
                          dominantBaseline="alphabetic"
                        >
                          FOLD 2 (VERTICAL)
                        </text>
                      </g>
                    ) : null}
                  </g>
                );
              })() : null}

              {/* 2-UP FLAT CARDS: FRONT SHEET */}
              {page.kind === 'two-up-front' ? (
                <g>
                  {[
                    { designId: page.designs[0], cardX: flatLeftX },
                    { designId: page.designs[1], cardX: flatRightX },
                  ].map((slot, idx) => {
                    const slotColors = resolveCardColors(formState.themeId, slot.designId);
                    return (
                      <g key={idx}>
                        <CardFrontArtwork
                          designId={slot.designId}
                          themeId={formState.themeId}
                          x={slot.cardX}
                          y={flatStartY}
                          width={flatCardW}
                          height={flatCardH}
                          year={formState.year}
                          greeting={formState.greeting}
                          wish={formState.wish}
                        />
                        {formState.showGuides ? (
                          <g>
                            <rect
                              x={slot.cardX}
                              y={flatStartY}
                              width={flatCardW}
                              height={flatCardH}
                              fill="none"
                              stroke={slotColors.cardBorderStroke ?? '#CBD5E1'}
                              strokeWidth={0.55}
                              strokeDasharray="3 3"
                            />
                            <CropMarks
                              x={slot.cardX}
                              y={flatStartY}
                              width={flatCardW}
                              height={flatCardH}
                              stroke={guideStroke}
                            />
                          </g>
                        ) : null}
                      </g>
                    );
                  })}

                  {formState.showGuides ? (
                    <text
                      x={centerX}
                      y={flatStartY - 16}
                      fill="#94A3B8"
                      fontFamily={FONT_SANS}
                      fontSize={7.5}
                      letterSpacing={0.6}
                      textAnchor="middle"
                      dominantBaseline="alphabetic"
                    >
                      TRIM ALONG CORNER MARKS · TWO 5:7 PORTRAIT CARDS
                    </text>
                  ) : null}
                </g>
              ) : null}

              {/* 2-UP FLAT CARDS: ALIGNED BACK MESSAGE SHEET */}
              {page.kind === 'two-up-back' ? (
                <g>
                  {[
                    { designId: page.designs[0], cardX: flatLeftX },
                    { designId: page.designs[1], cardX: flatRightX },
                  ].map((slot, idx) => (
                    <g key={idx}>
                      <CardInsidePanel
                        designId={slot.designId}
                        themeId={formState.themeId}
                        x={slot.cardX}
                        y={flatStartY}
                        width={flatCardW}
                        height={flatCardH}
                        year={formState.year}
                        insideMessage={formState.insideMessage}
                        fromLine={formState.fromLine}
                        rotated180={false}
                        isBlankSide={false}
                      />
                      {formState.showGuides ? (
                        <g>
                          <rect
                            x={slot.cardX}
                            y={flatStartY}
                            width={flatCardW}
                            height={flatCardH}
                            fill="none"
                            stroke="#CBD5E1"
                            strokeWidth={0.55}
                            strokeDasharray="3 3"
                          />
                          <CropMarks
                            x={slot.cardX}
                            y={flatStartY}
                            width={flatCardW}
                            height={flatCardH}
                            stroke={guideStroke}
                          />
                        </g>
                      ) : null}
                    </g>
                  ))}

                  {formState.showGuides ? (
                    <text
                      x={centerX}
                      y={flatStartY - 16}
                      fill="#94A3B8"
                      fontFamily={FONT_SANS}
                      fontSize={7.5}
                      letterSpacing={0.6}
                      textAnchor="middle"
                      dominantBaseline="alphabetic"
                    >
                      ALIGNED BACK SIDE · PRINT DUPLEX (FLIP ON LONG EDGE)
                    </text>
                  ) : null}
                </g>
              ) : null}

              {/* Safe-Margin Footer Metadata & Conditional Free Watermark */}
              <text
                x={innerX}
                y={footerY}
                fill="#94A3B8"
                fontFamily={FONT_MONO}
                fontSize={7.5}
                dominantBaseline="alphabetic"
              >
                {`${paper.shortLabel} · ${page.label}`}
              </text>

              {showFreeWatermark ? (
                <text
                  x={centerX}
                  y={footerY}
                  fill="#94A3B8"
                  fontFamily={FONT_SANS}
                  fontSize={7.5}
                  fontWeight={400}
                  letterSpacing={0.4}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  PrintReadyTool.com
                </text>
              ) : null}

              <text
                x={innerX + innerW}
                y={footerY}
                fill="#64748B"
                fontFamily={FONT_MONO}
                fontSize={7.5}
                fontWeight={700}
                textAnchor="end"
                dominantBaseline="alphabetic"
              >
                {`Page ${pageNumber} of ${pages.length}`}
              </text>
            </svg>
          </div>
        );
      })}
    </>
  );
}
