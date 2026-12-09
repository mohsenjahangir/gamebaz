import { Box, Button, Heading, HStack, Text } from "@chakra-ui/react";
import type { Genre } from "../../types/Genre";

type Props = {
  genres: Genre[];
  selectedGenre: Genre | null;
  onSelectGenre: (genre: Genre | null) => void;
};

export default function GenreWorldExplorer({ genres, selectedGenre, onSelectGenre }: Props) {
  const worlds = genres.slice(0, 9);
  return (
    <Box className="world-explorer" aria-labelledby="world-explorer-title">
      <Box className="world-explorer-copy">
        <Text className="world-explorer-kicker">INTERACTIVE GENRE MAP / 01</Text>
        <Heading id="world-explorer-title" className="world-explorer-title">Choose your next world.</Heading>
        <Text className="world-explorer-description">Move through the genre orbit. Each world takes you straight to its live catalogue.</Text>
        <HStack className="world-explorer-current" gap={3}>
          <span className="world-explorer-current-dot" />
          <Box>
            <Text className="world-explorer-current-label">CURRENT DESTINATION</Text>
            <Text className="world-explorer-current-name">{selectedGenre?.name ?? "All game worlds"}</Text>
          </Box>
        </HStack>
        <Button className="world-explorer-reset" size="sm" variant="outline" onClick={() => onSelectGenre(null)}>Explore all games ↗</Button>
      </Box>
      <Box className="world-orbit-stage" role="group" aria-label="Interactive game genre selector">
        <div className="world-orbit-halo world-orbit-halo--outer" />
        <div className="world-orbit-halo world-orbit-halo--inner" />
        <div className="world-orbit-core">
          <span className="world-orbit-core-icon">⌘</span>
          <strong>GAME<br/>BAZ</strong>
          <small>DISCOVERY<br/>SYSTEM</small>
        </div>
        {worlds.map((genre, index) => {
          const angle = (index / Math.max(worlds.length, 1)) * Math.PI * 2 - Math.PI / 2;
          const x = 50 + Math.cos(angle) * 39;
          const y = 50 + Math.sin(angle) * 39;
          const active = selectedGenre?.id === genre.id;
          return (
            <button
              key={genre.id}
              type="button"
              className={`world-orbit-node ${active ? "is-active" : ""}`}
              style={{ left: `${x}%`, top: `${y}%`, backgroundImage: `linear-gradient(145deg,rgba(8,15,28,.22),rgba(8,15,28,.88)),url("${genre.image_background}")` }}
              aria-pressed={active}
              aria-label={`Explore ${genre.name} games`}
              onClick={() => onSelectGenre(active ? null : genre)}
            >
              <span className="world-orbit-node-index">{String(index + 1).padStart(2, "0")}</span>
              <strong>{genre.name}</strong>
              <span className="world-orbit-node-action">{active ? "SELECTED" : "ENTER WORLD ↗"}</span>
            </button>
          );
        })}
      </Box>
    </Box>
  );
}
