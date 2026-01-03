
import { useDispatch, useSelector } from "react-redux";
import { RootState , AppDispatch } from "@/store/store";
import { setSortField, toggleSortDirection } from "@/store/postsSlice";

export default function SortControls() {
 const dispatch = useDispatch<AppDispatch>();
 
  const { sortField, sortDirection } = useSelector((state: RootState) => state.posts);

  return (
  
<div className="flex  items-center w-full"> 
  
  <select 
    value={sortField}
    onChange={(e) => dispatch(setSortField(e.target.value as any))} 
    className="w-fit bg-transparent pr-8 pl-2 py-1 cursor-pointer outline-none font-medium text-sm border rounded-md"
  >
    <option value="id">ID</option>
    <option value="views">Views</option>
    <option value="reactions.likes">Likes</option>
    <option value="reactions.dislikes">Dislikes</option>
  </select>

  <button 
    onClick={() => dispatch(toggleSortDirection())} 
    className="ml-auto font-bold text-sm  px-3 py-1 rounded-md  text-blue-600 transition-all"
  >
    {sortDirection === "asc" ? "Ascending" : "Descending"}  
  </button>

</div>
  );
}
