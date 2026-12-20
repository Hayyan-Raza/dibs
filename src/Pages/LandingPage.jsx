
import Navbar from "../Components/Navbar";
import Features from "../Components/Features";
import Feed from "../Components/Feed";

function LandingPage() {
  return (
    <div className="bg-[#f6f7f9] min-h-screen">
      <Navbar variant="landing"/>

      <main>
        <section className="max-w-7xl mx-auto px-3  grid md:grid-cols-2 gap-5 items-center">

          <div>
            <p className="text-gray-500">VOICE OF CUSTOMER COMMUNITY</p>
            <h1 className="text-5xl font-bold mt-6 leading-tight">
              Share Insights.<br />
              Discover Reviews.<br />
              Connect with Real Voices.
            </h1>
            <p className="text-gray-600 mt-6">
              Share product experiences, discover honest reviews and connect
              with people who love technology.
            </p>
            <div className="flex gap-3 mt-7">
              <button className="bg-lime-400 px-6 py-3 rounded-full">
                Join dibs — Free
              </button>
              <a href="#feed" className="bg-white border px-6 py-3 rounded-full">
                Browse Reviews
              </a>
            </div>
          </div>

          <Feed/>
        </section>

        <Features />
      </main>
    </div>
  );
}

export default LandingPage;
