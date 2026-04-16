import { useEffect, useState } from "react";
import { getUsers } from "../services/api";
import Navbar from "../components/Navbar";
import UserCard from "../components/UserCard";
import SearchBar from "../components/SearchBar";
import Pagination from "../components/Pagination";
import useDebounce from "../hooks/useDebounce";
import { filterUsers, sortUsers } from "../utils/helpers";

function Users() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const debounced = useDebounce(search, 500);

  const [sort, setSort] = useState("");
  const [page, setPage] = useState(1);

  const [filters, setFilters] = useState({
    gender: "all",
    company: "all",
    fruit: "all",
    status: "all",
  });

  useEffect(() => {
    getUsers().then(setUsers);
  }, []);

  const filtered = filterUsers(users, filters, debounced.toLowerCase());
  const sorted = sortUsers(filtered, sort);

  const perPage = 6;
  const totalPages = Math.ceil(sorted.length / perPage);
  const paginated = sorted.slice((page - 1) * perPage, page * perPage);

  return (
    <>
      <Navbar />

      <SearchBar value={search} setValue={setSearch} />

      <select onChange={(e) => setSort(e.target.value)}>
        <option value="">Sort</option>
        <option value="name">Name</option>
        <option value="age">Age</option>
        <option value="company">Company</option>
      </select>

      <select onChange={(e) => setFilters({ ...filters, gender: e.target.value })}>
        <option value="all">All Gender</option>
        <option value="male">Male</option>
        <option value="female">Female</option>
      </select>

      <select onChange={(e) => setFilters({ ...filters, status: e.target.value })}>
        <option value="all">All Status</option>
        <option value="active">Active</option>
        <option value="inactive">Inactive</option>
      </select>

      {paginated.map((u) => (
        <UserCard key={u._id} user={u} />
      ))}

      <Pagination page={page} setPage={setPage} totalPages={totalPages} />
    </>
  );
}

export default Users;