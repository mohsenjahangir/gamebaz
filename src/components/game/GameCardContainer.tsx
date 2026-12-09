import { Box } from "@chakra-ui/react";
import { type ReactNode } from "react";

interface Props { children: ReactNode }

const GameCardContainer = ({ children }: Props) => (
  <Box className="game-card-container" borderRadius="xl" minW={0}>
    {children}
  </Box>
);

export default GameCardContainer;
