import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit"; 
import { Post } from "@/lib/apiPosts"; 
import { RootState } from "@/store/store";

export const fetchPosts = createAsyncThunk(
  "posts/fetchPosts",
  async ({ limit, skip }: { limit: number; skip: number }) => {
    const res = await fetch(`https://dummyjson.com/posts?limit=${limit}&skip=${skip}`);
    const data = await res.json();
    return data;
  }
);

export const fetchPostById = createAsyncThunk(
  "posts/fetchPostById",
  async (id: number) => {
    const res = await fetch(`https://dummyjson.com/posts/${id}`);
    const data = await res.json();
    return data;
  }
);

interface PostsState {
  posts: Post[];
  loading: boolean;
  error: null | string;
  selectedTag: null | string;
  sortField: "id" | "views" | "reactions.likes" | "reactions.dislikes";
  sortDirection: "asc" | "desc";
  selectedUserId: number | null;
  searchQuery: string;
}

const initialState: PostsState = {
  posts: [],
  loading: false,
  error: null,
  selectedTag: null,
  sortField: "id",
  sortDirection: "asc",
  selectedUserId: null,
  searchQuery: "",
};

const postsSlice = createSlice({
  name: "posts",
  initialState, 
  reducers: {
   // ده الجزء اللي جوه الـ reducers
setSelectedTag: (state, action: PayloadAction<string | null>) => {
  if (state.selectedTag === action.payload) {
    state.selectedTag = null; // لو هو هو، شيله (إلغاء الفلتر)
  } else {
    state.selectedTag = action.payload; // لو جديد، حطه
  }
},
    setSortField: (state, action: PayloadAction<PostsState["sortField"]>) => {
      state.sortField = action.payload;
    },
    toggleSortDirection: (state) => {
      state.sortDirection = state.sortDirection === "asc" ? "desc" : "asc";
    },
    setSelectedUser(state, action: PayloadAction<number | null>) {
      state.selectedUserId = action.payload;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => { state.loading = true; })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.loading = false;
        state.posts = action.payload.posts;
      })
      .addCase(fetchPostById.fulfilled, (state, action) => {
        state.loading = false;
        const exists = state.posts.find(p => p.id === action.payload.id);
        if (!exists) state.posts.push(action.payload);
      });
  },
});

export const { setSelectedTag, setSortField, toggleSortDirection, setSelectedUser, setSearchQuery } = postsSlice.actions;
export const selectAllPosts = (state: RootState) => state.posts.posts;
export default postsSlice.reducer;