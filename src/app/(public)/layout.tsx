import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-screen flex-col bg-[#111111] dark:bg-[#111111]">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
