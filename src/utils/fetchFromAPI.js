import axios from "axios";

const BASE_URL = "https://www.googleapis.com/youtube/v3";
const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;

export const fetchFromAPI = async (url) => {
  try {
    const { data } = await axios.get(
      `${BASE_URL}/${url}&key=${API_KEY}`
    );

    return data;
  } catch (error) {
    console.log("API ERROR:", error.response?.data);
    throw error;
  }
};