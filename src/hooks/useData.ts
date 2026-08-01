import apiClient from "@/services/apiClient"
import type { AxiosRequestConfig } from "axios"
import { useEffect, useState } from "react"
interface FetchResponse<T> {
    count: number,
    results: T[]
}
const useData = (<T>(endpoint: string, requestConfig?: AxiosRequestConfig) => {
    const [data, setData] = useState<T[]>([])
    useEffect(() => {
        apiClient.get<FetchResponse<T>>(endpoint,requestConfig).then(res => setData(res.data.results))
    })
    return { data }
})

export default useData