import { useEffect, useState } from "react";
import type { User } from "../types/types";
import type { ErrorType } from "../components/Errors/types/error.type";
import { usersService } from "../services/user.service";

export default function useUsers() {
  // ! states
  const [users, setUsers] = useState<User[]>([] as User[]);
  const [user, setUser] = useState<User>({} as User);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<ErrorType>(null as unknown as ErrorType);

  // ! Functions
  useEffect(() => {
    const fetch = () => {
      async function fetchUSer() {
        try {
          setLoading(true);
          const response = await usersService.getAll();

          const newUsers = response.users;
          setUsers(newUsers);
        } catch (err) {
          setError(err as ErrorType);
        } finally {
          setLoading(false);
        }
      }
      fetchUSer();
    };
    fetch();
  }, []);

  const getUser = (id: number) => {
    async function fetchUser() {
      try {
        setLoading(true);
        const response = await usersService.getOne(id);

        setUser(response);
      } catch (err) {
        setError(err as ErrorType);
      } finally {
        setLoading(false);
      }
    }
    fetchUser();
  };
  // ! Render
  return { users, user, getUser, loading, error };
}
