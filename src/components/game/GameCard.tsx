import type { Game } from "@/types/Game";
import { Badge, Card, Heading, HStack, Image, Text, VStack } from "@chakra-ui/react";
import { LuExternalLink } from "react-icons/lu";

export default function GameCard({ game }: { game: Game }) {
  return (
    <Card.Root h="full" overflow="hidden" bg="bg.panel" borderWidth="1px" borderColor="border.subtle"
      transition="transform .2s, box-shadow .2s" _hover={{ transform: "translateY(-4px)", shadow: "lg" }}>
      <Image src={game.background_image} alt={`${game.name} game artwork`} aspectRatio="16 / 9" objectFit="cover"
        loading="lazy" fallbackSrc="/icons.svg" />
      <Card.Body gap={3}>
        <HStack justify="space-between" align="center" wrap="wrap">
          <Badge colorPalette="blue" variant="subtle">{game.genre || "Free to play"}</Badge>
          <Text color="fg.muted" fontSize="xs">{game.platform}</Text>
        </HStack>
        <Heading size="md" lineClamp={2} minH="2.8em">{game.name}</Heading>
        <Text color="fg.muted" fontSize="sm" lineClamp={2}>{game.short_description}</Text>
        <HStack justify="space-between" mt="auto" pt={2}>
          <VStack align="start" gap={0}>
            <Text color="fg.muted" fontSize="2xs">PUBLISHED BY</Text>
            <Text fontSize="xs" fontWeight="semibold" lineClamp={1}>{game.publisher || "Independent"}</Text>
          </VStack>
          <a href={game.game_url} target="_blank" rel="noreferrer" aria-label={`View ${game.name}`}
            style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 12, fontWeight: 600 }}>
            Play <LuExternalLink />
          </a>
        </HStack>
      </Card.Body>
    </Card.Root>
  );
}
