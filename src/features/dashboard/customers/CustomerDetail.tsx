import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import { Box, Button, Grid, Text, VStack } from '@libs/design';

import { useAuth } from '../../auth';
import { CUSTOMER_ANALYTICS } from '../data/mock';
import { getUsers, subscribeUsers } from '../users/store/usersStore';

export const CustomerDetail = () => {
  const { user } = useAuth();
  const { customerId } = useParams<{ customerId: string }>();
  const navigate = useNavigate();
  const [customer, setCustomer] = useState(() => getUsers().find((u) => u.customerId === customerId));

  useEffect(() => {
    if (user?.role !== 'super_admin') navigate('/dashboard', { replace: true });
  }, [user?.role, navigate]);

  useEffect(() => {
    const refresh = () => setCustomer(getUsers().find((u) => u.customerId === customerId));
    refresh();
    return subscribeUsers(refresh);
  }, [customerId]);

  const data = customerId ? CUSTOMER_ANALYTICS[customerId] : null;

  if (!customer || !data) {
    return (
      <VStack gap={4}>
        <Text>Customer not found</Text>
        <Button onClick={() => navigate('/dashboard/customers')}>Back</Button>
      </VStack>
    );
  }

  const statCards = [
    { label: 'Users', value: data.totalUsers.toLocaleString() },
    { label: 'Sessions', value: data.totalSessions.toLocaleString() },
    { label: 'Play Time (min)', value: data.totalPlayTime.toLocaleString() },
  ];

  const accents = ['primary.600', 'secondary.600', 'indigo.500'];

  return (
    <VStack align="stretch" gap={6}>
      <Box>
        <Button size="sm" variant="ghost" fontSize="13px" mb={2} onClick={() => navigate('/dashboard/customers')}>
          ← Back
        </Button>
        <Text fontSize="17px" fontWeight="600" color="slate.800" letterSpacing="-0.02em">
          {customer.name}
        </Text>
        <Text fontSize="12px" color="slate.500" mt={0.5}>
          {customer.email}
        </Text>
      </Box>

      <Grid templateColumns={{ base: '1fr', md: 'repeat(3, 1fr)' }} gap={4}>
        {statCards.map((stat, idx) => (
          <Box
            key={stat.label}
            p={3}
            borderRadius="md"
            bg="white"
            borderWidth="1px"
            borderColor="slate.200"
            borderLeft="3px solid"
            borderLeftColor={accents[idx % accents.length]}
            boxShadow="card"
          >
            <Text fontSize="11px" fontWeight="500" color="slate.500" textTransform="uppercase" letterSpacing="0.04em">
              {stat.label}
            </Text>
            <Text fontSize="19px" fontWeight="600" color="slate.800" mt={1} letterSpacing="-0.02em">
              {stat.value}
            </Text>
          </Box>
        ))}
      </Grid>

      <Box p={4} borderRadius="md" bg="white" borderWidth="1px" borderColor="slate.200" boxShadow="card">
        <Text fontSize="11px" fontWeight="600" color="slate.700" mb={3}>
          Games
        </Text>
        <VStack align="stretch" gap={3}>
          {data.gameAnalytics.map((g) => (
            <Box key={g.gameId} display="flex" justifyContent="space-between" alignItems="center" py={2} borderBottomWidth="1px" borderColor="slate.100">
              <Box>
                <Text fontWeight="500" fontSize="12px">
                  {g.gameName}
                </Text>
                <Text fontSize="10px" color="slate.500">
                  {g.plays.toLocaleString()} plays · {g.totalPlayTimeMinutes.toLocaleString()} min · High: {g.highScore.toLocaleString()}
                </Text>
              </Box>
            </Box>
          ))}
        </VStack>
      </Box>
    </VStack>
  );
};
