import { useState } from "react";
import { TbArrowsSort } from "react-icons/tb";

export default function ConstructorsTable( {constructors }){
    const [sortConfig, setSortConfig]= useState({ key: "position", direction:"asc"});
 
    const sortedConstructors = [...constructors].sort((a, b) => {
        const { key, direction } = sortConfig;
        let constructorA = a[key];
        let constructorB = b[key];

        if (constructorA < constructorB) return direction === "asc" ? -1 : 1;
        if (constructorA > constructorB) return direction === "asc" ? 1 : -1;
        return 0;
    });

    const requestSort = key => {
        let direction = "asc";
        if (sortConfig.key === key && sortConfig.direction === "asc"){
            direction = "desc";
        }
        setSortConfig({ key, direction});
    };

    return (
            <table className="w-full bg-white border rounded shadow">
                <thead className="bg-gray-200">
                    <tr>
                        <th onClick={() => requestSort("position")}>Position <TbArrowsSort /></th>
                        <th>Team Name</th>
                        <th onClick={() => requestSort("points")}>Points <TbArrowsSort /></th>
                        <th onClick={() => requestSort("wins")}>Wins <TbArrowsSort /></th>
                        <th>Nationality</th>
                    </tr>
                </thead>

                <tbody>
                    {sortedConstructors.map(c => (
                        <tr key={c.teamId} className="text-center border-t">
                        <td>{c.position}</td>
                        <td>{c.team.teamName}</td>
                        <td>{c.points}</td>
                        <td>{c.wins}</td>
                        <td>{c.team.country}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
    );
}