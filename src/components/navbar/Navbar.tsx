import SearchInput from "./SearchInput";
import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="w-full sticky top-0 z-50 bg-white px-2 py-2 border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4">
        
        <div className="flex items-center justify-between w-full sm:w-auto">
          <Link href="/" className="flex items-center shrink-0">
            <span className="text-base font-bold text-blue-600 lg:text-2xl">Posts E</span>
            <span className="text-base font-bold text-black lg:text-2xl">xplorer</span>
          </Link>

          <div className="w-8 h-8 rounded-full border shrink-0 sm:hidden">
            <img src="/images.jpg" className="w-full h-full rounded-full object-cover" alt="p" />
          </div>
        </div>

        <div className="w-full sm:flex-1 sm:max-w-md lg:max-w-2xl transition-all duration-300">
          <SearchInput />
        </div>

        <div className="hidden sm:flex items-center gap-3 shrink-0">
          <span className="text-sm font-medium text-gray-700 lg:text-lg">Hi, Ahmed</span>
          <div className="w-9 h-9 lg:h-12 lg:w-12 rounded-full border ">
            <img 
              src="/images.jpg" 
              className="w-full h-full rounded-full object-cover" 
              alt="profile" 
            />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;