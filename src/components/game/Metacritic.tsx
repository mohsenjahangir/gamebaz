import { Badge } from "@chakra-ui/react";

export default function Metacritic({ score }: { score: number }) {
  const colorPalette = score >= 75 ? "green" : score >= 50 ? "yellow" : "red";
  return <Badge colorPalette={colorPalette} px={2} py={1} fontSize="xs">{score}</Badge>;
}
