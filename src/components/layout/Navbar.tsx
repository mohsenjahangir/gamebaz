import { Box, Heading, HStack, Image, Text } from '@chakra-ui/react'
import logo from '@/assets/images/logo.png'
import ColorModeSwitch from '../common/ColorModeSwitch'
import SearchInput from '../common/SearchInput'
const Navbar = () => {
    return (
        <HStack justifyContent={'space-between'}>
            <HStack>
                <Image bg="white"
                    borderRadius="md"
                    p={1} src={logo} boxSize={45} />
                <Heading fontSize="3xl">Game<Text as="span" color="blue.500">
                    Baz
                </Text>
                </Heading>
            </HStack>
            <Box flex="1" mx={6}>
                <SearchInput />
            </Box>
            <ColorModeSwitch />
        </HStack>
    )
}

export default Navbar