import React, { useState, useEffect } from "react";
import { Container, Typography, Divider, Button, TextField, Stack } from "@mui/material";
import { v4 as uuidv4 } from "uuid";
import Teams from "./components/Teams";
import Games from "./components/Games";

const API_URL =
  "https://jsonbox.ru/api.php?api_key=01f09da34431001ac0d298dcdbc98ebc";

export default function App() {
  const [name, setName] = useState(""); // поле для названия турнира
  const [teams, setTeams] = useState([]);
  const [games, setGames] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const response = await fetch(API_URL + "&action=get");
      const json = await response.json();

      if (json.data) {
        setName(json.data.name || ""); // загружаем название турнира
        setTeams(json.data.teams || []);

        const gamesWithId = (json.data.games || []).map(game => ({
          id: uuidv4(),
          ...game
        }));

        setGames(gamesWithId);
      }

    } catch (error) {
      console.error("Ошибка загрузки", error);
    }
  };

  const saveData = async () => {
    const data = {
      name, // сохраняем название турнира
      teams,
      games
    };

    await fetch("https://jsonbox.ru/api.php?action=store", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        api_key: "01f09da34431001ac0d298dcdbc98ebc",
        data: data
      })
    });

    alert("Данные турнира сохранены:\n" + JSON.stringify(data, null, 2));
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Sports Admin
      </Typography>

      {/* Редактор названия турнира */}
      <Stack direction="row" spacing={2} sx={{ mb: 3 }}>
        <TextField
          label="Tournament Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          fullWidth
        />

        <Button
          variant="contained"
          color="success"
          onClick={saveData}
        >
          Save JSON
        </Button>
      </Stack>

      <Teams teams={teams} setTeams={setTeams} />

      <Divider sx={{ my: 4 }} />

      <Games games={games} setGames={setGames} teams={teams} />
    </Container>
  );
}