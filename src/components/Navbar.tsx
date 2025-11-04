import { Search, Menu } from "lucide-react";
import { Link } from "react-router";
import avatar from "../assets/avatar.png";

const Navbar = () => {
  return (
    <div className="min-w-full flex h-16 bg-gray-50 justify-between items-center px-5">
      <div className="flex items-center">
        <div className="mr-5">
          <Menu size={24} />
        </div>
        <div className="flex relative items-center">
          <input
            type="search"
            className="w-100 px-5 py-1 bg-gray-300 rounded outline-none"
            placeholder="Search"
          />
          <Search size={24} className="absolute inset-y-1 right-3" />
        </div>
      </div>
      <div className="flex gap-3 items-center">
        <Link to={"/profile"}>Profile</Link>
        <img src={avatar} className="w-12 rounded-full" alt="Avatar" />
      </div>
    </div>
  );
};

export default Navbar;
