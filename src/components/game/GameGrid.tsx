import { useEffect, useState } from "react";
import { Box, Button, HStack, SimpleGrid, Text, VStack } from "@chakra-ui/react";
import { LuRefreshCw } from "react-icons/lu";
import useGame from "@/hooks/useGame";
import type { GameQuery } from "@/types/Game";
import GameCard from "./GameCard";
import GameCardContainer from "./GameCardContainer";
import GameCardSkeleton from "./GameCardSkeleton";

const PAGE_SIZE = 24;

export default function GameGrid({ gameQuery, favoriteIds, favoritesOnly, onToggleFavorite }: { gameQuery: GameQuery; favoriteIds: number[]; favoritesOnly: boolean; onToggleFavorite: (id: number) => void }) {
  const { data: catalogue, loading, error, refetch } = useGame(gameQuery);
  const data = favoritesOnly ? catalogue.filter((game) => favoriteIds.includes(game.id)) : catalogue;
  const [page, setPage] = useState(1);
  useEffect(() => setPage(1), [gameQuery, favoritesOnly, favoriteIds.length]);

  if (error) return <VStack py={14} gap={3}>
    <Text color="red.500" fontWeight="semibold">Could not load the game catalogue</Text>
    <Text color="fg.muted" textAlign="center" maxW="520px">{error}</Text>
    <Button variant="outline" onClick={refetch}><LuRefreshCw /> Retry</Button>
  </VStack>;
  if (loading) return <SimpleGrid columns={{ base: 1, sm: 2, md: 3, xl: 4, "2xl": 5 }} gap={5}>
    {Array.from({ length: 12 }, (_, index) => <GameCardContainer key={index}><GameCardSkeleton /></GameCardContainer>)}
  </SimpleGrid>;
  if (!data.length) return <Box py={16} textAlign="center">
    <Text fontSize="3xl" mb={2}>🎮</Text><Text fontWeight="semibold">{favoritesOnly ? "No saved games yet" : "No games found"}</Text>
    <Text color="fg.muted" fontSize="sm">{favoritesOnly ? "Save games with the heart button and they will appear here." : "Try another search or remove one of the filters."}</Text>
  </Box>;

  const pageCount = Math.ceil(data.length / PAGE_SIZE);
  const visibleGames = data.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  return <Box>
    <SimpleGrid columns={{ base: 1, sm: 2, md: 3, xl: 4 }} gap={5}>
      {visibleGames.map((game) => <GameCardContainer key={game.id}><GameCard game={game} isFavorite={favoriteIds.includes(game.id)} onToggleFavorite={onToggleFavorite} /></GameCardContainer>)}
    </SimpleGrid>
    {pageCount > 1 && <HStack justify="center" align="center" gap={4} mt={8}>
      <Button size="sm" variant="outline" disabled={page === 1} onClick={() => setPage((current) => Math.max(1, current - 1))}>Previous</Button>
      <Text color="fg.muted" fontSize="sm">Page {page} of {pageCount} · {data.length} games</Text>
      <Button size="sm" variant="outline" disabled={page === pageCount} onClick={() => setPage((current) => Math.min(pageCount, current + 1))}>Next</Button>
    </HStack>}
  </Box>;
}
