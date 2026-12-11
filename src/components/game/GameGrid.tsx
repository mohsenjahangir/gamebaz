import { useEffect, useMemo, useState } from "react";
import { Badge, Box, Button, Heading, HStack, Image, SimpleGrid, Text, VStack } from "@chakra-ui/react";
import { LuArrowUpRight, LuDices, LuHeart, LuRefreshCw, LuSparkles } from "react-icons/lu";
import useGame from "@/hooks/useGame";
import type { GameQuery, Game } from "@/types/Game";
import GameCard from "./GameCard";
import GameCardContainer from "./GameCardContainer";
import GameCardSkeleton from "./GameCardSkeleton";

export default function GameGrid({ gameQuery, favoriteIds, favoritesOnly, onToggleFavorite, queueIds, queueOnly, onToggleQueue, viewMode, pageSize }: { gameQuery: GameQuery; favoriteIds: number[]; favoritesOnly: boolean; onToggleFavorite: (id: number) => void; queueIds: number[]; queueOnly: boolean; onToggleQueue: (id: number) => void; viewMode: "grid" | "list"; pageSize: number }) {
  const { data: catalogue, loading, error, refetch } = useGame(gameQuery);
  const data = catalogue.filter((game) => (!favoritesOnly || favoriteIds.includes(game.id)) && (!queueOnly || queueIds.includes(game.id)));
  const [page, setPage] = useState(1);
  const [pickedGame, setPickedGame] = useState<Game | null>(null);

  useEffect(() => {
    setPage(1);
    setPickedGame(null);
  }, [gameQuery, favoritesOnly, queueOnly, favoriteIds.length, queueIds.length, pageSize]);

  const recommendations = useMemo(() => {
    const savedGames = catalogue.filter((game) => favoriteIds.includes(game.id));
    if (!savedGames.length) return [];
    const genreCounts = new Map<string, number>();
    const platformCounts = new Map<string, number>();
    savedGames.forEach((game) => {
      const genre = game.genre?.trim().toLowerCase();
      const platform = game.platform?.trim().toLowerCase();
      if (genre) genreCounts.set(genre, (genreCounts.get(genre) || 0) + 1);
      if (platform) platformCounts.set(platform, (platformCounts.get(platform) || 0) + 1);
    });
    return catalogue
      .filter((game) => !favoriteIds.includes(game.id))
      .map((game) => {
        const genre = game.genre?.trim().toLowerCase() || "";
        const platform = game.platform?.trim().toLowerCase() || "";
        const genreScore = genreCounts.get(genre) || 0;
        const platformScore = platformCounts.get(platform) || 0;
        return { game, score: genreScore * 3 + platformScore, reason: genreScore ? `Because you saved ${savedGames.find((saved) => saved.genre?.toLowerCase() === genre)?.name || "a similar game"}` : "Matches your platform preferences" };
      })
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score || (b.game.release_date || "").localeCompare(a.game.release_date || ""))
      .slice(0, 4);
  }, [catalogue, favoriteIds]);

  const chooseForMe = () => {
    const pool = catalogue.filter((game) => !favoriteIds.includes(game.id));
    if (!pool.length) return;
    setPickedGame(pool[Math.floor(Math.random() * pool.length)]);
  };

  if (error) return <VStack py={14} gap={3}>
    <Text color="red.500" fontWeight="semibold">Could not load the game catalogue</Text>
    <Text color="fg.muted" textAlign="center" maxW="520px">{error}</Text>
    <Button variant="outline" onClick={refetch}><LuRefreshCw /> Retry</Button>
  </VStack>;
  if (loading) return <SimpleGrid columns={{ base: 1, sm: 2, md: 3, xl: 4, "2xl": 5 }} gap={5}>
    {Array.from({ length: 12 }, (_, index) => <GameCardContainer key={index}><GameCardSkeleton /></GameCardContainer>)}
  </SimpleGrid>;
  if (!catalogue.length) return <Box py={16} textAlign="center">
    <Text fontSize="3xl" mb={2}>🎮</Text><Text fontWeight="semibold">No games found</Text>
    <Text color="fg.muted" fontSize="sm">Try another search or remove one of the filters.</Text>
  </Box>;

  const pageCount = Math.ceil(data.length / pageSize);
  const visibleGames = data.slice((page - 1) * pageSize, page * pageSize);

  return <Box>
    <Box mb={6} p={{ base: 4, md: 5 }} borderRadius="2xl" borderWidth="1px" borderColor="border.subtle" bg="bg.panel">
      <HStack justify="space-between" align="center" wrap="wrap" gap={3}>
        <Box>
          <HStack gap={2}><LuDices color="#3b82f6" /><Heading size="md">Play next</Heading><Badge colorPalette="purple" variant="subtle">Your pick</Badge></HStack>
          <Text color="fg.muted" fontSize="sm" mt={1}>Can't decide? Let GameBaz choose a game from this catalogue.</Text>
        </Box>
        <Button size="sm" colorPalette="blue" borderRadius="full" onClick={chooseForMe} disabled={!catalogue.some((game) => !favoriteIds.includes(game.id))}>
          <LuSparkles /> Surprise me
        </Button>
      </HStack>
      {pickedGame && <HStack mt={4} p={3} gap={4} align="center" borderRadius="xl" bg="bg.subtle" wrap="wrap">
        <Image src={pickedGame.background_image} alt={pickedGame.name + " artwork"} w={{ base: "100%", sm: "148px" }} h="92px" objectFit="cover" borderRadius="lg" />
        <Box flex="1" minW="180px">
          <Text fontSize="xs" color="fg.muted" fontWeight="bold" letterSpacing="wider">YOUR RANDOM PICK</Text>
          <Heading size="md" mt={1}>{pickedGame.name}</Heading>
          <Text fontSize="sm" color="fg.muted" mt={1}>{pickedGame.genre || "Free-to-play"} · {pickedGame.platform}</Text>
          <Text fontSize="sm" color="fg.muted" mt={1} lineClamp={2}>{pickedGame.short_description}</Text>
        </Box>
        <HStack>
          <Button size="sm" variant="outline" onClick={chooseForMe}><LuRefreshCw /> Again</Button>
          <a className="game-play-link" href={pickedGame.game_url} target="_blank" rel="noreferrer">Explore <LuArrowUpRight /></a>
        </HStack>
      </HStack>}
    </Box>

    {!favoritesOnly && recommendations.length > 0 && <Box mb={7}>
      <HStack justify="space-between" mb={3} align="end">
        <Box><HStack gap={2}><LuHeart color="#ec4899" /><Heading size="md">Picked for your taste</Heading></HStack>
          <Text color="fg.muted" fontSize="sm" mt={1}>Recommendations based on the games you've saved.</Text>
        </Box>
        <Badge colorPalette="pink" variant="subtle">{recommendations.length} picks</Badge>
      </HStack>
      <SimpleGrid columns={{ base: 1, sm: 2, xl: 4 }} gap={3}>
        {recommendations.map(({ game, reason }) => <Box key={game.id} borderWidth="1px" borderColor="border.subtle" bg="bg.panel" borderRadius="xl" overflow="hidden">
          <Image src={game.background_image} alt={game.name + " artwork"} w="100%" h="112px" objectFit="cover" loading="lazy" />
          <Box p={3}>
            <Text fontWeight="bold" lineClamp={1}>{game.name}</Text>
            <Text color="fg.muted" fontSize="xs" mt={1}>{reason}</Text>
            <HStack justify="space-between" mt={3}>
              <Badge colorPalette="blue" variant="subtle">{game.genre || "Free to play"}</Badge>
              <HStack gap={1}>
                <Button size="xs" variant="ghost" colorPalette="pink" onClick={() => onToggleFavorite(game.id)} aria-label={"Save " + game.name}><LuHeart /></Button>
                <a href={game.game_url} target="_blank" rel="noreferrer" className="game-play-link">Explore <LuArrowUpRight /></a>
              </HStack>
            </HStack>
          </Box>
        </Box>)}
      </SimpleGrid>
    </Box>}

    {!data.length ? <Box py={16} textAlign="center">
      <Text fontSize="3xl" mb={2}>♥</Text><Text fontWeight="semibold">No saved games yet</Text>
      <Text color="fg.muted" fontSize="sm">{queueOnly ? "Add games to your play queue with the list button on each card." : "Save games with the heart button and they will appear here."}</Text>
    </Box> : <>
      <SimpleGrid columns={viewMode === "list" ? 1 : { base: 1, sm: 2, md: 3, xl: 4 }} gap={5}>
        {visibleGames.map((game) => <GameCardContainer key={game.id}><GameCard game={game} isFavorite={favoriteIds.includes(game.id)} onToggleFavorite={onToggleFavorite} isQueued={queueIds.includes(game.id)} onToggleQueue={onToggleQueue} /></GameCardContainer>)}
      </SimpleGrid>
      {pageCount > 1 && <HStack justify="center" align="center" gap={4} mt={8}>
        <Button size="sm" variant="outline" disabled={page === 1} onClick={() => setPage((current) => Math.max(1, current - 1))}>Previous</Button>
        <Text color="fg.muted" fontSize="sm">Page {page} of {pageCount} · Showing {visibleGames.length} of {data.length} games</Text>
        <Button size="sm" variant="outline" disabled={page === pageCount} onClick={() => setPage((current) => Math.min(pageCount, current + 1))}>Next</Button>
      </HStack>}
    </>}
  </Box>;
}
