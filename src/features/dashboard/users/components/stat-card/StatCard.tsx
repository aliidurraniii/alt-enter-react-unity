import { Box, Text } from '@libs/design';

type StatCardProps = {
  label: string;
  value: string;
  accent: string;
};

export function StatCard({ label, value, accent }: StatCardProps) {
  return (
    <Box
      p={3}
      borderRadius="lg"
      bg="white"
      borderWidth="1px"
      borderColor="slate.200"
      borderLeftWidth="3"
      borderLeftColor={accent}
      boxShadow="card"
    >
      <Text fontSize="xs" fontWeight="500" color="slate.500" textTransform="uppercase" letterSpacing="0.04em">
        {label}
      </Text>
      <Text fontSize="xl" fontWeight="600" mt={1} color="slate.800" letterSpacing="-0.01em">
        {value}
      </Text>
    </Box>
  );
}
