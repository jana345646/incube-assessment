"use client";

import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "@/store/store";
import { setLimit, nextPage, prevPage } from "@/store/paginationSlice"; //dol el actions ely 27na 3mlnhom f el pagination slice

export default function PaginationControls() {
  const dispatch = useDispatch<AppDispatch>();

  const { limit, skip, total } = useSelector(
    (state: RootState) => state.pagination
  );

  return (
    <div className="flex flex-col items-center gap-2">
      {/* Page Size Selector */}

      <select // select bi3ml dropdown menue
        value={limit} // da variable 7teit gwah el limit (kemt el limit f el state) de htb2a choosen by default //nit7km f el kema el default w el kema 3la 7alia ely yzhro 3la el shahsha bs
        onChange={(e) => dispatch(setLimit(Number(e.target.value)))} // lw 7sl t8ieer (onchange) onchange bt5aod aroow function  , w e da event object feeh kol melomat el event , value de el kema ely el user hi5tarha , target da el tage ely 7sl 3leeh el 7ads (select) , e.target.vale daimn btrg3 string f  , Number bt7awl el string da l number 3shan limit no3o number , b3d kda dispatch htb3t action setlimit b el rakm bta3o l el store 3shan yt8ir f el state
       className="w-fit  bg-transparent pr-8 pl-2 py-1 cursor-pointer outline-none font-medium text-sm border rounded-md"
      >
        {/* value={} de el kema ely htt7t f el onchange  */}
        <option value={5}>5</option> 
        <option value={10}>10</option>
        <option value={20}>20</option>
      </select>


      {/* Prev / Next Buttons */}
   <div className="flex gap-6">

   <button
        onClick={() => dispatch(prevPage())}
        disabled={skip === 0}
       
      >
        Prev
      </button>

       <p>Page {Math.floor(skip / limit) + 1} of {Math.ceil(total / limit)}</p> 

<button
        onClick={() => dispatch(nextPage())}
        disabled={skip + limit >= total}
        
      >
        Next
      </button>

   </div>
      

      {/* Page Indicator // da bi7sb 3adad el saf7a ely 27na fat7nha w 3add kol el sf7at */}
      
      
    </div>
    
  );
}

//math.floor bt2rb el decimal l 22l 22rb intiger , skip/limit 3shan y7sb 27na t5teina kam sf7a f bia5od el skip 3la elimit el hwa 3add el post f kol saf7a , +1 3shan el sf7a el 29la tzhr 1 msh 0 , el goz2 el tany 3shan 2geeb 3add kol el sofa7 , math.ceil bt2rb l 23la intiger number