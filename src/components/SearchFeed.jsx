import { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";
import { useParams } from "react-router-dom";

import { fetchFromAPI } from "../utils/fetchFromAPI";
import VideoList from "./VideoList";

function SearchFeed() {
  const { searchTerm } = useParams();

  const [videos, setVideos] = useState([]);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const data = await fetchFromAPI(
          `search?part=snippet&q=${encodeURIComponent(
            searchTerm
          )}&type=video&maxResults=24`
        );

        setVideos(data.items || []);
      } catch (error) {
        console.error(error);
      }
    };

    fetchResults();
  }, [searchTerm]);

  return (
    <Box
      sx={{
        background: "#0f0f0f",
        minHeight: "calc(100vh - 70px)",
        color: "#fff",
        px: { xs: 2, md: 4 },
        py: 3,
      }}
    >
      <Typography
        variant="h4"
        sx={{
          mb: 4,
          fontWeight: "bold",
        }}
      >
        Search Results for{" "}
        <span style={{ color: "#ff0000" }}>
          {searchTerm}
        </span>
      </Typography>

      <VideoList videos={videos} />
    </Box>
  );
}

export default SearchFeed;