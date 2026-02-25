import * as React from 'react';
import {
  FileUpload as ChakraFileUpload,
  Icon,
  Text,
  Box,
  type FileUploadRootProps,
} from '@chakra-ui/react';
import { Upload } from 'lucide-react';

export interface FileUploadProps extends FileUploadRootProps {
  helperText?: string;
  label?: string;
}

export const FileUpload: React.FC<FileUploadProps> = ({
  helperText,
  label = 'Upload file',
  ...rest
}) => {
  return (
    <ChakraFileUpload.Root alignItems="stretch" {...rest}>
      <ChakraFileUpload.HiddenInput />
      <ChakraFileUpload.Trigger asChild>
        <Box
          py={8}
          borderWidth={2}
          borderStyle="dashed"
          borderColor="primary.500"
          borderRadius="md"
          display="flex"
          flexDirection="column"
          alignItems="center"
          cursor="pointer"
          _hover={{ bg: 'primary.50' }}
        >
          <Icon color="primary.600">
            <Upload size={40} />
          </Icon>
          <Text fontSize="sm" fontWeight="bold" color="primary.600" mt={2}>
            {label}
          </Text>
          {helperText && (
            <Text fontSize="xs" color="slate.500" textAlign="center" mt={1}>
              {helperText}
            </Text>
          )}
        </Box>
      </ChakraFileUpload.Trigger>
      <ChakraFileUpload.List />
    </ChakraFileUpload.Root>
  );
};
