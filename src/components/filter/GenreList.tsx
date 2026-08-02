import useGenre from '@/hooks/useGenres'
import getCroppedImageUrl from '@/services/imageUrl'
import type { Genre } from '@/types/Genre'
import { Button, HStack, Image, List, Stack } from '@chakra-ui/react'


interface Props {
    onSelectGenre: (genre: Genre | null) => void
}
const GenreList = ({ onSelectGenre }: Props) => {
    const { data } = useGenre()
    return (
        <>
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
                                fontSize="lg"
                                onClick={() => onSelectGenre(genre)}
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