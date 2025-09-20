import { useState } from "react";
import { TbArrowsSort } from "react-icons/tb";

function maskDOB(dob){
    let parts;

    // Format: DD/MM/YYYY
    if (dob.includes("/")) {
        parts = dob.split("/");
        return `**/**/${parts[2]}`;

    // Format: YYYY-MM-DD
    } else if (dob.includes("-")) {
        parts = dob.split("-");
        return `**/**/${parts[0]}`;
    }

    return dob;
}

export default function DriversTable( {drivers }){
    const [sortConfig, setSortConfig] = useState({ key: "position", direction: "asc"});
   
    const sortedDrivers = [...drivers].sort((a,b) => {
        const { key, direction } = sortConfig;
        let driverA = a[key];
        let driverB = b[key];

        if (driverA < driverB) return direction === "asc" ? -1 : 1;
        if (driverA > driverB) return direction === "asc" ? 1 : -1;

        return 0;
    });

    const requestSort = key => {
        let direction = "asc";
        if (sortConfig.key === key && sortConfig.direction === "asc"){
            direction = "desc";
        }
        setSortConfig({ key, direction });
    };

    return (
       <div className="flex justify-center">
            <table>
                <thead className="bg-gray-200">
                    <tr>
                        <th onClick={() => requestSort("position")}>Position <TbArrowsSort /></th>
                        <th onClick={() => requestSort("points")}>Points <TbArrowsSort /></th>
                        <th onClick={() => requestSort("wins")}>Wins <TbArrowsSort /></th>
                        <th>Forename</th>
                        <th onClick={() => requestSort("surname")}>Surname <TbArrowsSort /></th>
                        <th>Date of birth</th>
                        <th>Nationlity</th>
                    </tr>
                </thead>

                <tbody>
                    {sortedDrivers.map(d => (
                        <tr key={d.driverId}>
                            <td>{d.position}</td>
                            <td>{d.points}</td>
                            <td>{d.wins}</td>
                            <td>{d.driver.name}</td>
                            <td>{d.driver.surname}</td>
                            <td>{maskDOB(d.driver.birthday)}</td>
                            <td>{d.driver.nationality}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}