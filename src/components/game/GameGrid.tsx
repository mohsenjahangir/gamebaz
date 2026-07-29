import axios from "axios"
import { useEffect, useState } from "react"

interface Game {
    id: number;
    name: string;
}

interface FetchResponse<T> {
    count: number,
    results: T[]
}

const GameGrid = () => {
    const [data, setData] = useState<Game[]>([])

    useEffect(() => {
        axios
            .get<FetchResponse<Game>>("https://api.rawg.io/api/games", {
                params: {
                    key: '6fa95497718c480eb5b5619f9b730bd2'
                }
            })
            .then((res) => setData(res.data.results));
    }, []);
    return (
        <ul>
            {data.map((item) =>
                <li key={item.id}>
                    {item.name}
                </li>
            )}
        </ul>
    )
}

export default GameGrid