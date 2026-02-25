import { Button, HStack } from '@libs/design';
import { UserPlus } from 'lucide-react';

type AddUserButtonProps = {
  onClick: () => void;
};

export function AddUserButton({ onClick }: AddUserButtonProps) {
  return (
    <Button
      size="sm"
      variant="solid"
      bg="primary.600"
      color="white"
      fontWeight="600"
      fontSize="sm"
      py={3}
      _hover={{ bg: 'primary.700', transform: 'translateY(-1px)' }}
      _active={{ transform: 'translateY(0)' }}
      transition="all 0.2s"
      boxShadow="md"
      onClick={onClick}
    >
      <HStack gap={2}>
        <UserPlus size={16} />
        <span>Add user</span>
      </HStack>
    </Button>
  );
}
