import { useState } from "react";
import { Box, Button, Grid, GridItem, HStack, Text, VStack } from "@chakra-ui/react";
import { LuGamepad2, LuX } from "react-icons/lu";
import Navbar from "./components/layout/Navbar";
import GameGrid from "./components/game/GameGrid";
import type { GameQuery } from "./types/Game";
import PlatformFilter from "./components/filter/PlatformFilter";
import SortFilter from "./components/filter/SortFilter";
import GenreList from "./components/filter/GenreList";
import GameHead from "./components/common/GameHead";

const initialQuery: GameQuery = { platform: null, sortOrder: "", searchText: "", genre: null };

export default function App() {
  const [gameQuery, setGameQuery] = useState<GameQuery>(initialQuery);
  const updateQuery = (updates: Partial<GameQuery>) => setGameQuery((current) => ({ ...current, ...updates }));
  const hasFilters = Boolean(gameQuery.platform || gameQuery.genre || gameQuery.searchText || gameQuery.sortOrder);

  return <Box minH="100vh" bg="bg.canvas" color="fg">
    <Box maxW="1600px" mx="auto" px={{ base: 4, md: 7 }} py={{ base: 4, md: 6 }}>
      <Navbar onSearch={(searchText) => updateQuery({ searchText })} />
      <Grid templateColumns={{ base: "1fr", lg: "220px minmax(0, 1fr)" }} gap={{ base: 5, lg: 8 }} mt={8}>
        <GridItem hideBelow="lg"><Box position="sticky" top="24px"><HStack mb={4}><LuGamepad2 /><Text fontWeight="bold">Browse genres</Text></HStack><GenreList selectedGenre={gameQuery.genre} onSelectGenre={(genre) => updateQuery({ genre })} /></Box></GridItem>
        <GridItem minW={0}>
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
        <Text fontSize="xs" color="fg.muted">GameBaz · Discover games worth playing</Text><Text fontSize="xs" color="fg.muted">Game data provided by RAWG</Text>
      </Box>
    </Box>
  </Box>;
}
