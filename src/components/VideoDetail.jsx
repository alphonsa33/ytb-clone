import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Paper,
} from "@mui/material";
import { useParams } from "react-router-dom";

import { fetchFromAPI } from "../utils/fetchFromAPI";
import VideoList from "./VideoList";

function VideoDetail() {
  const { id } = useParams();

  const [videoDetail, setVideoDetail] = useState(null);
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    window.scrollTo(0, 0);

    const fetchData = async () => {
      setVideoDetail(null);
      setVideos([]);

      try {
        const videoData = await fetchFromAPI(
          `videos?part=snippet,statistics&id=${id}`
        );

        const selectedVideo = videoData.items?.[0];

        setVideoDetail(selectedVideo);

        if (selectedVideo) {
          const relatedData = await fetchFromAPI(
            `search?part=snippet&q=${encodeURIComponent(
              selectedVideo.snippet.channelTitle
            )}&type=video&maxResults=10`
          );

          const filteredVideos = relatedData.items.filter(
            (item) => item.id?.videoId !== id
          );

          setVideos(filteredVideos);
        }
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, [id]);

  if (!videoDetail)
    return (
      <Typography color="white" p={3}>
        Loading...
      </Typography>
    );

  return (
    <Box
      sx={{
        background: "#0f0f0f",
        color: "#fff",
        minHeight: "100vh",
        px: { xs: 2, md: 4 },
        py: 3,
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: {
            xs: "column",
            lg: "row",
          },
          gap: 3,
        }}
      >
        {/* LEFT */}
        <Box flex={1}>
          <Box
            sx={{
              position: "relative",
              width: "100%",
              aspectRatio: "16 / 9",
              borderRadius: 3,
              overflow: "hidden",
            }}
          >
            <iframe
              key={id}
              src={`https://www.youtube.com/embed/${id}`}
              title={videoDetail.snippet.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                border: "none",
              }}
            />
          </Box>

          <Typography
            variant="h5"
            mt={3}
            fontWeight="bold"
          >
            {videoDetail.snippet.title}
          </Typography>

          <Typography
            color="gray"
            mt={1}
          >
            {videoDetail.snippet.channelTitle}
          </Typography>

          <Typography color="gray" mt={1}>
            👁{" "}
            {Number(
              videoDetail.statistics?.viewCount || 0
            ).toLocaleString()}{" "}
            views
          </Typography>

          <Typography color="gray">
            👍{" "}
            {Number(
              videoDetail.statistics?.likeCount || 0
            ).toLocaleString()}{" "}
            likes
          </Typography>

          <Paper
            sx={{
              mt: 3,
              p: 2,
              bgcolor: "#272727",
              color: "#fff",
              borderRadius: 3,
            }}
          >
            <Typography
              fontWeight="bold"
              mb={1}
            >
              Description
            </Typography>

            <Typography
              sx={{
                whiteSpace: "pre-line",
              }}
            >
              {videoDetail.snippet.description}
            </Typography>
          </Paper>
        </Box>

        {/* RIGHT */}
        <Box
          sx={{
            width: {
              xs: "100%",
              lg: "420px",
            },
          }}
        >
          <Typography
            variant="h6"
            fontWeight="bold"
            mb={2}
          >
            Recommended
          </Typography>

          <VideoList
            videos={videos}
            direction="column"
          />
        </Box>
      </Box>
    </Box>
  );
}

export default VideoDetail;