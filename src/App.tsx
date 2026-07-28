import { Grid, GridItem, Show } from "@chakra-ui/react"



const App = () => {
  return (
    <Grid templateAreas={{
      lg: `'nav nav' 'sidebar main'`,
      base: `'nav' 'main'`
    }}
    >
      <GridItem area='nav' backgroundColor={'red.300'}>nav</GridItem>
      <GridItem hideBelow={'lg'} area='sidebar' backgroundColor={'green.300'}>sidebar</GridItem>
      <GridItem area='main' backgroundColor={'blue.300'}>main</GridItem>
    </Grid>
  )
}

export default App