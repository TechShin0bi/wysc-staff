// src/hooks/useHttpClient.ts
"use client";

import { base_url } from "@/service/endpoints";
import { ErrorResponse, RequestConfig } from "@/types/http";
import axios, {
  AxiosError,
  AxiosInstance,
  CancelTokenSource,
  InternalAxiosRequestConfig,
} from "axios";
import { useTranslations } from "next-intl";
import { useMemo } from "react";

function loadDeviceId(): string {
  if (typeof window === "undefined") return "server";
  const key = "device_id";
  let id = localStorage.getItem(key);
  if (!id) {
    id = "web-id" + Math.random().toString(36).substring(2, 12);
    localStorage.setItem(key, id);
  }
  return id;
}

export function useHttpClient() {
  const t = useTranslations("Error");
  const client = useMemo(() => {
    const axiosInstance: AxiosInstance = axios.create({
      baseURL: `${base_url}api/`,
      timeout: 30000,
      withCredentials: true,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "X-Device-ID": loadDeviceId(),
      },
    });

    const pendingRequests = new Map<string, CancelTokenSource>();
    let authToken: string | null = null;

    const getRequestKey = (config: RequestConfig) =>
      `${config.method}::${config.url}::${JSON.stringify(
        config.params || ""
      )}::${JSON.stringify(config.data || "")}`;

    const handleDuplicateRequest = (config: RequestConfig) => {
      if (!config.cancelDuplicate) return;
      const key = getRequestKey(config);
      if (pendingRequests.has(key)) {
        pendingRequests.get(key)?.cancel("Duplicate request canceled");
      }
      const source = axios.CancelToken.source();
      config.cancelToken = source.token;
      pendingRequests.set(key, source);
    };

    const removePendingRequest = (config: RequestConfig) => {
      const key = getRequestKey(config);
      pendingRequests.delete(key);
    };

    // =====================
    // 🧠 ERROR HANDLER
    // =====================
    const formatError = (error: AxiosError<ErrorResponse>) => {
      const formatErrorMessage = (data: any): string => {
        try {
          if (!data) return t("anErrorOccurred");
          if (typeof data === "string") return data;
          if (typeof data === "number") return data.toString();
          if (Array.isArray(data)) {
            return data.map(String).join(", ");
          }
          if (typeof data === "object") {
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
          console.log("all good");

          return t("anErrorOccurred");
        } catch (error) {
          console.error("Error formatting error message:", error);
          return t("anErrorOccurred");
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
              type: "validation_error",
            };
          case 401:
            return {
              status,
              message: errorMessage || t("unauthorized"),
              type: "auth_error",
            };
          case 403:
            return {
              status,
              message: errorMessage || t("forbidden"),
              type: "permission_error",
            };
          case 404:
            return {
              status,
              message: errorMessage || t("notFound"),
              type: "not_found",
            };
          case 422:
            return {
              status,
              message: errorMessage || t("validationFailed"),
              errors: data?.errors,
              type: "validation_error",
            };
          case 429: {
            const rateLimitData = data as { time_left_seconds?: number };
            return {
              status,
              message: errorMessage || t("tooManyRequests"),
              type: "rate_limit_error",
              timeLeft: rateLimitData.time_left_seconds ?? null,
            };
          }

          case 500:
            return {
              status,
              message: t("serverError"),
              type: "server_error",
            };
          default:
            return {
              status,
              message: errorMessage,
              type: "api_error",
            };
        }
      } else if (error.request) {
        return {
          status: 0,
          message: t("noResponse"),
          type: "network_error",
        };
      } else {
        return {
          status: -1,
          message: error.message || t("requestFailed"),
          type: "request_error",
        };
      }
    };

    axiosInstance.interceptors.request.use(
      (config: InternalAxiosRequestConfig & RequestConfig) => {
        if (authToken) config.headers.Authorization = `Bearer ${authToken}`;
        handleDuplicateRequest(config);
        return config;
      }
    );

    axiosInstance.interceptors.response.use(
      (response) => {
        removePendingRequest(response.config as RequestConfig);
        return response;
      },
      async (error: AxiosError<ErrorResponse>) => {
        const config = error.config as RequestConfig;
        if (config) removePendingRequest(config);

        if (
          config?.retry &&
          (config.retryCount || 0) < (config.maxRetries || 3)
        ) {
          config.retryCount = (config.retryCount || 0) + 1;
          const delay =
            config.backoffDelay ?? 500 * Math.pow(2, config.retryCount - 1);
          await new Promise((res) => setTimeout(res, delay));

          // Create a new config object with the original request method and data
          const retryConfig = {
            ...config,
            method: config.method?.toLowerCase() || "get",
            data: config.data,
            params: config.params,
          };

          return axiosInstance(retryConfig);
        }

        throw formatError(error); // use passed translation function
      }
    );

    const setAuthToken = (token: string | null) => {
      authToken = token;
      if (token)
        axiosInstance.defaults.headers.common.Authorization = `Bearer ${token}`;
      else delete axiosInstance.defaults.headers.common.Authorization;
    };

    const removeAuthToken = () => {
      authToken = null;
      delete axiosInstance.defaults.headers.common.Authorization;
    };

    const cancelAll = (tag?: string) => {
      for (const [key, source] of pendingRequests.entries()) {
        if (!tag || key.includes(tag)) {
          source.cancel(`Request canceled: ${tag ?? "all"}`);
          pendingRequests.delete(key);
        }
      }
    };

    const request = async <T = any>(
      method: string,
      url: string,
      config: RequestConfig = {}
    ) => {
      const response = await axiosInstance.request<T>({
        method,
        url,
        ...config,
      });
      return response.data;
    };

    return {
      setAuthToken,
      cancelAll,
      removeAuthToken,
      request,
      get: <T = any>(url: string, config?: RequestConfig) =>
        request<T>("get", url, config),
      post: <T = any>(url: string, data?: any, config?: RequestConfig) =>
        request<T>("post", url, { ...config, data }),
      put: <T = any>(url: string, data?: any, config?: RequestConfig) =>
        request<T>("put", url, { ...config, data }),
      patch: <T = any>(url: string, data?: any, config?: RequestConfig) =>
        request<T>("patch", url, { ...config, data }),
      delete: <T = any>(url: string, config?: RequestConfig) =>
        request<T>("delete", url, config),
    };
  }, []);

  return client;
}
