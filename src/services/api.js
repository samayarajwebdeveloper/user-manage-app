const BASE_URL = "http://localhost:3001/users";

export const getUsers = async () => {
  const res = await fetch(BASE_URL);
  return res.json();
};