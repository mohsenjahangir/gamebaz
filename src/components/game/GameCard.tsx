import type { Game } from '@/hooks/useGame'
import getCroppedImageUrl from '@/services/imageUrl'
import { Card, CardBody, Heading, HStack, Image } from '@chakra-ui/react'
import IconPlatforms from './IconPlatform'

interface Props {
    game: Game
}

const GameCard = ({ game }: Props) => {
    return (
        <Card.Root h={'full'}>
            <Image src={getCroppedImageUrl(game.background_image)} />
            <CardBody>
                <HStack>
                    <IconPlatforms platform={game.parent_platforms.map(p=>p.platform)} />
                </HStack>
                <Heading fontSize='2xl'>{game.name}</Heading>
            </CardBody>
        </Card.Root>
    )
}

export default GameCard