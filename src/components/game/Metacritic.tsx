import { Badge } from "@chakra-ui/react"


interface Props {
    score: number
}
const Metacritic = ({ score }: Props) => {
    const color = score > 70 ? 'green' : score > 60 ? 'yellow' : ''
    return (
        <Badge color={color} padding='4px' fontSize='14px'>{score}</Badge>
    )
}

export default Metacritic