import { AxiosRequestConfig } from "axios";

export type HttpMethod = 'get' | 'post' | 'put' | 'delete' | 'patch';

export interface RequestConfig extends AxiosRequestConfig {
  requiresAuth?: boolean;
  retry?: boolean;
  tag?: string;
  cancelDuplicate?: boolean;
  retryCount?: number;
  maxRetries?: number;
  backoffDelay?: number; // milliseconds
  t?: (key: string) => string; // Add this line for the translation function
}

export interface ErrorResponse {
  status: number;
  message: string;
  errors?: Record<string, string[]>;
}


export type HttpError = {
  status:string|number;
  message:string;
}