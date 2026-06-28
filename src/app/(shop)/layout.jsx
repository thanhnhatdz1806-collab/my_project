import Footer from "@/components/shop/Footer";
import Header from "@/components/shop/Header";

export default function ShopLayout({ children }) {
  return (
    <div className="bg-[#f8f9fa] text-slate-800 font-sans min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}