import { configureStore } from "@reduxjs/toolkit"; // de function mohmta 2nha bt5leny 23rf 23ml store bshola
import postsReducer from "./postsSlice"; // hna bngeeb el reducer bta3 el postsslice momken n7ot ay 2sm 3shan 27na kona 3mlnlo export dfault
import paginationReducer from "./paginationSlice";
import userReducer from "./userSlice";
import commentsReducer from "./commentsSlice";


//note: kol slice leeh reducer wa7ed bs biktb f el store w da bikon shamel kol l reducers el 3adia w el extra

export const store = configureStore({ //configure store de ely bt5leny 23rf 23ml store w de function bta5od object el key reducer da ely mn 5lalo bt3rf tt7km f el state bta3et kol slice w el value bt3to object 3obara 3n 2sm bi3br 3n el slice w el reducer bta3o
  reducer: {
    posts: postsReducer,
    users: userReducer, 
    pagination: paginationReducer,
    comments: commentsReducer,
  },
});

//store.getstore de function btrg3 el current state bta3t kol el slices ely f el store (el current state de bib2a feha el 3 posts w loading w el error)

// returntype typeof store.getstate de btrg3 el datatype (interface) ely el function de btnfzha "object"

//returnType 3shan 27na bnrg3 type msh kema 3adia

// type de keyword in typescript bnst5dmha 3shan n3ml n3rf type w el type hna 2smo rootstate

//y3ny el satr kolo m3nah 2n rootstate da tpye mt5zn gwah el type bta3 kol el states ely f el selctor 

//mohm wana b3dl 3la el state f ay component 3shan y3rf no3 el state ely bi3dl 3leha 

//rootstate da type b3mlo 3shan typescript t3rf noo3 el kol el states f el store

export type RootState = ReturnType<typeof store.getState>; 

//store.dispatch de function btb3t el action le el store zy ma ktbeen f el korasa

//export type AppDispatch = typeof store.dispatch; y3ny appdipatch da dlw2ty m5zn gwah el type bta3 el store.dispach ely hwa (action aw thunk) f lma 2agy 2b3t ay dispatch mn ay component msh hitb3t 88er lma el dispatch da yb2a action aw thunk

export type AppDispatch = typeof store.dispatch;