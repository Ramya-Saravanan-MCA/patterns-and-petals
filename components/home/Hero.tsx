import { playfair } from "@/app/layout";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-[#F5EBDD]">
      <div className="text-center">
        <h1
          className={`${playfair.className} text-7xl text-[#3D2B1F]`}
        >
          Patterns & Petals
        </h1>

        <p className="mt-4 text-xl text-[#5A4637]">
          Elegant Mehndi & Aari Artistry
        </p>

        <button className="mt-8 bg-[#B8863B] text-white px-6 py-3 rounded-full">
          Book Now
        </button>
      </div>
    </section>
  );
}