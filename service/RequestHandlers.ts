import { RequestConfig } from "@/types/http"
import { httpClient } from "./HttpClient"


export const postRequestHandler = <T>(url:string, data?:any , config?:RequestConfig) => {
    return httpClient.post<T>(url, data, config)
}

export const getRequestHandler = <T>(url:string, config?:RequestConfig) => {
    return httpClient.get<T>(url, config)
}

export const putRequestHandler = <T>(url:string, data?:any , config?:RequestConfig) => {
    return httpClient.put<T>(url, data, config)
}

export const deleteRequestHandler = <T>(url:string, config?:RequestConfig) => {
    return httpClient.delete<T>(url, config)
}

export const patchRequestHandler = <T>(url:string, data?:any , config?:RequestConfig) => {
    return httpClient.patch<T>(url, data, config)
}
