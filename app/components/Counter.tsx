"use client";

import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store/store";
import { decrement, increment, reset } from "../store/counterSlice";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

export default function Counter() {
  const dispatch = useDispatch();
  const count = useSelector((state: RootState) => state.counter.value);

  return (
    <Box sx={{ mt: 4, p: 3, border: "1px solid rgba(0,0,0,0.12)", borderRadius: 2 }}>
      <Typography variant="h6" component="div" gutterBottom>
        Redux counter
      </Typography>
      <Typography variant="body1" sx={{ mb: 2 }}>
        Значение: {count}
      </Typography>
      <Stack direction="row" spacing={1}>
        <Button variant="contained" onClick={() => dispatch(increment())}>
          +
        </Button>
        <Button variant="contained" onClick={() => dispatch(decrement())}>
          -
        </Button>
        <Button variant="outlined" onClick={() => dispatch(reset())}>
          Сброс
        </Button>
      </Stack>
    </Box>
  );
}
