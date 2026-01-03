export interface User {
  id: number;  // daa el id bta3 kol user
  firstName: string;
  lastName: string;
  loading: boolean;
}

export const getUsers = async (): Promise<{ users: User[] }> => { // de function 2smaha getusers 5lenaha async 3shan htrg3 promise(y3ny kema lsa htegy kman shwia) , b3d kda bn2ool 2n el promise da hirg3 users el el datatype bta3a users y3ny hirg3 array of User
  
  //  bnezwed ?limit=0 3shan  yeraga3 kol el users  mara wa7da
  const res = await fetch("https://dummyjson.com/users?limit=0"); 

  if (!res.ok) { //lw el promise ely rg3 failled hitl3 error 
    throw new Error("Failed to fetch users"); // through is a keyword in js btw2f el function lw 7sl error , Error da object no3o error , bsko b el catch w 23rdo
  }
  const data = await res.json(); // lw el promis rag3 succes hi7wl el data l object w y5znha f data // f object users mt5zn f data // de htrg3 el useres w el limit , w el skip w el total bs ana m3rfthomsh f el promise 3shan msh hst5dmhom (f fetchuseres f el userslice)
  return data; //bn3ml return b2a l el data 3shan 23f 2st5dm el data ely gwah
};