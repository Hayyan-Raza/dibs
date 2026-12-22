
import { Users, Search, MessageCircle } from "lucide-react";

function Features() {
  return (
    <section id="features" className="max-w-6xl mx-auto px-6 py-12">
      <div className="grid md:grid-cols-3 gap-18">

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <Users size={28} className="text-lime-600 mb-4" />
          <h3 className="font-bold text-lg">Real Customer Reviews</h3>
          <p className="text-gray-500 text-sm mt-2">
            Explore honest feedback and experiences from real users.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <Search size={28} className="text-lime-600 mb-4" />
          <h3 className="font-bold text-lg">Easy Discovery</h3>
          <p className="text-gray-500 text-sm mt-2">
            Find products and reviews using relevant tags.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <MessageCircle size={28} className="text-lime-600 mb-4" />
          <h3 className="font-bold text-lg">Join Discussions</h3>
          <p className="text-gray-500 text-sm mt-2">
            Share opinions, discuss products and connect with others.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Features;