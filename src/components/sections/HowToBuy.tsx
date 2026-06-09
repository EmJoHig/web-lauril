import React from "react";
import useBubbleBackground from "../../hooks/useBubbleBackground";

const steps = [
  {
    title: "Elegí Productos",
    text: "Navegá por nuestro catálogo web interactivo y seleccioná los productos para tu casa o negocio."
  },
  {
    title: "Consultanos",
    text: "Hacé clic en el botón de WhatsApp del producto o mandá un mensaje general directo desde la web."
  },
  {
    title: "Confirmamos Stock",
    text: "Revisamos la disponibilidad de formulación en fábrica y te presupuestamos tu pedido en minutos."
  },
  {
    title: "Coordinamos",
    text: "Coordinamos el envío directo a domicilio en La Plata o el retiro ágil por nuestro punto de venta."
  }
];

export default function HowToBuy() {
  useBubbleBackground("how-to-buy-bubbles", true, 28);

  return (
    <section className="relative overflow-hidden py-20 bg-gradient-to-tr from-slate-950 via-slate-900 to-rose-950 text-white">
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-red-950/70 via-rose-950/22 to-transparent pointer-events-none z-0" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent via-slate-950/28 to-white/90 pointer-events-none z-0" />
      <div
        id="how-to-buy-bubbles"
        className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-70"
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-white/0 via-red-500/5 to-black/10 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <h2 className="text-[38px] sm:text-[46px] font-black mb-3">
            ¿Cómo Comprar en Lauril?
          </h2>
          <p className="text-slate-300 text-[17px] sm:text-[21px] leading-relaxed">
            Hacer tu pedido te llevará un par de clics. Proceso veloz, directo y transparente.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="bg-white/5 border border-white/10 p-6 rounded-2xl text-center hover:bg-white/10 hover:scale-105 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-full bg-red-600 text-white flex items-center justify-center font-black text-[23px] mx-auto mb-4 group-hover:rotate-12 transition-transform duration-300">
                {index + 1}
              </div>
              <h3 className="font-bold text-[25px] mb-2">{step.title}</h3>
              <p className="text-[20px] text-slate-300 leading-relaxed">
                {step.text}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/15 max-w-3xl mx-auto flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left transition-all hover:bg-white/15 duration-300">
          <span className="text-[46px] animate-bounce">!</span>
          <div>
            <h4 className="font-bold text-white text-[21px] mb-1">
              Nota importante sobre el Stock
            </h4>
            <p className="text-[15px] text-slate-300 leading-relaxed">
              Debido a nuestra alta demanda de fabricación directa y variaciones de materias primas estacionales, el stock de algunos artículos especiales puede variar semanalmente. Te lo confirmamos al instante por WhatsApp.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
