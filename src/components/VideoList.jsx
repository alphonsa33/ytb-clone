import { Box } from "@mui/material";
import VideoCard from "./VideoCard";

function VideoList({ videos, direction = "row" }) {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: direction,
        flexWrap: direction === "row" ? "wrap" : "nowrap",
        gap: 2,
        justifyContent: direction === "row" ? "center" : "flex-start",
      }}
    >
      {videos?.map((video) => (
        <VideoCard
          key={video.id?.videoId || video.id}
          video={video}
          direction={direction}
        />
      ))}
    </Box>
  );
}

export default VideoList;