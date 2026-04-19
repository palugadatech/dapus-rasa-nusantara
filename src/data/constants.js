import nasiAyam from "../menu/nasi_ayam.jpg";
import rendang from "../menu/rendang.jpg";
import ikanRica from "../menu/ikan_rica.jpg";
import sate from "../menu/sate.jpg";

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "Testimoni", href: "#testimoni" },
  { label: "Kontak", href: "#kontak" },
];

export const MENUS = [
  {
    id: 1,
    name: "Nasi Box Ayam Bakar",
    price: "Rp 25.000",
    description: "Ayam bakar bumbu madu rahasia, sambal terasi, dan lalapan segar.",
    image: nasiAyam,
    popular: true,
  },
  {
    id: 2,
    name: "Nasi Box Rendang",
    price: "Rp 35.000",
    description: "Rendang sapi pilihan dengan bumbu rempah kental yang meresap.",
    image: rendang,
  },
  {
    id: 3,
    name: "Nasi Box Ikan Rica",
    price: "Rp 30.000",
    description: "Ikan fillet dengan bumbu rica-rica pedas segar khas Manado.",
    image: ikanRica,
  },
  {
    id: 4,
    name: "Sate Daging Spesial",
    price: "Rp 32.000",
    description: "Sate daging pilihan dengan bumbu kacang gurih dan lontong.",
    image: sate,
  },
];

export const BENEFITS = [
  {
    title: "Bahan Selalu Segar",
    description: "Belanja harian dari pasar lokal untuk rasa terbaik.",
    icon: "Leaf",
  },
  {
    title: "Resep Tradisional",
    description: "Dimasak dengan teknik rumahan khas Nusantara.",
    icon: "Utensils",
  },
  {
    title: "Pengiriman Tepat Waktu",
    description: "Catering hadir sesuai jadwal acara Anda.",
    icon: "Clock",
  },
];

export const TESTIMONIALS = [
  {
    name: "Tia K.",
    role: "Admin Office",
    quote: "Pesan untuk rapat kantor, semua suka. Tinggal klik WA, langsung beres.",
  },
  {
    name: "Hendra Wijaya",
    role: "Pengusaha",
    quote: "Rasanya juara. Packaging rapi dan datang tepat waktu.",
  },
  {
    name: "Lina S.",
    role: "Ibu Rumah Tangga",
    quote: "Tidak ribet. Menunya jelas dan cepat responnya.",
  },
];

export const CONTACT_INFO = {
  phone: "WhatsApp Admin",
  address: "Jakarta, Indonesia",
  instagram: "@dapurrasanusantara",
  hours: "08.00 - 20.00 WIB",
  links: {
    whatsapp: "https://wa.me/",
    instagram: "https://instagram.com/",
  }
};
