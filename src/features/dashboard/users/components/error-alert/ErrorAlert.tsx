import { Box } from '@libs/design';

type ErrorAlertProps = {
  message: string;
};

export function ErrorAlert({ message }: ErrorAlertProps) {
  return (
    <Box py={2} px={3} borderRadius="md" bg="red.50" color="red.700" fontSize="sm" mb={3}>
      {message}
    </Box>
  );
}
