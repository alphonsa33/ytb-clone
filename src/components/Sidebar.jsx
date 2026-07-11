import { Stack, Typography, Box } from "@mui/material";
import { categories } from "../utils/constants";

function Sidebar({ selectedCategory, setSelectedCategory }) {
  return (
    <Box
      sx={{
        width: { xs: "100%", md: "220px" },
        height: { xs: "auto", md: "calc(100vh - 70px)" },
        backgroundColor: "#0f0f0f",
        borderRight: { md: "1px solid #272727" },
        overflowX: { xs: "auto", md: "hidden" },
        overflowY: { xs: "hidden", md: "auto" },
      }}
    >
      <Stack
        direction={{ xs: "row", md: "column" }}
        spacing={1}
        sx={{ p: 2 }}
      >
        {categories.map((category) => (
          <Stack
            key={category.name}
            direction="row"
            spacing={2}
            sx={{
              alignItems: "center",
              cursor: "pointer",
              px: 2,
              py: 1.3,
              borderRadius: 2,
              flexShrink: 0,
              transition: "0.3s",
              backgroundColor:
                selectedCategory === category.name
                  ? "#272727"
                  : "transparent",
              "&:hover": {
                backgroundColor: "#272727",
              },
            }}
            onClick={() => setSelectedCategory(category.name)}
          >
            <Typography
              sx={{
                display: "flex",
                alignItems: "center",
                color:
                  selectedCategory === category.name
                    ? "#ff0000"
                    : "#fff",
                fontSize: 22,
              }}
            >
              {category.icon}
            </Typography>

            <Typography
              sx={{
                color: "#fff",
                whiteSpace: "nowrap",
                fontWeight:
                  selectedCategory === category.name ? 600 : 400,
              }}
            >
              {category.name}
            </Typography>
          </Stack>
        ))}
      </Stack>
    </Box>
  );
}

export default Sidebar;