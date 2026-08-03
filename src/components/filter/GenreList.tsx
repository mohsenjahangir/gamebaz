import useGenre from '@/hooks/useGenres'
import getCroppedImageUrl from '@/services/imageUrl'
import type { Genre } from '@/types/Genre'
import { Button, Heading, HStack, Image, List, Stack } from '@chakra-ui/react'


interface Props {
    onSelectGenre: (genre: Genre | null) => void
    selectedGenre: Genre | null
}
const GenreList = ({ selectedGenre, onSelectGenre }: Props) => {
    const { data } = useGenre()
    return (
        <>
            <Heading fontSize='2xl' mb={3}>Genres</Heading>
            <List.Root>
                {data.map((genre) =>
                    <Stack key={genre.id} paddingY={1}>
                        <HStack>
                            <Image borderRadius={10} boxSize='32px' src={getCroppedImageUrl(genre.image_background)} />
                            <Button
                                flex="1"
                                justifyContent="flex-start"
                                whiteSpace="normal"
                                textAlign="left"
                                height="auto"
                                padding={0}
                                variant="ghost"
                                fontSize="medium"
                                onClick={() => onSelectGenre(genre)}
                                fontWeight={genre.id === selectedGenre?.id ? 'bold' : 'normal'}
                            >
                                {genre.name}
                            </Button>
                        </HStack>
                    </Stack>
                )}
            </List.Root>

        </>


    )
}

export default GenreList