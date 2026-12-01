import { Heading, HStack, Text } from "@chakra-ui/react";
import type { GameQuery } from "@/types/Game";

export default function GameHead({ gameQuery }: { gameQuery: GameQuery }) {
  const title = gameQuery.searchText.trim()
    ? `Results for “${gameQuery.searchText.trim()}”`
    : [gameQuery.genre?.name, gameQuery.platform?.name, "Games"].filter(Boolean).join(" ");
  return <HStack justify="space-between" align="end" wrap="wrap" mb={4}><div><Text color="fg.muted" fontSize="xs" textTransform="uppercase" letterSpacing="widest">Discover your next favourite</Text><Heading size={{ base: "xl", md: "2xl" }} mt={1}>{title}</Heading></div>{(gameQuery.genre || gameQuery.platform || gameQuery.searchText) && <Text color="fg.muted" fontSize="xs">Filtered collection</Text>}</HStack>;
}
