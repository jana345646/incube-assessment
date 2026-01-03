export interface Post {   //this is an interface (interface is a datatype or something that shows us the properties that must be in any post and its datatypes) , so interface is a datatype its name is post so any object its datatype is post must have this properties with its datatypes (each post)
  id: number; // da el id bta3 kol post
  title: string;
  body: string;
  tags: string[];
  reactions: { likes: number; dislikes: number; };
  views: number;
  userId: number; // da el id bta3 el user ely kateb el post da 
}

export const getPosts = async (): Promise<{ // getpost is a function that will return a promise due to that we used async (promise returns the 4 things inside it if its state is true) , in this lines w tell typescript that this is the data that will be returned an its data type (whole data)
  posts: Post[];
  total: number;
  skip: number;
  limit: number;
}> => {
  const res = await fetch("https://dummyjson.com/posts"); // fetch is a function (like the get method) , fetch btrg3 promise w bt5zno f res , lw el promise da rag3 failled hitl3 error 8eer kda hirg3 el response f shakl json , await 2stana lma el promise yegy w 5zno f res.
  if (!res.ok) {
    throw new Error("Failed to fetch posts");
  }
  const data = await res.json(); // bt7awl el data mn json l object
  return data;
};
