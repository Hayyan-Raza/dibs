import Features from "../Components/Features";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

function LandingPage() {
  return (
   <div 
    className=" min-h-screen"
    style={{
      backgroundImage: "url('background_image.jpg')",
      backgroundSize: "cover",
      backgroundPosition: "center",
    }}
    >

      <main>
        <Navbar variant="landing"/>
        <section className="max-w-7xl mx-auto px-6 pt-28 pb-12 grid md:grid-cols-2 gap-18 items-center">

          <div>
            <p className="text-3xl text-gray-500 font-bold ">VOICE OF CUSTOMER COMMUNITY</p>
            <h1 className="text-5xl font-bold mt-6 leading-tight">
              Share Insights.<br />
              Discover Reviews.<br />
              Connect with Real Voices.
            </h1>
            <p className="text-xl text-gray-600 mt-6">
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

          <img src="landing_page.jpg" alt="Landing Page" className="w-full h-[750px] object-cover rounded-2xl shadow-lg"/> 
        </section>

        <Features />
        <Footer />
      </main>
    </div>
  );
}

export default LandingPage;
