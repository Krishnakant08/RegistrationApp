import axios from "axios";
import type {
  ApiResponse,
  RegisterRequest,
  RegisterResponse,
} from "../types/user.types";

// ─────────────────────────────────────────────────────────────
//  Axios instance — baseURL targets the .NET API via Vite proxy
// ─────────────────────────────────────────────────────────────
const apiClient = axios.create({
  baseURL: "https://localhost:53202/api",
  headers: { "Content-Type": "application/json" },
  timeout: 15000,
});

// Request interceptor — attach auth tokens here if needed later
apiClient.interceptors.request.use(
  (config) => config,
  (error) => Promise.reject(error),
);

// Response interceptor — normalise error shapes
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isAxiosError(error) && error.response) {
      return Promise.reject(error.response.data);
    }
    return Promise.reject({
      status: false,
      message: "Network error. Please try again.",
    });
  },
);

// ─────────────────────────────────────────────────────────────
//  API calls
// ─────────────────────────────────────────────────────────────

export const registerUser = async (
  data: RegisterRequest,
): Promise<ApiResponse<RegisterResponse>> => {
  const response = await apiClient.post<ApiResponse<RegisterResponse>>(
    "/users/register",
    data,
  );
  return response.data;
};

export const getUserById = async (
  id: number,
): Promise<ApiResponse<RegisterResponse>> => {
  const response = await apiClient.get<ApiResponse<RegisterResponse>>(
    `/users/${id}`,
  );
  return response.data;
};

export default apiClient;
