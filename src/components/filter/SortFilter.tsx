import { Button, Menu, Portal } from '@chakra-ui/react'
import { GrSort } from "react-icons/gr";

interface Props {
    onSelectSort: (sortOrder: string) => void;
    selectedOrder: string;
}
const SortFilter = ({ selectedOrder, onSelectSort }: Props) => {
    const sortOrders = [
        { value: '', label: 'Relevance' },
        { value: '-added', label: 'Date added' },
        { value: 'name', label: 'Name' },
        { value: '-released', label: 'Release date' },
        { value: '-metacritic', label: 'Popularity' },
        { value: '-rating', label: 'Average rating' }
    ]
    const currentOrder = sortOrders.find((value) => value.value === selectedOrder)
    return (
        <Menu.Root>
            <Menu.Trigger asChild>
                <Button variant="outline" size="sm">
                    <GrSort />Sort by : {currentOrder?.label || " Relevance"}
                </Button>
            </Menu.Trigger>
            <Portal>
                <Menu.Positioner>
                    <Menu.Content>
                        {sortOrders.map((order) =>
                            <Menu.Item key={order.label} value={order.value} onClick={() => onSelectSort(order.value)}>{order.label}</Menu.Item>
                        )}
                    </Menu.Content>
                </Menu.Positioner>
            </Portal>
        </Menu.Root >
    )
}

export default SortFilter