import { Box } from '@libs/design';

type UserAvatarProps = {
  name: string;
};

function getInitials(name: string) {
  return name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

export function UserAvatar({ name }: UserAvatarProps) {
  return (
    <Box
      w={8}
      h={8}
      borderRadius="full"
      bg="gradients.brand"
      display="flex"
      alignItems="center"
      justifyContent="center"
      fontSize="xs"
      fontWeight="600"
      color="white"
      flexShrink={0}
    >
      {getInitials(name)}
    </Box>
  );
}
