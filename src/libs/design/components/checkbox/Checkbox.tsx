import React from 'react';
import {
  Checkbox as ChakraCheckbox,
  type CheckboxRootProps,
} from '@chakra-ui/react';

export type CheckboxProps = CheckboxRootProps & {
  children?: React.ReactNode;
};

export const Checkbox: React.FC<CheckboxProps> = ({ children, ...rest }) => {
  return (
    <ChakraCheckbox.Root {...rest}>
      <ChakraCheckbox.HiddenInput />
      <ChakraCheckbox.Control>
        <ChakraCheckbox.Indicator />
      </ChakraCheckbox.Control>
      {children ? (
        <ChakraCheckbox.Label>{children}</ChakraCheckbox.Label>
      ) : null}
    </ChakraCheckbox.Root>
  );
};
