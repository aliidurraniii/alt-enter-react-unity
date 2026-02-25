export type GameCategory = 'all' | 'action' | 'puzzle' | 'adventure' | 'simulation' | 'casual';

export interface GameConfig {
  id: string;
  name: string;
  description: string;
  category: GameCategory;
  thumbnail: string;
  buildUrl: string;
  loaderUrl: string;
  dataUrl: string;
  frameworkUrl: string;
  codeUrl: string;
  templateDataUrl: string;
  companyName: string;
  productName: string;
  productVersion: string;
  /** When set, the app will download this zip, extract in-browser, and run the build. (e.g. from API/bucket) */
  zipUrl?: string;
  /** When true, zip URL is fetched from API (e.g. GET /api/games/:id/zip-url) then the game is loaded from that zip. */
  loadFromApi?: boolean;
  /** Callback to revoke blob URLs when unmounting (set when loaded from zip). */
  revokeBlobUrls?: () => void;
}
