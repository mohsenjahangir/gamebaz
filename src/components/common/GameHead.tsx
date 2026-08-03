import genres from '@/data/genres'
import type { GameQuery } from '@/types/Game';
import type { Genre } from '@/types/Genre';
import type { Platform } from '@/types/Platform';
import { Heading } from '@chakra-ui/react';
import React from 'react'

interface Props {
    gameQuery: GameQuery

}

const GameHead = ({ gameQuery }: Props) => {
    const head = `${gameQuery.genre?.name || ''} ${gameQuery.platform?.name || ''} Games`
    return (
        <Heading m={2} fontSize={'2xl'}> {head}</Heading>
    )
}

export default GameHead