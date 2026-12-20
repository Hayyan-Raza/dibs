import Searchbar from "./Searchbar";
import Logo from "./Logo";
import sampleImg from "../assets/sample.png";
import { House, Bell, MessageSquare } from "lucide-react";

export default function Navbar({ onOpenModal }) {
  return (
    <nav className="bg-zinc-800 flex items-center justify-between px-6 py-4">
      <div className="flex items-center gap-x-8">
        <Logo />
        <Searchbar />
      </div>
      <ul className="flex items-center gap-x-10">
        <li>
          <a href="#" aria-label="Home">
            <House color="#CCFF00" size={20} className="border border-b-amber-700 " />
          </a>
        </li>
        <li>
          <a href="#" aria-label="Notifications">
            <Bell color="#CCFF00" size={20} />
          </a>
        </li>
        <li>
          <a href="#" aria-label="Messages">
            <MessageSquare color="#CCFF00" size={20} />
          </a>
        </li>
      </ul>

      <div className="flex items-center gap-x-6">
        <button
          onClick={() => window.dispatchEvent(new Event("open-create-post-modal"))}
          className="bg-[#CCFF00] text-black font-medium px-4 py-2 rounded-full cursor-pointer hover:opacity-90 transition"
        >
          Post +
        </button>

        <a
          href="#"
          className="rounded-full overflow-hidden w-10 h-10 block shrink-0"
        >
          <img
            src={sampleImg}
            alt="User profile"
            className="h-full w-full object-cover"
          />
        </a>
      </div>
    </nav>
  );
}
