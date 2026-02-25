import * as React from 'react';
import {
  Badge as ChakraBadge,
  type BadgeProps as ChakraBadgeProps,
  HStack,
  Box,
} from '@chakra-ui/react';

export interface BadgeProps extends ChakraBadgeProps {
  startElement?: React.ReactNode;
  children: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  startElement,
  children,
  ...rest
}) => {
  return (
    <ChakraBadge {...rest}>
      <HStack gap="1" align="center">
        {startElement && <Box as="span">{startElement}</Box>}
        <Box as="span">{children}</Box>
      </HStack>
    </ChakraBadge>
  );
};
