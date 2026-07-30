import type { Platform } from "@/hooks/useGame"
import { Box, HStack, Icon } from "@chakra-ui/react"
import type { IconType } from "react-icons"
import { BsGlobe, BsNintendoSwitch } from "react-icons/bs"
import { FaAndroid, FaApple, FaLinux, FaPlaystation, FaWindows, FaXbox } from "react-icons/fa"
import { MdPhoneIphone } from "react-icons/md"

interface Props {
    platform: Platform[]
}

const iconMap: { [key: string]: IconType } = {
    pc: FaWindows,
    playstation: FaPlaystation,
    xbox: FaXbox,
    apple: FaApple,
    nintendo: BsNintendoSwitch,
    linux: FaLinux,
    android: FaAndroid,
    ios: MdPhoneIphone,
    web: BsGlobe
}

const IconPlatforms = ({ platform }: Props) => {
    return (
        <HStack  marginY={2}>
            {platform.map((p) => {
                const IconComponent = iconMap[p.slug.toLowerCase()]
                if (!IconComponent) return null;
                return (
                    <Icon color='gray.500' boxSize={5} key={p.id} as={IconComponent} />
                )
            })}
        </HStack>
    )
}

export default IconPlatforms