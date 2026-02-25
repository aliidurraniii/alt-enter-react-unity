import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Box,
  CartesianGrid,
  Cell,
  Grid,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Text,
  Tooltip,
  VStack,
  XAxis,
  YAxis,
} from '@libs/design';

import { useAuth } from '../../auth';
import { CUSTOMER_ANALYTICS, MOCK_ANALYTICS } from '../data/mock';

const GAME_TIME_COLORS = ['#0f766e', '#0e7490', '#155e75', '#164e63', '#134e4a'];
const HIGH_SCORE_COLORS = ['#4338ca', '#5b21b6', '#6d28d9', '#7c3aed', '#6366f1'];
const PLAYS_COLOR = '#0f766e';
const SESSIONS_COLOR = '#475569';
const TREND_COLORS = ['#334155', '#475569', '#64748b'];

export const Analytics = () => {
  const { user } = useAuth();
  const isSuperAdmin = user?.role === 'super_admin';

  const data = isSuperAdmin
    ? MOCK_ANALYTICS
    : user?.customerId
      ? (CUSTOMER_ANALYTICS[user.customerId] ?? MOCK_ANALYTICS)
      : MOCK_ANALYTICS;

  const games = data.gameAnalytics ?? [];
  const highScoreChartData = games.map((g) => ({
    name: g.gameName,
    'High score': g.highScore,
  }));
  const playsChartData = games.map((g) => ({
    name: g.gameName,
    Plays: g.plays,
    Sessions: g.sessions,
  }));
  const gameTimePieData = games.map((g, i) => ({
    name: g.gameName,
    value: g.totalPlayTimeMinutes,
    fill: GAME_TIME_COLORS[i % GAME_TIME_COLORS.length],
  }));

  const statCards = [
    { label: 'Total Users', value: data.totalUsers.toLocaleString(), accent: 'primary.600' },
    { label: 'Sessions', value: data.totalSessions.toLocaleString(), accent: 'secondary.600' },
    { label: 'Play Time (min)', value: data.totalPlayTime.toLocaleString(), accent: 'indigo.500' },
  ];

  const chartHeight = 190;

  return (
    <VStack align="stretch" gap={3}>
      <Box>
        <Text fontSize="17px" fontWeight="600" color="slate.800" letterSpacing="-0.02em">
          Analytics
        </Text>
        <Text fontSize="12px" color="slate.500" mt={0.5}>
          {isSuperAdmin ? 'Platform-wide per-game metrics' : 'Your organization per-game metrics'}
        </Text>
      </Box>

      <Grid templateColumns={{ base: '1fr', md: 'repeat(3, 1fr)' }} gap={2}>
        {statCards.map((stat) => (
          <Box
            key={stat.label}
            p={2}
            borderRadius="lg"
            bg="white"
            border="1px solid"
            borderColor="slate.200"
            borderLeft="3px solid"
            borderLeftColor={stat.accent}
            boxShadow="card"
          >
            <Text
              fontSize="11px"
              fontWeight="500"
              color="slate.500"
              textTransform="uppercase"
              letterSpacing="0.04em"
            >
              {stat.label}
            </Text>
            <Text fontSize="19px" fontWeight="600" mt={1} color="slate.800" letterSpacing="-0.01em">
              {stat.value}
            </Text>
          </Box>
        ))}
      </Grid>

      {games.length > 0 && (
        <Grid templateColumns={{ base: '1fr', lg: '0.85fr 1.15fr' }} gap={3}>
          <Box
            p={3}
            borderRadius="lg"
            bg="white"
            border="1px solid"
            borderColor="slate.200"
            boxShadow="card"
          >
            <Text fontSize="12px" fontWeight="600" color="slate.700" mb={1}>
              Play time share by game
            </Text>
            <Box h={chartHeight}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart margin={{ top: 8, right: 8, bottom: 8, left: 8 }}>
                  <Pie
                    data={gameTimePieData}
                    cx="50%"
                    cy="50%"
                    innerRadius="45%"
                    outerRadius="70%"
                    paddingAngle={2}
                    dataKey="value"
                    nameKey="name"
                  >
                    {gameTimePieData.map((entry, i) => (
                      <Cell key={i} fill={entry.fill} stroke="none" />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      fontSize: '12px',
                      borderRadius: '6px',
                      border: '1px solid var(--chakra-colors-slate-200)',
                      padding: '6px 10px',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                    }}
                    formatter={(value: number | undefined, name?: string) => [
                      `${(value ?? 0).toLocaleString()} min`,
                      name ?? '',
                    ]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </Box>
          </Box>

          <Box
            p={3}
            borderRadius="lg"
            bg="white"
            border="1px solid"
            borderColor="slate.200"
            boxShadow="card"
          >
            <Text fontSize="12px" fontWeight="600" color="slate.700" mb={1}>
              High scores
            </Text>
            <Box h={chartHeight}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={highScoreChartData}
                  margin={{ top: 4, right: 6, left: 6, bottom: 20 }}
                >
                  <CartesianGrid
                    strokeDasharray="2 2"
                    stroke="var(--chakra-colors-slate-100)"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="name"
                    stroke="var(--chakra-colors-slate-400)"
                    fontSize={10}
                    height={24}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="var(--chakra-colors-slate-400)"
                    fontSize={11}
                    tickFormatter={(v) => (v >= 1000 ? `${v / 1000}k` : v)}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      fontSize: '12px',
                      borderRadius: '6px',
                      border: '1px solid var(--chakra-colors-slate-200)',
                      padding: '6px 10px',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                    }}
                    formatter={(value: number | undefined) => [
                      (value ?? 0).toLocaleString(),
                      'High score',
                    ]}
                  />
                  <Bar dataKey="High score" radius={[4, 4, 0, 0]} barSize={22}>
                    {highScoreChartData.map((_, i) => (
                      <Cell key={i} fill={HIGH_SCORE_COLORS[i % HIGH_SCORE_COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </Box>
          </Box>

          <Box
            p={3}
            borderRadius="lg"
            bg="white"
            border="1px solid"
            borderColor="slate.200"
            boxShadow="card"
          >
            <Text fontSize="12px" fontWeight="600" color="slate.700" mb={1}>
              Plays vs sessions
            </Text>
            <Box h={chartHeight}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={playsChartData} margin={{ top: 4, right: 6, left: 6, bottom: 20 }}>
                  <defs>
                    <linearGradient id="areaPlaysGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={PLAYS_COLOR} stopOpacity={0.5} />
                      <stop offset="100%" stopColor={PLAYS_COLOR} stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="areaSessionsGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={SESSIONS_COLOR} stopOpacity={0.5} />
                      <stop offset="100%" stopColor={SESSIONS_COLOR} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="2 2"
                    stroke="var(--chakra-colors-slate-100)"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="name"
                    stroke="var(--chakra-colors-slate-400)"
                    fontSize={10}
                    height={24}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="var(--chakra-colors-slate-400)"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      fontSize: '12px',
                      borderRadius: '6px',
                      border: '1px solid var(--chakra-colors-slate-200)',
                      padding: '6px 10px',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '11px' }} iconSize={8} iconType="circle" />
                  <Area
                    type="monotone"
                    dataKey="Plays"
                    stroke={PLAYS_COLOR}
                    fill="url(#areaPlaysGrad)"
                    strokeWidth={2}
                  />
                  <Area
                    type="monotone"
                    dataKey="Sessions"
                    stroke={SESSIONS_COLOR}
                    fill="url(#areaSessionsGrad)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </Box>
          </Box>

          {games.some((g) => g.playTimeByDay?.length) && (
            <Box
              p={3}
              borderRadius="lg"
              bg="white"
              border="1px solid"
              borderColor="slate.200"
              boxShadow="card"
            >
              <Text fontSize="12px" fontWeight="600" color="slate.700" mb={1}>
                Play time trend — top 3
              </Text>
              <Box h={chartHeight}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, dayIdx) => ({
                      day,
                      ...Object.fromEntries(
                        games
                          .slice(0, 3)
                          .map((g) => [g.gameName, g.playTimeByDay?.[dayIdx]?.minutes ?? 0]),
                      ),
                    }))}
                    margin={{ top: 4, right: 8, left: 8, bottom: 4 }}
                  >
                    <CartesianGrid
                      strokeDasharray="2 2"
                      stroke="var(--chakra-colors-slate-100)"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="day"
                      stroke="var(--chakra-colors-slate-400)"
                      fontSize={11}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis
                      stroke="var(--chakra-colors-slate-400)"
                      fontSize={11}
                      tickLine={false}
                      axisLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        fontSize: '12px',
                        borderRadius: '6px',
                        border: '1px solid var(--chakra-colors-slate-200)',
                        padding: '6px 10px',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                      }}
                    />
                    <Legend wrapperStyle={{ fontSize: '11px' }} iconSize={8} iconType="circle" />
                    {games.slice(0, 3).map((g, i) => (
                      <Line
                        key={g.gameId}
                        type="monotone"
                        dataKey={g.gameName}
                        stroke={TREND_COLORS[i]}
                        strokeWidth={2.5}
                        dot={{ r: 3 }}
                        activeDot={{ r: 5 }}
                      />
                    ))}
                  </LineChart>
                </ResponsiveContainer>
              </Box>
            </Box>
          )}
        </Grid>
      )}

      <Grid templateColumns={{ base: '1fr', lg: '1fr 1fr' }} gap={3}>
        <Box
          p={3}
          borderRadius="lg"
          bg="white"
          border="1px solid"
          borderColor="slate.200"
          boxShadow="card"
        >
          <Text fontSize="12px" fontWeight="600" color="slate.700" mb={2}>
            Top scores per game
          </Text>
          <VStack align="stretch" gap={2}>
            {games.map((g) => (
              <Box key={g.gameId}>
                <Text fontWeight="500" color="slate.600" fontSize="12px" mb={1}>
                  {g.gameName}
                </Text>
                <VStack align="stretch" gap={0}>
                  {(g.topScores ?? []).map((s, i) => (
                    <Box
                      key={i}
                      display="flex"
                      justifyContent="space-between"
                      alignItems="center"
                      py={1.5}
                      px={2}
                      borderRadius="md"
                      bg="slate.50"
                    >
                      <Text fontSize="12px" color="slate.500">
                        {s.player}
                      </Text>
                      <Text fontSize="12px" fontWeight="600" color="slate.600">
                        {s.score.toLocaleString()}
                      </Text>
                    </Box>
                  ))}
                  {(!g.topScores || g.topScores.length === 0) && (
                    <Text fontSize="12px" color="slate.400">
                      No scores yet
                    </Text>
                  )}
                </VStack>
              </Box>
            ))}
          </VStack>
        </Box>

        <Box
          p={3}
          borderRadius="lg"
          bg="white"
          border="1px solid"
          borderColor="slate.200"
          boxShadow="card"
        >
          <Text fontSize="12px" fontWeight="600" color="slate.700" mb={2}>
            Recent activity
          </Text>
          <VStack align="stretch" gap={0}>
            {data.recentActivity.map((a, i) => (
              <Box
                key={i}
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                py={2}
                borderBottomWidth={i < data.recentActivity.length - 1 ? '1px' : 0}
                borderColor="slate.100"
              >
                <Text fontSize="12px" color="slate.600">
                  {a.user} played <strong style={{ fontWeight: 500 }}>{a.game}</strong>
                </Text>
                <Text fontSize="11px" color="slate.400">
                  {a.time}
                </Text>
              </Box>
            ))}
          </VStack>
        </Box>
      </Grid>
    </VStack>
  );
};
