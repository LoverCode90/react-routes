import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function UserProfile() {
  const { id } = useParams();
  const [user, setUser] = useState<any>([]);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => res.json())
      .then((data) => setUser(data));
  });

  if (!user) return <div>Loading...</div>;

  return (
    <article className="mx-auto p-6 bg-slate-800 text-white h-fit">
      <h3 className="mb-6 text-2xl font-semibold">User Profile</h3>
      <p>ID: {user.id}</p>
      <p>Name: {user.name}</p>
      <p>Username: {user.username}</p>
    </article>
  );
}

export default UserProfile;
