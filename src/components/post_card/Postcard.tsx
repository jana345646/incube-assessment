import { BiLike, BiDislike } from "react-icons/bi";
import { IoMdEye } from "react-icons/io";
import type { Post } from "@/lib/apiPosts"; 
import type { User } from "@/lib/apiUsers"; 
import Link from "next/link"; 

interface PostCardProps {
  post: Post; 
  users: User[]; 
  onTagClick?: (tag: string) => void;
  searchQuery: string; 
  // 1. التعديل: إضافة selectedTag للـ Interface
  selectedTag: string | null; 
}

const Postcard = ({ post, onTagClick, users, searchQuery, selectedTag }: PostCardProps) => { 

  const author = users.find((u) => u.id === post.userId);
  
  const authorName = author 
    ? `${author.firstName} ${author.lastName}` 
    : `Loading User (${post.userId})...`;

  const renderHighlightedTitle = (title: string, query: string) => {
    if (!query.trim()) return title;

    const regex = new RegExp(`(${query})`, "gi"); 
    const parts = title.split(regex); 

    return (
      <>
        {parts.map((part, index) => 
          part.toLowerCase() === query.toLowerCase() ? (
            <mark key={index} className="bg-yellow-200 text-black rounded-sm px-0.5">
              {part}
            </mark>
          ) : (
            part
          )
        )}
      </>
    );
  }

  return (
    <div className="w-[95%] mx-auto bg-white border border-gray-100 rounded-lg p-3 mb-3 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex flex-col w-full">
        
        <div className="flex justify-between items-start gap-2 mb-1">
          <h3 className="text-sm font-bold text-blue-600 leading-tight flex-1 md:text-lg lg:text-2xl">
            <Link href={`/posts/${post.id}`} className="hover:text-blue-500 cursor-pointer">
              {renderHighlightedTitle(post.title, searchQuery)}
            </Link>
          </h3>
          <span className="text-[10px] text-gray-400 shrink-0">#{post.id}</span>
        </div>
        
        <p className="text-[11px] text-gray-400 mb-2 md:text-sm lg:text-base">
          {authorName}
        </p>

        <p className="text-xs text-gray-600 line-clamp-2 break-words mb-3 md:text-sm">
          {post.body}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-gray-50">
          <div className="flex gap-3 text-[10px] text-gray-500 md:text-xs">
            <span className="flex items-center gap-1"><BiLike /> {post.reactions.likes}</span>
            <span className="flex items-center gap-1"><BiDislike /> {post.reactions.dislikes}</span>
            <span className="flex items-center gap-1"><IoMdEye /> {post.views}</span>
          </div>

          {/* 2 & 3. التعديل: إضافة الـ map مع الـ onClick والـ className المظبوط */}
          <div className="flex gap-1 flex-wrap">
            {post.tags.map((tag: string) => (
              <span 
                key={tag} 
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation(); // عشان الكارت نفسه ميتفتحش لما تدوسي على التاج
                  if (onTagClick) onTagClick(tag);
                }}
                className={`cursor-pointer px-2 py-1 rounded text-[10px] transition-colors
                  ${selectedTag === tag ? 'bg-blue-600 text-white' : 'bg-gray-100 text-blue-500'}`}
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Postcard;