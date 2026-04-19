import * as React from "react";
import { Instagram, MapPin, Phone, Clock } from "lucide-react";
import { CONTACT_INFO } from "../../data/constants";

const Footer = () => {
  return (
    <footer id="kontak" className="bg-cocoa-900 pt-20 pb-10 text-cream">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brick-600 font-bold text-cream">
                DRN
              </div>
              <p className="font-display text-2xl font-bold">Dapur Rasa Nusantara</p>
            </div>
            <p className="text-sm leading-relaxed text-cocoa-300">
              Menghadirkan kelezatan masakan khas Nusantara untuk momen spesial Anda. Cepat, lezat,
              dan terpercaya.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="font-display text-lg font-semibold">Tautan Cepat</h4>
            <ul className="space-y-3 text-sm text-cocoa-300">
              <li>
                <a href="#home" className="transition-colors hover:text-brick-400">Home</a>
              </li>
              <li>
                <a href="#menu" className="transition-colors hover:text-brick-400">Menu Unggulan</a>
              </li>
              <li>
                <a href="#testimoni" className="transition-colors hover:text-brick-400">Testimoni</a>
              </li>
              <li>
                <a href="#benefit" className="transition-colors hover:text-brick-400">Keunggulan</a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <h4 className="font-display text-lg font-semibold">Hubungi Kami</h4>
            <ul className="space-y-4 text-sm text-cocoa-300">
              <li>
                <a
                  href={CONTACT_INFO.links.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-3 transition-colors hover:text-brick-400"
                >
                  <Phone className="mt-1 h-4 w-4 shrink-0 text-brick-400" />
                  <span>{CONTACT_INFO.phone}</span>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-brick-400" />
                <span>{CONTACT_INFO.address}</span>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.links.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-3 transition-colors hover:text-brick-400"
                >
                  <Instagram className="mt-1 h-4 w-4 shrink-0 text-brick-400" />
                  <span>{CONTACT_INFO.instagram}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div className="space-y-6">
            <h4 className="font-display text-lg font-semibold">Jam Operasional</h4>
            <div className="flex items-start gap-3 text-sm text-cocoa-300">
              <Clock className="mt-1 h-4 w-4 shrink-0 text-brick-400" />
              <div>
                <p>Setiap Hari</p>
                <p>{CONTACT_INFO.hours}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-20 border-t border-cocoa-800 pt-8 text-center text-xs text-cocoa-500">
          <p>
            © {new Date().getFullYear()} Dapur Rasa Nusantara. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
