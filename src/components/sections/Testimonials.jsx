import * as React from "react";
import { Quote, Star, User } from "lucide-react";
import { TESTIMONIALS } from "../../data/constants";
import { Section, FadeIn } from "../ui/section";
import { Badge } from "../ui/badge";
import { Card, CardContent } from "../ui/card";

const Testimonials = () => {
  return (
    <Section id="testimoni" className="bg-cocoa-50/50">
      <div className="text-center space-y-4 mb-16">
        <Badge variant="outline">Testimoni</Badge>
        <h2 className="font-display text-4xl font-bold text-cocoa-900 md:text-5xl">
          Cerita Mereka Tentang Kami
        </h2>
        <p className="max-w-2xl mx-auto text-cocoa-600">
          Kepuasan Anda adalah kebahagiaan kami. Berikut adalah pengalaman nyata dari para
          pelanggan setia Dapur Rasa Nusantara.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {TESTIMONIALS.map((item, index) => (
          <FadeIn key={item.name} delay={index * 0.1} className="h-full">
            <Card className="h-full border-none shadow-soft hover:shadow-card transition-shadow duration-300">
              <CardContent className="pt-8 space-y-6">
                <div className="flex gap-1 text-orange-400">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} size={14} fill="currentColor" />
                  ))}
                </div>
                <div className="relative">
                  <Quote className="absolute -top-4 -left-2 h-10 w-10 text-brick-100 opacity-50 -z-10" />
                  <p className="text-lg leading-relaxed text-cocoa-700 italic">
                    “{item.quote}”
                  </p>
                </div>
                <div className="flex items-center gap-4 border-t border-cocoa-50 pt-6">
                  <div>
                    <h4 className="font-bold text-cocoa-900">{item.name}</h4>
                    <p className="text-xs font-medium text-cocoa-500 uppercase tracking-wider">
                      {item.role}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
};

export default Testimonials;
