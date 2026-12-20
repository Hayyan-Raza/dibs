import {ArrowUpRight } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-[#242424] text-white mt-16">
      <div className="max-w-7xl mx-auto px-6 py-14">

        <div className="grid md:grid-cols-3 gap-10">

          <div>
            <h2 className="text-3xl font-bold">
              dibs.
            </h2>
            <p className="text-gray-400 text-sm mt-4 max-w-xs leading-6">
              A community where real people share honest experiences,
              discover products and connect through reviews.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Explore</h3>
            <div className="flex flex-col gap-3 text-sm text-gray-400">
              <a href="#features">Features</a>
              <a href="#feed">Community Feed</a>
              <a href="#top">Home</a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Join the Community</h3>
            <p className="text-sm text-gray-400 mb-4">
              Share your voice and discover what others think.
            </p>
            <a
              href="#feed"
              className="inline-flex items-center gap-2 bg-lime-400 text-black px-5 py-3 rounded-full text-sm font-semibold hover:bg-lime-300">
              Explore Dibs 
              <ArrowUpRight size={16} />
            </a>
          </div>

        </div>

        <div className="border-t border-gray-700 mt-8 pt-5">
          <p className="text-gray-400 text-sm">
            2026 Dibs. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;