import Image from "next/image";

export function Preco() {
  return (
    <section
      className="flex min-h-screen flex-col items-center justify-center bg-[#0b0a08] px-4 py-16 md:py-20"
      aria-labelledby="preco-titulo"
    >
      {/* Título e intro (dados existentes) */}
      <h2
        id="preco-titulo"
        className="text-gold-gradient mb-4 text-center text-2xl font-bold uppercase tracking-wide md:text-3xl"
      >
        Preço especial por tempo limitado:
      </h2>
      <p className="mb-10 max-w-2xl text-center text-lg text-white md:mb-12">
        Por menos de 50 reais por mês, você vai superar o desafio do laço
        perfeito que você sempre sonhou.
      </p>

      {/* Wrapper do card: largura máxima 640px, centralizado */}
      <div className="relative w-full max-w-[640px]">
        {/* Card: fundo claro, borda dourada 1px, cantos grandes, sombra, padding */}
        <div className="relative rounded-2xl border border-[#f2c94c] bg-[#f5f5f5] px-6 py-8 text-center shadow-[0_6px_24px_rgba(0,0,0,0.25)] md:px-10 md:py-10">
          {/* Selo diagonal SUPER OFERTA: canto superior direito, absolute, 45° */}
          <span
            aria-label="Super oferta"
            className="absolute -right-12 top-6 z-10 rotate-45 select-none bg-red-600 px-10 py-2 font-bold uppercase tracking-wider text-white shadow-md md:-right-14 md:top-8"
          >
            SUPER OFERTA
          </span>

          {/* Logo toda preta */}
          <div className="flex justify-center">
            <Image
              src="/logo.png"
              alt="Braço de Ouro"
              width={240}
              height={72}
              className="h-auto w-full max-w-[220px] object-contain object-center brightness-0 md:max-w-[260px]"
              sizes="(max-width: 768px) 220px, 260px"
            />
          </div>

          <hr className="my-6 border-slate-200" />

          {/* Bloco de preço */}
          <p className="text-slate-500 text-sm">12x de</p>
          <p className="mt-1 text-5xl font-bold tracking-tight text-slate-900 md:text-6xl">
            R$ 83,25
          </p>
          <p className="mt-3 text-slate-500">ou R$ 97,00 à vista</p>

          {/* CTA: botão em degradê, h-14, acessível */}
          <div className="mt-7">
            <a
              href="#comprar"
              className="inline-flex h-14 w-full items-center justify-center rounded-lg bg-linear-to-r from-[#32d74b] to-[#0a8f3e] font-semibold uppercase tracking-wide text-white shadow-lg shadow-emerald-800/20 ring-1 ring-emerald-900/20 transition-opacity hover:opacity-95 hover:from-[#28c742] hover:to-[#087a35] focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-400/40"
            >
              Quero aprender o laço perfeito
            </a>
          </div>

          {/* Rodapé: linha + ícones de pagamento + bullets de garantia */}
          <hr className="my-7 border-slate-200" />
          <div className="grid grid-cols-3 gap-4 text-slate-500 text-[13px]">
            <div className="flex items-center justify-center gap-2">
              <span className="font-semibold">VISA</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <span className="font-semibold">Mastercard</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <span className="font-semibold">Pix</span>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-slate-500 text-xs">
            <span className="inline-flex items-center gap-2">
              ✓ Compra Segura
            </span>
            <span className="inline-flex items-center gap-2">
              ✓ Satisfação Garantida
            </span>
            <span className="inline-flex items-center gap-2">
              ✓ Privacidade Protegida
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
