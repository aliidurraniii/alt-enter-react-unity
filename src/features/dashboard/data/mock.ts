export interface MockUser {
  id: string;
  email: string;
  name: string;
  role: 'super_admin' | 'customer_admin';
  customerId?: string;
  tier: string;
  gamesCount: number;
  lastActive: string;
}

export interface MockGame {
  id: string;
  name: string;
  category: string;
  assignedTo: string[];
}

/** Per-game analytics: game time (minutes), high score, plays, sessions */
export interface GameAnalytics {
  gameId: string;
  gameName: string;
  category: string;
  totalPlayTimeMinutes: number;
  highScore: number;
  plays: number;
  sessions: number;
  /** Play time by day for trend chart (last 7 days) */
  playTimeByDay?: { date: string; minutes: number }[];
  /** Top scores (top 5) */
  topScores?: { player: string; score: number }[];
}

export interface MockAnalytics {
  totalUsers: number;
  totalSessions: number;
  totalPlayTime: number;
  gameAnalytics: GameAnalytics[];
  recentActivity: { user: string; game: string; time: string }[];
}

export const MOCK_USERS: MockUser[] = [
  { id: '1', email: 'admin@altenter.com', name: 'Super Admin', role: 'super_admin', tier: '—', gamesCount: 0, lastActive: '2 min ago' },
  { id: '2', email: 'customer@altenter.com', name: 'Customer Admin', role: 'customer_admin', customerId: 'cust-1', tier: 'Pro', gamesCount: 12, lastActive: '5 min ago' },
  { id: '3', email: 'acme@example.com', name: 'Acme Corp', role: 'customer_admin', customerId: 'cust-2', tier: 'Ultimate', gamesCount: 24, lastActive: '1 hour ago' },
  { id: '4', email: 'beta@example.com', name: 'Beta Inc', role: 'customer_admin', customerId: 'cust-3', tier: 'Starter', gamesCount: 3, lastActive: '2 days ago' },
];

export const MOCK_GAMES: MockGame[] = [
  { id: 'g1', name: 'Puzzle Quest', category: 'Puzzle', assignedTo: ['cust-1', 'cust-2'] },
  { id: 'g2', name: 'Action Rush', category: 'Action', assignedTo: ['cust-1', 'cust-2', 'cust-3'] },
  { id: 'g3', name: 'Adventure World', category: 'Adventure', assignedTo: ['cust-2'] },
  { id: 'g4', name: 'Sim City', category: 'Simulation', assignedTo: ['cust-1'] },
  { id: 'g5', name: 'Casual Match', category: 'Casual', assignedTo: [] },
];

