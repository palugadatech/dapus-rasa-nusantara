import * as React from "react";
import { MessageCircle, Send } from "lucide-react";
import { Button } from "../ui/button";
import { Section, FadeIn } from "../ui/section";
import { getWhatsAppLink } from "../../utils/whatsapp";

const CTA = () => {
  return (
    <Section className="pb-32">
      <FadeIn>
        <div className="relative overflow-hidden rounded-[48px] bg-brick-600 px-8 py-16 text-center text-cream shadow-2xl md:px-16 md:py-24">
          {/* Background patterns */}
          <div
            className="absolute inset-0 -z-10 bg-grain opacity-20"
            aria-hidden="true"
          />
          <div
            className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brick-500/50 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-brick-700/50 blur-3xl"
            aria-hidden="true"
          />

          <div className="mx-auto max-w-3xl space-y-8">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-cream/10 backdrop-blur-sm">
              <MessageCircle size={32} className="text-cream" />
            </div>

            <h2 className="font-display text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
              Siap Menghadirkan <span className="italic">Kelezatan</span> di Acara Anda?
            </h2>

            <p className="text-lg text-brick-100 md:text-xl">
              Klik tombol di bawah untuk terhubung langsung dengan admin kami via WhatsApp.
              Tanyakan ketersediaan menu dan dapatkan penawaran terbaik!
            </p>

            <div className="flex flex-col items-center gap-6 pt-4 sm:flex-row sm:justify-center sm:gap-8">
              <Button
                href={getWhatsAppLink()}
                target="_blank"
                variant="secondary"
                size="lg"
                className="w-full gap-2 sm:w-auto"
              >
                Pesan via WhatsApp Sekarang <Send size={18} />
              </Button>
              <div className="text-left">
                <p className="text-sm font-bold text-cream">Balasan Cepat</p>
                <p className="text-xs text-brick-200">Rata-rata respon 2-5 menit</p>
              </div>
            </div>
          </div>
        </div>
      </FadeIn>
    </Section>
  );
};

export default CTA;
