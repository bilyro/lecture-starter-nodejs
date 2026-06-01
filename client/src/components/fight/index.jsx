import { useState, useEffect } from "react";
import { Box, Button, Divider, Paper } from "@mui/material";
import { getFighters } from "../../services/domainRequest/fightersRequest";
import NewFighter from "../newFighter";
import Fighter from "../fighter";

export default function Fight() {
  const [fighters, setFighters] = useState([]);
  const [fighter1, setFighter1] = useState(null);
  const [fighter2, setFighter2] = useState(null);

  useEffect(() => {
    getFighters().then((data) => {
      if (data && !data.error) {
        setFighters(data);
      }
    });
  }, []);

  const onCreate = (fighter) => {
    setFighters((prev) => [...prev, fighter]);
  };

  const onStartFight = async () => {
    if (!fighter1 || !fighter2) return;

    let f1Health = fighter1.health;
    let f2Health = fighter2.health;

    while (f1Health > 0 && f2Health > 0) {
      const damageTo2 = Math.max(1, fighter1.power - fighter2.defense);
      f2Health -= damageTo2;
      if (f2Health <= 0) break;

      const damageTo1 = Math.max(1, fighter2.power - fighter1.defense);
      f1Health -= damageTo1;
    }

    const winner = f1Health > 0 ? fighter1 : fighter2;

    alert(`🏆 The winner is ${winner.name}!`);

    const fightPayload = {
      fighter1Id: fighter1.id,
      fighter2Id: fighter2.id,
      winnerId: winner.id,
      createdAt: new Date().toISOString(),
    };

    try {
      await fetch("/api/fights", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(fightPayload),
      });
    } catch (error) {
      console.error("Failed to log fight results to the server:", error);
    }
  };

  const fighter1List = fighter2
    ? fighters.filter((f) => f.id !== fighter2.id)
    : fighters;
  const fighter2List = fighter1
    ? fighters.filter((f) => f.id !== fighter1.id)
    : fighters;

  return (
    <Box sx={{ mt: 4 }}>
      <NewFighter onCreated={onCreate} />
      <Paper
        elevation={2}
        sx={{
          width: "70%",
          mx: "auto",
          mt: 3,
          display: "flex",
          alignItems: "flex-start",
        }}
      >
        <Fighter
          selectedFighter={fighter1}
          onFighterSelect={setFighter1}
          fightersList={fighter1List}
        />
        <Divider orientation="vertical" flexItem />
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            px: 2,
            pt: 2,
          }}
        >
          <Button
            variant="contained"
            color="secondary"
            disabled={!fighter1 || !fighter2}
            onClick={onStartFight}
          >
            Start Fight
          </Button>
        </Box>
        <Divider orientation="vertical" flexItem />
        <Fighter
          selectedFighter={fighter2}
          onFighterSelect={setFighter2}
          fightersList={fighter2List}
        />
      </Paper>
    </Box>
  );
}
