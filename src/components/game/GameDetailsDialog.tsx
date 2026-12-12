import { useCallback, useRef, useState } from "react";
import { Badge, Box, Button, Heading, HStack, Image, Skeleton, Text } from "@chakra-ui/react";
import { LuArrowUpRight, LuHeart, LuListPlus, LuRefreshCw, LuX } from "react-icons/lu";
import type { Game } from "@/types/Game";
import useGameDetails from "@/hooks/useGameDetails";
import { useModalBehavior } from "@/hooks/useModalBehavior";

type Props = {
  game: Game;
  isFavorite: boolean;
  isQueued: boolean;
  onToggleFavorite: (id: number) => void;
  onToggleQueue: (id: number) => void;
  onClose: () => void;
};

function Fact({ label, value }: { label: string; value: string | null | undefined }) {
  if (!value) return null;
  return (
    <Box p={3} bg="bg.subtle" borderRadius="lg">
      <Text color="fg.muted" fontSize="xs">
        {label}
      </Text>
      <Text mt={1} fontWeight="semibold" fontSize="sm">
        {value}
      </Text>
    </Box>
  );
}

export default function GameDetailsDialog({ game, isFavorite, isQueued, onToggleFavorite, onToggleQueue, onClose }: Props) {
  const [attempt, setAttempt] = useState(0);
  const [shot, setShot] = useState<string | null>(null);
  const state = useGameDetails(game.id, attempt);
  const dialogRef = useRef<HTMLDivElement>(null);
  const close = useCallback(() => onClose(), [onClose]);
  useModalBehavior(dialogRef, true, close);

  const details = state.status === "success" ? state.details : null;
  const heroImage = shot ?? game.background_image;
  const titleId = `game-title-${game.id}`;

  return (
    <Box
      className="game-details-backdrop"
      position="fixed"
      inset={0}
      zIndex={1600}
      bg="blackAlpha.750"
      display="grid"
      placeItems="center"
      p={4}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <Box
        ref={dialogRef}
        tabIndex={-1}
        className="game-details-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        bg="bg.panel"
        color="fg"
        borderRadius="2xl"
        overflow="hidden"
        w="full"
        maxW="760px"
        maxH="90vh"
        overflowY="auto"
        boxShadow="2xl"
      >
        <Box position="relative">
          <Image src={heroImage} alt={`${game.name} artwork`} w="100%" aspectRatio="16 / 9" maxH="340px" objectFit="cover" />
          <Button position="absolute" top={3} right={3} size="sm" colorPalette="gray" onClick={close} aria-label="Close game details">
            <LuX />
          </Button>
        </Box>

        <Box p={{ base: 5, md: 7 }}>
          <HStack justify="space-between" align="start" gap={3} wrap="wrap">
            <Box>
              <HStack gap={2} mb={2}>
                <Badge colorPalette="blue">{game.genre || "Free to play"}</Badge>
                {details?.status && <Badge variant="outline">{details.status}</Badge>}
              </HStack>
              <Heading id={titleId} size="xl">
                {game.name}
              </Heading>
            </Box>
            <HStack>
              <Button size="sm" variant={isFavorite ? "solid" : "outline"} colorPalette="pink" aria-pressed={isFavorite} onClick={() => onToggleFavorite(game.id)}>
                <LuHeart fill={isFavorite ? "currentColor" : "none"} />
                {isFavorite ? "Saved" : "Save game"}
              </Button>
              <Button size="sm" variant={isQueued ? "solid" : "outline"} colorPalette="blue" aria-pressed={isQueued} onClick={() => onToggleQueue(game.id)}>
                <LuListPlus />
                {isQueued ? "In queue" : "Add to queue"}
              </Button>
            </HStack>
          </HStack>

          <Text mt={4} color="fg.muted" lineHeight="1.8" whiteSpace="pre-line">
            {details?.description ?? game.short_description ?? "No description is available for this game yet."}
          </Text>

          <Box mt={5} display="grid" gridTemplateColumns={{ base: "1fr", sm: "1fr 1fr" }} gap={3}>
            <Fact label="Platform" value={game.platform} />
            <Fact label="Developer" value={game.developer} />
            <Fact label="Publisher" value={game.publisher} />
            <Fact label="Release date" value={game.release_date} />
          </Box>

          <Box mt={7} aria-live="polite">
            {state.status === "loading" && (
              <Box aria-busy="true">
                <Skeleton h="16px" w="40%" mb={3} />
                <HStack gap={2}>
                  {[0, 1, 2].map((key) => (
                    <Skeleton key={key} h="72px" flex="1" borderRadius="md" />
                  ))}
                </HStack>
              </Box>
            )}
            {state.status === "error" && (
              <HStack p={3} borderRadius="lg" bg="bg.subtle" justify="space-between" wrap="wrap" role="alert">
                <Text fontSize="sm" color="fg.muted">
                  {state.message} Extra details (screenshots, system requirements) could not be loaded.
                </Text>
                <Button size="xs" variant="outline" onClick={() => setAttempt((n) => n + 1)}>
                  <LuRefreshCw /> Retry
                </Button>
              </HStack>
            )}
            {details && details.screenshots.length > 0 && (
              <Box>
                <Heading size="sm" mb={3}>
                  Screenshots
                </Heading>
                <Box display="grid" gridTemplateColumns={{ base: "repeat(2, 1fr)", sm: "repeat(3, 1fr)" }} gap={2}>
                  {details.screenshots.map((screenshot, index) => (
                    <Button key={screenshot.id} p={0} h="auto" variant="plain" aria-label={`Show screenshot ${index + 1}`} aria-pressed={shot === screenshot.image} onClick={() => setShot(screenshot.image)}>
                      <Image src={screenshot.image} alt="" loading="lazy" aspectRatio="16 / 9" objectFit="cover" borderRadius="md" w="100%" />
                    </Button>
                  ))}
                </Box>
              </Box>
            )}
            {details && details.requirements.length > 0 && (
              <Box mt={6}>
                <Heading size="sm" mb={3}>
                  Minimum system requirements
                </Heading>
                <Box as="dl" display="grid" gridTemplateColumns="auto 1fr" columnGap={4} rowGap={2} fontSize="sm">
                  {details.requirements.map((item) => (
                    <Box key={item.label} display="contents">
                      <Text as="dt" color="fg.muted">
                        {item.label}
                      </Text>
                      <Text as="dd">{item.value}</Text>
                    </Box>
                  ))}
                </Box>
              </Box>
            )}
          </Box>

          <HStack mt={7} justify="end" wrap="wrap">
            <Button variant="outline" onClick={close}>
              Close
            </Button>
            <a className="game-play-link" href={game.game_url} target="_blank" rel="noreferrer">
              Open game page <LuArrowUpRight />
            </a>
          </HStack>
        </Box>
      </Box>
    </Box>
  );
}
