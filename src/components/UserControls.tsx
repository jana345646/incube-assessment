"use client";

import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "@/store/store";
import { setSelectedUser } from "@/store/postsSlice";  // da el reducer ely bi3dl f el id
import type { User } from "@/lib/apiUsers";

interface UserControls {
  users: User[]; // interface for the prop that will be recieved here
}

export default function UserSelect({ users }: UserControls) {
  const dispatch = useDispatch<AppDispatch>();
  const selectedUserId = useSelector((state: RootState) => state.posts.selectedUserId); 

  return (
    <select 
      value={selectedUserId || ""} //de el default value ely hatzhr f el ui ya 2ma el id ely el user 25taro aw lw m5trsh ya2ma string fady
      onChange={(e) =>
        dispatch(setSelectedUser(e.target.value ? Number(e.target.value) : null)) // lw 7asl t8ieer w 25tar id gded 5od el id da w 7wlo mn string l number , lw m5tarsh 5leeh null , bn7wlo l number 3shan select btrg3 ay kema ka string
      }
// داخل ملف UserSelect.jsx
// غيري الـ className ليكون كدة:
className="flex justify-center bg-transparent p-1 cursor-pointer outline-none font-medium text-xs border rounded-md"
    >
      <option value="">All Users</option>
      
      {users.map((user) => (
        <option key={user.id} value={user.id}>
          {user.firstName} {user.lastName}
        </option>
      ))}
    </select>
  );
}
