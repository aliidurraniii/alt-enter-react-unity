import { FieldRoot, FieldLabel, FieldErrorText, Input } from '@libs/design';

const inputFocusProps = (hasError: boolean) => ({
  borderColor: hasError ? 'red.500' : 'slate.200',
  _hover: { borderColor: hasError ? 'red.500' : 'slate.300' },
  _focus: {
    borderColor: hasError ? 'red.500' : 'primary.600',
    boxShadow: `0 0 0 2px var(--chakra-colors-${hasError ? 'red' : 'primary'}-500)`,
  },
  transition: 'border-color 0.2s, box-shadow 0.2s',
});

type AuthFormFieldProps = {
  label: string;
  type?: string;
  placeholder?: string;
  meta: { error?: string; touched?: boolean };
  field: object;
};

export function AuthFormField({
  label,
  type = 'text',
  placeholder,
  meta,
  field,
}: AuthFormFieldProps) {
  const hasError = !!(meta.touched && meta.error);
  return (
    <FieldRoot invalid={hasError}>
      <FieldLabel fontSize="sm" fontWeight="600" color="slate.700">
        {label}
      </FieldLabel>
      <Input
        {...field}
        type={type}
        placeholder={placeholder}
        size="md"
        {...inputFocusProps(hasError)}
      />
      {meta.touched && meta.error && (
        <FieldErrorText>{meta.error}</FieldErrorText>
      )}
    </FieldRoot>
  );
}
