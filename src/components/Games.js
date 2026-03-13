import React, { useState } from "react";
import {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Typography,
  Button,
  TextField,
  Stack
} from "@mui/material";
import { v4 as uuidv4 } from "uuid";

export default function Games({ games, setGames }) {

  const emptyGame = {
    id: "",
    t1: "",
    t2: "",
    score: ""
  };

  const [form, setForm] = useState(emptyGame);
  const [editing, setEditing] = useState(false);

  const handleChange = (field, value) => {
    setForm({
      ...form,
      [field]: value
    });
  };

  const resetForm = () => {
    setForm(emptyGame);
    setEditing(false);
  };

  const saveGame = () => {

    if (editing) {
      setGames(
        games.map(g => (g.id === form.id ? form : g))
      );
    } else {
      setGames([
        ...games,
        {
          ...form,
          id: uuidv4()
        }
      ]);
    }

    resetForm();
  };

  const editGame = (game) => {
    setForm(game);
    setEditing(true);
  };

  const deleteGame = (id) => {
    setGames(games.filter(g => g.id !== id));
  };

  return (
    <div>

      <Typography variant="h5" gutterBottom>
        Games
      </Typography>

      {/* FORM */}

      <Stack direction="row" spacing={2} sx={{ mb: 3 }}>

        <TextField
          label="Home (t1)"
          value={form.t1}
          onChange={(e) => handleChange("t1", e.target.value)}
        />

        <TextField
          label="Away (t2)"
          value={form.t2}
          onChange={(e) => handleChange("t2", e.target.value)}
        />

        <TextField
          label="Score"
          placeholder="2:1"
          value={form.score}
          onChange={(e) => handleChange("score", e.target.value)}
        />

        <Button
          variant="contained"
          onClick={saveGame}
        >
          {editing ? "Update" : "Add"}
        </Button>

        {editing && (
          <Button
            variant="outlined"
            onClick={resetForm}
          >
            Cancel
          </Button>
        )}

      </Stack>

      {/* TABLE */}

      <Table>

        <TableHead>
          <TableRow>
            <TableCell>Home</TableCell>
            <TableCell>Away</TableCell>
            <TableCell>Score</TableCell>
            <TableCell width="200">Actions</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>

          {games.map((game) => (

            <TableRow key={game.id}>

              <TableCell>{game.t1}</TableCell>

              <TableCell>{game.t2}</TableCell>

              <TableCell>{game.score}</TableCell>

              <TableCell>

                <Button
                  variant="contained"
                  size="small"
                  sx={{ mr: 1 }}
                  onClick={() => editGame(game)}
                >
                  Edit
                </Button>

                <Button
                  variant="outlined"
                  color="error"
                  size="small"
                  onClick={() => deleteGame(game.id)}
                >
                  Delete
                </Button>

              </TableCell>

            </TableRow>

          ))}

        </TableBody>

      </Table>

    </div>
  );
}