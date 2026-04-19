import * as React from "react";
import { ArrowRight, Star } from "lucide-react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Section, FadeIn } from "../ui/section";
import { getWhatsAppLink } from "../../utils/whatsapp";
import nasiAyam from "../../menu/nasi_ayam.jpg";

const Hero = () => {
  return (
    <Section id="home" className="relative pt-20 pb-20 md:pt-32 md:pb-32">
      {/* Background patterns */}
      <div className="absolute inset-0 -z-10 bg-hero opacity-60" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-grain opacity-20" aria-hidden="true" />

      <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <FadeIn className="space-y-8">
          <Badge variant="primary" className="py-1.5 px-4">
            Khas Nusantara & Terpercaya
          </Badge>

          <h1 className="font-display text-5xl font-bold leading-[1.1] text-cocoa-900 md:text-6xl lg:text-7xl">
            Cita Rasa <span className="text-brick-600 italic">Nusantara</span> untuk Setiap Acara
          </h1>

          <p className="max-w-xl text-lg leading-relaxed text-cocoa-600 md:text-xl">
            Pesan menu favorit Anda dalam hitungan menit. Tanpa ribet daftar, tinggal klik
            WhatsApp dan tim kami siap melayani kebutuhan catering Anda.
          </p>

          <div className="flex flex-wrap gap-4">
            <Button href={getWhatsAppLink()} target="_blank" size="lg" className="gap-2">
              Pesan Sekarang <ArrowRight size={18} />
            </Button>
            <Button href="#menu" variant="outline" size="lg">
              Lihat Menu Kami
            </Button>
          </div>

          <div className="flex items-center gap-6 pt-4">           
            <div>
              <div className="flex gap-1 text-orange-400">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} size={14} fill="currentColor" />
                ))}
              </div>
              <p className="text-sm font-medium text-cocoa-700">
                Dipercaya oleh <span className="font-bold">500+</span> Pelanggan Puas
              </p>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.2} className="relative">
          {/* Decorative elements */}
          <div className="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-brick-100/50 blur-3xl" />
          <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-cocoa-100/50 blur-3xl" />

          <div className="relative overflow-hidden rounded-[40px] border-4 border-white bg-white shadow-2xl transition-transform hover:scale-[1.02] duration-500">
            <img
              src={nasiAyam}
              alt="Paket catering Nusantara"
              className="h-[400px] w-full object-cover md:h-[500px]"
            />
            <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-white/90 p-5 backdrop-blur-sm shadow-lg border border-white/20">
              <div className="flex items-center justify-between mb-2">
                <Badge variant="secondary">Terpopuler</Badge>
                <p className="text-lg font-bold text-brick-600">Rp 25.000</p>
              </div>
              <h3 className="font-display text-xl font-bold text-cocoa-900">Nasi Box Ayam Bakar</h3>
              <p className="mt-1 text-sm text-cocoa-600 line-clamp-2">
                Ayam bakar madu bumbu rempah, sambal terasi, lalapan segar, dan nasi hangat pulen.
              </p>
              <a
                href={getWhatsAppLink("Nasi Box Ayam Bakar")}
                target="_blank"
                className="mt-4 flex items-center gap-1 text-sm font-bold text-brick-600 transition-all hover:gap-2"
              >
                Pesan via WhatsApp <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </FadeIn>
      </div>
    </Section>
  );
};

export default Hero;
