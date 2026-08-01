import useGame from "@/hooks/useGame";
import GameCard from "./GameCard";
import { SimpleGrid } from "@chakra-ui/react";
import GameCardContainer from "./GameCardContainer";
import type { GameQuery } from "@/types/Game";


interface Props {
    gameQuery: GameQuery
}

const GameGrid = ({ gameQuery }: Props) => {
    const{data}=useGame(gameQuery)
    return (
        <SimpleGrid columns={{ sm: 1, md: 2, lg: 4, xl: 5 }}>
            {data.map((data) =>
                <GameCardContainer key={data.id}>
                    <GameCard game={data} />
                </GameCardContainer>
            )}
        </SimpleGrid>
    )
}
export default GameGrid