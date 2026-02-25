import { VStack } from '@chakra-ui/react';
import * as React from 'react';

export type InfiniteListProps<T> = {
  items: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  hasMore: boolean;
  loadMore: () => void;
  onRefresh?: () => void;
  scrollableTargetId: string;
  empty?: React.ReactNode;
  endMessage?: React.ReactNode;
  loader?: React.ReactNode;
  itemGap?: number;
};

export type InfiniteListComponent = <T>(
  props: InfiniteListProps<T>
) => React.ReactElement | null;

/**
 * InfiniteList - Renders a list with infinite scroll support.
 * For full infinite scroll behavior, wrap with react-infinite-scroll-component
 * or use a parent with overflow and IntersectionObserver.
 * This component provides the list structure; implement scroll detection in the parent.
 */
export const InfiniteList: InfiniteListComponent = <T,>({
  items,
  renderItem,
  empty,
  endMessage,
  loader,
  itemGap,
}: InfiniteListProps<T>) => {
  return (
    <>
      {items.length === 0 ? (
        empty ?? null
      ) : (
        <VStack align="stretch" gap={itemGap}>
          {items.map((it, idx) => renderItem(it, idx))}
        </VStack>
      )}
      {loader}
      {endMessage}
    </>
  );
};
