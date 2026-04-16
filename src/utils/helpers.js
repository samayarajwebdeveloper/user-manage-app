export const filterUsers = (users, filters, search) => {
  return users.filter((u) => {
    return (
      (filters.gender === "all" || u.gender === filters.gender) &&
      (filters.company === "all" || u.company === filters.company) &&
      (filters.fruit === "all" || u.favoriteFruit === filters.fruit) &&
      (filters.status === "all" ||
        (filters.status === "active" ? u.isActive : !u.isActive)) &&
      (search === "" ||
        u.name.toLowerCase().includes(search) ||
        u.email.toLowerCase().includes(search) ||
        u.company.toLowerCase().includes(search))
    );
  });
};

export const sortUsers = (users, sortBy) => {
  if (sortBy === "age") return [...users].sort((a, b) => a.age - b.age);
  if (sortBy === "name") return [...users].sort((a, b) => a.name.localeCompare(b.name));
  if (sortBy === "company") return [...users].sort((a, b) => a.company.localeCompare(b.company));
  return users;
};