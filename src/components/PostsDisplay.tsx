"use client"; 

import { useEffect, useMemo, useState } from "react"; 
import { useDispatch, useSelector } from "react-redux"; 
import { fetchPosts, setSelectedTag } from "@/store/postsSlice"; 
import { RootState, AppDispatch } from "@/store/store"; 
import type { Post } from "@/lib/apiPosts"; 
import Postcard from "@/components/post_card/Postcard"; 
import { setSkip, setTotal } from "@/store/paginationSlice"; 
import PaginationControls from "./PaginationControls"; 
import SortControls from "./SortControls";
import { fetchUsers } from "@/store/userSlice";
import UserControls from "./UserControls";

export default function PostsDisplay() {
  const dispatch = useDispatch<AppDispatch>(); 

  const { limit, skip } = useSelector((state: RootState) => state.pagination); 
  const { posts, loading, selectedTag, sortField, sortDirection, selectedUserId, searchQuery } = useSelector(
    (state: RootState) => state.posts 
  ); 

  const { users } = useSelector((state: RootState) => state.users);

  useEffect(() => { 
    dispatch(fetchUsers()); 
    dispatch(fetchPosts({ limit: 251, skip: 0 })).then((res: any) => { 
      if (res.payload?.total) dispatch(setTotal(res.payload.total)); 
    });
  }, [dispatch]); 

  const filteredList = useMemo(() => {
    let list = [...posts];
    if (selectedTag) {
      list = list.filter(post => post.tags.includes(selectedTag));
    }
    return list;
  }, [posts, selectedTag]);

  // --- الجزء اللي طلبتيه (تصفير الـ Skip مع أي تغيير) ---
  useEffect(() => {
    dispatch(setTotal(filteredList.length));
    dispatch(setSkip(0)); 
  }, [
    selectedTag, 
    selectedUserId, 
    searchQuery, 
    sortField, 
    sortDirection, 
    dispatch
  ]);
  // ---------------------------------------------------

  const sortedPosts = useMemo(() => { 
    return [...filteredList].sort((a, b) => { 
      let aValue = 0, bValue = 0;
      if (sortField === "id") {
        aValue = a.id; bValue = b.id;
      } else if (sortField === "views") {
        aValue = a.views || 0; bValue = b.views || 0;
      } else if (sortField.startsWith("reactions")) {
        const type = sortField.split(".")[1] as "likes" | "dislikes";
        aValue = a.reactions?.[type] || 0;
        bValue = b.reactions?.[type] || 0;
      }
      return sortDirection === "asc" ? aValue - bValue : bValue - aValue; 
    });
  }, [filteredList, sortField, sortDirection]);

  const postsToShow = useMemo(() => { 
    return sortedPosts.slice(skip, skip + limit); 
  }, [sortedPosts, skip, limit]);

  const handleTagClick = (tag: string) => { 
    // الـ setSkip هنا اتشالت لأنها خلاص بقت موجودة فوق في الـ useEffect الشامل
    dispatch(setSelectedTag(tag)); 
  };

  if (loading && posts.length === 0) return <p className="text-center mt-10 font-bold">Loading Posts...</p>; 

  return (
    <div className="flex flex-col items-center w-full gap-4 py-6">
      <div className="w-full px-2 sm:px-10">
        <div className="flex flex-col sm:flex-row items-center sm:justify-center gap-3 sm:gap-4 p-2 rounded-lg">
          <div className="w-full sm:w-auto flex justify-center max-w-[200px]">
            <UserControls users={users} />
          </div>
          <div className="shrink-0">
            <SortControls />
          </div>
        </div>
      </div>

      <div className="w-full flex flex-col gap-4 items-center px-2"> 
        {postsToShow.length > 0 ? (
          postsToShow.map((post: Post) => ( 
            <div key={post.id} className="w-full max-w-2xl px-2 flex justify-center">
              <Postcard 
                post={post} 
                onTagClick={handleTagClick} 
                users={users} 
                searchQuery={searchQuery}
                selectedTag={selectedTag}
              />
            </div>
          ))
        ) : (
          <p className="text-gray-500 mt-10 italic text-lg">No posts matching your criteria.</p>
        )}
      </div>

      <div className="mt-4 w-full flex justify-center">
          <PaginationControls />
      </div>
    </div>
  );
}