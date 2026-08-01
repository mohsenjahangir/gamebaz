import useGame from "@/hooks/useGame";
import GameCard from "./GameCard";
import { Box, HStack, Icon, SimpleGrid, Text } from "@chakra-ui/react";
import GameCardContainer from "./GameCardContainer";
import type { GameQuery } from "@/types/Game";
import { GiGamepad } from "react-icons/gi";


interface Props {
    gameQuery: GameQuery
}

const GameGrid = ({ gameQuery }: Props) => {
    const { data } = useGame(gameQuery)
    return (
        <>
            <Box >
                <HStack align="center">
                    <Text fontWeight="bold" fontSize="3xl">
                        Discover Games
                    </Text>
                    <Icon as={GiGamepad} marginTop={2} boxSize={8} />
                </HStack>
                <Text fontWeight={'medium'}>
                    Find your new adventure
                </Text>
            </Box>
            <SimpleGrid columns={{ sm: 1, md: 2, lg: 4, xl: 5 }} gap={5}>
                {data.map((data) =>
                    <GameCardContainer key={data.id}>
                        <GameCard game={data} />
                    </GameCardContainer>
                )}
            </SimpleGrid>
        </>
    )
}
export default GameGrid