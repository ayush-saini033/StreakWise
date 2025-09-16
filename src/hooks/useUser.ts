"use client";

import { useEffect, useState } from "react";

export interface User {
  _id: string;
  name: string;
  email: string;
  avatarUrl: string;
  bio: string;
  location: string;
  followers: string[]; 
  following: string[]; 
  createdAt: string;
  updatedAt: string;
}

export function useUser() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchUser() {
      try {
        const res = await fetch("/api/get-user", {
          method: "GET",
          credentials: "include",
        });

        const data = await res.json();

        if (res.ok && data.success) {
          setUser(data.user);
        } else {
          setError(data.message || "Failed to fetch user");
        }
      } catch (error) {
        console.log(error)
        setError("Something went wrong");
      } finally {
        setLoading(false);
      }
    }

    fetchUser();
  }, []);

  return { user, loading, error };
}
