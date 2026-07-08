import axios from "axios";

 export const API_URL = "http://localhost:8080/users";

// Register
export const registerUser = async (userData) => {
  const response = await axios.post(`${API_URL}/register`, userData);
  console.log(response)
  return response.data;
};

// Login
export const loginUser = async (userData) => {
   
  const response = await axios.post(`${API_URL}/login`, userData);
  console.log(response);
  return response.data;
};