import React, { useState } from "react";
import {
  Button,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography
} from "@mui/material";
import TeamForm from "./TeamForm";

export default function Teams({ teams, setTeams }) {
  const [editingTeam, setEditingTeam] = useState(null);

  const addTeam = (team) => {
    setTeams([...teams, { id: Date.now(), ...team }]);
  };

  const updateTeam = (updated) => {
    setTeams(teams.map(t => (t.id === updated.id ? updated : t)));
    setEditingTeam(null);
  };

  const deleteTeam = (id) => {
    setTeams(teams.filter(t => t.id !== id));
  };

  return (
    <div>
      <Typography variant="h5" gutterBottom>
        Teams
      </Typography>

      <TeamForm
        addTeam={addTeam}
        editingTeam={editingTeam}
        updateTeam={updateTeam}
      />

      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Team</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {teams.map((team) => (
            <TableRow key={team.id}>
              <TableCell>{team.name}</TableCell>

              <TableCell>
                <Button
                  variant="contained"
                  sx={{ mr: 1 }}
                  onClick={() => setEditingTeam(team)}
                >
                  Edit
                </Button>

                <Button
                  color="error"
                  variant="outlined"
                  onClick={() => deleteTeam(team.id)}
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