import React from 'react';
import {
  RadioGroup,
  type RadioGroupItemProps,
  type RadioGroupRootProps,
} from '@chakra-ui/react';

export type RadioProps = RadioGroupRootProps &
  RadioGroupItemProps & {
    children?: React.ReactNode;
    selected?: boolean;
  };

export const Radio: React.FC<RadioProps> = ({
  children,
  selected,
  ...rest
}) => {
  return (
    <RadioGroup.Root size={rest.size} value={selected ? rest.value : undefined}>
      <RadioGroup.Item {...rest}>
        <RadioGroup.ItemHiddenInput />
        <RadioGroup.ItemIndicator />
        {children ? (
          <RadioGroup.ItemText>{children}</RadioGroup.ItemText>
        ) : null}
      </RadioGroup.Item>
    </RadioGroup.Root>
  );
};
