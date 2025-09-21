import {DataGrid } from "@mui/x-data-grid";

function maskDOB(dob) {
  if (!dob) return "N/A";

  // Handle both "YYYY-MM-DD" and "DD/MM/YYYY"
  const parts = dob.includes("-") ? dob.split("-") : dob.split("/");

  // If it's YYYY-MM-DD → year is [0], if it's DD/MM/YYYY → year is [2]
  const year = dob.includes("-") ? parts[0] : parts[2];

  return `**/**/${year}`; // mask day & month, show only year
}

const columns = [
    { field: "position", headerName: "Position", width: 100, sortable: true},
    { field: "points", headerName: "Points", width: 100, sortable: true },
    { field: "wins", headerName: "Wins", width: 100, sortable: true },
    { field: "forename", headerName: "Forename", width: 150 , sortable: false},
    { field: "surname", headerName: "Surname", width: 150, sortable: true },
    { field: "dob", headerName: "Birthday", width: 150, sortable: false },
    { field: "nationality", headerName: "Nationality", width: 150, sortable: false },
];

export default function DriversTable({ drivers }) {
    const rows = drivers.map((d, index) => ({
        id: index,
        position: d.position,
        points: d.points,
        wins: d.wins,
        forename: d.driver?.name,
        surname: d.driver?.surname,
        dob: maskDOB(d.driver?.birthday),
        nationality: d.driver?.nationality,
    }));

    return (
        <div style={{
                display: "flex",
                justifyContent: "center",
            }}>

            <div style={{ height: 500, width: "fit-content", }}>
                    <DataGrid rows={rows} columns={columns} pageSize={10} sx={{
                        "& .MuiDataGrid-columnHeaderTitle": {
                        fontWeight: "bold"
                    },
                }} />
            </div>
        </div>
    );
}