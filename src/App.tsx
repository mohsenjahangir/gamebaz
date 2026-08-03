import { Grid, GridItem, HStack } from "@chakra-ui/react";
import Navbar from "./components/layout/Navbar";
import GameGrid from "./components/game/GameGrid";
import { useState } from "react";
import type { GameQuery } from "./types/Game";
import PlatformFilter from "./components/filter/PlatformFilter";
import SortFilter from "./components/filter/SortFilter";
import GenreList from "./components/filter/GenreList";
import GameHead from "./components/common/GameHead";
const App = () => {

  const [gameQuery, setGameQuery] = useState<GameQuery>({} as GameQuery)
  return (
    <Grid
      templateAreas={{
        lg: `'nav nav' 'sidebar main'`,
        base: `'nav' 'main'`,
      }}
      spaceY={4}
      margin={4}
    >
      <GridItem area="nav">
        <Navbar onSearch={(searchText) => setGameQuery({ ...gameQuery, searchText })} />
      </GridItem>
      <GridItem hideBelow={"lg"} area="sidebar">
        <GenreList selectedGenre={gameQuery.genre} onSelectGenre={(genre) => setGameQuery({ ...gameQuery, genre })} />
      </GridItem>
      <GridItem area="main">
        <GameHead gameQuery={gameQuery} />
        <HStack>
          <PlatformFilter selectedPlatform={gameQuery.platform} onSelectPlatform={(platform) => setGameQuery({ ...gameQuery, platform })} />
          <SortFilter selectedOrder={gameQuery.sortOrder} onSelectSort={(sortOrder) => setGameQuery({ ...gameQuery, sortOrder })} />
        </HStack>
        <GameGrid gameQuery={gameQuery} />
      </GridItem>
    </Grid>
  );
};

export default App;
