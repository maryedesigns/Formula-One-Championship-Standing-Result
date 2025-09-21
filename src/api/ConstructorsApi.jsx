import { useEffect, useState } from "react";
import { Container, Paper, Typography } from "@mui/material";
import ConstructorsTable from "../components/ConstructorsTable";

export default function ConstructorsApi() {
  const [constructors, setConstructors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://f1api.dev/api/2025/constructors-championship")
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch constructors data...");
        return res.json();
      })
      .then(data => {
        setConstructors(data.constructors_championship || []);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
    }, []);

    if (loading) return <p className="text-gray-600">Loading constructors data...</p>;
    if (error) return <p className="text-red-600">Error: {error}</p>;

  return (
    <Container>
      <Paper elevation={3} sx={{ padding: 3, marginTop: 1, textAlign: "center" }}>
        <Typography variant="h5" gutterBottom sx={{color: "blue"}}>
          Constructors Championship Results
        </Typography>

        <ConstructorsTable constructors={constructors} />

      </Paper>
    </Container>
  );
}
