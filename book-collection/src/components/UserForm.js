import React, { useState } from "react";
import { TextField, Button, Box } from "@mui/material";

export default function UserForm({ addUser }) {
  const [name, setName] = useState("");
  const [job, setJob] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !job) return;
    addUser({ name, job });
    setName("");
    setJob("");
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mb: 3 }}>
      <TextField
        label="Nome"
        value={name}
        onChange={(e) => setName(e.target.value)}
        sx={{ mr: 2 }}
      />
      <TextField
        label="Profissão"
        value={job}
        onChange={(e) => setJob(e.target.value)}
        sx={{ mr: 2 }}
      />
      <Button type="submit" variant="contained" color="primary">
        Adicionar
      </Button>
    </Box>
  );
}