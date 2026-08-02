import useGenre from '@/hooks/useGenres'
import React from 'react'

const GenreList = () => {
    const { data } = useGenre()
    return (
        <div>{data.map((genre)=>genre.name)}</div>
    )
}

export default GenreList