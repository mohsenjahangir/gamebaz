import type { Game } from '@/hooks/useGame'
import getCroppedImageUrl from '@/services/imageUrl'
import { Card, CardBody, Heading, HStack, Image } from '@chakra-ui/react'
import IconPlatforms from './IconPlatform'
import Metacritic from './Metacritic'
import Rating from './Rating'

interface Props {
    game: Game
}

const GameCard = ({ game }: Props) => {
    return (
        <Card.Root h={'full'}>
            <Image src={getCroppedImageUrl(game.background_image)} />
            <CardBody>
                <HStack justifyContent='space-between' marginBottom={4}>
                    <IconPlatforms platform={game.parent_platforms.map(p => p.platform)} />
                    <Metacritic score={game.metacritic} />
                </HStack>
                <Heading fontSize='2xl'>{game.name}</Heading>
                <Rating topRate={game.rating_top} />
            </CardBody>
        </Card.Root>
    )
}

export default GameCard