export const MOCK_ANALYTICS: MockAnalytics = {
  totalUsers: 1247,
  totalSessions: 8932,
  totalPlayTime: 12453,
  gameAnalytics: [
    { gameId: 'g1', gameName: 'Puzzle Quest', category: 'Puzzle', totalPlayTimeMinutes: 4820, highScore: 28450, plays: 3421, sessions: 4200, playTimeByDay: [{ date: 'Mon', minutes: 620 }, { date: 'Tue', minutes: 780 }, { date: 'Wed', minutes: 890 }, { date: 'Thu', minutes: 710 }, { date: 'Fri', minutes: 920 }, { date: 'Sat', minutes: 550 }, { date: 'Sun', minutes: 350 }], topScores: [{ player: 'player_a', score: 28450 }, { player: 'player_b', score: 26120 }, { player: 'player_c', score: 24890 }] },
    { gameId: 'g2', gameName: 'Action Rush', category: 'Action', totalPlayTimeMinutes: 3890, highScore: 125000, plays: 2890, sessions: 3100, playTimeByDay: [{ date: 'Mon', minutes: 520 }, { date: 'Tue', minutes: 580 }, { date: 'Wed', minutes: 620 }, { date: 'Thu', minutes: 490 }, { date: 'Fri', minutes: 680 }, { date: 'Sat', minutes: 530 }, { date: 'Sun', minutes: 470 }], topScores: [{ player: 'rush_master', score: 125000 }, { player: 'speed_demon', score: 118200 }, { player: 'ace_runner', score: 112450 }] },
    { gameId: 'g3', gameName: 'Adventure World', category: 'Adventure', totalPlayTimeMinutes: 2156, highScore: 8950, plays: 1567, sessions: 1800, playTimeByDay: [{ date: 'Mon', minutes: 280 }, { date: 'Tue', minutes: 320 }, { date: 'Wed', minutes: 310 }, { date: 'Thu', minutes: 290 }, { date: 'Fri', minutes: 380 }, { date: 'Sat', minutes: 290 }, { date: 'Sun', minutes: 286 }], topScores: [{ player: 'explorer_1', score: 8950 }, { player: 'quest_fan', score: 8620 }, { player: 'adventurer', score: 8340 }] },
    { gameId: 'g4', gameName: 'Sim City', category: 'Simulation', totalPlayTimeMinutes: 1120, highScore: 45600, plays: 892, sessions: 950, playTimeByDay: [{ date: 'Mon', minutes: 150 }, { date: 'Tue', minutes: 180 }, { date: 'Wed', minutes: 140 }, { date: 'Thu', minutes: 170 }, { date: 'Fri', minutes: 200 }, { date: 'Sat', minutes: 150 }, { date: 'Sun', minutes: 130 }], topScores: [{ player: 'mayor_pro', score: 45600 }, { player: 'city_builder', score: 42100 }, { player: 'urban_planner', score: 39800 }] },
    { gameId: 'g5', gameName: 'Casual Match', category: 'Casual', totalPlayTimeMinutes: 467, highScore: 12500, plays: 456, sessions: 480, playTimeByDay: [{ date: 'Mon', minutes: 60 }, { date: 'Tue', minutes: 75 }, { date: 'Wed', minutes: 58 }, { date: 'Thu', minutes: 82 }, { date: 'Fri', minutes: 90 }, { date: 'Sat', minutes: 52 }, { date: 'Sun', minutes: 50 }], topScores: [{ player: 'matcher_1', score: 12500 }, { player: 'casual_king', score: 11800 }, { player: 'match_fan', score: 10920 }] },
  ],
  recentActivity: [
    { user: 'customer@altenter.com', game: 'Puzzle Quest', time: '2 min ago' },
    { user: 'acme@example.com', game: 'Action Rush', time: '8 min ago' },
    { user: 'customer@altenter.com', game: 'Sim City', time: '15 min ago' },
    { user: 'acme@example.com', game: 'Adventure World', time: '22 min ago' },
  ],
};

