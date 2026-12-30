import Logo from "../Logo";
import { Menu } from "lucide-react";

function Header() {
  return (
    <header className="w-full border-b-2 border-gray-500">
      <div className="w-full px-6 md:px-50 h-24 text-gray-100 flex justify-between items-center max-w-full">
        <Logo variant="full" />
        <nav className="flex gap-2 md:gap-6 text-action-sm font-body items-center">
          <a className="hover:text-blue-200 hover:cursor-pointer hidden md:block">
            Home
          </a>
          <a className="hover:text-blue-200 hover:cursor-pointer hidden md:block">
            Blog
          </a>
          <button className="bg-gray-100 text-gray-800 px-4 rounded-full h-9">
            Começar
          </button>
          <button className="bg-gray-400 text-gray-100  px-2 rounded-full h-9 md:hidden">
            <Menu size={20} />
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Header;
