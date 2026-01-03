//27na hna rabtna req.6 f level 1 b ba2y requirments level 13shan lw ana 3mla sort aw filter mo3in 3la el posts f el home page w dost 3la post wdany 3kla sf7t el postdetails lma 2rg3 l el home page tany 2la2y nfs el sort aw el filter ely kont 3mlah

export interface Comment {
  id: number;
  body: string;
  postId: number;
  user: {
    id: number;
    username: string;
    fullName: string;
  };
}

export const fetchCommentsByPostId = async (postId: string | number): Promise<{ // el postid 5lenah string 3shan ay 7aga btrg3 mn el url aw mn  aw f el backtech btrg3 el data ka string , 5lenaha aw number 3shan el function de momken tosd5dam f ay 7ta tania w tb3tlaha el kema ka number
  comments: Comment[];
  total: number;
  skip: number;
  limit: number;
}> => {
  const res = await fetch(`https://dummyjson.com/posts/${postId}/comments`);
  
  if (!res.ok) {
    throw new Error("Failed to fetch comments");
  }

  const data = await res.json();
  return data;
};