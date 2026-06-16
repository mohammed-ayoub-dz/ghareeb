import Footer from "@/modules/landing/footer";
import HeaderSection from "@/modules/landing/header";
import HeroSection from "@/modules/landing/hero-section";
import ProductSection from "@/modules/landing/products-section";

export default function Home() {
  return (
    <div className="w-full h-screen flex justify-start items-center  flex-col">
      <HeaderSection />
      <div className="h-full w-full bg-white relative">
        <div
          className="absolute inset-0 z-0"
          style={{
            background: "#ffffff",
            backgroundImage: "radial-gradient(circle at 1px 1px, rgba(0, 0, 0, 0.35) 1px, transparent 0)",
            backgroundSize: "20px 20px",
          }}
        />
        <HeroSection />
        <ProductSection />
      <Footer />
      </div>
    </div>
  );
}
