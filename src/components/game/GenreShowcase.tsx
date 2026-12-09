import { Box, Button, Heading, HStack, Text } from "@chakra-ui/react";
import type { Genre } from "../../types/Genre";

type Props = {
  genres: Genre[];
  selectedGenre: Genre | null;
  onSelectGenre: (genre: Genre | null) => void;
};

export default function GenreShowcase({ genres, selectedGenre, onSelectGenre }: Props) {
  const featuredGenres = genres.slice(0, 4);
  if (!featuredGenres.length) return null;

  return (
    <section className="genre-showcase" aria-labelledby="genre-showcase-title">
      <div className="genre-showcase-heading">
        <div>
          <span className="genre-showcase-eyebrow">PICK YOUR PLAY STYLE</span>
          <Heading id="genre-showcase-title" size="lg">Find your kind of game.</Heading>
          <Text color="fg.muted" fontSize="sm">A few places to start. Choose one to filter the catalogue.</Text>
        </div>
        <Button size="sm" variant="ghost" colorPalette="blue" onClick={() => onSelectGenre(null)}>View all games ↗</Button>
      </div>
      <div className="genre-showcase-grid">
        {featuredGenres.map((genre, index) => {
          const active = selectedGenre?.id === genre.id;
          return (
            <button
              className={`genre-showcase-card ${active ? "is-active" : ""}`}
              key={genre.id}
              type="button"
              aria-pressed={active}
              onClick={() => onSelectGenre(active ? null : genre)}
              style={{ backgroundImage: `linear-gradient(180deg,rgba(8,14,24,.04) 12%,rgba(8,14,24,.82) 100%),url("${genre.image_background}")`, ["--card-index" as string]: index }}
            >
              <span className="genre-showcase-number">0{index + 1}</span>
              <span className="genre-showcase-card-copy">
                <strong>{genre.name}</strong>
                <small>{active ? "FILTER ACTIVE" : "EXPLORE GAMES ↗"}</small>
              </span>
              <span className="genre-showcase-active-mark" aria-hidden="true">↗</span>
            </button>
          );
        })}
      </div>
      <HStack className="genre-showcase-status" gap={2}>
        <span className="genre-showcase-status-dot" />
        <Text fontSize="xs" color="fg.muted">Showing: <Text as="span" fontWeight="semibold" color="fg">{selectedGenre?.name ?? "All genres"}</Text></Text>
      </HStack>
    </section>
  );
}
