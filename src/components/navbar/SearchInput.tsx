"use client";
import { IoMdSearch } from "react-icons/io";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { setSearchQuery } from "@/store/postsSlice";

const SearchInput = () => {
  const dispatch = useDispatch();
  const searchQuery = useSelector((state: RootState) => state.posts.searchQuery);

  return (
    <div className="relative w-full">
      <IoMdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-xl text-gray-400" />
      <input
        type="text"
        placeholder="Search posts..."
        value={searchQuery}
        onChange={(e) => dispatch(setSearchQuery(e.target.value))}
        className="w-full h-10 rounded-full border-2 border-[#d9d9d9] pl-10 pr-4 outline-none focus:border-blue-400 transition-all text-sm"
      />
    </div>
  );
};

export default SearchInput;