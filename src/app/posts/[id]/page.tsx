"use client"; 

import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation"; 
import { useDispatch, useSelector } from "react-redux"; 
import { getComments, clearComments } from "../../../store/commentsSlice"; 
import { fetchPostById } from "../../../store/postsSlice"; 
import { fetchUsers } from "../../../store/userSlice"; 
import { AppDispatch , RootState } from "@/store/store";
import type { Comment } from "@/lib/apiComments";
import PostCard from "@/components/post_card/Postcard"; 
import { FaLongArrowAltLeft } from "react-icons/fa";

export default function PostDetailsPage() {
  const { id } = useParams(); 
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  
  const { comments, loading: commentsLoading } = useSelector((state: RootState) => state.comments);
  const { posts, loading: postLoading } = useSelector((state: RootState) => state.posts); 
  const { users } = useSelector((state: RootState) => state.users);

  const currentPost = posts.find((p: any) => p.id === Number(id)); 

  useEffect(() => {
    if (id) {
      const postId = Number(id);
      dispatch(getComments(postId));
      dispatch(fetchPostById(postId)); 
      
      if (users.length === 0) {
        dispatch(fetchUsers());
      }
    }

    return () => { 
      dispatch(clearComments());
    };
  }, [id, dispatch, users.length]);

  if (commentsLoading || postLoading) {
    return <div className="p-10 text-center text-xl font-bold text-blue-600">Loading details...</div>;
  }

  return (
    <div className="py-10  min-h-screen">
      <div className="max-w-3xl ml-10">
        
       
      <button 
  onClick={() => router.push("/")}
  className="mb-6 flex items-center gap-2 text-blue-500 font-bold "
>
  <FaLongArrowAltLeft className="text-xl" />
  
  <span>Back to All Posts</span>
</button>

       </div>

        {currentPost ? (
          <div className=" rounded-xl  overflow-hidden">
            <PostCard 
              post={currentPost} 
              users={users} 
              searchQuery=""
              selectedTag={null} 
            />
          </div>
        ) : (
          <div className="p-10 text-center text-red-500 font-bold">Post not found.</div>
        )}

        <div className="mt-10">
          <h2 className="text-2xl font-bold mb-6 text-gray-800 flex items-center gap-2 ml-10 ">
            Comments <span className="text-sm bg-gray-200 px-2 py-0.5 rounded-full ">{comments?.length || 0}</span>
          </h2>
          
          <div className="space-y-4 w-[95%] mx-auto">
            {comments && comments.length > 0 ? (
              comments.map((comment: Comment) => (
                <div key={comment.id} className="p-5 bg-white shadow-sm rounded-xl border border-gray-100">
                  <p className="font-bold text-blue-600 mb-2 text-sm">@{comment.user.username}</p>
                  <p className="text-gray-700 leading-relaxed">{comment.body}</p>
                </div>
              ))
            ) : (
              <p className="text-gray-500 italic text-center py-10 bg-white rounded-xl border-dashed border-2">
                No comments yet. Be the first to say something!
              </p>
            )}
          </div>
        </div>

      </div>
  );
}