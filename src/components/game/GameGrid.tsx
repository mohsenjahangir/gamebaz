import { Box, Button, SimpleGrid, Text, VStack } from "@chakra-ui/react";
import { LuRefreshCw } from "react-icons/lu";
import useGame from "@/hooks/useGame";
import type { GameQuery } from "@/types/Game";
import GameCard from "./GameCard";
import GameCardContainer from "./GameCardContainer";
import GameCardSkeleton from "./GameCardSkeleton";

export default function GameGrid({ gameQuery }: { gameQuery: GameQuery }) {
  const { data, loading, error } = useGame(gameQuery);
  if (error) return <VStack py={14} gap={3}><Text color="red.500" fontWeight="semibold">Could not load the game catalogue</Text><Text color="fg.muted" textAlign="center" maxW="520px">{error}</Text><Button variant="outline" onClick={() => window.location.reload()}><LuRefreshCw /> Retry</Button></VStack>;
  if (loading) return <SimpleGrid columns={{ base: 1, sm: 2, md: 3, xl: 4 }} gap={5}>{Array.from({ length: 12 }, (_, index) => <GameCardContainer key={index}><GameCardSkeleton /></GameCardContainer>)}</SimpleGrid>;
  if (!data.length) return <Box py={16} textAlign="center"><Text fontSize="3xl" mb={2}>🎮</Text><Text fontWeight="semibold">No games found</Text><Text color="fg.muted" fontSize="sm">Try another search or remove one of the filters.</Text></Box>;
  return <SimpleGrid columns={{ base: 1, sm: 2, md: 3, xl: 4 }} gap={5}>{data.map((game) => <GameCardContainer key={game.id}><GameCard game={game} /></GameCardContainer>)}</SimpleGrid>;
}
