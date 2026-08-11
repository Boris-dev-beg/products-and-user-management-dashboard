import { useEffect, useState } from "react";
import type { User } from "../types/types";
import { usersService } from "../services/user.service";
import { useQuery } from "@tanstack/react-query";

export default function useUsers() {
  // ! states
  const [users, setUsers] = useState<User[]>([]);
  const [user, setUser] = useState<User>({} as User);

  // ? All Users
  const {
    data: usersDatas,
    isPending,
    error: usersError,
  } = useQuery({
    queryKey: ["users"],
    queryFn: () => usersService.getAll(),
  });

  // ? One User
  const [userId, setUserId] = useState<number>();
  const { data: userData } = useQuery({
    queryKey: ["user", userId],
    queryFn: () => usersService.getOne(userId!),
    enabled: userId !== undefined,
  });

  // ? Search
  const [searchElt, setSeachElt] = useState<string>("");
  const { data: userSearched } = useQuery({
    queryKey: ["userSearched"],
    queryFn: () => usersService.search(searchElt),
    enabled: searchElt !== "",
  });

  // ! Functions
  useEffect(() => {
    const fetch = () => {
      // ? Get All
      if (usersDatas) setUsers(usersDatas.users);

      // ? Search users
      if (userSearched) {
        const filteredUsers = userSearched.users.filter(
          (user) =>
            user.lastName.toLowerCase().includes(searchElt.toLowerCase()) ||
            user.firstName.toLowerCase().includes(searchElt.toLowerCase()),
        );

        setUsers([...filteredUsers]);
      }
    };
    fetch();
  }, [usersDatas, userSearched, searchElt]);

  // ? Get One User
  useEffect(() => {
    const fetchUser = () => {
      if (userData) setUser(userData);
    };
    fetchUser();
  }, [userData]);

  const getUser = (id: number) => setUserId(id);

  // ? Search a user by name
  const search = (searchTerm: string) => setSeachElt(searchTerm);

  // ! Render
  return { users, user, search, getUser, isPending, usersError };
}
