import apiClient from "@/services/apiClient"
import type { AxiosRequestConfig } from "axios"
import { useEffect, useState } from "react"
interface FetchResponse<T> {
    count: number,
    results: T[]
}
const useData = (<T>(endpoint: string, requestConfig?: AxiosRequestConfig) => {
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [data, setData] = useState<T[]>([])
    useEffect(() => {
        setLoading(true)
        apiClient.get<FetchResponse<T>>(endpoint, requestConfig)
            .then(res => {
                setData(res.data.results)
                setLoading(false)
            })
            .catch(err => {
                setError(err.message)

                setLoading(false)
            })
    })
    return { data, error, loading }
})

export default useData