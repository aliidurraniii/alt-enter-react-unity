import { Box, HStack, Text } from '@libs/design';

type PageHeaderProps = {
  title: string;
  description: string;
  action?: React.ReactNode;
};

export function PageHeader({ title, description, action }: PageHeaderProps) {
  return (
    <Box>
      <HStack justify="space-between" align="flex-start" flexWrap="wrap" gap={3}>
        <Box>
          <Text fontSize="lg" fontWeight="600" color="slate.800" letterSpacing="-0.02em">
            {title}
          </Text>
          <Text fontSize="xs" color="slate.500" mt={1}>
            {description}
          </Text>
        </Box>
        {action}
      </HStack>
    </Box>
  );
}
