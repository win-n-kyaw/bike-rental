import { Motorbike, Gauge, Users, BookCheck } from "lucide-react";
import { Link } from "react-router";

const Sidebar = () => {
  return (
    <div className="flex flex-col h-screen w-64 px-3 bg-cyan-100">
      <Link to={"/"} className="flex items-center">
        <Motorbike size={24} className="mx-1" />
        <h1 className="text-2xl py-4 font-extrabold">RentaBike</h1>
      </Link>
      <Link
        to={"/dashboard"}
        className="flex gap-2 items-center mt-3 pb-3 border-b-2"
      >
        <Gauge size={24} />
        <span>Dashboard</span>
      </Link>
      <Link
        to={"/bike-list"}
        className="flex gap-2 items-center mt-3 pb-3 border-b-2"
      >
        <Motorbike size={24} />
        <span>Bike List</span>
      </Link>
      <Link
        to={"/customers"}
        className="flex gap-2 items-center mt-3 pb-3 border-b-2"
      >
        <Users size={24} />
        <span>Customers</span>
      </Link>
      <Link
        to={"/bookings"}
        className="flex gap-2 items-center mt-3 pb-3 border-b-2"
      >
        <BookCheck size={24} />
        <span>Bookings</span>
      </Link>
    </div>
  );
};

export default Sidebar;
