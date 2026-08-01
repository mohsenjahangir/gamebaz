import { Grid, GridItem } from "@chakra-ui/react";
import Navbar from "./components/layout/Navbar";
import GameGrid from "./components/game/GameGrid";
import PlatformSelector from "./components/filter/PlatformSelector";
import { useState } from "react";
import type { GameQuery } from "./types/Game";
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
        <PlatformSelector selectedPlatform={gameQuery.platform} onSelectPlatform={(platform)=>setGameQuery({...gameQuery,platform})} />
        <GameGrid gameQuery={gameQuery} />
      </GridItem>
    </Grid>
  );
};

export default App;
