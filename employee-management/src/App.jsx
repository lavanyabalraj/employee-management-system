import React, { useState } from "react";
import "./App.css";

function App() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [role, setRole] = useState("");

    const [employees, setEmployees] = useState([]);
    const [search, setSearch] = useState("");

    function addEmployee() {

        if (!name || !email || !role) {
            alert("Fill all fields");
            return;
        }

        const newEmployee = {
            id: Date.now(),
            name: name,
            email: email,
            role: role
        };

        setEmployees([...employees, newEmployee]);

        setName("");
        setEmail("");
        setRole("");
    }

    function deleteEmployee(id) {

        setEmployees(
            employees.filter(emp => emp.id !== id)
        );
    }

    const filteredEmployees = employees.filter(emp =>
        emp.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="container">

            <h1>Employee Management System</h1>

            <input
                placeholder="Employee Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <input
                placeholder="Employee Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <input
                placeholder="Employee Role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
            />

            <button onClick={addEmployee}>
                Add Employee
            </button>

            <h2>Employee List</h2>

            <input
                placeholder="Search Employee"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {filteredEmployees.map(emp => (
                        <tr key={emp.id}>
                            <td>{emp.name}</td>
                            <td>{emp.email}</td>
                            <td>{emp.role}</td>
                            <td>
                                <button onClick={() => deleteEmployee(emp.id)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

        </div>
    );
}

export default App;