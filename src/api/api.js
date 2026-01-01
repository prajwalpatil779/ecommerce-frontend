const BASE_URL = "https://ecommerce-smartcartx.onrender.com/api";

export const apiRequest = async (
  endpoint,
  method = "GET",
  body = null,
  token = null
) => {
  const headers = {
    "Content-Type": "application/json",
  };

  // ✅ ALWAYS attach token if provided
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : null,
  });

  // 🚨 Handle 401 globally
  if (response.status === 401) {
    throw new Error("Unauthorized");
  }

  return response.json();
};
