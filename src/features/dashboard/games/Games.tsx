import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import {
  Box,
  Button,
  HStack,
  Input,
  NativeSelectField,
  NativeSelectRoot,
  TableBody,
  TableCell,
  TableColumnHeader,
  TableHeader,
  TableRoot,
  TableRow,
  Text,
  VStack,
} from '@libs/design';

import { useAuth } from '../../auth';
import { GAMES } from '../../game-arcade/data';
import { MOCK_GAMES } from '../data/mock';
import { getUsers, subscribeUsers } from '../users/store/usersStore';

const CATEGORIES = ['Action', 'Puzzle', 'Adventure', 'Simulation', 'Casual'];

/** Map game id to assigned customer ids for dashboard display (from mock). */
const assignedByGameId = Object.fromEntries(
  MOCK_GAMES.map((g) => [g.id, g.assignedTo])
);

export const Games = () => {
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

  const games = GAMES;

  return (
    <VStack align="stretch" gap={6}>
      <HStack justify="space-between" align="flex-start">
        <Box>
          <Text fontSize="17px" fontWeight="600" color="slate.800" letterSpacing="-0.02em">
            Games
          </Text>
          <Text fontSize="12px" color="slate.500" mt={0.5}>
            Upload and assign games to customer admins
          </Text>
        </Box>
        <Button size="sm" bg="primary.600" color="white" fontSize="13px" fontWeight="500" _hover={{ bg: 'primary.700' }}>
          Upload game
        </Button>
      </HStack>

      <Box
        p={4}
        borderRadius="md"
        bg="white"
        borderWidth="1px"
        borderColor="slate.200"
        boxShadow="card"
      >
        <Text fontSize="11px" fontWeight="600" color="slate.700" mb={3}>
          Add new game
        </Text>
        <HStack gap={4} flexWrap="wrap">
          <Input placeholder="Game name" w="200px" size="sm" />
          <NativeSelectRoot size="sm" w="140px">
            <NativeSelectField>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </NativeSelectField>
          </NativeSelectRoot>
          <Button size="sm" variant="outline">
            Add
          </Button>
        </HStack>
      </Box>

      <Box
        borderRadius="md"
        bg="white"
        borderWidth="1px"
        borderColor="slate.200"
        boxShadow="card"
        overflow="hidden"
      >
        <TableRoot size="sm">
          <TableHeader>
            <TableRow>
              <TableColumnHeader>Game</TableColumnHeader>
              <TableColumnHeader>Category</TableColumnHeader>
              <TableColumnHeader>Assigned to</TableColumnHeader>
              <TableColumnHeader>Actions</TableColumnHeader>
            </TableRow>
          </TableHeader>
          <TableBody>
            {games.map((g) => {
              const assignedTo = assignedByGameId[g.id] ?? [];
              return (
                <TableRow
                  key={g.id}
                  role="button"
                  tabIndex={0}
                  cursor="pointer"
                  _hover={{ bg: 'slate.50' }}
                  onClick={() => navigate(`/dashboard/games/${g.id}`)}
                  onKeyDown={(e) =>
                    e.key === 'Enter' && navigate(`/dashboard/games/${g.id}`)
                  }
                >
                  <TableCell fontWeight="500">{g.name}</TableCell>
                  <TableCell textTransform="capitalize">{g.category}</TableCell>
                  <TableCell>
                    <Text fontSize="sm">
                      {assignedTo.length > 0
                        ? assignedTo
                            .map(
                              (cid) =>
                                customerAdmins.find((u) => u.customerId === cid)
                                  ?.name ?? cid
                            )
                            .join(', ')
                        : '—'}
                    </Text>
                  </TableCell>
                  <TableCell onClick={(e) => e.stopPropagation()}>
                    <HStack gap={2}>
                      <Button
                        size="xs"
                        variant="outline"
                        onClick={() => navigate(`/dashboard/games/${g.id}`)}
                      >
                        View
                      </Button>
                      <Button
                        size="xs"
                        bg="primary.600"
                        color="white"
                        _hover={{ bg: 'primary.700' }}
                        onClick={() => navigate(`/play/${g.id}`)}
                      >
                        Play
                      </Button>
                      <Button size="xs" variant="outline">
                        Assign
                      </Button>
                    </HStack>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </TableRoot>
      </Box>
    </VStack>
  );
};
