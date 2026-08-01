import { Grid, GridItem, HStack } from "@chakra-ui/react";
import Navbar from "./components/layout/Navbar";
import GameGrid from "./components/game/GameGrid";
import { useState } from "react";
import type { GameQuery } from "./types/Game";
import PlatformFilter from "./components/filter/PlatformFilter";
import SortFilter from "./components/filter/SortFilter";
const App = () => {

  const [gameQuery, setGameQuery] = useState<GameQuery>({} as GameQuery)
  return (
    <Grid
      templateAreas={{
        lg: `'nav nav' 'sidebar main'`,
        base: `'nav' 'main'`,
      }}
      padding={4}
    >
      <GridItem area="nav">
        <Navbar />
      </GridItem>
      <GridItem hideBelow={"lg"} area="sidebar" backgroundColor={"green.300"}>
        sidebar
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
