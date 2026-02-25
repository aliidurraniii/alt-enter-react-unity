import * as React from 'react';
import { Steps as ChakraSteps } from '@chakra-ui/react';

export interface StepsProps extends ChakraSteps.RootProps {
  count: number;
}

export const Steps: React.FC<StepsProps> = ({ count, ...rest }) => {
  const items = Array.from({ length: count });

  return (
    <ChakraSteps.Root {...rest} count={count}>
      <ChakraSteps.List>
        {items.map((_, index) => (
          <ChakraSteps.Item key={index} index={index}>
            <ChakraSteps.Indicator>{index + 1}</ChakraSteps.Indicator>
            <ChakraSteps.Separator />
          </ChakraSteps.Item>
        ))}
      </ChakraSteps.List>
    </ChakraSteps.Root>
  );
};
