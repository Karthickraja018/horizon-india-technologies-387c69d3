import TopBar from "@/components/common/TopBar";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import WhatsAppButton from "@/components/common/WhatsAppButton";
import MobileCTABar from "@/components/common/MobileCTABar";
import QuoteFormModal from "@/components/forms/QuoteFormModal";
import ScrollToTop from "@/components/common/ScrollToTop";
import type { Category } from "@/types";

export default function Layout({ children, categories = [] }: { children: React.ReactNode; categories?: Category[] }) {
  return (
    <div className="flex min-h-screen flex-col">
      <TopBar />
      <Navbar categories={categories} />
      <ScrollToTop />
      <main id="main" tabIndex={-1} className="flex-1 pb-20 md:pb-0 focus:outline-none">
        {children}
      </main>
      <Footer categories={categories} />
      <WhatsAppButton />
      <MobileCTABar />
      <QuoteFormModal categories={categories} />
    </div>
  );
}
