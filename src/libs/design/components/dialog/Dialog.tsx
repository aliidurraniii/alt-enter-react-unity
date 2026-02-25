import React from 'react';
import {
  Dialog as ChakraDialog,
  Portal,
  DialogBackdrop,
  DialogPositioner,
  DialogContent,
  DialogBody,
  DialogCloseTrigger,
  CloseButton,
} from '@chakra-ui/react';

export type DialogProps = {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  placement?: 'center' | 'top' | 'bottom';
  showCloseButton?: boolean;
  maxW?: string | number;
};

export const Dialog: React.FC<DialogProps> = ({
  open,
  onClose,
  children,
  placement = 'center',
  showCloseButton = true,
}) => {
  return (
    <ChakraDialog.Root
      open={open}
      onOpenChange={(e) => {
        if (!e.open) onClose();
      }}
      lazyMount
      placement={placement}
    >
      <Portal>
        <DialogBackdrop />
        <DialogPositioner>
          <DialogContent>
            {showCloseButton && (
              <DialogCloseTrigger onClick={onClose} asChild>
                <CloseButton size="2xs" />
              </DialogCloseTrigger>
            )}

            <DialogBody p={0}>{children}</DialogBody>
          </DialogContent>
        </DialogPositioner>
      </Portal>
    </ChakraDialog.Root>
  );
};
