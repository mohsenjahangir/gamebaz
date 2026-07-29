import { Grid, GridItem } from "@chakra-ui/react";
import Navbar from "./components/layout/Navbar";
import GameGrid from "./components/game/GameGrid";

const App = () => {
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
      <GridItem area="main" backgroundColor={"blue.300"}>
        <GameGrid />
      </GridItem>
    </Grid>
  );
};

export default App;
