import { useMemo } from 'react';
import {
  FieldRoot,
  FieldLabel,
  FieldErrorText,
  Select,
  createListCollection,
} from '@libs/design';

type Option = { value: string; label: string };

type AuthSelectFieldProps = {
  label: string;
  options: Option[];
  placeholder?: string;
  meta: { error?: string; touched?: boolean };
  field: {
    name: string;
    value: string;
    onChange: (e: { target: { name: string; value: string } }) => void;
    onBlur: (e: React.FocusEvent) => void;
  };
};

export function AuthSelectField({
  label,
  options,
  placeholder = 'Select...',
  meta,
  field,
}: AuthSelectFieldProps) {
  const hasError = !!(meta.touched && meta.error);
  const collection = useMemo(
    () => createListCollection({ items: options }),
    [options]
  );
  const selectValue = field.value ? [field.value] : [];

  return (
    <FieldRoot invalid={hasError}>
      <FieldLabel fontSize="sm" fontWeight="600" color="slate.700">
        {label}
      </FieldLabel>
      <Select
        name={field.name}
        collection={collection}
        value={selectValue}
        size="md"
        placeholder={placeholder}
        variant="outline"
        invalid={hasError}
        onValueChange={(details) => {
          const val = Array.isArray(details.value) ? details.value[0] ?? '' : details.value;
          field.onChange({ target: { name: field.name, value: val } });
        }}
        onOpenChange={(details) => {
          const open = typeof details === 'boolean' ? details : (details as { open?: boolean }).open;
          if (open === false) {
            field.onBlur({ target: { name: field.name } } as unknown as React.FocusEvent);
          }
        }}
      />
      {meta.touched && meta.error && <FieldErrorText>{meta.error}</FieldErrorText>}
    </FieldRoot>
  );
}
