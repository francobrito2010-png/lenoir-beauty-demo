/* =====================================================================
   LENOIR BEAUTY — datos reales del salón (fuente indicada en cada bloque).
   Precios y duraciones: agenda online Salonkee del salón (dic. 2026).
   Todo lo que hay que confirmar con la clienta va marcado  // CONFIRMAR
   ===================================================================== */
window.LB = {
  name: "Lenoir Beauty",
  booking: {
    de: "https://salonkee.ch/salon/lenoir-beauty?lang=de",
    en: "https://salonkee.ch/salon/lenoir-beauty?lang=en"
  },
  giftcard: "https://salonkee.ch/salon/lenoir-beauty/gift-card",
  app: "https://apps.apple.com/us/app/lenoir-beauty/id6757949841",
  appAndroid: "https://play.google.com/store/apps/details?id=ch.lenoirbeauty.app",
  subscriptions: "https://salonkee.ch/salon/lenoir-beauty/subscriptions",
  /* Gutscheine en Salonkee: importes y motivos reales (dic. 2026) */
  giftAmounts: [50, 75, 100],
  instagram: "https://www.instagram.com/lenoirbeautyandmakeup/",
  tiktok: "https://www.tiktok.com/@lenoirbeautyandmakeup",
  facebook: "https://www.facebook.com/lenoirbeautyandmakeup",
  phone: "+41765629175",            // CONFIRMAR (Salonkee muestra +41 78 210 02 80)
  phoneLabel: "+41 76 562 91 75",
  email: "info@lenoirbeauty.ch",
  address: "Rennweg 22, 8001 Zürich",
  mapsLink: "https://www.google.com/maps/place/Lenoir+Beauty/@47.3729379,8.5397991,17z/data=!3m1!4b1!4m6!3m5!1s0x479aa15ce603e2a1:0x72f3d84de2e38488!8m2!3d47.3729379!4d8.5397991!16s%2Fg%2F11fsrxx691",
  mapsEmbed: "https://www.google.com/maps?q=Lenoir+Beauty,+Rennweg+22,+8001+Z%C3%BCrich&z=16&output=embed",
  uid: "CHE-374.972.475",
  // Horario de Salonkee/Treatwell (la web actual dice otro) // CONFIRMAR
  // [día JS 0=domingo, abre, cierra]
  hours: [[1, "10:00", "19:00"], [2, "09:00", "18:00"], [3, "10:00", "19:00"], [4, "10:00", "19:00"], [5, "10:00", "19:00"], [6, "09:00", "18:00"], [0, null, null]],
  ratings: [
    { src: "Treatwell", score: "4,9", count: "1’948", url: "https://www.treatwell.ch/ort/lenoir-beauty/" },
    { src: "Salonkee", score: "5,0", count: "23", url: "https://salonkee.ch/salon/lenoir-beauty?lang=de" },
    { src: "Google", score: "4,7", count: "42", url: "https://www.google.com/maps/place/Lenoir+Beauty/@47.3729379,8.5397991,17z/data=!3m1!4b1!4m6!3m5!1s0x479aa15ce603e2a1:0x72f3d84de2e38488!8m2!3d47.3729379!4d8.5397991!16s%2Fg%2F11fsrxx691" }
  ],
  // Reseñas verificadas, copiadas tal cual (nombre de pila + plataforma)
  /* Opiniones reales, sin cambios (Treatwell y Salonkee, dic. 2026). svc/by = tratamiento y profesional según la plataforma */
  reviews: [
    { text: "Ich würde mehr Sterne geben, wenn es möglich wäre. Katia‘s Arbeit ist einfach perfekt! Meine Nägel sehen jedesmal super aus und sie halten immer sehr gut.", who: "Mariam", src: "Treatwell", svc: "Gel Manicure", by: "Katia" },
    { text: "The best nail salon in Zurich! They do the manicure and pedicure so good! And they’re all super nice always.", who: "Victoria", src: "Salonkee" },
    { text: "I had a very nice experience. Finally my nails look very nice despite that they are usually weak and short. Now I have beautiful and long nails that I am proud of.", who: "Agnieszka", src: "Treatwell", svc: "Gel Manicure", by: "Katia" },
    { text: "Miranda is absolutely lovely, friendly, and welcoming. She made my experience even better!", who: "Jasmine", src: "Salonkee", by: "Miranda" },
    { text: "Very nice atmosphere and beauticians, would recommend.", who: "Yeva", src: "Treatwell", svc: "Augenbrauenlaminierung", by: "Giulia" },
    { text: "Super danke wie immer. Komme bald wieder.", who: "Livia", src: "Treatwell", svc: "Gel Manicure", by: "Eleonora" },
    { text: "Absolut perfekt!!", who: "Noemi", src: "Salonkee" },
    { text: "Super wie jedesmal 😍", who: "Laura", src: "Treatwell", svc: "Gel Pedicure" }
  ],

  /* Servicios: v = [minutos, CHF, variante DE, variante EN] (fuente: Salonkee) */
  services: [
    { id: "nails", de: "Nägel", en: "Nails", img: "nails-french", alt_de: "French Manicure in Nude", alt_en: "Nude French manicure",
      lead_de: "Von der klassischen Maniküre bis zum handgemalten Nail Art Set.", lead_en: "From a classic manicure to a hand-painted nail art set.",
      items: [
        { de: "Manicure Classic", en: "Manicure Classic", v: [[60, 94, "Natur", "Natural"], [75, 124, "mit Shellac & Entfernung", "with Shellac & removal"]] },
        { de: "Manicure Deluxe", en: "Manicure Deluxe", v: [[75, 104, "Natur", "Natural"], [90, 134, "mit Shellac & Entfernung", "with Shellac & removal"]] },
        { de: "Manicure Quick mit Shellac", en: "Quick Manicure with Shellac", v: [[60, 94, "", ""]] },
        { de: "Nail Art Manicure", en: "Nail Art Manicure", from: true, v: [[105, 134, "", ""]] },
        { de: "Nagelmodellage – Neuset", en: "Nail Extensions – New Set", v: [[135, 180, "Neuset", "New set"], [150, 200, "mit French / Glazed", "with French / Glazed"], [180, 244, "mit Nail Art", "with nail art"]] },
        { de: "Nagelreparatur", en: "Nail repair", v: [[30, 25, "", ""]] },
        { de: "Entfernung", en: "Removal", v: [[30, 25, "", ""]] }
      ] },
    { id: "pedi", de: "Pediküre", en: "Pedicure", img: "pedicure-bowl", alt_de: "Pediküre-Lounge mit Marmorschale", alt_en: "Pedicure lounge with marble bowl",
      lead_de: "Deluxe mit revitalisierendem Bad, Peeling und Massage.", lead_en: "Deluxe includes a revitalising bath, scrub and massage.",
      items: [
        { de: "Pedicure Classic", en: "Pedicure Classic", v: [[60, 94, "", ""]] },
        { de: "Pedicure Classic mit Shellac", en: "Pedicure Classic with Shellac", v: [[75, 114, "", ""]] },
        { de: "Pedicure Deluxe", en: "Pedicure Deluxe", v: [[75, 104, "Bad · Peeling · Massage", "Bath · scrub · massage"]] },
        { de: "Pedicure Deluxe mit Shellac", en: "Pedicure Deluxe with Shellac", v: [[90, 134, "Bad · Peeling · Massage · Shellac", "Bath · scrub · massage · Shellac"]] }
      ] },
    { id: "face", de: "Gesicht", en: "Face", img: "studio-facial-room", alt_de: "Behandlungsraum für Gesichtsbehandlungen", alt_en: "Facial treatment room",
      lead_de: "Hydrafacial™, Korean Glass Glow und die Signature-Gesichtsbehandlung.", lead_en: "Hydrafacial™, Korean Glass Glow and the signature facial.",
      items: [
        { de: "Hydrafacial™", en: "Hydrafacial™", v: [[90, 200, "Deluxe", "Deluxe"], [105, 260, "Hydrafacial™ Body", "Hydrafacial™ Body"]] },
        { de: "Korean Glass Glow Facial", en: "Korean Glass Glow Facial", v: [[60, 200, "", ""]] },
        { de: "Die Gesichtsbehandlung", en: "The Signature Facial", v: [[105, 180, "+ Oberlippe & Augenbrauen", "+ upper lip & brows"], [105, 200, "+ Brauen zupfen & färben, Oberlippe", "+ brow shaping & tint, upper lip"]] },
        { de: "Stressout Facial", en: "Stressout Facial", v: [[50, 95, "", ""]] }
      ] },
    { id: "brows", de: "Brauen & Wimpern", en: "Brows & Lashes", img: "lash-lift", alt_de: "Wimpernlifting Nahaufnahme", alt_en: "Lash lift close-up",
      lead_de: "Brow Bar mit veganen, hochwertigen Produkten.", lead_en: "A brow bar with vegan, high-quality products.",
      items: [
        { de: "THE SET – Brauen zupfen & wachsen + Wimpern färben", en: "THE SET – brow shaping & wax + lash tint", v: [[45, 75, "", ""]] },
        { de: "Korean Lash Lifting", en: "Korean Lash Lift", v: [[90, 200, "", ""]] },
        { de: "Brow Lifting", en: "Brow Lift", v: [[60, 90, "", ""], [60, 120, "mit Färben", "with tint"]] },
        { de: "Augenbrauen färben & zupfen", en: "Brow tint & shaping", v: [[30, 45, "", ""]] },
        { de: "Augenbrauen zupfen / waxen", en: "Brow shaping / waxing", v: [[30, 35, "", ""], [30, 40, "+ Oberlippe", "+ upper lip"]] },
        { de: "Augenbrauen färben", en: "Brow tint", v: [[15, 25, "", ""]] },
        { de: "Wimpern färben", en: "Lash tint", v: [[15, 25, "", ""]] }
      ] },
    { id: "makeup", de: "Make-up", en: "Make-up", img: "makeup-blue-portrait", alt_de: "Editorial Make-up in Pastellblau", alt_en: "Editorial make-up in powder blue",
      lead_de: "Vom Event-Look bis zum Brautstyling mit Probetermin.", lead_en: "From event looks to bridal styling with a trial.",
      items: [
        { de: "Braut Make-up inkl. Probe", en: "Bridal make-up incl. trial", v: [[135, 550, "Make-up", "Make-up"], [180, 680, "Make-up & Frisur", "Make-up & hair"]] },
        { de: "Braut Make-up", en: "Bridal make-up", v: [[75, 450, "", ""]] },
        { de: "Make-up", en: "Make-up", v: [[30, 100, "Quick, im Studio", "Quick, in studio"], [60, 200, "Event oder extern", "Event or on location"]] },
        { de: "Special Make-up", en: "Special make-up", v: [[45, 140, "", ""]] },
        { de: "Masken Make-up", en: "Mask make-up", v: [[60, 200, "", ""]] },
        { de: "Make-up Kurs", en: "Make-up course", v: [[150, 250, "", ""]] }
      ] },
    { id: "body", de: "Massage & Body", en: "Massage & Body", img: "studio-treatment-bed", alt_de: "Behandlungsliege im Studio", alt_en: "Treatment bed in the studio",
      lead_de: "Massagen und Körperbehandlungen mit LPG-Technologie.", lead_en: "Massages and body treatments with LPG technology.",
      items: [
        { de: "Klassische Massage", en: "Classic massage", v: [[60, 160, "", ""]] },
        { de: "Hot Stone Massage", en: "Hot stone massage", v: [[60, 180, "", ""]] },
        { de: "Crystal Stone Massage", en: "Crystal stone massage", v: [[60, 200, "", ""]] },
        { de: "Cali Massage", en: "Cali massage", v: [[90, 150, "", ""]] },
        { de: "Fussmassage", en: "Foot massage", v: [[30, 100, "", ""]] },
        { de: "LPG", en: "LPG", v: [[75, 75, "", ""]] },
        { de: "Cellulite-Behandlung", en: "Cellulite treatment", v: [[75, 75, "", ""]] },
        { de: "Endermologie Lipo-Massage", en: "Endermologie lipo massage", v: [[75, 75, "", ""]] }
      ] },
    { id: "wax", de: "Waxing", en: "Waxing", img: "studio-arch-mirror", alt_de: "Spiegel und Details im Studio", alt_en: "Mirror and details in the studio",
      lead_de: "Für Damen und Herren.", lead_en: "For women and men.",
      items: [
        { de: "Gesicht", en: "Face", v: [[30, 40, "", ""], [30, 50, "mit Augenbrauen", "with brows"]] },
        { de: "Oberlippe", en: "Upper lip", v: [[15, 15, "", ""]] },
        { de: "Achseln", en: "Underarms", v: [[15, 30, "", ""]] },
        { de: "Arme", en: "Arms", v: [[30, 50, "halb", "half"], [60, 60, "komplett", "full"]] },
        { de: "Brazilian", en: "Brazilian", v: [[30, 40, "halb", "half"], [45, 80, "komplett", "full"]] },
        { de: "Beine", en: "Legs", v: [[30, 50, "halb", "half"], [60, 100, "komplett", "full"]] },
        { de: "Herren – Rücken oder Brust", en: "Men – back or chest", v: [[45, 70, "", ""]] },
        { de: "Herren – Arme", en: "Men – arms", v: [[30, 50, "halb", "half"], [45, 75, "komplett", "full"]] },
        { de: "Herren – Beine", en: "Men – legs", v: [[30, 50, "halb", "half"], [60, 80, "komplett", "full"]] }
      ] },
    { id: "men", de: "Herren", en: "Men", img: "products-serums", alt_de: "Pflegeprodukte für Herren", alt_en: "Grooming products",
      lead_de: "Eine eigene Abteilung für Männer – vom Facial bis zur Executive Manicure.", lead_en: "A dedicated men’s section – from facials to the executive manicure.",
      items: [
        { de: "Signature Man Facial", en: "Signature Man Facial", v: [[60, 120, "", ""]] },
        { de: "Anti-Aging Performance Hydrafacial", en: "Anti-Aging Performance Hydrafacial", v: [[75, 220, "", ""]] },
        { de: "Express Glow Treatment", en: "Express Glow Treatment", v: [[45, 95, "", ""]] },
        { de: "Deep Back Cleansing", en: "Deep Back Cleansing", v: [[60, 120, "", ""], [90, 190, "mit Rückenmassage", "with back massage"]] },
        { de: "Executive Manicure", en: "Executive Manicure", v: [[45, 70, "", ""]] },
        { de: "Express Manicure", en: "Express Manicure", v: [[30, 65, "", ""]] },
        { de: "Premium Pedicure", en: "Premium Pedicure", v: [[45, 90, "", ""], [60, 105, "mit Fuss- & Wadenmassage", "with foot & calf massage"]] },
        { de: "Anti-Aging Hand Treatment", en: "Anti-Aging Hand Treatment", v: [[30, 45, "", ""], [60, 95, "mit Executive Manicure", "with executive manicure"]] },
        { de: "Nail Art for Men", en: "Nail Art for Men", v: [[105, 105, "", ""], [120, 110, "mit Maske & Peeling", "with mask & scrub"]] },
        { de: "Grooming Extras", en: "Grooming extras", v: [[30, 35, "Brauen", "Brows"], [45, 55, "mit Brow Design", "with brow design"], [60, 75, "Executive Package", "Executive package"]] }
      ] }
  ],

  /* Destacados (precios de Salonkee) */
  signature: [
    { cat: "face", img: "studio-facial-room", de: "Hydrafacial™ Deluxe", en: "Hydrafacial™ Deluxe", min: 90, chf: 200,
      t_de: "Tiefenreinigung, Peeling und intensive Feuchtigkeit in einer Behandlung.", t_en: "Deep cleansing, exfoliation and intense hydration in one treatment." },
    { cat: "face", img: "products-skincare", de: "Korean Glass Glow Facial", en: "Korean Glass Glow Facial", min: 60, chf: 200,
      t_de: "Inspiriert von koreanischer Hautpflege – für den gläsernen Glow.", t_en: "Inspired by Korean skincare – for that glass-skin glow." },
    { cat: "nails", img: "nails-dark-almond", de: "Neuset mit Nail Art", en: "New set with nail art", min: 180, chf: 244,
      t_de: "Modellage und handgemaltes Design, abgestimmt auf Ihren Stil.", t_en: "Extensions and hand-painted design, tailored to your style." },
    { cat: "makeup", img: "makeup-blue-portrait", de: "Braut Make-up inkl. Probe", en: "Bridal make-up incl. trial", min: 135, chf: 550,
      t_de: "Probetermin und Make-up am grossen Tag – auf Wunsch mit Frisur.", t_en: "A trial session plus make-up on the day – hair on request." }
  ],

  /* Abos de Salonkee */
  abos: [
    { de: "THE SET Abo", en: "THE SET membership", d_de: "5× Brauen zupfen & wachsen + Wimpern färben", d_en: "5× brow shaping & wax + lash tint", chf: 350, was: 375 },
    { de: "Pedicure Abo", en: "Pedicure membership", d_de: "10× Pedicure Deluxe mit Shellac", d_en: "10× Pedicure Deluxe with Shellac", chf: 992, was: 1340 }
  ],

  gallery: [
    ["studio-overview", "Nail Bar und Empfang", "Nail bar and reception"],
    ["studio-polish-wall", "Eine ganze Wand voller Farben", "A wall of polish colours"],
    ["studio-neon-bath", "Pediküre-Lounge mit Neon", "Pedicure lounge with neon sign"],
    ["studio-mirrors", "Styling-Plätze mit Bogenspiegeln", "Styling stations with arched mirrors"],
    ["studio-reception", "Empfang aus Marmor", "Marble reception desk"],
    ["studio-pedicure", "Pediküre-Sessel", "Pedicure chairs"],
    ["studio-sofa", "Lounge", "Lounge"],
    ["studio-olive", "Details", "Details"],
    ["studio-chairs", "Nail Bar", "Nail bar"],
    ["studio-flowers", "Blumen und Licht", "Flowers and light"]
  ],

  /* Lookbook: trabajos y espacios reales por servicio (fotos de su web lenoirbeauty.ch).
     cat = id de services · from = precio "ab" en Salonkee del servicio indicado · alt = qué se ve de verdad. */
  lookCats: ["nails", "makeup", "brows", "face", "pedi", "body"],
  looks: [
    { img: "ig-pearl-chrome", cat: "nails", de: "Pearl Chrome", en: "Pearl Chrome", svc_de: "Maniküre", svc_en: "Manicure", from: 94, alt_de: "Pearl Chrome Nägel", alt_en: "Pearl Chrome nails" },
    { img: "ig-milky-almond", cat: "nails", de: "Milky Almond", en: "Milky Almond", svc_de: "Maniküre", svc_en: "Manicure", from: 94, alt_de: "Milky Almond Nägel", alt_en: "Milky Almond nails" },
    { img: "ig-butter-yellow", cat: "nails", de: "Butter Yellow", en: "Butter Yellow", svc_de: "Maniküre", svc_en: "Manicure", from: 94, alt_de: "Butter Yellow Nägel", alt_en: "Butter Yellow nails" },
    { img: "ig-pink-crystals", cat: "nails", de: "Pink Crystals", en: "Pink Crystals", svc_de: "Nail Art Manicure", svc_en: "Nail art manicure", from: 134, alt_de: "Pink Crystals Nägel", alt_en: "Pink Crystals nails" },
    { img: "ig-chocolate", cat: "nails", de: "Chocolate", en: "Chocolate", svc_de: "Maniküre", svc_en: "Manicure", from: 94, alt_de: "Von einer Kundin geteilt: Chocolate Nägel", alt_en: "Shared by a client: Chocolate nails", client: true },
    { img: "ig-mocha-glaze", cat: "nails", de: "Mocha Glaze", en: "Mocha Glaze", svc_de: "Maniküre", svc_en: "Manicure", from: 94, alt_de: "Mocha Glaze Nägel", alt_en: "Mocha Glaze nails" },
    { img: "ig-jewel-art", cat: "nails", de: "Jewel Art", en: "Jewel Art", svc_de: "Nail Art Manicure", svc_en: "Nail art manicure", from: 134, alt_de: "Jewel Art Nägel", alt_en: "Jewel Art nails" },
    { img: "ig-cherry-red", cat: "nails", de: "Cherry Red", en: "Cherry Red", svc_de: "Maniküre", svc_en: "Manicure", from: 94, alt_de: "Cherry Red Nägel", alt_en: "Cherry Red nails" },
    { img: "ig-pastel-french", cat: "nails", de: "Pastel French", en: "Pastel French", svc_de: "Nail Art Manicure", svc_en: "Nail art manicure", from: 134, alt_de: "Von einer Kundin geteilt: Pastel French Nägel", alt_en: "Shared by a client: Pastel French nails", client: true },
    { img: "ig-pink-ombre", cat: "nails", de: "Pink Ombré", en: "Pink Ombré", svc_de: "Maniküre", svc_en: "Manicure", from: 94, alt_de: "Pink Ombré Nägel", alt_en: "Pink Ombré nails" },
    { img: "ig-mocha-duo", cat: "nails", de: "Mocha Duo", en: "Mocha Duo", svc_de: "Maniküre", svc_en: "Manicure", from: 94, alt_de: "Mocha Duo Nägel", alt_en: "Mocha Duo nails" },
    { img: "ig-nude-glaze", cat: "nails", de: "Nude Glaze", en: "Nude Glaze", svc_de: "Maniküre", svc_en: "Manicure", from: 94, alt_de: "Nude Glaze Nägel", alt_en: "Nude Glaze nails" },
    { img: "ig-milky-pink", cat: "nails", de: "Milky Pink", en: "Milky Pink", svc_de: "Maniküre", svc_en: "Manicure", from: 94, alt_de: "Milky Pink Nägel", alt_en: "Milky Pink nails" },
    { img: "ig-burgundy", cat: "nails", de: "Burgundy", en: "Burgundy", svc_de: "Maniküre", svc_en: "Manicure", from: 94, alt_de: "Von einer Kundin geteilt: Burgundy Nägel", alt_en: "Shared by a client: Burgundy nails", client: true },
    { img: "ig-evil-eye", cat: "nails", de: "Evil Eye Art", en: "Evil Eye Art", svc_de: "Nail Art Manicure", svc_en: "Nail art manicure", from: 134, alt_de: "Von einer Kundin geteilt: Evil Eye Art Nägel", alt_en: "Shared by a client: Evil Eye Art nails", client: true },
    { img: "ig-red-almond", cat: "nails", de: "Red Almond", en: "Red Almond", svc_de: "Maniküre", svc_en: "Manicure", from: 94, alt_de: "Von einer Kundin geteilt: Red Almond Nägel", alt_en: "Shared by a client: Red Almond nails", client: true },
    { img: "ig-red-glam", cat: "nails", de: "Red Glam", en: "Red Glam", svc_de: "Maniküre", svc_en: "Manicure", from: 94, alt_de: "Von einer Kundin geteilt: Red Glam Nägel", alt_en: "Shared by a client: Red Glam nails", client: true },
    { img: "ig-soft-beige", cat: "nails", de: "Soft Beige", en: "Soft Beige", svc_de: "Maniküre", svc_en: "Manicure", from: 94, alt_de: "Soft Beige Nägel", alt_en: "Soft Beige nails" },
    { img: "ig-bridal-nude", cat: "nails", de: "Bridal Nude", en: "Bridal Nude", svc_de: "Maniküre · Braut", svc_en: "Manicure · bridal", from: 94, alt_de: "Braut-Maniküre in Nude", alt_en: "Bridal manicure in nude" },
    { img: "nails-nude", cat: "nails", de: "Milky Nude", en: "Milky Nude", svc_de: "Manicure Classic", svc_en: "Manicure Classic", from: 94 },
    { img: "nails-french", cat: "nails", de: "Soft French", en: "Soft French", svc_de: "Manicure Classic", svc_en: "Manicure Classic", from: 94 },
    { img: "nails-dark-almond", cat: "nails", de: "Dark Gloss", en: "Dark Gloss", svc_de: "Manicure Classic", svc_en: "Manicure Classic", from: 94 },
    { img: "ig-soft-glam", cat: "makeup", de: "Soft Glam", en: "Soft Glam", svc_de: "Make-up", svc_en: "Make-up", from: 100,
      alt_de: "Soft-Glam Make-up mit Wimpern", alt_en: "Soft glam make-up with lashes" },
    { img: "makeup-blue-portrait", cat: "makeup", de: "Powder Blue", en: "Powder Blue", svc_de: "Make-up", svc_en: "Make-up", from: 100,
      alt_de: "Editorial Make-up in Pastellblau", alt_en: "Editorial make-up in powder blue" },
    { img: "makeup-eye", cat: "makeup", de: "Blue Wing", en: "Blue Wing", svc_de: "Special Make-up", svc_en: "Special make-up", from: 140,
      alt_de: "Augen-Make-up in Blau, Nahaufnahme", alt_en: "Blue eye make-up, close-up" },
    { img: "ig-brow-lift", cat: "brows", de: "Brow Lifting", en: "Brow Lift", svc_de: "Brow Lifting", svc_en: "Brow lift", from: 90,
      alt_de: "Brow Lifting Ergebnis", alt_en: "Brow lift result" },
    { img: "lash-lift", cat: "brows", de: "Korean Lash Lift", en: "Korean Lash Lift", svc_de: "Wimpernlifting", svc_en: "Lash lift", from: 200,
      alt_de: "Wimpernlifting Nahaufnahme", alt_en: "Lash lift close-up" },
    { img: "lashes-natural", cat: "brows", de: "Natural Lashes", en: "Natural Lashes", svc_de: "Brauen & Wimpern", svc_en: "Brows & lashes", from: 25,
      alt_de: "Wimpern Nahaufnahme", alt_en: "Lashes close-up" },
    { img: "brows-eye", cat: "brows", de: "Soft Brows", en: "Soft Brows", svc_de: "Brauen & Wimpern", svc_en: "Brows & lashes", from: 25,
      alt_de: "Augenbraue und Auge Nahaufnahme", alt_en: "Brow and eye close-up" },
    { img: "studio-facial-room", cat: "face", best: true, de: "Hydrafacial™", en: "Hydrafacial™", svc_de: "Hydrafacial™ Deluxe · 90 Min.", svc_en: "Hydrafacial™ Deluxe · 90 min", from: 200,
      alt_de: "Behandlungsraum mit Hydrafacial™-Gerät", alt_en: "Treatment room with Hydrafacial™ device" },
    { img: "products-skincare", cat: "face", best: true, de: "Korean Glass Glow", en: "Korean Glass Glow", svc_de: "Facial · 60 Min.", svc_en: "Facial · 60 min", from: 200,
      alt_de: "Pflegeprodukte auf Marmor", alt_en: "Skincare products on marble" },
    { img: "pedicure-bowl", cat: "pedi", de: "Pedicure Deluxe", en: "Pedicure Deluxe", svc_de: "Bad · Peeling · Massage", svc_en: "Bath · scrub · massage", from: 104,
      alt_de: "Pediküre-Lounge mit Marmorschale", alt_en: "Pedicure lounge with marble bowl" },
    { img: "studio-treatment-bed", cat: "body", de: "Massage & LPG", en: "Massage & LPG", svc_de: "Massage & Body", svc_en: "Massage & body", from: 75,
      alt_de: "Behandlungsliege im Studio", alt_en: "Treatment bed in the studio" }
  ],

  /* Fotos que publicaron clientas en Instagram etiquetando al salón (no son de las autoras de las reseñas citadas) */
  lovePhotos: [
    ["ig-chocolate", "Von einer Kundin auf Instagram geteilt", "Shared by a client on Instagram"],
    ["ig-evil-eye", "Von einer Kundin auf Instagram geteilt", "Shared by a client on Instagram"],
    ["ig-red-glam", "Von einer Kundin auf Instagram geteilt", "Shared by a client on Instagram"],
    ["ig-burgundy", "Von einer Kundin auf Instagram geteilt", "Shared by a client on Instagram"]
  ]
};
