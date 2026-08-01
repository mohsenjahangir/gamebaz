import usePlatform from '@/hooks/usePlatform';
import type { Platform } from '@/types/Platform'
import { Button, Menu, Portal } from '@chakra-ui/react'
import { BsChevronBarDown } from 'react-icons/bs'


interface Props {
  onSelectPlatform: (platform: Platform) => void;
  selectedPlatform: Platform | null
}

const PlatformFilter = ({ onSelectPlatform, selectedPlatform }: Props) => {
  const { data } = usePlatform()
  return (
    <Menu.Root>
      <Menu.Trigger asChild>
        <Button variant="outline" size="sm">
          {selectedPlatform?.name || 'Platforms'} <BsChevronBarDown />
        </Button>
      </Menu.Trigger>
      <Portal>
        <Menu.Positioner>
          <Menu.Content>
            {data.map((platform) =>
              <Menu.Item key={platform.id} value={platform.slug} onClick={() => onSelectPlatform(platform)}>{platform.name}</Menu.Item>
            )}
          </Menu.Content>
        </Menu.Positioner>
      </Portal>
    </Menu.Root>
  )
}

export default PlatformFilter