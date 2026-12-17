import { Suspense } from "react";
import { CartProvider } from "./CartProvider";
import { Footer } from "./Footer";
import { Header } from "./Header";

function HeaderFallback() {
  return (
    <div className="h-16 border-b border-sise-black/[0.06] bg-sise-cream md:h-[4.25rem]" />
  );
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      <Suspense fallback={<HeaderFallback />}>
        <Header />
      </Suspense>
      <div className="flex flex-1 flex-col">{children}</div>
      <Footer />
    </CartProvider>
  );
}
