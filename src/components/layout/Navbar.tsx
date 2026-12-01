import { Box, Heading, HStack, Image, Text } from "@chakra-ui/react";
import logo from "@/assets/images/logo.png";
import ColorModeSwitch from "../common/ColorModeSwitch";
import SearchInput from "../filter/SearchInput";

export default function Navbar({ onSearch }: { onSearch: (searchText: string) => void }) {
  return <HStack as="header" justify="space-between" gap={{ base: 3, md: 6 }} wrap="wrap">
    <HStack flexShrink={0} gap={2}><Image bg="white" borderRadius="lg" p={1} src={logo} boxSize={10} alt="GameBaz logo"/><Box><Heading fontSize="2xl" letterSpacing="tight">Game<Text as="span" color="blue.500">Baz</Text></Heading><Text color="fg.muted" fontSize="2xs" letterSpacing="widest">YOUR NEXT GAME STARTS HERE</Text></Box></HStack>
    <Box flex="1" minW={{ base: "100%", md: "260px" }} maxW={{ md: "520px" }} order={{ base: 3, md: 2 }}><SearchInput onSearch={onSearch}/></Box>
    <Box order={{ base: 2, md: 3 }}><ColorModeSwitch/></Box>
  </HStack>;
}
