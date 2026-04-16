function UserCard({ user }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: 10, margin: 10 }}>
      <img src={user.profilePic} width={60} />
      <h3>{user.name}</h3>
      <p>{user.email}</p>
      <p>{user.company}</p>
      <p>Age: {user.age}</p>
    </div>
  );
}

export default UserCard;