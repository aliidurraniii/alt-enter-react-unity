import React from 'react';
import {
  Portal,
  Select as ChakraSelect,
  type SelectRootProps as ChakraSelectProps,
  HStack,
  Box,
  Text,
  createListCollection,
} from '@chakra-ui/react';
import { ChevronDown } from 'lucide-react';

import { Radio } from '../radio';

export type SelectItem = {
  label: string;
  value: string;
};

export type SelectGroup = {
  id?: string;
  label: string;
  items: SelectItem[];
};

export type SelectListProps = Omit<ChakraSelectProps, 'collection'> & {
  groups: SelectGroup[];
  placeholder?: string;
};

export const SelectList: React.FC<SelectListProps> = ({
  value,
  size,
  groups,
  onValueChange,
  placeholder,
  variant,
  ...rest
}) => {
  const handleOpenChange = (d: { open: boolean } | boolean) =>
    typeof d === 'boolean' ? d : d.open;

  const isSelected = (val: string) =>
    Array.isArray(value) ? value[0] === val : value === val;

  const flatItems = React.useMemo(
    () => groups.flatMap((g) => g.items),
    [groups]
  );
  const collection = React.useMemo(
    () =>
      createListCollection({
        items: flatItems,
      }),
    [flatItems]
  );

  const hasValue = Array.isArray(value) ? value.length > 0 : !!value;

  const selectedLabel = React.useMemo(() => {
    const selectedValue = Array.isArray(value) ? value[0] : value;
    if (!selectedValue) return undefined;
    const item = flatItems.find((i) => i.value === selectedValue);
    return item?.label;
  }, [value, flatItems]);

  return (
    <ChakraSelect.Root
      collection={collection}
      size={size}
      value={value}
      onValueChange={onValueChange}
      onOpenChange={handleOpenChange}
      variant={variant}
      {...rest}
    >
      <ChakraSelect.HiddenSelect />
      <ChakraSelect.Control>
        <ChakraSelect.Trigger data-has-value={hasValue ? 'true' : 'false'}>
          {hasValue ? (
            <HStack flex="1">
              <Text fontSize="sm">{selectedLabel}</Text>
            </HStack>
          ) : (
            <ChakraSelect.ValueText placeholder={placeholder} />
          )}
          <ChakraSelect.Indicator>
            <ChevronDown size={14} color="currentColor" />
          </ChakraSelect.Indicator>
        </ChakraSelect.Trigger>
      </ChakraSelect.Control>
      <Portal>
        <ChakraSelect.Positioner>
          <ChakraSelect.Content maxH="60" overflowY="auto">
            {groups.map((group) => (
              <Box key={group.id ?? group.label}>
                <Text px="3" py="2" fontWeight="semibold">
                  {group.label}
                </Text>
                {group.items.map((item) => (
                  <ChakraSelect.Item key={item.value} item={item}>
                    <Radio
                      value={item.value}
                      selected={isSelected(item.value)}
                    />
                    {item.label}
                  </ChakraSelect.Item>
                ))}
              </Box>
            ))}
          </ChakraSelect.Content>
        </ChakraSelect.Positioner>
      </Portal>
    </ChakraSelect.Root>
  );
};
