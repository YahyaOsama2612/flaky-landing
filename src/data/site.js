/* Site-wide constants: order link, contacts, branches. */

export const ORDER_URL =
  "https://orderfood.keeto.org/home/restaurants/flaky/restaurant?fbclid=IwVERDUAWOIapleHRuA2FlbQIxMABwZG9mBWZkaWQWUUL6GTt7yZRYbM-P1ce9T6ZUoEkWj3NydGMGYXBwX2lkCjY2Mjg1NjgzNzkAAR9EHljZV7JUMHDXcf8Iq4Akhw2bRkIqoQKmz2bo7xNLDt97hYcRgPgzVuLgyA_aem_REz9fJFiU5CeYUZfOkk9BQ";

export const LOGO = "https://keetobcknd.keeto.org/uploads/restaurants/e7d45067-8eff-4705-a618-5b725f4ec32f.jpeg";

export const LINKS = {
  facebook: "https://www.facebook.com/Flaky.eg",
  instagram: "https://www.instagram.com/flaky.eg",
  website: "https://flakyeg.com",
  email: "mailto:flakyegypt@gmail.com",
};
export const PHONES = [
  { label: "012 10555571", tel: "+201210555571" },
  { label: "010 69969914", tel: "+201069969914" },
];
export const mapUrl = (q) => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
export const BRANCHES = [
  {
    name: { ar: "فرع مصطفى كامل", en: "Mostafa Kamel" },
    area: { ar: "سيدي جابر", en: "Sidi Gaber" },
    address: {
      ar: "4 السمان، مصطفى كامل وبولكلي، سيدي جابر، الإسكندرية",
      en: "4 El Samman St., Mostafa Kamel & Bolkly, Sidi Gaber, Alexandria",
    },
    map: mapUrl("4 السمان مصطفى كامل بولكلي سيدي جابر الإسكندرية"),
  },
  {
    name: { ar: "فرع الإقبال", en: "Al Iqbal" },
    area: { ar: "المنتزه", en: "Montaza" },
    address: {
      ar: "52 الإقبال، السيوف بحري، المنتزه، الإسكندرية",
      en: "52 Al Iqbal St., El Soyouf Bahri, Montaza, Alexandria",
    },
    map: mapUrl("52 Al Akbal, As Soyouf Bahri, Montaza, Alexandria, Egypt"),
  },
];
