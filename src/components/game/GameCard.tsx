import { lazy, Suspense, useCallback, useState } from "react";
import type { Game } from "@/types/Game";
import { Badge, Box, Button, Card, Heading, HStack, Image, Text, VStack } from "@chakra-ui/react";
import { LuArrowUpRight, LuHeart, LuInfo, LuShare2, LuListPlus } from "react-icons/lu";

// The dialog (and its data fetching) is only needed once a user opens it.
const GameDetailsDialog = lazy(() => import("./GameDetailsDialog"));

export default function GameCard({ game, isFavorite, onToggleFavorite, isQueued, onToggleQueue }: { game: Game; isFavorite: boolean; onToggleFavorite: (id: number) => void; isQueued: boolean; onToggleQueue: (id: number) => void }) {
  const [detailsOpen, setDetailsOpen] = useState(false);
  const closeDetails = useCallback(() => setDetailsOpen(false), []);
  return <>
    <Card.Root className="game-card" h="full" overflow="hidden" bg="bg.panel" borderWidth="1px" borderColor="border.subtle">
      <Box className="game-artwork" position="relative" overflow="hidden">
        <Image src={game.background_image} alt={game.name + " game artwork"} aspectRatio="16 / 9" objectFit="cover" loading="lazy" width="100%"/>
        <Box className="artwork-overlay" position="absolute" inset={0}/>
        <Badge className="artwork-genre" position="absolute" left={3} top={3} colorPalette="blue" variant="solid" borderRadius="full" px={3} py={1}>{game.genre || "Free to play"}</Badge>
      </Box>
      <Card.Body gap={3} p={4}>
        <HStack justify="space-between" align="start" gap={2}>
          <Heading size="md" lineClamp={2} minH="2.8em" letterSpacing="tight">{game.name}</Heading>
          <VStack gap={1} align="end" flexShrink={0}>
            <Button size="xs" variant="ghost" colorPalette={isFavorite ? "pink" : "gray"} onClick={() => onToggleFavorite(game.id)} aria-label={isFavorite ? `Remove ${game.name} from saved games` : `Save ${game.name}`}>
              <LuHeart fill={isFavorite ? "currentColor" : "none"} />{isFavorite ? "Saved" : "Save"}
            </Button>
            <Badge colorPalette="gray" variant="outline" fontSize="2xs">{game.platform}</Badge>
            <Button size="xs" variant={isQueued ? "subtle" : "ghost"} colorPalette="blue" onClick={() => onToggleQueue(game.id)} aria-label={isQueued ? `Remove ${game.name} from play queue` : `Add ${game.name} to play queue`}><LuListPlus />{isQueued ? "Queued" : "Queue"}</Button>
          </VStack>
        </HStack>
        <Text className="game-description" color="fg.muted" fontSize="sm" lineClamp={2}>{game.short_description}</Text>
        <Box mt="auto" pt={3} borderTopWidth="1px" borderColor="border.subtle">
          <HStack justify="space-between" align="center" gap={2}>
            <VStack align="start" gap={1} minW={0}>
              <Text color="fg.muted" fontSize="2xs" letterSpacing="wider">PUBLISHER</Text>
              <Text fontSize="xs" fontWeight="semibold" lineClamp={1}>{game.publisher || "Independent studio"}</Text>
            </VStack>
            <HStack gap={1}>
              <Button size="xs" variant="outline" onClick={() => setDetailsOpen(true)}><LuInfo /> Details</Button>
              <Button size="xs" variant="ghost" onClick={async () => { const url = game.game_url; try { if (navigator.share) await navigator.share({ title: game.name, url }); else { await navigator.clipboard.writeText(url); window.alert("Game link copied."); } } catch { /* User cancelled sharing. */ } }} aria-label={"Share " + game.name}><LuShare2 /></Button>
              <a className="game-play-link" href={game.game_url} target="_blank" rel="noreferrer" aria-label={"Open " + game.name + " game page"}>Explore <LuArrowUpRight/></a>
            </HStack>
          </HStack>
        </Box>
      </Card.Body>
    </Card.Root>

    {detailsOpen && <Suspense fallback={null}><GameDetailsDialog game={game} isFavorite={isFavorite} isQueued={isQueued} onToggleFavorite={onToggleFavorite} onToggleQueue={onToggleQueue} onClose={closeDetails} /></Suspense>}
  </>;
}
