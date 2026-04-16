import { useEffect, useState } from "react";
import { getUsers } from "../services/api";
import Navbar from "../components/Navbar";

function Dashboard() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    getUsers().then(setUsers);
  }, []);

  const total = users.length;
  const active = users.filter((u) => u.isActive).length;
  const avgAge = Math.round(
    users.reduce((acc, u) => acc + u.age, 0) / users.length
  );

  return (
    <>
      <Navbar />
      <h2>Total: {total}</h2>
      <h2>Active: {active}</h2>
      <h2>Avg Age: {avgAge}</h2>
    </>
  );
}

export default Dashboard;