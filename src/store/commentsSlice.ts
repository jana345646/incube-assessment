import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchCommentsByPostId } from "@/lib/apiComments";
import type { Comment } from "@/lib/apiComments";

export const getComments = createAsyncThunk(
  "comments/getComments",
  async (postId: number) => {
    const data = await fetchCommentsByPostId(postId);
    return data; 
  }
);

interface CommentsState {
  comments: Comment[];
  loading: boolean;
  error: string | null;
}

const initialState: CommentsState = {
  comments: [],
  loading: false,
  error: null
};

const commentsSlice = createSlice({
  name: "comments",
  initialState,
 reducers: {
    clearComments: (state) => {
      state.comments = []; //3shan yms7 el comments bta3et 25r post kona ft7eino.
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getComments.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getComments.fulfilled, (state, action) => {
        state.loading = false;
        state.comments = action.payload.comments; 
      })
      .addCase(getComments.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to load post";;
      });
  },
});

export const { clearComments } = commentsSlice.actions;
export default commentsSlice.reducer;