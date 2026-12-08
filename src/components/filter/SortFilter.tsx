import { Button, Menu, Portal } from "@chakra-ui/react";
import { GrSort } from "react-icons/gr";

interface Props { onSelectSort: (sortOrder: string) => void; selectedOrder: string; }
const sortOrders = [
  { value: "", label: "Featured" },
  { value: "name", label: "Name A–Z" },
  { value: "-released", label: "Newest releases" },
  { value: "publisher", label: "Publisher A–Z" },
  { value: "genre", label: "Genre A–Z" },
  { value: "platform", label: "Platform A–Z" },
];
export default function SortFilter({ selectedOrder, onSelectSort }: Props) {
  const currentOrder = sortOrders.find((item) => item.value === selectedOrder);
  return <Menu.Root>
    <Menu.Trigger asChild><Button variant="outline" size="sm"><GrSort /> Sort: {currentOrder?.label || "Featured"}</Button></Menu.Trigger>
    <Portal><Menu.Positioner><Menu.Content>
      {sortOrders.map((order) => <Menu.Item key={order.value || "featured"} value={order.value || "featured"} onClick={() => onSelectSort(order.value)}>{order.label}</Menu.Item>)}
    </Menu.Content></Menu.Positioner></Portal>
  </Menu.Root>;
}
