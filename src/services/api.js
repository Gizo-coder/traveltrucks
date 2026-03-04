import axios from "axios";

const BASE_URL = "https://66b1f8e71ca8ad33d4f5f63e.mockapi.io";

export const fetchCampersApi = async (params) => {
  const res = await axios.get(`${BASE_URL}/campers`, { params });
  return res.data;
};

export const fetchCamperByIdApi = async (id) => {
  const res = await axios.get(`${BASE_URL}/campers/${id}`);
  return res.data;
};