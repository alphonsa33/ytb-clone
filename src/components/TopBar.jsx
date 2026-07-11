import {
  AppBar,
  Toolbar,
  Typography,
  Box,
} from "@mui/material";
import { Link } from "react-router-dom";
import SearchBar from "./SearchBar";
import YouTubeIcon from "@mui/icons-material/YouTube";

function TopBar() {
  return (
    <AppBar
      position="sticky"
      sx={{
        backgroundColor: "#0f0f0f",
        boxShadow: "none",
        borderBottom: "1px solid #272727",
      }}
    >
      <Toolbar
        sx={{
          height: 64,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          px: {
            xs: 2,
            md: 3,
          },
        }}
      >
        {/* Logo */}
        <Link
          to="/"
          style={{
            display: "flex",
            alignItems: "center",
            textDecoration: "none",
          }}
        >
          <YouTubeIcon
            sx={{
              color: "#ff0000",
              fontSize: 36,
              mr: 1,
            }}
          />

          <Typography
            variant="h6"
            sx={{
              color: "#fff",
              fontWeight: 700,
              letterSpacing: ".2px",
            }}
          >
            YouTube
          </Typography>
        </Link>

        {/* Search */}
        <Box
          sx={{
            flex: 1,
            display: "flex",
            justifyContent: "center",
            mx: 3,
          }}
        >
          <Box
            sx={{
              width: {
                xs: "100%",
                sm: "80%",
                md: "60%",
                lg: "50%",
              },
            }}
          >
            <SearchBar />
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default TopBar;