import { Box, type BoxProps } from '@chakra-ui/react';

export interface ScrollableProps extends BoxProps {
  children: React.ReactNode;
}

export const Scrollable: React.FC<ScrollableProps> = ({
  children,
  ...rest
}) => {
  return (
    <Box
      overflow="auto"
      {...rest}
      style={{
        scrollbarWidth: 'none',
        msOverflowStyle: 'none',
      }}
      className="scrollable-hide-scrollbar"
    >
      {children}
    </Box>
  );
};
