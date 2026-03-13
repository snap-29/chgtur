import React, { useState, useEffect } from "react";
import { TextField, Button, Stack } from "@mui/material";

export default function TeamForm({ addTeam, editingTeam, updateTeam }) {
  const [name, setName] = useState("");

  useEffect(() => {
    if (editingTeam) setName(editingTeam.name);
  }, [editingTeam]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingTeam) {
      updateTeam({ ...editingTeam, name });
    } else {
      addTeam({ name });
    }

    setName("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
        <TextField
          label="Team name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <Button type="submit" variant="contained">
          {editingTeam ? "Update" : "Add"}
        </Button>
      </Stack>
    </form>
  );
}