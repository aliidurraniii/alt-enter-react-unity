import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { Box, Button, Grid, Text, VStack } from '@libs/design';

import { useAuth } from '../../auth';
import { CUSTOMER_ANALYTICS } from '../data/mock';
import { getUsers, subscribeUsers } from '../users/store/usersStore';

export const CustomerAnalytics = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [customerAdmins, setCustomerAdmins] = useState(() =>
    getUsers().filter((u) => u.role === 'customer_admin')
  );

  useEffect(() => {
    if (user?.role !== 'super_admin') navigate('/dashboard', { replace: true });
  }, [user?.role, navigate]);

  useEffect(() => {
    const refresh = () => setCustomerAdmins(getUsers().filter((u) => u.role === 'customer_admin'));
    refresh();
    return subscribeUsers(refresh);
  }, []);

  return (
    <VStack align="stretch" gap={6}>
      <Box>
        <Text fontSize="17px" fontWeight="600" color="slate.800" letterSpacing="-0.02em">
          Customer analytics
        </Text>
        <Text fontSize="12px" color="slate.500" mt={0.5}>
          View analytics for each customer admin
        </Text>
      </Box>

      <Grid templateColumns={{ base: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' }} gap={4}>
        {customerAdmins.map((u, idx) => {
          const data = u.customerId ? CUSTOMER_ANALYTICS[u.customerId] : null;
          const accents = ['primary.600', 'secondary.600', 'indigo.500'];
          const accent = accents[idx % accents.length];
          return (
            <Box
              key={u.id}
              p={4}
              borderRadius="md"
              bg="white"
              borderWidth="1px"
              borderColor="slate.200"
              borderLeft="3px solid"
              borderLeftColor={accent}
              boxShadow="card"
            >
              <Text fontWeight="600" color="slate.800" fontSize="13px">
                {u.name}
              </Text>
              <Text fontSize="11px" color="slate.500" mt={0.5}>
                {u.email}
              </Text>
              {data && (
                <VStack align="stretch" gap={2} mt={3}>
                  <Text fontSize="10px" color="slate.500">
                    Users: {data.totalUsers.toLocaleString()} · Sessions: {data.totalSessions.toLocaleString()} · Play: {data.totalPlayTime} min
                  </Text>
                  <Button
                    size="sm"
                    variant="outline"
                    fontSize="11px"
                    fontWeight="500"
                    borderColor="slate.200"
                    color="primary.600"
                    _hover={{ bg: 'teal.50', borderColor: 'primary.600' }}
                    mt={1}
                    onClick={() => navigate(`/dashboard/customers/${u.customerId}`)}
                  >
                    View details
                  </Button>
                </VStack>
              )}
            </Box>
          );
        })}
      </Grid>
    </VStack>
  );
};
