import { Box } from "@chakra-ui/react"
import { Children, type ReactNode } from "react"

interface Props {
    children: ReactNode
}
const GameCardContainer = ({ children }: Props) => {
    return (
        <Box overflow='hidden' borderRadius={10} padding={2}>{children}</Box>)
}

export default GameCardContainer