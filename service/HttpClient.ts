import { ErrorResponse, RequestConfig } from "@/types/http";
import axios, {
    AxiosError,
    AxiosInstance,
    CancelTokenSource,
    InternalAxiosRequestConfig
} from "axios";

import { getTranslations } from 'next-intl/server';
import { base_url } from "./endpoints";

const t = await getTranslations('Error');

function loadDeviceId(): string {
    if (typeof window === "undefined") return "server";
    const key = "device_id";
    let id = localStorage.getItem(key);
    if (!id) {
        id = "web-" + Math.random().toString(36).substring(2, 12);
        localStorage.setItem(key, id);
    }
    return id;
}

class HttpClient {
    private static instance: HttpClient;
    private client: AxiosInstance;
    private baseURL = `${base_url}api/`;
    private authToken: string | null = null;
    private deviceId = loadDeviceId();
    private pendingRequests = new Map<string, CancelTokenSource>();

    private constructor() {
        this.client = axios.create({
            baseURL: this.baseURL,
            timeout: 30000,
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            }
        });

        this.setupInterceptors();
    }

    public static getInstance(): HttpClient {
        if (!HttpClient.instance) HttpClient.instance = new HttpClient();
        return HttpClient.instance;
    }

    public setAuthToken(token: string | null) {
        this.authToken = token;
        if (token) this.client.defaults.headers.common.Authorization = `Bearer ${token}`;
        else delete this.client.defaults.headers.common.Authorization;
    }

    private getRequestKey(config: RequestConfig) {
        return `${config.method}::${config.url}::${JSON.stringify(config.params || "")}::${JSON.stringify(config.data || "")}`;
    }

    private handleDuplicateRequest(config: RequestConfig) {
        if (!config.cancelDuplicate) return;
        const key = this.getRequestKey(config);
        if (this.pendingRequests.has(key)) {
            this.pendingRequests.get(key)?.cancel("Duplicate request canceled");
        }

        const source = axios.CancelToken.source();
        config.cancelToken = source.token;
        this.pendingRequests.set(key, source);
    }

    private removePendingRequest(config: RequestConfig) {
        const key = this.getRequestKey(config);
        this.pendingRequests.delete(key);
    }

    private setupInterceptors() {
        this.client.interceptors.request.use(
            (config: InternalAxiosRequestConfig & RequestConfig) => {
                if (this.authToken) config.headers.Authorization = `Bearer ${this.authToken}`;
                config.headers["X-Device-ID"] = this.deviceId;

                this.handleDuplicateRequest(config);

                return config;
            }
        );

        this.client.interceptors.response.use(
            (response) => {
                this.removePendingRequest(response.config as RequestConfig);
                return response;
            },
            async (error: AxiosError<ErrorResponse>) => {
                const config = error.config as RequestConfig;
                if (config) this.removePendingRequest(config);

                // Retry logic
                if (config?.retry && (config.retryCount || 0) < (config.maxRetries || 3)) {
                    config.retryCount = (config.retryCount || 0) + 1;
                    await new Promise((res) => setTimeout(res, config.backoffDelay || 500));
                    return this.client(config);
                }

                return Promise.reject(this.formatError(error));
            }
        );
    }

    // =====================
    // 🧠 ERROR HANDLER
    // =====================
    private formatError(error: AxiosError<ErrorResponse>) {

        const formatErrorMessage = (data: any): string => {
            try {
                if (!data) return t('anErrorOccurred');
                if (typeof data === 'string') return data;
                if (typeof data === 'number') return data.toString();
                if (Array.isArray(data)) {
                    return data.map(String).join(', ');
                }
                if (typeof data === 'object') {
                    // Handle nested error objects (common in API responses)
                    if (data.message) {
                        return formatErrorMessage(data.message);
                    }
                    if (data.error) {
                        return formatErrorMessage(data.error);
                    }
                    // Stringify the object if no specific error message is found
                    return JSON.stringify(data);
                }
                console.log('all good');

                return t('anErrorOccurred');
            } catch (error) {
                console.error('Error formatting error message:', error);
                return t('anErrorOccurred');
            }
        };

        if (error.response) {
            const { status, data } = error.response;
            console.log(data);
            console.log(status);

            const errorMessage = formatErrorMessage(data);


            // Handle different HTTP status codes
            switch (status) {
                case 400:
                    return {
                        status,
                        message: errorMessage,
                        errors: data?.errors,
                        type: 'validation_error'
                    };
                case 401:
                    return {
                        status,
                        message: errorMessage || t('unauthorized'),
                        type: 'auth_error'
                    };
                case 403:
                    return {
                        status,
                        message: errorMessage || t('forbidden'),
                        type: 'permission_error'
                    };
                case 404:
                    return {
                        status,
                        message: errorMessage || t('notFound'),
                        type: 'not_found'
                    };
                case 422:
                    return {
                        status,
                        message: errorMessage || t('validationFailed'),
                        errors: data?.errors,
                        type: 'validation_error'
                    };
                case 429: {
                    const rateLimitData = data as { time_left_seconds?: number };
                    return {
                        status,
                        message: errorMessage || t('tooManyRequests'),
                        type: 'rate_limit_error',
                        timeLeft: rateLimitData.time_left_seconds ?? null,
                    };
                }

                case 500:
                    return {
                        status,
                        message: t('serverError'),
                        type: 'server_error'
                    };
                default:
                    return {
                        status,
                        message: errorMessage,
                        type: 'api_error'
                    };
            }
        } else if (error.request) {
            return {
                status: 0,
                message: t('noResponse'),
                type: 'network_error'
            };
        } else {
            return {
                status: -1,
                message: error.message || t('requestFailed'),
                type: 'request_error'
            };
        }
    }

    private async request<T>(method: string, url: string, config: RequestConfig = {}): Promise<T> {
        const response = await this.client.request<T>({ method, url, ...config });
        return response.data;
    }

    public get<T>(url: string, config?: RequestConfig) { return this.request<T>("get", url, config); }
    public post<T>(url: string, data?: any, config?: RequestConfig) { return this.request<T>("post", url, { ...config, data }); }
    public put<T>(url: string, data?: any, config?: RequestConfig) { return this.request<T>("put", url, { ...config, data }); }
    public patch<T>(url: string, data?: any, config?: RequestConfig) { return this.request<T>("patch", url, { ...config, data }); }
    public delete<T>(url: string, config?: RequestConfig) { return this.request<T>("delete", url, config); }
}

export const httpClient = HttpClient.getInstance();
