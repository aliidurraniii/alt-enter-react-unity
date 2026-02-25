import Axios from "axios";
import type { AxiosInstance, AxiosResponse } from "axios";

import { StorageService } from "@libs/storage-service";
import { LOGOUT_URL } from "@shared/constants";

import type { AxiosApiResponse, AxiosApiError } from "./types";

const defaultConfig = {
  // All HTTP APIs now rely on cookie-based auth.
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
    "ngrok-skip-browser-warning": "true",
  },
};

export const apiClient = <T = unknown>(baseURL: string): AxiosInstance => {
  const axiosApiClient = Axios.create({
    baseURL,
    ...defaultConfig,
  });

  axiosApiClient.interceptors.response.use(
    (response: AxiosResponse<AxiosApiResponse<T>>) => response,
    (error: AxiosApiError | unknown) => {
      if (error && typeof error === "object" && "response" in error) {
        const { response } = error as AxiosApiError;
        const { status } = response || {};
        if (status === 401 && window.location.pathname !== "/") {
          let idToken: string | null = null;
          try {
            idToken = StorageService.get<string>("idToken");
          } catch {
            // ignore
          }
          StorageService.clear();
          const url =
            idToken && idToken.length > 0
              ? `${LOGOUT_URL}?id_token=${encodeURIComponent(idToken)}`
              : LOGOUT_URL;
          window.location.href = url;
        }
        return Promise.reject(response);
      }
      return Promise.reject(error);
    },
  );
  return axiosApiClient;
};
