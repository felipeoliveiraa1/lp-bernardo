import {
  Hero,
  OQueVaiAprender,
  Lacador,
  Comparacao,
  Preco,
  Garantia,
  Bio,
  FAQ,
  Footer,
} from "./components";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <OQueVaiAprender />
      <Lacador />
      <Comparacao />
      <Preco />
      <Garantia />
      <Bio />
      <FAQ />
      <Footer />
    </main>
  );
}
