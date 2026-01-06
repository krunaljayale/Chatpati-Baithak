import React from "react";
import {
  Download,
  UtensilsCrossed,
  Rocket,
  Star,
  MapPin,
} from "lucide-react";

export default function Home() {
  const APK_DOWNLOAD_URL = "/chatpati-baithak_v1.apk";

  return (
    <div className="min-h-screen bg-orange-50 font-sans text-gray-800 overflow-x-hidden">
      {/* --- Navbar --- */}
      <nav className="flex items-center justify-between px-4 sm:px-6 py-4 bg-white shadow-sm sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="text-xl sm:text-2xl font-extrabold text-red-600 truncate">
            Chatpati Baithak
          </div>
        </div>
        <a
          href={APK_DOWNLOAD_URL}
          download
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-full font-medium transition-all text-xs sm:text-sm whitespace-nowrap shadow-md"
        >
          Download App
        </a>
      </nav>

      {/* --- Hero Section --- */}
      <header className="container mx-auto px-4 sm:px-6 py-12 md:py-20 flex flex-col md:flex-row items-center">
        <div className="md:w-1/2 mb-12 md:mb-0 text-center md:text-left z-10">
          <div className="inline-block bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm font-semibold mb-4 border border-orange-200">
            📍 Now serving in Paratwada
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight mb-6 text-gray-900">
            Craving something <br />
            <span className="text-red-600">Chatpati?</span>
          </h1>
          <p className="text-base sm:text-lg text-gray-600 mb-8 max-w-lg mx-auto md:mx-0 leading-relaxed">
            From <b>Chaat ka Chaska</b> to <b>Italian Delight</b>. Get
            Paratwada's favorite food delivered hot and fresh to your doorstep.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a
              href={APK_DOWNLOAD_URL}
              download
              className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-red-200 transition-all transform hover:-translate-y-1 active:scale-95"
            >
              <Download size={24} />
              Download App
            </a>
          </div>
          <p className="mt-4 text-xs sm:text-sm text-gray-500">
            *Get exclusive deals only on the app
          </p>
        </div>

        <div className="md:w-1/2 flex justify-center relative w-full">
          <div className="absolute top-0 right-0 md:right-10 w-48 h-48 md:w-72 md:h-72 bg-red-200 rounded-full mix-blend-multiply filter blur-xl opacity-60 animate-blob"></div>
          <div className="absolute bottom-0 left-0 md:left-10 w-48 h-48 md:w-72 md:h-72 bg-yellow-200 rounded-full mix-blend-multiply filter blur-xl opacity-60 animate-blob animation-delay-2000"></div>

          <div className="relative z-10 bg-white border-[6px] md:border-8 border-gray-900 h-[500px] w-[280px] sm:w-[300px] md:h-[600px] rounded-[2.5rem] md:rounded-[3rem] shadow-2xl overflow-hidden flex items-center justify-center bg-gray-50">
            <img
              src="/mobile-preview.jpg"
              alt="App Screenshot"
              className="object-cover h-full w-full"
            />
          </div>
        </div>
      </header>

      {/* --- NEW: Popular Items Grid (Visual Appeal) --- */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold mb-8 text-center text-gray-900">
            Customer Favorites
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {/* These are placeholders. You can replace the emoji with actual <img> tags later */}
            <FoodItem title="Spicy Paneer Pizza" price="₹199" emoji="🍕" />
            <FoodItem title="Veg Cheese Burger" price="₹99" emoji="🍔" />
            <FoodItem title="Veg Hakka Noodles" price="₹140" emoji="🍜" />
            <FoodItem title="Club Sandwich" price="₹120" emoji="🥪" />
          </div>
        </div>
      </section>

      {/* --- Menu Categories --- */}
      <section className="bg-orange-50 py-16 md:py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-gray-900">
              Full Menu Categories
            </h2>
            <p className="text-gray-500">From snacks to full course meals.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <MenuTag label="Chaat ka Chaska" emoji="🥗" />
            <MenuTag label="Italian Delight" emoji="🍕" />
            <MenuTag label="Incredible South" emoji="🥘" />
            <MenuTag label="Rolls 'N' Bun" emoji="🍔" />
            <MenuTag label="China Town" emoji="🍜" />
            <MenuTag label="Marathi Thaska" emoji="🌶️" />
            <MenuTag label="House of Dessert" emoji="🍦" />
            <MenuTag label="Mocktails" emoji="🍹" />
          </div>
        </div>
      </section>

      {/* --- NEW: How to Install (Crucial for APKs) --- */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="bg-blue-50 rounded-3xl p-8 md:p-12 border border-blue-100">
            <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center text-gray-900">
              How to Install the App?
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <StepCard
                number="1"
                title="Download APK"
                desc="Click the download button above. The file is lightweight and safe."
              />
              <StepCard
                number="2"
                title="Allow Install"
                desc="If prompted, allow installation from 'Unknown Sources' in your settings."
              />
              <StepCard
                number="3"
                title="Order & Eat"
                desc="Open the app, browse the menu, and place your first order!"
              />
            </div>
          </div>
        </div>
      </section>

      {/* --- Features Section --- */}
      <section className="bg-orange-50 py-16 md:py-20">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 md:gap-12">
            <FeatureCard
              icon={<Rocket className="text-red-500" size={32} />}
              title="Super Fast Delivery"
              desc="Hungry? We don't make you wait. Hot food delivered in record time."
            />
            <FeatureCard
              icon={<UtensilsCrossed className="text-red-500" size={32} />}
              title="Hygiene First"
              desc="Prepared with love and care in our sanitized kitchen."
            />
            <FeatureCard
              icon={<Star className="text-red-500" size={32} />}
              title="Best Rates"
              desc="Enjoy the same great prices as our outlet, with exclusive app-only discounts."
            />
          </div>
        </div>
      </section>

      {/* --- NEW: Testimonials (Social Proof) --- */}
      <section className="bg-white py-16 border-t border-gray-100">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold mb-12 text-center text-gray-900">
            Paratwada Loves Us ❤️
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <ReviewCard
              name="Rohan K."
              review="Finally a good food app in Paratwada! The pizza was hot and delivery was super fast."
              rating={5}
            />
            <ReviewCard
              name="Priya S."
              review="I love the Chaat options. It's so easy to order for kitty parties now."
              rating={5}
            />
            <ReviewCard
              name="Amit D."
              review="Great interface and very polite delivery riders. Highly recommended!"
              rating={4}
            />
          </div>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="bg-gray-900 text-white py-12 text-center">
        <div className="flex flex-col items-center gap-6">
          <a
            href={APK_DOWNLOAD_URL}
            className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-full font-bold text-lg shadow-lg hover:shadow-red-500/20 transition-all"
          >
            Download Now
          </a>

          <div className="flex gap-6 text-gray-400">
            <a href="#" className="hover:text-white transition-colors">
              Terms
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Support
            </a>
          </div>

          <a
            href="https://share.google/bpg9QGCmb6Je6YLkA"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex justify-center items-center gap-2 text-orange-400 hover:text-orange-300 hover:underline transition-all cursor-pointer"
          >
            <MapPin size={20} />
            <span className="font-medium">
              Paratwada, Amravati (Get Directions)
            </span>
          </a>

          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Chatpati Baithak. <br /> Designed
            by Krunal Jayale.
          </p>
        </div>
      </footer>
    </div>
  );
}

// --- Helper Components ---

function MenuTag({ label, emoji }: { label: string; emoji: string }) {
  return (
    <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm hover:border-orange-300 hover:shadow-md transition-all">
      <div className="text-3xl mb-2">{emoji}</div>
      <div className="font-semibold text-gray-700 text-sm sm:text-base">
        {label}
      </div>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div className="p-6 md:p-8 rounded-2xl bg-white shadow-sm hover:shadow-md transition-shadow border border-orange-100">
      <div className="mb-4 bg-red-50 w-12 h-12 md:w-14 md:h-14 rounded-lg flex items-center justify-center">
        {icon}
      </div>
      <h3 className="text-lg md:text-xl font-bold mb-2 md:mb-3 text-gray-900">
        {title}
      </h3>
      <p className="text-sm md:text-base text-gray-600 leading-relaxed">
        {desc}
      </p>
    </div>
  );
}

function FoodItem({
  title,
  price,
  emoji,
}: {
  title: string;
  price: string;
  emoji: string;
}) {
  return (
    <div className="bg-gray-50 rounded-2xl p-4 text-center hover:bg-orange-50 transition-colors cursor-default">
      <div className="text-5xl mb-3 transform hover:scale-110 transition-transform">
        {emoji}
      </div>
      <h3 className="font-bold text-gray-800">{title}</h3>
      {/* <p className="text-red-600 font-bold mt-1">{price}</p> */}
    </div>
  );
}

function StepCard({
  number,
  title,
  desc,
}: {
  number: string;
  title: string;
  desc: string;
}) {
  return (
    <div className="text-center">
      <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
        {number}
      </div>
      <h3 className="font-bold text-lg mb-2 text-gray-900">{title}</h3>
      <p className="text-sm text-gray-600">{desc}</p>
    </div>
  );
}

function ReviewCard({
  name,
  review,
  rating,
}: {
  name: string;
  review: string;
  rating: number;
}) {
  return (
    <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
      <div className="flex gap-1 mb-3 text-yellow-400">
        {[...Array(rating)].map((_, i) => (
          <Star key={i} size={16} fill="currentColor" />
        ))}
      </div>
      <p className="text-gray-600 text-sm mb-4 italic">"{review}"</p>
      <p className="font-bold text-gray-900 text-sm">- {name}</p>
    </div>
  );
}
