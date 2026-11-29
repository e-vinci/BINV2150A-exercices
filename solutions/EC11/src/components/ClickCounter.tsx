import { useEffect, useState } from "react";
import { Button, Typography } from "@mui/material";

const ClickCounter = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = `${count} ${count > 1 ? "clics" : "clic"}`;
  }, [count]);

  return (
    <div>
      <Typography variant="h5" component="h2">
        Compteur
      </Typography>
      <Button variant="contained" onClick={() => setCount((prev) => prev + 1)}>
        Cliquer ({count})
      </Button>
    </div>
  );
};

export default ClickCounter;