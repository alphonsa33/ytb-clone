import { useState } from "react";
import { Paper, IconButton, InputBase } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { useNavigate } from "react-router-dom";

function SearchBar() {
  const [searchTerm, setSearchTerm] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const term = searchTerm.trim();

    if (!term) return;

    navigate(`/search/${term}`);
    setSearchTerm("");
  };

  return (
    <Paper
      component="form"
      onSubmit={handleSubmit}
      sx={{
        display: "flex",
        alignItems: "center",
        width: "100%",
        maxWidth: 500,
        borderRadius: "999px",
        px: 2,
        py: 0.5,
        backgroundColor: "#fff",
      }}
    >
      <InputBase
        placeholder="Search..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        sx={{
          flex: 1,
          fontSize: "16px",
        }}
      />

      <IconButton type="submit">
        <SearchIcon />
      </IconButton>
    </Paper>
  );
}

export default SearchBar;