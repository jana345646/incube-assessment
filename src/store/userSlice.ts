import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";  // da bi3ml import l two functions 2wl wa7da de btt3aml m3 el functions ely btrg3 promises w el tania 3shan 23rf 23ml slice mn reduxtoolkit de library btsahl 2st5dam redux m3 react  //payload action da type bi7dd no3 el data ely el action higbha w y5znha f el payload
import { User, getUsers } from "@/lib/apiUsers"; // 3ml import l el type user w l function getusers


export const fetchUsers = createAsyncThunk(
  "users/fetchUsers",
  async () => {
    const data = await getUsers(); 
    return data.users; // 3sha yrg3ly array b el users bs mn8eer limit , skip , total.
  }
);

//note:msh kazem kol 7aga bnktbha f el interface tb2a mawgooda f el api

interface UsersState {
  users: User[]; //3shan h5zn feeha el data t7t
  loading: boolean;
  error: string | null; 
}

const initialState: UsersState = {
  users: [],
  loading: false,
  error: null
};


const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {

  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action: PayloadAction<User[]>) => {
        state.loading = false;
        state.users = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to load users";  //action.error.message da mwgod f reduxstore error bit3rd lw 7sl moshkla f el action(thunk)
      });
  },
});

export default usersSlice.reducer;
