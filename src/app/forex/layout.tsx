import ForexPrijava from "./components/ForexPrijava";

export const metadata = { robots: { index: false, follow: false } };

export default function ForexLayout({ children }: { children: React.ReactNode }) {
  return <ForexPrijava>{children}</ForexPrijava>;
}
