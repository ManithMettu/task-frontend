/**
 * API Client Module
 * 
 * Centralized HTTP client for making API requests to the backend.
 * Handles authentication, error handling, and file uploads.
 * 
 * Features:
 * - Automatic JWT token injection from localStorage
 * - Type-safe requests with TypeScript generics
 * - Consistent error handling
 * - File upload support with FormData
 */

// API Base URL from environment variable
const API_BASE = import.meta.env.VITE_API_URL || '/api';

/**
 * Get JWT token from localStorage
 * @returns JWT token string or null if not found
 */
function getToken(): string | null {
  return localStorage.getItem('token');
}

/**
 * Generic HTTP request function
 * 
 * Makes fetch requests with automatic token injection and error handling.
 * 
 * @param path - API endpoint path (e.g., '/boards')
 * @param options - Fetch options (method, body, headers, etc.)
 * @returns Promise with data or error
 */
async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<{ data?: T; error?: string; errors?: { msg: string }[] }> {
  const token = getToken();
  
  // Build headers with authentication
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };
  
  // Make fetch request
  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  const json = await res.json().catch(() => ({}));
  
  // Handle errors
  if (!res.ok) {
    return {
      error: json.error || res.statusText,
      errors: json.errors,
    };
  }
  
  // Return successful response
  return { data: json as T };
}

/**
 * Upload file to server
 * 
 * Handles file upload with FormData and returns Base64 encoded file data.
 * 
 * @param path - Upload endpoint path
 * @param file - File object to upload
 * @returns Promise with file data (name, mimeType, size, data) or error
 */
async function uploadFile(
  path: string,
  file: File
): Promise<{ data?: { name: string; mimeType: string; size: number; data: string }; error?: string }> {
  const token = getToken();
  const formData = new FormData();
  formData.append('file', file);
  
  // Upload file
  const res = await fetch(`${API_BASE}${path}`, {
    method: 'POST',
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    body: formData,
  });
  
  const json = await res.json().catch(() => ({}));
  if (!res.ok) return { error: json.error || res.statusText };
  return { data: json };
}

/**
 * API Client Export
 * 
 * Provides convenient methods for common HTTP operations.
 * All methods are type-safe and handle authentication automatically.
 */
export const api = {
  /** GET request */
  get: <T>(path: string) => request<T>(path, { method: 'GET' }),
  
  /** POST request with optional body */
  post: <T>(path: string, body?: unknown) =>
    request<T>(path, { method: 'POST', body: body ? JSON.stringify(body) : undefined }),
  
  /** PATCH request with optional body */
  patch: <T>(path: string, body?: unknown) =>
    request<T>(path, { method: 'PATCH', body: body ? JSON.stringify(body) : undefined }),
  
  /** DELETE request */
  delete: <T>(path: string) => request<T>(path, { method: 'DELETE' }),
  
  /** Upload file */
  uploadFile: (file: File) => uploadFile('/upload', file),
};
