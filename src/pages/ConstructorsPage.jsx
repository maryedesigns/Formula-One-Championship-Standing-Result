
import { useEffect, useState } from "react";
import ConstructorsTable from "../components/ConstructorsTable";

export default function ConstructorsPage() {
  const [constructors, setConstructors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetch("https://f1api.dev/api/2025/constructors-championship")
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch constructors data");
        return res.json();
      })
      .then(data => {
        setConstructors(data.constructors_championship);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="text-gray-600">Loading constructors data...</p>;
  if (error) return <p className="text-red-600">Error loading data, please contact admin...</p>;

  return (
    <div>
      <h1 className="justify-center font-bold mb-4">Constructors Championship Results</h1>
      <ConstructorsTable constructors={constructors} />
    </div>
  );
}
