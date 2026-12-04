import { useState } from "react";
import { Badge, Box, Button, Grid, GridItem, HStack, Text, VStack } from "@chakra-ui/react";
import { LuGamepad2, LuX, LuSparkles } from "react-icons/lu";
import Navbar from "./components/layout/Navbar";
import GameGrid from "./components/game/GameGrid";
import type { GameQuery } from "./types/Game";
import PlatformFilter from "./components/filter/PlatformFilter";
import SortFilter from "./components/filter/SortFilter";
import GenreList from "./components/filter/GenreList";
import GameHead from "./components/common/GameHead";
import useGenre from "./hooks/useGenres";

const initialQuery: GameQuery = { platform: null, sortOrder: "", searchText: "", genre: null };

export default function App() {
  const [gameQuery, setGameQuery] = useState<GameQuery>(initialQuery);
  const { data: genres } = useGenre();
  const updateQuery = (updates: Partial<GameQuery>) => setGameQuery((current) => ({ ...current, ...updates }));
  const hasFilters = Boolean(gameQuery.platform || gameQuery.genre || gameQuery.searchText || gameQuery.sortOrder);

  return (
    <Box minH="100vh" bg="bg.canvas" color="fg">
      <Box maxW="1600px" mx="auto" px={{ base: 4, md: 7 }} py={{ base: 4, md: 6 }}>
        <Navbar onSearch={(searchText) => updateQuery({ searchText })} />
        <Box mt={{ base: 7, md: 10 }} mb={6}>
          <HStack gap={2} mb={3}>
            <Badge colorPalette="blue" variant="subtle" borderRadius="full" px={3} py={1}>THE GAME DISCOVERY HUB</Badge>
            <HStack color="fg.muted" gap={1} fontSize="xs"><LuSparkles /><Text>Find your next favourite</Text></HStack>
          </HStack>
          <Text fontSize={{ base: "2xl", md: "4xl" }} fontWeight="bold" letterSpacing="tight" lineHeight="1.08">
            Your next great game <Text as="span" color="blue.500">starts here.</Text>
          </Text>
          <Text color="fg.muted" mt={2} maxW="620px" fontSize={{ base: "sm", md: "md" }}>
            Explore thousands of games, compare ratings, and narrow the catalogue by genre and platform.
          </Text>
        </Box>
        <Grid templateColumns={{ base: "1fr", lg: "220px minmax(0, 1fr)" }} gap={{ base: 5, lg: 8 }} mt={6}>
          <GridItem hideBelow="lg">
            <Box position="sticky" top="24px">
              <HStack mb={4}><LuGamepad2 /><Text fontWeight="bold">Browse genres</Text></HStack>
              <GenreList selectedGenre={gameQuery.genre} onSelectGenre={(genre) => updateQuery({ genre })} />
            </Box>
          </GridItem>
          <GridItem minW={0}>
            <Box display={{ base: "block", lg: "none" }} mb={5} overflowX="auto" pb={2}>
              <HStack minW="max-content" gap={2}>
                <Button size="sm" borderRadius="full" variant={!gameQuery.genre ? "solid" : "outline"} colorPalette={!gameQuery.genre ? "blue" : "gray"} onClick={() => updateQuery({ genre: null })}>All genres</Button>
                {genres.map((genre) => (
                  <Button key={genre.id} size="sm" borderRadius="full" variant={gameQuery.genre?.id === genre.id ? "solid" : "outline"} colorPalette={gameQuery.genre?.id === genre.id ? "blue" : "gray"} onClick={() => updateQuery({ genre })}>{genre.name}</Button>
                ))}
              </HStack>
            </Box>
            <GameHead gameQuery={gameQuery} />
            <HStack gap={2} wrap="wrap" mb={5}>
              <PlatformFilter selectedPlatform={gameQuery.platform} onSelectPlatform={(platform) => updateQuery({ platform })} />
              <SortFilter selectedOrder={gameQuery.sortOrder} onSelectSort={(sortOrder) => updateQuery({ sortOrder })} />
              {hasFilters && <Button size="sm" variant="ghost" colorPalette="gray" onClick={() => setGameQuery(initialQuery)}><LuX /> Clear filters</Button>}
            </HStack>
            <GameGrid gameQuery={gameQuery} />
          </GridItem>
        </Grid>
        <Box as="footer" borderTopWidth="1px" borderColor="border.subtle" mt={12} pt={5} display="flex" justifyContent="space-between" flexWrap="wrap" gap={2}>
          <Text fontSize="xs" color="fg.muted">GameBaz · Discover games worth playing</Text>
          <Text fontSize="xs" color="fg.muted">Game catalogue powered by RAWG</Text>
        </Box>
      </Box>
    </Box>
  );
}
