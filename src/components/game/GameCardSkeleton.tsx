import { Box, Card, HStack, Skeleton, VStack } from "@chakra-ui/react";

export default function GameCardSkeleton() {
  return (
    <Card.Root
      className="game-card game-skeleton"
      h="full"
      overflow="hidden"
      bg="bg.panel"
      borderWidth="1px"
      borderColor="border.subtle"
      aria-hidden="true"
    >
      <Box className="game-skeleton-artwork">
        <Skeleton className="game-skeleton-badge" />
        <Box className="game-skeleton-artwork-glow" />
      </Box>

      <Card.Body gap={4} p={4}>
        <HStack justify="space-between" align="start" gap={3}>
          <VStack align="stretch" flex="1" gap={2} pt={1}>
            <Skeleton className="game-skeleton-title" />
            <Skeleton className="game-skeleton-title-short" />
          </VStack>
          <Skeleton className="game-skeleton-save" />
        </HStack>

        <VStack align="stretch" gap={2} pt={1}>
          <Skeleton className="game-skeleton-line" />
          <Skeleton className="game-skeleton-line game-skeleton-line-short" />
        </VStack>

        <Box mt="auto" pt={3} borderTopWidth="1px" borderColor="border.subtle">
          <HStack justify="space-between" align="center" gap={3}>
            <VStack align="stretch" gap={2} flex="1">
              <Skeleton className="game-skeleton-caption" />
              <Skeleton className="game-skeleton-publisher" />
            </VStack>
            <HStack gap={2}>
              <Skeleton className="game-skeleton-action-secondary" />
              <Skeleton className="game-skeleton-action-primary" />
            </HStack>
          </HStack>
        </Box>
      </Card.Body>
    </Card.Root>
  );
}
