import React from 'react';
import {
  Portal,
  Select as ChakraSelect,
  type SelectRootProps as ChakraSelectProps,
  HStack,
  Box,
  Text,
  CloseButton,
  createListCollection,
} from '@chakra-ui/react';
import { Check, ChevronDown } from 'lucide-react';

import { Checkbox } from '../checkbox';

export type SelectProps = ChakraSelectProps & {
  placeholder?: string;
  invalid?: boolean;
};

export const Select: React.FC<SelectProps> = ({
  value,
  size,
  collection,
  onValueChange,
  placeholder,
  variant,
  invalid,
  ...rest
}) => {
  // Zag.js expects value as array; normalize string for single-select
  const normalizedValue = Array.isArray(value) ? value : value ? [value] : [];

  const handleOpenChange = (d: { open: boolean } | boolean) =>
    typeof d === 'boolean' ? d : d.open;

  const hasValue = normalizedValue.length > 0;

  const handleClearOne = (val: string) => {
    if (!onValueChange) return;
    const newValues = normalizedValue.filter((v) => v !== val);
    onValueChange({ value: newValues } as never);
  };

  return (
    <ChakraSelect.Root
      collection={collection}
      size={size}
      value={normalizedValue}
      onValueChange={onValueChange}
      onOpenChange={handleOpenChange}
      variant={variant}
      invalid={invalid}
      {...rest}
    >
      <ChakraSelect.HiddenSelect />
      <ChakraSelect.Control>
        <ChakraSelect.Trigger data-has-value={hasValue ? 'true' : 'false'}>
          {rest.multiple && normalizedValue.length > 0 ? (
            <HStack gap={2} flex="1" alignItems="center" overflow="auto">
              {normalizedValue.map((val) => {
                const item = collection.items.find((i) => i.value === val);
                return (
                  <Box
                    key={val}
                    as="span"
                    display="inline-flex"
                    alignItems="center"
                    borderRadius="lg"
                    px="1"
                    bg="primary.100"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Text fontSize="xs" mr="1" color="primary.800">
                      {item?.label ?? val}
                    </Text>
                    <CloseButton
                      size="xs"
                      minW={0}
                      boxSize={4}
                      bg="transparent"
                      color="slate.800"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleClearOne(val);
                      }}
                      aria-label={`Remove ${item?.label ?? val}`}
                    />
                  </Box>
                );
              })}
            </HStack>
          ) : (
            <ChakraSelect.ValueText placeholder={placeholder} />
          )}
          <ChakraSelect.Indicator data-has-value={hasValue ? 'true' : 'false'}>
            <ChevronDown size={14} color="currentColor" />
          </ChakraSelect.Indicator>
        </ChakraSelect.Trigger>
      </ChakraSelect.Control>
      <Portal>
        <ChakraSelect.Positioner>
          <ChakraSelect.Content maxH="60" overflowY="auto">
            {collection.items.map((item) => (
              <ChakraSelect.Item key={item.value} item={item}>
                {rest.multiple ? (
                  <Checkbox
                    size={size}
                    variant="outline"
                    checked={normalizedValue.includes(item.value)}
                  />
                ) : (
                  <Box
                    minW="5"
                    minH="5"
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    flexShrink={0}
                  >
                    <ChakraSelect.ItemIndicator>
                      <Check size={14} />
                    </ChakraSelect.ItemIndicator>
                  </Box>
                )}
                <ChakraSelect.ItemText>{item.label}</ChakraSelect.ItemText>
              </ChakraSelect.Item>
            ))}
          </ChakraSelect.Content>
        </ChakraSelect.Positioner>
      </Portal>
    </ChakraSelect.Root>
  );
};

export { createListCollection };
