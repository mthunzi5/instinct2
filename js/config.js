/* =========================================================
   INSTINCT 2 — Site configuration
   Edit the values below; every page reads from here.
   ========================================================= */

const SITE_CONFIG = {
  // Paste a booking/enquiry system URL (or a WhatsApp link, e.g.
  // "https://wa.me/27821234567") to send every "Book a Fitting"
  // button straight there in a new tab.
  // Leave empty ("") and buttons link to contact.html#enquiry instead.
  bookingUrl: "",

  // Store details — used across header, footer and contact page
  storeName: "Instinct 2",
  addressLine1: "West Walk Building, Shop 116",
  addressLine2: "405–407 Dr Pixley Kaseme Street (West St), Durban",
  // Full address string used to query the embedded map on contact.html —
  // keep in sync with addressLine1/addressLine2 above.
  mapQuery: "405-407 Dr Pixley Kaseme Street, Durban, South Africa",
  phone: "+27 00 000 0000",       // TODO: replace with real number
  whatsapp: "https://wa.me/27000000000", // TODO: replace with real WhatsApp link
  email: "info@instinct2.co.za",  // TODO: replace with real email

  hours: [
    { day: "Monday – Friday", time: "09:00 – 18:00" },
    { day: "Saturday",        time: "09:00 – 15:00" },
    { day: "Sunday",          time: "Closed" }
  ],

  social: {
    instagram: "#", // TODO
    facebook: "#",  // TODO
    tiktok: "#"     // TODO
  }
};
