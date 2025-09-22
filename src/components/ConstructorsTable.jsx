import { DataGrid } from "@mui/x-data-grid";

const columns = [
  { field: "position", headerName: "Position", width: 100, sortable: true },
  { field: "teamName", headerName: "Team Name", width: 250, sortable: false },
  { field: "points", headerName: "Points", width: 100, sortable: true },
  { field: "wins", headerName: "Wins", width: 100, sortable: true },
  { field: "nationality", headerName: "Nationality", width: 150, sortable: false},
];

export default function ConstructorsTable({ constructors }) {
  const rows = constructors.map((c, index) => ({
    id: index,
    position: c.position,
    teamName: c.team?.teamName,
    points: c.points,
    wins: c.wins,
    nationality: c.team?.country,
  }));

  return (
    <div style={{
            display: "flex",
            justifyContent: "center",
        }}>

        <div style={{ height: 500, width: "fit-content" }}>
            <DataGrid rows={rows} columns={columns} pageSize={10} sx={{
                "& .MuiDataGrid-columnHeaderTitle": {
                    fontWeight: "bold",
                },
            }} />
        </div>
    </div>
  );
}
