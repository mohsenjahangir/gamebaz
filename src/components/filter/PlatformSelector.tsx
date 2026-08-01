import usePlatform from '@/hooks/usePlatfrom'
import { Button, Menu, Portal } from '@chakra-ui/react'
import { BsChevronBarDown } from 'react-icons/bs'

const PlatformSelector = () => {
  const { data } = usePlatform()
  return (
    <Menu.Root>
      <Menu.Trigger asChild>
        <Button variant="outline" size="sm">
          Platforms <BsChevronBarDown />
        </Button>
      </Menu.Trigger>
      <Portal>
        <Menu.Positioner>
          <Menu.Content>
            {data.map((platform) =>
              <Menu.Item value={platform.slug}>{platform.name}</Menu.Item>
            )}
          </Menu.Content>
        </Menu.Positioner>
      </Portal>
    </Menu.Root>
  )
}

export default PlatformSelector