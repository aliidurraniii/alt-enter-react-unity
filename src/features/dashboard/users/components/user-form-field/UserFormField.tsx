import { FieldErrorText, FieldRoot, FieldLabel, Input } from '@libs/design';

const inputFocusProps = (hasError: boolean) => ({
  borderColor: hasError ? 'red.500' : 'slate.200',
  _focus: {
    borderColor: hasError ? 'red.500' : 'primary.600',
    boxShadow: `0 0 0 1px var(--chakra-colors-${hasError ? 'red' : 'primary'}-600)`,
  },
});

export type UserFormFieldProps = {
  label: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  minLength?: number;
  invalid?: boolean;
  error?: string;
};

export function UserFormField({
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  required,
  minLength,
  invalid,
  error,
}: UserFormFieldProps) {
  const hasError = !!invalid;
  return (
    <FieldRoot invalid={hasError}>
      <FieldLabel fontSize="sm" color="slate.700" fontWeight="500">
        {label}
      </FieldLabel>
      <Input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        minLength={minLength}
        size="sm"
        {...inputFocusProps(hasError)}
      />
      {hasError && error && <FieldErrorText>{error}</FieldErrorText>}
    </FieldRoot>
  );
}
