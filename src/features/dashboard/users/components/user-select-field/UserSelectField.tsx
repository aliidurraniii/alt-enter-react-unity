import { FieldErrorText, FieldRoot, FieldLabel, NativeSelectField, NativeSelectRoot } from '@libs/design';

type Option = { value: string; label: string };

type UserSelectFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: Option[];
  invalid?: boolean;
  error?: string;
};

export function UserSelectField({ label, value, onChange, options, invalid, error }: UserSelectFieldProps) {
  return (
    <FieldRoot invalid={invalid}>
      <FieldLabel fontSize="sm" color="slate.700" fontWeight="500">
        {label}
      </FieldLabel>
      <NativeSelectRoot size="sm">
        <NativeSelectField value={value} onChange={(e) => onChange(e.target.value)} borderColor="slate.200">
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </NativeSelectField>
      </NativeSelectRoot>
      {invalid && error && <FieldErrorText>{error}</FieldErrorText>}
    </FieldRoot>
  );
}
