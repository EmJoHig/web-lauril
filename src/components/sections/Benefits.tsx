import React from "react";
import { Icons } from "../icons";
import factoryImage from "../../assets/fabrica-lauril.jpg";
import useBubbleBackground from "../../hooks/useBubbleBackground";
import benefitsBackground from "../../assets/backgrounds/cleaning-factory-products.png";

export default function Benefits() {
  useBubbleBackground("benefits-bubble-bg", true, 34);

  return (
    <section
      id="beneficios"
      className="relative overflow-hidden py-24 shimmer-bg border-b border-red-950/30"
    >
      <div
        className="absolute inset-0 bg-cover bg-center opacity-35 mix-blend-screen"
        style={{ backgroundImage: `url(${benefitsBackground})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-red-950/90 via-red-800/80 to-rose-950/88" />
      <div id="benefits-bubble-bg" className="absolute inset-0 overflow-hidden pointer-events-none z-0" />
      <div className="absolute left-0 top-24 h-72 w-72 rounded-full bg-red-500/20 blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute right-0 bottom-20 h-80 w-80 rounded-full bg-rose-500/18 blur-3xl pointer-events-none" />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-red-950/80 via-red-950/28 to-transparent pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent via-slate-950/28 to-slate-950/82 pointer-events-none" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-2xl sm:text-4xl uppercase tracking-[0.12em] text-red-100 font-black block mb-4 drop-shadow">
            ¿Por qué elegir Lauril?
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white drop-shadow">
            Comprá Directo de Fábrica
          </h2>
          <p className="text-red-50/90 text-lg sm:text-xl mt-2 leading-relaxed drop-shadow-sm">
            Garantizamos formulaciones de alta concentración y el mejor trato comercial en La Plata.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-8 lg:gap-12 items-center mb-16">
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-red-600/24 via-white/60 to-orange-400/20 blur-xl" />
            <div className="relative aspect-[9/10] overflow-hidden rounded-3xl border border-white/90 shadow-[0_28px_80px_rgba(127,29,29,0.24)] bg-slate-100 ring-1 ring-red-100/80">
              <img
                src={factoryImage}
                alt="Instalaciones de produccion de Lauril"
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-white/5" />
              <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-4 py-2 text-[11px] font-black uppercase tracking-widest text-slate-900 shadow-lg">
                Produccion propia
              </span>
            </div>
          </div>

          <div className="max-w-xl">
            <span className="text-xs uppercase tracking-widest text-red-100 font-extrabold block mb-3 drop-shadow">
              Elaboracion local
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-white mb-4 drop-shadow">
              Productos formulados y despachados directo desde fabrica
            </h3>
            <p className="text-red-50/90 text-lg sm:text-xl leading-relaxed drop-shadow-sm">
              Trabajamos con equipamiento propio para preparar productos de limpieza rendidores, controlar la calidad y responder con rapidez a hogares, comercios y empresas de La Plata.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              icon: "🏭",
              title: "Fábrica Propia",
              text: "Formulamos y controlamos cada etapa de producción para ofrecer productos efectivos, seguros y constantes.",
            },
            {
              icon: "💪",
              title: "Máximo Rendimiento",
              text: "Fórmulas concentradas que rinden más por litro y ayudan a reducir costos en hogares, comercios y empresas.",
            },
            {
              icon: "😊",
              title: "Atención Personalizada",
              text: "Te asesoramos por WhatsApp o en el local para que elijas el producto ideal según tu necesidad.",
            },
            {
              icon: "🚚",
              title: "Entrega Rápida",
              text: "Coordinamos repartos ágiles en La Plata y alrededores para que recibas tus productos sin demoras.",
            },
            {
              icon: "🏆",
              title: "Calidad Profesional",
              text: "Productos elegidos por lavaderos, consorcios, comercios y clientes que buscan limpieza real.",
            },
            {
              icon: "🏷️",
              title: "Precios Accesibles",
              text: "Venta directa de fábrica, sin intermediarios, para ofrecerte mejores precios todos los días.",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-3xl bg-white/95 p-7 border border-white/90 shadow-[0_18px_45px_rgba(127,29,29,0.14),0_2px_0_rgba(255,255,255,0.9)_inset] ring-1 ring-red-100/80 hover:shadow-[0_28px_70px_rgba(127,29,29,0.24)] hover:-translate-y-2 hover:border-red-200 transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-red-50 via-white to-orange-50 opacity-60 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative flex gap-5">
                <div className="w-16 h-16 rounded-2xl bg-red-50 flex items-center justify-center flex-shrink-0 text-4xl shadow-[inset_0_2px_8px_rgba(127,29,29,0.08),0_10px_22px_rgba(127,29,29,0.10)] group-hover:bg-red-600 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                  <span className="group-hover:scale-110 transition-transform duration-300">
                    {item.icon}
                  </span>
                </div>

                <div>
                  <h3 className="font-black text-slate-900 text-2xl mb-3 group-hover:text-red-600 transition-colors duration-200">
                    {item.title}
                  </h3>

                  <p className="text-slate-600 text-base leading-relaxed">
                    {item.text}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
