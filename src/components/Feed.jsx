import { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";

import Sidebar from "./Sidebar";
import VideoList from "./VideoList";
import { fetchFromAPI } from "../utils/fetchFromAPI";

function Feed() {
  const [selectedCategory, setSelectedCategory] = useState("New");
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const data = await fetchFromAPI(
          `search?part=snippet&q=${encodeURIComponent(
            selectedCategory
          )}&type=video&maxResults=24`
        );

        setVideos(data.items || []);
      } catch (error) {
        console.error(error);
      }
    };

    fetchVideos();
  }, [selectedCategory]);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        background: "#0f0f0f",
        minHeight: "calc(100vh - 70px)",
      }}
    >
      <Box
        sx={{
          width: { xs: "100%", md: "220px" },
          flexShrink: 0,
        }}
      >
        <Sidebar
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />
      </Box>

      <Box
        sx={{
          flex: 1,
          px: { xs: 2, md: 4 },
          py: 3,
        }}
      >
        <Typography
          variant="h4"
          sx={{
            color: "#fff",
            fontWeight: "bold",
            mb: 4,
          }}
        >
          {selectedCategory}
          <span style={{ color: "#ff0000" }}> Videos</span>
        </Typography>

        <VideoList videos={videos} />
      </Box>
    </Box>
  );
}

export default Feed;