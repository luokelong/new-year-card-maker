export type PaperSize = 'letter' | 'a4';

export interface PaperConfig {
  id: PaperSize;
  shortLabel: string;
  label: string;
  widthPt: number;
  heightPt: number;
  marginPt: number;
}

export type ThemeId =
  | 'ink-saver'
  | 'studio-pastels'
  | 'champagne-gold'
  | 'midnight-foil';

export type CardDesignId =
  | 'star-garland'
  | 'satin-bow'
  | 'calligraphy-script'
  | 'editorial-frame'
  | 'festive-heart'
  | 'cheers-toast';

export type CardLayoutMode = 'folded' | 'two-up';
export type CardPackMode = 'single' | 'all-six';

export interface CardDesignOption {
  id: CardDesignId;
  name: string;
  shortLabel: string;
  caption: string;
}

export interface ThemeOption {
  id: ThemeId;
  name: string;
  description: string;
  isPro: boolean;
  swatchClasses: [string, string, string];
}

export interface CardFormState extends Record<string, unknown> {
  layoutMode: CardLayoutMode;
  packMode: CardPackMode;
  designId: CardDesignId;
  paperSize: PaperSize;
  themeId: ThemeId;
  year: string;
  greeting: string;
  wish: string;
  includeInside: boolean;
  insideMessage: string;
  fromLine: string;
  showGuides: boolean;
}

export type HostTier = 'free' | 'pro';

export interface HostContext {
  tier: HostTier;
  remainingQuota: number;
}

export interface ExportMeta {
  pageSize: PaperSize;
  widthPt: number;
  heightPt: number;
  filename: string;
  isProTheme: boolean;
  requestId?: string;
}

export interface ExportPayload extends ExportMeta {
  requestId: string;
  svgs: string[];
}

export type ExportMode = 'ios' | 'android' | 'iframe' | 'standalone';

export interface ExportResult {
  mode: ExportMode;
  requestId: string;
  pageCount: number;
  totalBytes: number;
  payload: ExportPayload;
}

export type ExportCompleteStatus = 'success' | 'error' | 'cancelled';

export interface ExportCompleteEvent {
  requestId?: string;
  status: ExportCompleteStatus;
  message?: string;
}

export interface ToastNotice {
  id: number;
  title: string;
  detail: string;
  tone: 'success' | 'info' | 'error';
}
