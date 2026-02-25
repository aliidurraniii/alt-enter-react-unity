import {
  Textarea as ChakraTextarea,
  type TextareaProps as ChakraTextareaProps,
} from '@chakra-ui/react';

type TextAreaProps = ChakraTextareaProps & {
  variant?: 'outline' | 'subtle';
};

export const TextArea: React.FC<TextAreaProps> = ({
  variant = 'outline',
  ...rest
}: TextAreaProps) => {
  return <ChakraTextarea variant={variant} {...rest} />;
};
