import { Grid, GridItem, HStack } from "@chakra-ui/react";
import Navbar from "./components/layout/Navbar";
import GameGrid from "./components/game/GameGrid";
import { useState } from "react";
import type { GameQuery } from "./types/Game";
import PlatformFilter from "./components/filter/PlatformFilter";
import SortFilter from "./components/filter/SortFilter";
import GenreList from "./components/filter/GenreList";
const App = () => {

  const [gameQuery, setGameQuery] = useState<GameQuery>({} as GameQuery)
  return (
    <Grid
      templateAreas={{
        lg: `'nav nav' 'sidebar main'`,
        base: `'nav' 'main'`,
      }}

    >
      <GridItem area="nav">
        <Navbar />
      </GridItem>
      <GridItem hideBelow={"lg"} area="sidebar">
        <GenreList />
      </GridItem>
      <GridItem spaceY={2} area="main" margin={4}>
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
