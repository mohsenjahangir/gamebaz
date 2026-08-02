import useGame from "@/hooks/useGame";
import GameCard from "./GameCard";
import { Box, HStack, Icon, SimpleGrid, Text } from "@chakra-ui/react";
import GameCardContainer from "./GameCardContainer";
import type { GameQuery } from "@/types/Game";
import { GiGamepad } from "react-icons/gi";
import GameCardSkeleton from "./GameCardSkeleton";


interface Props {
    gameQuery: GameQuery
}

const GameGrid = ({ gameQuery }: Props) => {
    const { data, loading, error } = useGame(gameQuery)
    const skeletons = [1, 2, 3, 4, 5, 6, 7, 8, 9]
    if (error) return <Text color='red'>{error}</Text>
    return (

        <SimpleGrid columns={{ sm: 1, md: 2, lg: 4, xl: 5 }} gap={5}>
            {loading ?
                skeletons.map((item) =>
                    <GameCardContainer key={item}>
                        <GameCardSkeleton />
                    </GameCardContainer>
                )
                :
                data.map((item) =>
                    <GameCardContainer key={item.id}>
                        <GameCard game={item} />
                    </GameCardContainer>
                )
            }
        </SimpleGrid>

    )
}
export default GameGrid