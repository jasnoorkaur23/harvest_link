import axios from "axios";

// one Axios instance for every call to our backend
const api = axios.create({ baseURL: "/api" });

// attach the JWT token to every request
api.interceptors.request.use(function (config) {
  const token = sessionStorage.getItem("token");
  if (token) config.headers.Authorization = "Bearer " + token;
  return config;
});

// show the server's own error message, and log out if the token has expired
api.interceptors.response.use(
  function (response) {
    return response;
  },
  function (error) {
    if (error.response?.status === 401 && sessionStorage.getItem("token")) {
      window.dispatchEvent(new Event("session-expired"));
    }
    error.message = error.response?.data?.message || error.message;
    return Promise.reject(error);
  }
);

export default api;