export const CUSTOMER_ANALYTICS: Record<string, MockAnalytics> = {
  'cust-1': {
    totalUsers: 342,
    totalSessions: 2145,
    totalPlayTime: 3842,
    gameAnalytics: [
      { gameId: 'g1', gameName: 'Puzzle Quest', category: 'Puzzle', totalPlayTimeMinutes: 1680, highScore: 26120, plays: 1200, sessions: 1450, playTimeByDay: [{ date: 'Mon', minutes: 220 }, { date: 'Tue', minutes: 280 }, { date: 'Wed', minutes: 240 }, { date: 'Thu', minutes: 260 }, { date: 'Fri', minutes: 310 }, { date: 'Sat', minutes: 210 }, { date: 'Sun', minutes: 160 }], topScores: [{ player: 'user_a@cust1.com', score: 26120 }, { player: 'user_b@cust1.com', score: 24890 }] },
      { gameId: 'g2', gameName: 'Action Rush', category: 'Action', totalPlayTimeMinutes: 1250, highScore: 118200, plays: 890, sessions: 920, playTimeByDay: [{ date: 'Mon', minutes: 180 }, { date: 'Tue', minutes: 170 }, { date: 'Wed', minutes: 190 }, { date: 'Thu', minutes: 165 }, { date: 'Fri', minutes: 210 }, { date: 'Sat', minutes: 175 }, { date: 'Sun', minutes: 160 }], topScores: [{ player: 'user_c@cust1.com', score: 118200 }, { player: 'user_a@cust1.com', score: 112450 }] },
      { gameId: 'g4', gameName: 'Sim City', category: 'Simulation', totalPlayTimeMinutes: 912, highScore: 42100, plays: 412, sessions: 450, playTimeByDay: [{ date: 'Mon', minutes: 120 }, { date: 'Tue', minutes: 140 }, { date: 'Wed', minutes: 130 }, { date: 'Thu', minutes: 135 }, { date: 'Fri', minutes: 165 }, { date: 'Sat', minutes: 110 }, { date: 'Sun', minutes: 112 }], topScores: [{ player: 'user_d@cust1.com', score: 42100 }] },
    ],
    recentActivity: [
      { user: 'user-a@cust1.com', game: 'Puzzle Quest', time: '2 min ago' },
      { user: 'user-b@cust1.com', game: 'Action Rush', time: '5 min ago' },
    ],
  },
  'cust-2': {
    totalUsers: 612,
    totalSessions: 4521,
    totalPlayTime: 6892,
    gameAnalytics: [
      { gameId: 'g1', gameName: 'Puzzle Quest', category: 'Puzzle', totalPlayTimeMinutes: 2520, highScore: 28450, plays: 1800, sessions: 2100, playTimeByDay: [{ date: 'Mon', minutes: 350 }, { date: 'Tue', minutes: 400 }, { date: 'Wed', minutes: 380 }, { date: 'Thu', minutes: 360 }, { date: 'Fri', minutes: 420 }, { date: 'Sat', minutes: 310 }, { date: 'Sun', minutes: 300 }], topScores: [{ player: 'user_x@acme.com', score: 28450 }, { player: 'user_y@acme.com', score: 26120 }] },
      { gameId: 'g3', gameName: 'Adventure World', category: 'Adventure', totalPlayTimeMinutes: 1890, highScore: 8950, plays: 1456, sessions: 1650, playTimeByDay: [{ date: 'Mon', minutes: 260 }, { date: 'Tue', minutes: 290 }, { date: 'Wed', minutes: 270 }, { date: 'Thu', minutes: 280 }, { date: 'Fri', minutes: 320 }, { date: 'Sat', minutes: 250 }, { date: 'Sun', minutes: 220 }], topScores: [{ player: 'user_x@acme.com', score: 8950 }] },
      { gameId: 'g2', gameName: 'Action Rush', category: 'Action', totalPlayTimeMinutes: 2482, highScore: 125000, plays: 1102, sessions: 1171, playTimeByDay: [{ date: 'Mon', minutes: 340 }, { date: 'Tue', minutes: 380 }, { date: 'Wed', minutes: 360 }, { date: 'Thu', minutes: 350 }, { date: 'Fri', minutes: 420 }, { date: 'Sat', minutes: 332 }, { date: 'Sun', minutes: 300 }], topScores: [{ player: 'rush_master', score: 125000 }] },
    ],
    recentActivity: [
      { user: 'user-x@acme.com', game: 'Adventure World', time: '1 min ago' },
      { user: 'user-y@acme.com', game: 'Puzzle Quest', time: '3 min ago' },
    ],
  },
  'cust-3': {
    totalUsers: 98,
    totalSessions: 234,
    totalPlayTime: 412,
    gameAnalytics: [
      { gameId: 'g2', gameName: 'Action Rush', category: 'Action', totalPlayTimeMinutes: 298, highScore: 98500, plays: 180, sessions: 195, playTimeByDay: [{ date: 'Mon', minutes: 45 }, { date: 'Tue', minutes: 42 }, { date: 'Wed', minutes: 38 }, { date: 'Thu', minutes: 50 }, { date: 'Fri', minutes: 55 }, { date: 'Sat', minutes: 34 }, { date: 'Sun', minutes: 34 }], topScores: [{ player: 'user_z@beta.com', score: 98500 }] },
      { gameId: 'g5', gameName: 'Casual Match', category: 'Casual', totalPlayTimeMinutes: 114, highScore: 9800, plays: 54, sessions: 58, playTimeByDay: [{ date: 'Mon', minutes: 18 }, { date: 'Tue', minutes: 15 }, { date: 'Wed', minutes: 16 }, { date: 'Thu', minutes: 20 }, { date: 'Fri', minutes: 18 }, { date: 'Sat', minutes: 14 }, { date: 'Sun', minutes: 13 }], topScores: [{ player: 'user_z@beta.com', score: 9800 }] },
    ],
    recentActivity: [
      { user: 'user-z@beta.com', game: 'Action Rush', time: '2 days ago' },
    ],
  },
};
