import { HStack, Image, RatingGroup, type ImageProps } from '@chakra-ui/react'
import meh from '@/assets/images/meh.png'
import bullEye from '@/assets/images/bullsEye.png'
import thumbsUp from '@/assets/images/thumbsUp.png'
interface Props {
    topRate: number
}
const Rating = ({ topRate }: Props) => {
    const color = topRate > 4 ? 'orange' : topRate > 3 ? 'yellow' : 'red'
    const EmojiMap:{[key:number]:ImageProps}={
        3:{src:meh,alt:'meh'},
        4:{src:bullEye,alt:'bullEye'},
        5:{src:thumbsUp,alt:'thumbsUp'}
    }
    return (
        <HStack margin-bottom: auto>
            <RatingGroup.Root colorPalette={color} readOnly count={5} defaultValue={topRate} size="sm">
                <RatingGroup.HiddenInput />
                <RatingGroup.Control />
            </RatingGroup.Root>
            <Image boxSize='33px' {...EmojiMap[topRate]}/>
        </HStack>
    )
}

export default Rating