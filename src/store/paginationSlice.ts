//note: any slice is an object that contains states , reducers , and actions  

//note: msh lazem kol el states tb2a mwgooda f el API

//payload this is the actual data that the action will bring it (limit=5 "5") , and payloadaction this is a type in typescript that tells typescript the type of the payload (number) 

import { createSlice, PayloadAction } from "@reduxjs/toolkit"; 

interface PaginationState { //this is an interface named  PaginationState , so any object that its type is PaginationState must have these properties with these datatypes
  limit: number; // 3adad el 3nasr ely htt3rd f kol saf7a
  skip: number; // 3adad el posts ely hn3mla skip (p.1 1=>5 p.2 6=>10  skip 5)
  total: number; // toatal number of psots in the api
} // note: to make any pagination we need limit , skip , and total

const initialState: PaginationState = { //initialstate da variable b5zn gwa del initialstates bta3et el slice da w no3o PaginationState
  limit: 5, // 3adad el posts ely hit3rd f kol saf7a
  skip: 0, // hnbd2 mn 2wl post
  total: 0, // lsa mgbnash el total number mn el api
};


const paginationSlice = createSlice({ //paginationslice da variable 3mlna gwah slice 2smo pagination ,  w 7teit gwah el initial states  w el reducers 
  name: "pagination", // da 2sm el slice f redux
  initialState,
  reducers: { // de hia ely bt8ir f el states 7asb el actions

 //note: reducer = function w bta5od parameters

 // setlimit de reducer , so redux automatically create from it an action to be used in the dispatch in any component 

 // f setlimit reducer d bia5od two parameters el state 3shan hia de ely hi8ir gwaha w ely hi8irha 3la 7asb  el action , action de b2a hna m3naha 2n el reducer da hitb3tlo action w el kema ely htrg3 mn el action da no3ha number
 // f lma n3ml dispatch(setlimit ()) hna setlimit da action 3la 2saso setlimit el reducer da hi8ir f el states  

 //da el goz2 ely bi5ly el user y5tar el limit (page size)

 // skip hwa 3add el post el hnfkslaha 3shan n3rd el posts el gdeda f el sf7a el gdeda
    setLimit(state, action: PayloadAction<number>) { 
      state.limit = action.payload; // payload hia el kea ely rg3a mn el action
      state.skip = 0; // y3ny lma el user y8ir el limit lazem 2rg3o mn 2wl saf7a , w tbd2 mn 2wl post 3shan tbd2 mn 2wl post lazem el skip = 0 (lazem 2wl saf7a daimn tbd2 mn 2wl post)
    },

// da goz2 el next page / previous page

    nextPage(state) { // da reducer 2smo nextpage bia5od parameter el state , w 3mleen condition 2n lw el skip + limit 22l mn el total yob2a feeh safa tania
      if (state.skip + state.limit < state.total) {
        state.skip += state.limit; // hn5zn gwa el skip , kemt el limit ely hia sabta w kemt el skip kol el sofa7 ely fatet (3shan t3rfy el next page de htbd2 mn el post el kam)
      }
    },
    prevPage(state) {  // or = 0 3shan page one btbd2 mn skip 0 3ady
      if (state.skip - state.limit >= 0) {
        state.skip -= state.limit; // hin2s el skip mn el limit
      }
    },

// da bi5zn el total number bta3 el posts ely rg3a mn el api htsa3dny f el next / pre pages

    setTotal(state, action: PayloadAction<number>) {
      state.total = action.payload; 
    },

//da bi7dd mn ay post tbd2 el saf7a el 7alia msh hirg3ny l 2wl saf7a w y3rd mn 2wl post zy setlimit

    setSkip(state, action: PayloadAction<number>) {
      state.skip = action.payload;
    },


  },
});

// y3ny el extra reducers msh hinf3 23mlohom destruct 3shan homa 2sln msh gwa el slice (postslice)   

//setLimit, nextPage, prevPage, setTotal, setSkip a dol el action ely redux 3mlthom automatic lma 3mlt el reducers f ana hna b2a b3mlohom destruct 3shan 25ly ay component y3rf yst5dmhom

//  mn88er el destructing kona hnktb kda f el component dispatch(paginationSlice.actions.setLimit(10))

//payload bnst5dma m3 el dynamic values 2nma el static values msh m7atag payload
export const { setLimit, nextPage, prevPage, setTotal, setSkip } = paginationSlice.actions;
export default paginationSlice.reducer;