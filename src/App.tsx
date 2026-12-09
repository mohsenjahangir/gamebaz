import { useEffect, useState } from "react";
import { Badge, Box, Button, Grid, GridItem, HStack, Text } from "@chakra-ui/react";
import { LuGamepad2, LuX, LuSparkles, LuGlobe } from "react-icons/lu";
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
  const [favoriteIds, setFavoriteIds] = useState<number[]>(() => {
    try {
      const stored: unknown = JSON.parse(localStorage.getItem("gamebaz:favorites:v1") || "[]");
      return Array.isArray(stored) ? stored.filter((id): id is number => Number.isInteger(id)) : [];
    } catch { return []; }
  });
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [pageSize, setPageSize] = useState(24);

  useEffect(() => {
    try { localStorage.setItem("gamebaz:favorites:v1", JSON.stringify(favoriteIds)); } catch { /* Session-only fallback. */ }
  }, [favoriteIds]);

  const toggleFavorite = (id: number) => {
    setFavoriteIds((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  };
  const { data: genres } = useGenre();
  const updateQuery = (updates: Partial<GameQuery>) => setGameQuery((current) => ({ ...current, ...updates }));
  const hasFilters = Boolean(gameQuery.platform || gameQuery.genre || gameQuery.searchText || gameQuery.sortOrder);

  return (
    <Box className="gamebaz-shell" minH="100vh" bg="bg.canvas" color="fg">
      <Box maxW="1760px" mx="auto" px={{ base: 4, md: 7 }} py={{ base: 4, md: 6 }}>
        <Navbar onSearch={(searchText) => updateQuery({ searchText })} />
        <Box className="gamebaz-hero" mt={{ base: 6, md: 8 }} mb={7} borderRadius="2xl" overflow="hidden" position="relative"
          bg="linear-gradient(115deg, #101a2b 0%, #172b46 58%, #294b68 100%)" color="white" px={{ base: 5, md: 10 }} py={{ base: 7, md: 9 }}>
          <Box className="gamebaz-hero-copy" position="relative">
            <HStack gap={2} mb={4}>
              <Badge colorPalette="blue" variant="solid" borderRadius="full" px={3} py={1}>LIVE GAME CATALOGUE</Badge>
              <HStack gap={1} fontSize="xs" opacity=".8"><LuGlobe /><Text>Free-to-play discovery</Text></HStack>
            </HStack>
            <Text fontSize={{ base: "3xl", md: "5xl" }} fontWeight="bold" letterSpacing="tight" lineHeight="1.05" maxW="620px">
              Find your next <Text as="span" color="#9bd1ff">world to explore.</Text>
            </Text>
            <Text opacity=".78" mt={3} maxW="520px" fontSize={{ base: "sm", md: "md" }}>
              Search a live catalogue of free-to-play PC and browser games. Filter by genre or platform, save your favourites, and find something worth playing.
            </Text>
            <HStack mt={5} gap={2} fontSize="xs" opacity=".8"><LuSparkles /><Text>Free-to-play catalogue · Genre and platform filters · Personal saves</Text></HStack>
          </Box>
          {genres[1] && (
            <Box
              className="gamebaz-hero-feature"
              role="group"
              aria-label={`Featured genre: ${genres[1].name}`}
              style={{ backgroundImage: `linear-gradient(180deg,rgba(7,13,23,.08),rgba(7,13,23,.82)),url("${genres[1].image_background}")` }}
            >
              <span className="gamebaz-feature-kicker">START SOMEWHERE</span>
              <strong>{genres[1].name}</strong>
              <span className="gamebaz-feature-caption">Explore fast-paced worlds</span>
              <Button size="sm" borderRadius="full" colorPalette="blue" onClick={() => updateQuery({ genre: genres[1] })}>
                Explore {genres[1].name} <LuGamepad2 />
              </Button>
            </Box>
          )}
        </Box>

        <Grid className="gamebaz-layout" templateColumns={{ base: "1fr", lg: "220px minmax(0, 1fr)" }} gap={{ base: 5, lg: 8 }} mt={6}>
          <GridItem hideBelow="lg">
            <Box position="sticky" top="24px">
              <HStack mb={4}><LuGamepad2 /><Text fontWeight="bold">Explore genres</Text></HStack>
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
            <GameHead gameQuery={gameQuery} favoritesOnly={favoritesOnly} savedCount={favoriteIds.length} />
            {hasFilters && <Text fontSize="xs" color="fg.muted" mb={3} aria-live="polite">Active filters: {[gameQuery.searchText && "Search", gameQuery.genre?.name, gameQuery.platform?.name, gameQuery.sortOrder && "Sorted"].filter(Boolean).length} · Press Esc in search to clear it</Text>}
            <HStack gap={2} wrap="wrap" mb={5}>
              <Button size="sm" borderRadius="full" variant={favoritesOnly ? "solid" : "outline"} colorPalette={favoritesOnly ? "pink" : "gray"} onClick={() => setFavoritesOnly((value) => !value)}>♥ Saved ({favoriteIds.length})</Button>
              <PlatformFilter selectedPlatform={gameQuery.platform} onSelectPlatform={(platform) => updateQuery({ platform })} />
              <SortFilter selectedOrder={gameQuery.sortOrder} onSelectSort={(sortOrder) => updateQuery({ sortOrder })} />
              <Button size="sm" variant="outline" onClick={() => setViewMode((mode) => mode === "grid" ? "list" : "grid")}>{viewMode === "grid" ? "☷ List view" : "▦ Grid view"}</Button>
              <select aria-label="Games per page" value={pageSize} onChange={(event) => setPageSize(Number(event.target.value))} className="game-page-size"><option value={12}>12 per page</option><option value={24}>24 per page</option><option value={48}>48 per page</option></select>
              {favoriteIds.length > 0 && <Button size="sm" variant="outline" onClick={() => { const blob = new Blob([JSON.stringify(favoriteIds, null, 2)], { type: "application/json" }); const url = URL.createObjectURL(blob); const link = document.createElement("a"); link.href = url; link.download = "gamebaz-saved-games.json"; link.click(); URL.revokeObjectURL(url); }}>Export saves</Button>}
              {hasFilters && <Button size="sm" variant="ghost" colorPalette="gray" onClick={() => setGameQuery(initialQuery)}><LuX /> Clear filters</Button>}
            </HStack>
            <GameGrid gameQuery={gameQuery} favoriteIds={favoriteIds} favoritesOnly={favoritesOnly} onToggleFavorite={toggleFavorite} viewMode={viewMode} pageSize={pageSize} />
          </GridItem>
        </Grid>
        <Box as="footer" borderTopWidth="1px" borderColor="border.subtle" mt={12} pt={5} display="flex" justifyContent="space-between" flexWrap="wrap" gap={2}>
          <Text fontSize="xs" color="fg.muted">GameBaz · Discover games worth playing</Text>
          <Text fontSize="xs" color="fg.muted">Game data by <a href="https://www.freetogame.com/" target="_blank" rel="noreferrer">FreeToGame</a></Text>
        </Box>
      </Box>
    </Box>
  );
}
