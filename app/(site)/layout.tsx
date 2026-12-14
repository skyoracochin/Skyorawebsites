import { LenisProvider } from "@/components/scroll/LenisProvider";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { FloatingContacts } from "@/components/site/FloatingContacts";

/**
 * Public site shell. The admin dashboard sits in its own route group with no
 * Lenis, no grain and no 3D, so it stays fast and dense.
 */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <LenisProvider>
      <Navbar />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
      <FloatingContacts />
    </LenisProvider>
  );
}
