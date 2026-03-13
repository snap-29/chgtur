import React, { useState, useEffect } from "react";
import {
  Select,
  MenuItem,
  Button,
  Stack,
  InputLabel,
  FormControl,
  TextField
} from "@mui/material";

export default function GameForm({ teams, addGame, editingGame, updateGame }) {
  const [t1, setT1] = useState("");
  const [t2, setT2] = useState("");
  const [score, setScore] = useState("");

  useEffect(() => {
    if (editingGame) {
      setT1(editingGame.t1 || "");
      setT2(editingGame.t2 || "");
      setScore(editingGame.score || "");
    }
  }, [editingGame]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const game = {
      t1,
      t2,
      score
    };

    if (editingGame) {
      updateGame({ ...editingGame, ...game });
    } else {
      addGame(game);
    }

    setT1("");
    setT2("");
    setScore("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <Stack direction="row" spacing={2} sx={{ mb: 2 }}>

        <TextField
          label="Home (t1)"
          value={t1}
          onChange={(e) => setT1(e.target.value)}
        />

        <TextField
          label="Away (t2)"
          value={t2}
          onChange={(e) => setT2(e.target.value)}
        />

        <TextField
          label="Score"
          placeholder="2:1"
          value={score}
          onChange={(e) => setScore(e.target.value)}
        />

        <Button variant="contained" type="submit">
          {editingGame ? "Update Game" : "Add Game"}
        </Button>

      </Stack>
    </form>
  );
}