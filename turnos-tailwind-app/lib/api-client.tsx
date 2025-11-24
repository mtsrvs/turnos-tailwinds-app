// lib/api-client.js

const API_BASE_URL = 'http://localhost:8080';

/**
 * A generic function to handle API requests.
 * @param {string} endpoint The API path (e.g., '/users', '/products/123').
 * @param {string} method The HTTP method (e.g., 'GET', 'POST', 'PUT', 'DELETE').
 * @param {object} [data=null] The data payload for POST/PUT requests.
 * @param {object} [headers={}] Additional headers to send with the request.
 * @returns {Promise<object>} The JSON response data from the API.
 */
export async function apiRequest(
  endpoint,
  method = 'GET',
  data = null,
  headers = {}
) {
  const url = `${API_BASE_URL}${endpoint}`;
  const config = {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
  };

  // Add the request body for methods that require it
  if (data) {
    config.body = JSON.stringify(data);
  }

  try {
    const response = await fetch(url, config);

    // Handle non-200 responses
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `HTTP error! Status: ${response.status}`);
    }

    // Attempt to return the JSON body, or null if there is none (e.g., 204 No Content)
    return response.json().catch(() => null);
  } catch (error) {
    console.error('API Request Error:', error.message);
    // Re-throw the error so the calling component can handle it
    throw error;
  }
}

// --- Specific Helper Functions (Optional but Recommended) ---

export const get = (endpoint, headers) =>
  apiRequest(endpoint, 'GET', null, headers);

export const post = (endpoint, data, headers) =>
  apiRequest(endpoint, 'POST', data, headers);

export const put = (endpoint, data, headers) =>
  apiRequest(endpoint, 'PUT', data, headers);

export const del = (endpoint, headers) =>
  apiRequest(endpoint, 'DELETE', null, headers);