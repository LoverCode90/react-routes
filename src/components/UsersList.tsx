import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function UsersList() {
  const [users, setUsers] = useState<any[]>([]);
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  });

  return (
    <ul className="mx-auto">
      {users?.map((user) => (
        <li
          key={user.id}
          className="bg-neutral-200 px-6 py-2.5 rounded-md mt-4 text-center cursor-pointer"
        >
          <Link to={`/users/${user.id}`} className="block">
            <strong>{user.name}</strong>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default UsersList;
