import { useState } from "react";
import FacultyList from "./FacultyList.jsx";
import { SAMPLE_FACULTY } from "./sampleFaculty.js";

export default function FacultyPage({ onEdit }) {
  const [query, setQuery] = useState("");

  const searchText = query.trim().toLowerCase();

  const filteredFaculty = SAMPLE_FACULTY.filter((member) => {
    const fullName =
      `${member.firstName} ${member.lastName}`.toLowerCase();

    return (
      fullName.includes(searchText) ||
      member.employeeId.toLowerCase().includes(searchText)
    );
  });

  return (
    <main className="page-content">
      <h1>Faculty directory</h1>
      <p>Select a faculty member to update their details.</p>

      <div className="faculty-search">
        <label htmlFor="faculty-search">Search faculty</label>

        <input
          id="faculty-search"
          type="search"
          placeholder="Search name or employee ID"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>

      <FacultyList faculty={filteredFaculty} onEdit={onEdit} />
    </main>
  );
}