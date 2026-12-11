import { useState } from "react";
import type { Game } from "@/types/Game";
import { Badge, Box, Button, Card, Heading, HStack, Image, Text, VStack } from "@chakra-ui/react";
import { LuArrowUpRight, LuCalendarDays, LuHeart, LuInfo, LuMonitorPlay, LuX, LuShare2, LuListPlus } from "react-icons/lu";

export default function GameCard({ game, isFavorite, onToggleFavorite, isQueued, onToggleQueue }: { game: Game; isFavorite: boolean; onToggleFavorite: (id: number) => void; isQueued: boolean; onToggleQueue: (id: number) => void }) {
  const [detailsOpen, setDetailsOpen] = useState(false);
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

    {detailsOpen && <Box className="game-details-backdrop" position="fixed" inset={0} zIndex={1600} bg="blackAlpha.750" display="grid" placeItems="center" p={4}
      onMouseDown={(event) => { if (event.target === event.currentTarget) setDetailsOpen(false); }}>
      <Box className="game-details-dialog" role="dialog" aria-modal="true" aria-labelledby={`game-title-${game.id}`} bg="bg.panel" color="fg" borderRadius="2xl" overflow="hidden" w="full" maxW="680px" maxH="90vh" overflowY="auto" boxShadow="2xl">
        <Box position="relative">
          <Image src={game.background_image} alt={game.name + " artwork"} w="100%" maxH="300px" objectFit="cover"/>
          <Button position="absolute" top={3} right={3} size="sm" variant="solid" colorPalette="gray" onClick={() => setDetailsOpen(false)} aria-label="Close game details"><LuX /></Button>
        </Box>
        <Box p={{ base: 5, md: 7 }}>
          <HStack justify="space-between" align="start" gap={3} wrap="wrap">
            <Box><Badge colorPalette="blue" mb={2}>{game.genre || "Free to play"}</Badge><Heading id={`game-title-${game.id}`} size="xl">{game.name}</Heading></Box>
            <HStack><Button size="sm" variant={isFavorite ? "solid" : "outline"} colorPalette="pink" onClick={() => onToggleFavorite(game.id)}><LuHeart fill={isFavorite ? "currentColor" : "none"}/>{isFavorite ? "Saved" : "Save game"}</Button><Button size="sm" variant={isQueued ? "solid" : "outline"} colorPalette="blue" onClick={() => onToggleQueue(game.id)}><LuListPlus />{isQueued ? "In queue" : "Add to queue"}</Button></HStack>
          </HStack>
          <Text mt={4} color="fg.muted" lineHeight="1.8">{game.short_description || "No description is available for this game yet."}</Text>
          <SimpleGameFacts game={game} />
          <HStack mt={6} justify="end" wrap="wrap">
            <Button variant="outline" onClick={() => setDetailsOpen(false)}>Close</Button>
            <a className="game-play-link" href={game.game_url} target="_blank" rel="noreferrer">Open game page <LuArrowUpRight /></a>
          </HStack>
        </Box>
      </Box>
    </Box>}
  </>;
}

function SimpleGameFacts({ game }: { game: Game }) {
  const facts = [
    { label: "Platform", value: game.platform, icon: <LuMonitorPlay /> },
    { label: "Developer", value: game.developer, icon: <LuInfo /> },
    { label: "Publisher", value: game.publisher, icon: <LuInfo /> },
    { label: "Release date", value: game.release_date, icon: <LuCalendarDays /> },
  ].filter((fact) => fact.value);
  return <Box mt={5} display="grid" gridTemplateColumns={{ base: "1fr", sm: "1fr 1fr" }} gap={3}>
    {facts.map((fact) => <Box key={fact.label} p={3} bg="bg.subtle" borderRadius="lg">
      <HStack color="fg.muted" fontSize="xs" gap={2}>{fact.icon}<Text>{fact.label}</Text></HStack>
      <Text mt={1} fontWeight="semibold" fontSize="sm">{fact.value}</Text>
    </Box>)}
  </Box>;
}
