import * as React from 'react';
import {
  Input as ChakraInput,
  InputGroup,
  type InputProps as ChakraInputProps,
  type InputGroupProps as ChakraInputGroupProps,
} from '@chakra-ui/react';

export interface InputProps extends Omit<ChakraInputProps, 'variant'> {
  startElement?: React.ReactNode;
  endElement?: React.ReactNode;
  variant?: ChakraInputProps['variant'] | 'search';
  groupProps?: Omit<ChakraInputGroupProps, 'children'>;
}

export const Input: React.FC<InputProps> = ({
  startElement,
  endElement,
  groupProps,
  variant,
  ...inputProps
}) => {
  return (
    <InputGroup startElement={startElement} endElement={endElement} {...groupProps}>
      <ChakraInput
        {...inputProps}
        variant={variant as ChakraInputProps['variant']}
      />
    </InputGroup>
  );
};
