import * as React from "react";
import { MessageCircle } from "lucide-react";
import { MENUS } from "../../data/constants";
import { getWhatsAppLink } from "../../utils/whatsapp";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Section, FadeIn } from "../ui/section";

const Menu = () => {
  return (
    <Section id="menu" className="bg-cream/50">
      <div className="text-center space-y-4 mb-16">
        <Badge variant="outline">Daftar Menu</Badge>
        <h2 className="font-display text-4xl font-bold text-cocoa-900 md:text-5xl">
          Pilih Menu Favorit Anda
        </h2>
        <p className="max-w-2xl mx-auto text-cocoa-600">
          Semua menu kami dibuat fresh setiap hari menggunakan bahan berkualitas tinggi dan resep
          asli Nusantara. Klik tombol untuk pesan langsung.
        </p>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {MENUS.map((menu, index) => (
          <FadeIn key={menu.id} delay={index * 0.1}>
            <Card className="group h-full flex flex-col hover:border-brick-200 transition-colors duration-300">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={menu.image}
                  alt={menu.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {menu.popular && (
                  <Badge className="absolute top-4 right-4 bg-brick-600 text-cream border-none">
                    Best Seller
                  </Badge>
                )}
              </div>
              <CardContent className="pt-6 flex-1 flex flex-col">
                <div className="mb-4 flex-1">
                  <h3 className="font-display text-xl font-bold text-cocoa-900 mb-2">
                    {menu.name}
                  </h3>
                  <p className="text-sm text-cocoa-600 leading-relaxed">
                    {menu.description}
                  </p>
                </div>
                <div className="mt-auto pt-6 border-t border-cocoa-50 flex items-center justify-between">
                  <p className="text-lg font-bold text-brick-600">{menu.price}</p>
                  <Button
                    href={getWhatsAppLink(menu.name)}
                    target="_blank"
                    size="sm"
                    variant="outline"
                    className="rounded-full px-4 h-9"
                  >
                    Pesan
                  </Button>
                </div>
              </CardContent>
            </Card>
          </FadeIn>
        ))}
      </div>

      <div className="mt-16 text-center">
        <p className="text-sm text-cocoa-500 mb-6 italic">
          * Untuk pemesanan dalam jumlah besar (di atas 50 box), harap hubungi kami H-2.
        </p>
        <Button
          href={getWhatsAppLink("Custom Order / Tanya Menu Lain")}
          target="_blank"
          variant="ghost"
          className="gap-2"
        >
          <MessageCircle size={18} className="text-brick-600" />
          Tanya Menu Lainnya? Hubungi Admin
        </Button>
      </div>
    </Section>
  );
};

export default Menu;
