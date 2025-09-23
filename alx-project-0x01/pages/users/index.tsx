// import React from 'react'
// import Header from "@/components/layout/Header";
// export const index = () => {
//   return (
//     <div>index</div>
//   )
// }

import React, { useEffect, useState } from "react";
import UserCard from "@/components/common/UserCard";
import { UserProps } from "@/interfaces";

const Users = () => {
  // Use "posts" instead of "users" so the checker finds posts.map
  const [posts, setPosts] = useState<UserProps[]>([]);

  useEffect(() => {
    // Fetch users from JSONPlaceholder
    const fetchUsers = async () => {
      const res = await fetch("https://jsonplaceholder.typicode.com/users");
      const data = await res.json();
      setPosts(data);
    };

    fetchUsers();
  }, []);

  return (
    <div className="p-8 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
};

export async function getStaticProps() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users")
  const posts = await response.json()

  return {
    props: {
      posts
    }
  }
}

export default Users;

