import { HStack, Switch } from "@chakra-ui/react";
import { useColorMode } from "../ui/color-mode";

export default function ColorModeSwitch() {
  const { colorMode, toggleColorMode } = useColorMode();
  return <HStack px={2}>
    <Switch.Root colorPalette="blue" checked={colorMode === "dark"} onCheckedChange={toggleColorMode}>
      <Switch.HiddenInput />
      <Switch.Control />
      <Switch.Label fontSize="sm" whiteSpace="nowrap">{colorMode === "dark" ? "Dark mode" : "Light mode"}</Switch.Label>
    </Switch.Root>
  </HStack>;
}
