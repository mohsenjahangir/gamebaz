import type { Game } from "@/types/Game";
import getCroppedImageUrl from "@/services/imageUrl";
import { Badge, Card, Heading, HStack, Image, Text } from "@chakra-ui/react";
import IconPlatforms from "./IconPlatform";
import Metacritic from "./Metacritic";
import Rating from "./Rating";

export default function GameCard({ game }: { game: Game }) {
  const platforms = game.parent_platforms?.map((item) => item.platform) ?? [];
  return <Card.Root h="full" overflow="hidden" bg="bg.panel" borderWidth="1px" borderColor="border.subtle" transition="transform .2s, box-shadow .2s" _hover={{ transform: "translateY(-4px)", shadow: "lg" }}>
    <Image src={getCroppedImageUrl(game.background_image ?? "")} alt={`${game.name} artwork`} aspectRatio="16 / 9" objectFit="cover" loading="lazy" />
    <Card.Body gap={3}>
      <HStack justify="space-between" align="center"><IconPlatforms platform={platforms} />{typeof game.metacritic === "number" ? <Metacritic score={game.metacritic} /> : <Badge colorPalette="gray">Unrated</Badge>}</HStack>
      <Heading size="md" lineClamp={2} minH="2.8em">{game.name}</Heading>
      <HStack justify="space-between"><Rating topRate={game.rating_top} /><Text color="fg.muted" fontSize="xs">RAWG rating</Text></HStack>
    </Card.Body>
  </Card.Root>;
}
