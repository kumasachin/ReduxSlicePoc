import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

interface User {
  id: string;
  name: string;
  roles: string[];
}

interface UserState {
  users: User[];
  currentUserId: string;
}

const initialState: UserState = {
  users: [],
  currentUserId: "",
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    addUser(state, action: PayloadAction<{ name: string; role: string }>) {
      const id = Date.now().toString();
      const existingUser = state.users.find(
        (user) => user.name === action.payload.name
      );

      if (existingUser) {
        if (!existingUser.roles.includes(action.payload.role)) {
          existingUser.roles.push(action.payload.role);
        }
      } else {
        state.users.push({
          id,
          name: action.payload.name,
          roles: [action.payload.role],
        });
      }
      state.currentUserId = existingUser?.id || id;
    },
    removeRole(state, action: PayloadAction<{ userId: string; role: string }>) {
      const user = state.users.find((u) => u.id === action.payload.userId);
      if (user) {
        user.roles = user.roles.filter((role) => role !== action.payload.role);
      }
    },
    removeUser(state, action: PayloadAction<string>) {
      state.users = state.users.filter((user) => user.id !== action.payload);
      if (state.currentUserId === action.payload) {
        state.currentUserId = "";
      }
    },
    clearAllUsers(state) {
      state.users = [];
      state.currentUserId = "";
    },
  },
});

export const { addUser, removeRole, removeUser, clearAllUsers } =
  userSlice.actions;
export default userSlice.reducer;
