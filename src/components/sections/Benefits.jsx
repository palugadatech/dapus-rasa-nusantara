import * as React from "react";
import { Leaf, Utensils, Clock } from "lucide-react";
import { BENEFITS } from "../../data/constants";
import { Section, FadeIn } from "../ui/section";
import { Badge } from "../ui/badge";

const iconMap = {
  Leaf: Leaf,
  Utensils: Utensils,
  Clock: Clock,
};

const Benefits = () => {
  return (
    <Section id="benefit">
      <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
        <FadeIn className="space-y-6">
          <Badge variant="outline">Kenapa Memilih Kami?</Badge>
          <h2 className="font-display text-4xl font-bold text-cocoa-900 md:text-5xl leading-tight">
            Kualitas <span className="text-brick-600">Terbaik</span> untuk Kepercayaan Anda
          </h2>
          <p className="text-lg text-cocoa-600 max-w-lg">
            Kami memahami bahwa setiap acara berharga. Itulah sebabnya kami hanya memberikan yang
            terbaik dalam setiap porsinya.
          </p>
          <div className="pt-6 grid gap-8 sm:grid-cols-2">
            <div className="bg-white p-6 rounded-3xl border border-cocoa-100 shadow-soft">
              <p className="text-4xl font-bold text-brick-600 mb-2">100%</p>
              <p className="text-sm font-semibold text-cocoa-900 uppercase tracking-wider">
                Bahan Organik
              </p>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-cocoa-100 shadow-soft">
              <p className="text-4xl font-bold text-brick-600 mb-2">500+</p>
              <p className="text-sm font-semibold text-cocoa-900 uppercase tracking-wider">
                Event Tersaji
              </p>
            </div>
          </div>
        </FadeIn>

        <div className="space-y-6">
          {BENEFITS.map((benefit, index) => {
            const Icon = iconMap[benefit.icon];
            return (
              <FadeIn key={benefit.title} delay={index * 0.1}>
                <div className="group flex items-start gap-6 rounded-[32px] border border-transparent bg-white p-8 transition-all duration-300 hover:border-cocoa-100 hover:shadow-soft">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brick-50 text-brick-600 transition-colors group-hover:bg-brick-600 group-hover:text-cream">
                    <Icon size={28} />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display text-xl font-bold text-cocoa-900">
                      {benefit.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-cocoa-600">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </Section>
  );
};

export default Benefits;
