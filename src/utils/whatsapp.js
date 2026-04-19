export const getWhatsAppLink = (menuName = "") => {
  // Untuk project dummy, redirect ke wa.me saja
  const baseUrl = "https://wa.me/";
  if (!menuName) return baseUrl;

  const message = `Halo, saya ingin memesan catering Dapur Rasa Nusantara.\n\nMenu: ${menuName}\nJumlah: \nTanggal: `;
  return `${baseUrl}?text=${encodeURIComponent(message)}`;
};
