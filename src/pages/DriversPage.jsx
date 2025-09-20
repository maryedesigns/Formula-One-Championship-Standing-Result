
import { useEffect, useState } from "react";
import DriversTable from "../components/DriversTable";

export default function DriversPage() {
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetch("https://f1api.dev/api/2025/drivers-championship")
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch drivers data");
        return res.json();
      })
      .then(data => {
        setDrivers(data.drivers_championship);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="text-gray-600">Loading drivers data...</p>;
  if (error) return <p className="text-red-600">Error loading data, please contact admin...</p>;

  return (
    <div>
      <h1 className="font-bold mb-4">Drivers Championship Results</h1>
      <DriversTable drivers={drivers} />
    </div>  
  );
}
