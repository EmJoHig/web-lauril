export function getWhatsAppProductLink(productName: string) {
  const message = encodeURIComponent(
    `Hola Lauril, me gustaría consultar por el producto: ${productName}. ¿Tienen stock disponible en fábrica?`
  );
  return `https://wa.me/5492213188915?text=${message}`;
}

export function getWhatsAppGeneralLink() {
  const message = encodeURIComponent(
    "Hola Lauril, estoy visitando su catálogo web y quisiera hacer una consulta sobre los productos y envíos en La Plata."
  );
  return `https://wa.me/5492213188915?text=${message}`;
}
