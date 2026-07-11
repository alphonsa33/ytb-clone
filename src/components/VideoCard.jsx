import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
} from "@mui/material";
import { Link } from "react-router-dom";

function VideoCard({
  video,
  direction = "row",
}) {
  if (!video?.snippet) return null;

  const isSidebar = direction === "column";

  const videoId =
    video.id?.videoId ||
    video.id;

  return (
    <Card
      sx={{
        display: isSidebar ? "flex" : "block",

        width: isSidebar ? "100%" : 330,

        bgcolor: "#181818",

        color: "#fff",

        borderRadius: 3,

        overflow: "hidden",

        boxShadow: "none",

        transition: ".2s",

        "&:hover": {
          bgcolor: "#272727",
        },
      }}
    >
      <Link
        to={`/video/${videoId}`}
        style={{
          textDecoration: "none",
        }}
      >
        <CardMedia
          component="img"
          image={
            video.snippet.thumbnails.high?.url ||
            video.snippet.thumbnails.medium?.url
          }
          alt={video.snippet.title}
          sx={{
            width: isSidebar ? 210 : "100%",

            height: isSidebar ? 118 : 185,

            objectFit: "cover",

            flexShrink: 0,
          }}
        />
      </Link>

      <Box flex={1}>
        <CardContent
          sx={{
            p: 1.5,
          }}
        >
          <Typography
            variant="subtitle2"
            fontWeight="bold"
            sx={{
              display: "-webkit-box",
              WebkitBoxOrient: "vertical",
              WebkitLineClamp: 2,
              overflow: "hidden",
            }}
          >
            {video.snippet.title}
          </Typography>

          <Typography
            variant="body2"
            color="gray"
            mt={1}
          >
            {video.snippet.channelTitle}
          </Typography>
        </CardContent>
      </Box>
    </Card>
  );
}

export default VideoCard;