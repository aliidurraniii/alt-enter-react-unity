import type { GameCategory } from '../types';

export type CategoryInfo = {
  id: GameCategory;
  label: string;
  description: string;
  icon: string;
};

export const CATEGORIES: CategoryInfo[] = [
  { id: 'all', label: 'All Games', description: 'Browse entire collection', icon: '🎮' },
  { id: 'action', label: 'Action', description: 'Fast-paced excitement', icon: '⚔️' },
  { id: 'puzzle', label: 'Puzzle', description: 'Challenge your mind', icon: '🧩' },
  { id: 'adventure', label: 'Adventure', description: 'Explore and discover', icon: '🗺️' },
  { id: 'simulation', label: 'Simulation', description: 'Build and manage', icon: '🎯' },
  { id: 'casual', label: 'Casual', description: 'Quick fun sessions', icon: '✨' },
];
