const WHATSAPP = "918889964877";
const MIN_ORDER = 240;
const STORAGE_KEY = "gokul-cart-v2";
const CATEGORIES = [
  { id: "all", en: "All products", hi: "सभी उत्पाद" },
  { id: "namkeen", en: "Namkeen", hi: "नमकीन" },
  { id: "mixture", en: "Mixtures", hi: "मिक्सचर" },
  { id: "fariyali", en: "Fasting snacks", hi: "फरियाली" },
  { id: "dal", en: "Dal & dana", hi: "दाल और दाने" },
  { id: "maida", en: "Maida snacks", hi: "मैदा स्नैक्स" },
  { id: "biscuits", en: "Biscuits & chakli", hi: "बिस्किट और चकली" },
  { id: "sweets", en: "Gajak & sweets", hi: "गजक और मिठाइयाँ" },
  { id: "other", en: "Other snacks", hi: "अन्य स्नैक्स" }
];
const CATEGORY_ICONS = {
  all: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>',
  namkeen: '<path d="M4 12h16l-2 6H6l-2-6Z"/><path d="M7 9c1-2 2-2 3 0s2 2 3 0 2-2 3 0"/>',
  mixture: '<circle cx="8" cy="8" r="3"/><circle cx="16" cy="8" r="2"/><circle cx="11" cy="16" r="3"/><circle cx="18" cy="16" r="1.5"/>',
  fariyali: '<path d="M19 5C11 5 6 8 6 14c0 3 2 5 5 5 6 0 8-6 8-14Z"/><path d="M5 20c3-5 6-8 11-11"/>',
  dal: '<path d="M6 13c0-4 3-8 6-8s6 4 6 8-3 6-6 6-6-2-6-6Z"/><path d="M12 6v11"/>',
  maida: '<path d="M12 20V5M12 9c-3 0-5-2-5-4 3 0 5 2 5 4ZM12 13c3 0 5-2 5-4-3 0-5 2-5 4ZM12 17c-3 0-5-2-5-4 3 0 5 2 5 4Z"/>',
  biscuits: '<rect x="4" y="5" width="16" height="14" rx="4"/><circle cx="9" cy="10" r=".8"/><circle cx="15" cy="10" r=".8"/><circle cx="9" cy="15" r=".8"/><circle cx="15" cy="15" r=".8"/>',
  sweets: '<path d="m12 3 2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2L12 3Z"/><path d="M19 16v5M16.5 18.5h5"/>',
  other: '<path d="M4 9h16v11H4zM3 5h18v4H3zM12 5v15M12 5c-4 0-5-4-2-4 2 0 2 2 2 4Zm0 0c4 0 5-4 2-4-2 0-2 2-2 4Z"/>'
};
const TEXT = {
  en: {
    announcement: "Gokul ke Shahi Namkeen · Indore since 1996",
    minOrder: "Minimum order ₹240", orderMode: "Order by WhatsApp", shop: "Shop", story: "Our story", bulk: "Bulk orders", help: "Help", bag: "Bag",
    heroEyebrow: "GOKUL KE SHAHI NAMKEEN · INDORE SINCE 1996",
    heroTitle: "A little taste of Indore.",
    heroDescription: "Sev, mixtures, biscuits and winter sweets from our Nehru Nagar shop. Choose a pack and send your bag on WhatsApp.",
    shopNow: "Browse the counter", exploreGajak: "Shop Gajak & sweets", heroWhatsApp: "Message Gokul on WhatsApp", heroPointOne: "116 varieties to browse", heroPointTwo: "Order direct on WhatsApp", heroCaption: "Our Nehru Nagar shop", sealTop: "Since", sealBottom: "INDORE",
    seasonalEyebrow: "At the counter this winter", seasonalTitle: "Gajak, chikki & sweets.", seasonalDescription: "Browse the winter range. Ask Gokul to confirm pack sizes and availability before you order.",
    counterPicksEyebrow: "From the shop counter", counterPicksTitle: "Counter favourites", counterPicksDescription: "A few popular picks from Gokul’s range.", counterPicksViewAll: "Browse all products", counterPickCta: "See in catalogue",
    chaiEyebrow: "A Gokul chai-time note", chaiTitle: "A little something for chai time.", chaiText: "Pick sev, mixtures and other snacks from the counter for your next tea break.", chaiCta: "Browse namkeen",
    categoryEyebrow: "The Gokul counter", categoryTitle: "What are you in the mood for?", viewAll: "View all products",
    search: "Search products in English or Hindi", sortLabel: "Sort", featured: "Featured", low: "Price: low to high", high: "Price: high to low", az: "Name: A to Z",
    resultsAll: "Showing {shown} of {n} products", resultsCategory: "Showing {shown} of {n} products", products: "products", clear: "Clear filters", emptyTitle: "No products found", emptyText: "Try another search or category.",
    popular: "Bestseller", winter: "Winter special", packWeight: "Confirm pack weight", add: "Add to bag", added: "Added",
    storyEyebrow: "Our roots", storyTitle: "A family kitchen in Indore, since 1996.", storyText: "What began as a small family kitchen in Indore in 1996 grew into a neighbourhood favourite for namkeen and traditional sweets. Gokul keeps its heritage recipes close, making each batch with selected ingredients and care.", storyFounder: "Founded by Shri Gokul Ji Dangi", storyFactOne: "Family-run since 1996", storyFactTwo: "Heritage Indori recipes", storyFactThree: "FSSAI certified", storyFactFour: "Pan-India delivery", storySince: "Indore · Since 1996",
    visitEyebrow: "Come by the shop", visitTitle: "Find us in Nehru Nagar.", visitText: "Visit Gokul ke Shahi Namkeen at the Indore shop, or call us before you come.", visitDirections: "Get directions", visitCall: "Call +91 88899 64877",
    instagramEyebrow: "Instagram videos", instagramTitle: "From the Gokul shop", instagramDescription: "Recent videos from the Gokul shop.", instagramCta: "Follow on Instagram",
    processEyebrow: "Behind the scenes · Gokul ke Shahi Namkeen", processTitle: "The art of Shahi Namkeen.", processDescription: "Heritage recipes, careful handcrafting and the familiar flavours of Indore, made with pride.", processChannel: "More from Gokul on YouTube", processRuleOneTitle: "Recipes with roots", processRuleOneText: "Recipes passed down through generations carry the taste of Indore's food heritage.", processRuleTwoTitle: "Made in small batches", processRuleTwoText: "Each batch is handled with care by Gokul's namkeen makers.", processRuleThreeTitle: "Quality comes first", processRuleThreeText: "Selected spices and pure edible oils, with no preservatives added.", processVideoOne: "From the Gokul kitchen · 01", processVideoTwo: "From the Gokul kitchen · 02", processVideoThree: "From the Gokul kitchen · 03",
    stepsEyebrow: "How to order", stepsTitle: "Three steps to order.", stepOneTitle: "Choose products", stepOneText: "Select products and pack sizes, then add them to your bag.", stepTwoTitle: "Send your order", stepTwoText: "Share your bag and delivery city with Gokul on WhatsApp.", stepThreeTitle: "Confirm delivery", stepThreeText: "Gokul will confirm availability, delivery and payment with you.",
    bulkEyebrow: "Wholesale & business", bulkTitle: "Partner with Gokul.", bulkText: "Direct supply for distributors and retailers, with authentic Indore flavours and carton pricing. Ask us for current rates and availability.", bulkPointOne: "Authentic Indori quality since 1996", bulkPointTwo: "Fresh inventory, dispatched from the source", bulkPointThree: "Standard cartons · MOQ applies for special rates", bulkCta: "Ask for wholesale rates",
    faqEyebrow: "Order information", faqTitle: "Common questions.", faqQuestionOne: "How do I place an order?", faqAnswerOne: "Add products to your bag, enter your contact details, and choose “Send order on WhatsApp.” Gokul will confirm the order with you.", faqQuestionTwo: "Are the winter sweet pack weights listed?", faqAnswerTwo: "The latest winter catalogue shows Loose and Packet rates but does not specify their weights. The Gokul team can confirm the pack weight before you order.", faqQuestionThree: "Can I ask about delivery or a bulk order?", faqAnswerThree: "Yes. Add your city in the order enquiry or use the bulk order section. Delivery, availability and payment are confirmed directly with Gokul.",
    footerTagline: "Namkeen, sweets & snacks · Indore", contactHeading: "Visit or get in touch", footerExplore: "Explore", footerShop: "Shop products", footerBulk: "Bulk orders", footerHelp: "Ordering help", footerNote: "Orders are confirmed directly with Gokul. Product availability and delivery may vary.",
    bagEyebrow: "Your selection", cartTitle: "Your bag", cartEmpty: "Your bag is empty. Add products to get started.", continue: "Continue shopping", subtotal: "Subtotal", minOrderNote: "Minimum order is ₹240. Add a few more favourites to continue.", minOrderOk: "Your bag meets the minimum. Delivery will be confirmed by Gokul.", deliveryNote: "Delivery and payment details will be confirmed by Gokul.", name: "Your name", phone: "Phone", city: "Delivery city", sendOrder: "Send order on WhatsApp", privacyNote: "Your contact details are added to your WhatsApp enquiry and are not saved on this website.", orderIntro: "Hello! I’d like to place an order enquiry:", total: "Bag total", customer: "Customer details", availability: "Please confirm availability, delivery and payment details.", emptyCartError: "Add a product to your bag first."
  },
  hi: {
    announcement: "गोकुल के शाही नमकीन · 1996 से इंदौर में",
    minOrder: "न्यूनतम ऑर्डर ₹240", orderMode: "WhatsApp पर ऑर्डर", shop: "दुकान", story: "हमारी कहानी", bulk: "थोक ऑर्डर", help: "मदद", bag: "बैग",
    heroEyebrow: "गोकुल के शाही नमकीन · इंदौर · 1996 से",
    heroTitle: "इंदौर का थोड़ा सा स्वाद।",
    heroDescription: "सेव, मिक्सचर, बिस्किट और सर्दियों की मिठाइयाँ — हमारी नेहरू नगर की दुकान से। पैक चुनें और WhatsApp पर बैग भेजें।",
    shopNow: "दुकान की रेंज देखें", exploreGajak: "गजक और मिठाइयाँ देखें", heroWhatsApp: "WhatsApp पर गोकुल को संदेश भेजें", heroPointOne: "116 किस्में देखें", heroPointTwo: "सीधे WhatsApp पर ऑर्डर", heroCaption: "हमारी नेहरू नगर की दुकान", sealTop: "साल", sealBottom: "इंदौर",
    seasonalEyebrow: "इस सर्दी गोकुल के काउंटर पर", seasonalTitle: "गजक, चिक्की और मिठाइयाँ।", seasonalDescription: "सर्दियों की रेंज देखें। ऑर्डर से पहले पैक और उपलब्धता की पुष्टि गोकुल से कर लें।",
    counterPicksEyebrow: "दुकान के काउंटर से", counterPicksTitle: "गोकुल की पसंद", counterPicksDescription: "गोकुल की रेंज में से कुछ लोकप्रिय चीज़ें।", counterPicksViewAll: "सभी उत्पाद देखें", counterPickCta: "कैटलॉग में देखें",
    chaiEyebrow: "गोकुल के साथ चाय का समय", chaiTitle: "चाय के साथ कुछ नमकीन।", chaiText: "अगली चाय के लिए काउंटर से सेव, मिक्सचर और दूसरे स्नैक्स चुनें।", chaiCta: "नमकीन देखें",
    categoryEyebrow: "गोकुल का काउंटर", categoryTitle: "आज क्या खाने का मन है?", viewAll: "सभी उत्पाद देखें",
    search: "हिंदी या अंग्रेज़ी में खोजें", sortLabel: "क्रम", featured: "लोकप्रिय", low: "कम कीमत पहले", high: "ज़्यादा कीमत पहले", az: "नाम के अनुसार",
    resultsAll: "{n} में से {shown} उत्पाद दिख रहे हैं", resultsCategory: "{n} में से {shown} उत्पाद दिख रहे हैं", products: "उत्पाद", clear: "फ़िल्टर हटाएँ", emptyTitle: "उत्पाद नहीं मिले", emptyText: "दूसरी खोज या श्रेणी चुनें।",
    popular: "बेस्टसेलर", winter: "सर्दियों की खास", packWeight: "पैक का वज़न पूछें", add: "बैग में जोड़ें", added: "जोड़ दिया",
    storyEyebrow: "हमारी जड़ें", storyTitle: "इंदौर की एक पारिवारिक रसोई से, 1996 से।", storyText: "1996 में इंदौर की एक छोटी पारिवारिक रसोई से शुरू हुआ गोकुल आज नमकीन और पारंपरिक मिठाइयों के लिए जाना जाता है। गोकुल अपनी विरासत की रेसिपी और हर बैच में चुनी हुई सामग्री व कारीगरी को आगे बढ़ाता है।", storyFounder: "संस्थापक: श्री गोकुल जी डांगी", storyFactOne: "1996 से पारिवारिक दुकान", storyFactTwo: "इंदौर की विरासत की रेसिपी", storyFactThree: "FSSAI प्रमाणित", storyFactFour: "भारत भर में डिलीवरी", storySince: "इंदौर · 1996 से",
    visitEyebrow: "दुकान पर आइए", visitTitle: "नेहरू नगर में मिलें।", visitText: "इंदौर में गोकुल के शाही नमकीन की दुकान पर आइए या आने से पहले फ़ोन करें।", visitDirections: "रास्ता देखें", visitCall: "+91 88899 64877 पर कॉल करें",
    instagramEyebrow: "इंस्टाग्राम वीडियो", instagramTitle: "गोकुल की दुकान से", instagramDescription: "गोकुल की दुकान के नए वीडियो।", instagramCta: "Instagram पर फ़ॉलो करें",
    processEyebrow: "गोकुल के शाही नमकीन · पर्दे के पीछे", processTitle: "शाही नमकीन बनाने की कला।", processDescription: "विरासत की रेसिपी, सावधानी से बनी कारीगरी और इंदौर के परिचित स्वाद।", processChannel: "YouTube पर गोकुल के और वीडियो", processRuleOneTitle: "विरासत की रेसिपी", processRuleOneText: "पीढ़ियों से चली आ रही रेसिपी में इंदौर के खाने की विरासत का स्वाद है।", processRuleTwoTitle: "छोटे बैच में तैयार", processRuleTwoText: "गोकुल के कारीगर हर बैच को ध्यान और देखभाल से बनाते हैं।", processRuleThreeTitle: "गुणवत्ता सबसे पहले", processRuleThreeText: "चुने हुए मसाले और शुद्ध खाने का तेल, बिना प्रिज़र्वेटिव के।", processVideoOne: "गोकुल की रसोई से · 01", processVideoTwo: "गोकुल की रसोई से · 02", processVideoThree: "गोकुल की रसोई से · 03",
    stepsEyebrow: "ऑर्डर कैसे करें", stepsTitle: "ऑर्डर के तीन चरण।", stepOneTitle: "उत्पाद चुनें", stepOneText: "उत्पाद और पैक चुनकर बैग में जोड़ें।", stepTwoTitle: "ऑर्डर भेजें", stepTwoText: "बैग और डिलीवरी शहर WhatsApp पर भेजें।", stepThreeTitle: "डिलीवरी की पुष्टि करें", stepThreeText: "गोकुल उपलब्धता, डिलीवरी और भुगतान की पुष्टि करेगा।",
    bulkEyebrow: "होलसेल और बिज़नेस", bulkTitle: "गोकुल के साथ जुड़ें।", bulkText: "डिस्ट्रिब्यूटर और रिटेलर के लिए सीधे सप्लाई, इंदौर का असली स्वाद और कार्टन रेट। मौजूदा रेट और उपलब्धता पूछें।", bulkPointOne: "1996 से इंदौर का असली स्वाद", bulkPointTwo: "ताज़ा स्टॉक, सीधे स्रोत से", bulkPointThree: "स्टैंडर्ड कार्टन · विशेष रेट पर MOQ लागू", bulkCta: "होलसेल रेट पूछें",
    faqEyebrow: "ऑर्डर की जानकारी", faqTitle: "आम सवाल", faqQuestionOne: "ऑर्डर कैसे करें?", faqAnswerOne: "उत्पाद बैग में जोड़ें, अपनी संपर्क जानकारी भरें और “WhatsApp पर ऑर्डर भेजें” चुनें। गोकुल की टीम आपसे ऑर्डर की पुष्टि करेगी।", faqQuestionTwo: "सर्दियों की मिठाइयों के पैक का वज़न दिया है?", faqAnswerTwo: "नवीनतम सूची में Loose और Packet के रेट हैं, लेकिन उनका वज़न नहीं दिया गया। ऑर्डर से पहले गोकुल की टीम से पैक का वज़न पूछें।", faqQuestionThree: "डिलीवरी या थोक ऑर्डर के बारे में पूछ सकते हैं?", faqAnswerThree: "हाँ। ऑर्डर में अपना शहर लिखें या थोक ऑर्डर सेक्शन इस्तेमाल करें। डिलीवरी, उपलब्धता और भुगतान की पुष्टि गोकुल सीधे करेगा।",
    footerTagline: "इंदौर के नमकीन और मिठाइयाँ।", contactHeading: "मिलें या संपर्क करें", footerExplore: "देखें", footerShop: "उत्पाद देखें", footerBulk: "थोक ऑर्डर", footerHelp: "ऑर्डर में मदद", footerNote: "ऑर्डर की पुष्टि गोकुल सीधे करेगा। उत्पाद की उपलब्धता और डिलीवरी बदल सकती है।",
    bagEyebrow: "आपकी पसंद", cartTitle: "आपका बैग", cartEmpty: "आपका बैग खाली है। उत्पाद जोड़ें।", continue: "खरीदारी जारी रखें", subtotal: "कुल", minOrderNote: "न्यूनतम ऑर्डर ₹240 है। आगे बढ़ने के लिए कुछ पसंदीदा चीज़ें और जोड़ें।", minOrderOk: "आपका बैग न्यूनतम ऑर्डर पूरा करता है। डिलीवरी की पुष्टि गोकुल करेगा।", deliveryNote: "डिलीवरी और भुगतान की जानकारी गोकुल से पुष्टि होगी।", name: "आपका नाम", phone: "फ़ोन", city: "डिलीवरी शहर", sendOrder: "WhatsApp पर ऑर्डर भेजें", privacyNote: "आपकी संपर्क जानकारी WhatsApp पूछताछ में जुड़ेगी और इस वेबसाइट पर सेव नहीं होगी।", orderIntro: "नमस्ते! मैं ऑर्डर की जानकारी लेना चाहता/चाहती हूँ:", total: "बैग का कुल", customer: "ग्राहक की जानकारी", availability: "कृपया उपलब्धता, डिलीवरी और भुगतान की जानकारी दें।", emptyCartError: "पहले बैग में उत्पाद जोड़ें।"
  }
};

const $ = (selector) => document.querySelector(selector);
const money = (value) => "₹" + Number(value || 0).toLocaleString("en-IN");
const escapeHTML = (value) => String(value == null ? "" : value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[char]));
let products = [];
let language = "en";
let activeCategory = "all";
let query = "";
let sortMode = "featured";
let cart = [];
let toastTimer;
let visibleProductLimit = 16;

function currentText(key) { return TEXT[language][key] || TEXT.en[key] || ""; }
function productName(product) { return language === "hi" ? product.hi : product.name; }
function categoryName(categoryId) {
  const found = CATEGORIES.find((item) => item.id === categoryId);
  return found ? found[language] : (language === "hi" ? "अन्य स्नैक्स" : "Other snacks");
}
function getCartTotal() { return cart.reduce((sum, item) => sum + item.price * item.qty, 0); }
function saveCart() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)); } catch (error) {}
}
function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved.filter((item) => item && typeof item.id === "string" && Number(item.price) > 0 && Number(item.qty) > 0) : [];
  } catch (error) { return []; }
}
function showToast(message) {
  let toast = $("#toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast";
    toast.setAttribute("role", "status");
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 1900);
}
function setLanguageText() {
  const keys = ["announcement","minOrder","orderMode","navShop","navStory","navBulk","navFaq","bagLabel","heroEyebrow","heroDescription","shopNow","exploreGajak","heroWhatsApp","heroPointOne","heroPointTwo","heroCaption","sealTop","sealBottom","seasonalEyebrow","seasonalTitle","seasonalDescription","counterPicksEyebrow","counterPicksTitle","counterPicksDescription","counterPicksViewAll","chaiEyebrow","chaiTitle","chaiText","chaiCta","categoryEyebrow","categoryTitle","viewAll","sortLabel","storyEyebrow","storyTitle","storyText","storyFounder","storyFactOne","storyFactTwo","storyFactThree","storyFactFour","storySince","visitEyebrow","visitTitle","visitText","visitDirections","visitCall","instagramEyebrow","instagramTitle","instagramDescription","instagramCta","processEyebrow","processTitle","processDescription","processChannel","processRuleOneTitle","processRuleOneText","processRuleTwoTitle","processRuleTwoText","processRuleThreeTitle","processRuleThreeText","processVideoOne","processVideoTwo","processVideoThree","stepsEyebrow","stepsTitle","stepOneTitle","stepOneText","stepTwoTitle","stepTwoText","stepThreeTitle","stepThreeText","bulkEyebrow","bulkTitle","bulkText","bulkPointOne","bulkPointTwo","bulkPointThree","bulkCta","faqEyebrow","faqTitle","faqQuestionOne","faqAnswerOne","faqQuestionTwo","faqAnswerTwo","faqQuestionThree","faqAnswerThree","footerTagline","contactHeading","footerExplore","footerShop","footerBulk","footerHelp","footerNote","bagEyebrow","cartTitle","cartEmptyText","subtotalLabel","minOrderNote","deliveryNote","nameLabel","phoneLabel","cityLabel","sendOrderLabel","privacyNote"];
  const textMap = { navShop:"shop",navStory:"story",navBulk:"bulk",navFaq:"help",bagLabel:"bag",cartEmptyText:"cartEmpty",subtotalLabel:"subtotal",nameLabel:"name",phoneLabel:"phone",cityLabel:"city",sendOrderLabel:"sendOrder" };
  keys.forEach((key) => {
    const textKey = textMap[key] || key;
    const node = document.getElementById(key);
    if (node && TEXT[language][textKey]) {
      if (key === "heroEyebrow") node.innerHTML = language === "hi" ? "गोकुल के शाही नमकीन · इंदौर · 1996 से" : "GOKUL KE SHAHI NAMKEEN <span>·</span> INDORE SINCE 1996";
      else node.textContent = TEXT[language][textKey];
    }
  });
  $("#heroTitle").innerHTML = TEXT[language].heroTitle;
  $("#bagLabel").textContent = TEXT[language].bag;
  $("#languageToggle").textContent = language === "en" ? "हिंदी" : "English";
  $("#productSearch").placeholder = TEXT[language].search;
  $("#productSearch").setAttribute("aria-label", TEXT[language].search);
  $("#customerName").placeholder = language === "hi" ? "नाम" : "Your name";
  $("#customerPhone").placeholder = language === "hi" ? "+91" : "Phone";
  $("#customerCity").placeholder = language === "hi" ? "शहर" : "Delivery city";
  $("#sortSelect").options[0].textContent = TEXT[language].featured;
  $("#sortSelect").options[1].textContent = TEXT[language].low;
  $("#sortSelect").options[2].textContent = TEXT[language].high;
  $("#sortSelect").options[3].textContent = TEXT[language].az;
  $("#productCountLabel").textContent = TEXT[language].products;
  $("#clearFilters").textContent = TEXT[language].clear;
  $("#emptyTitle").textContent = TEXT[language].emptyTitle;
  $("#emptyText").textContent = TEXT[language].emptyText;
  $("#mobileBagLabel").textContent = language === "hi" ? "बैग देखें" : "View bag";
  $("#continueShopping").textContent = TEXT[language].continue;
  document.documentElement.lang = language;
}
function renderCategories() {
  const target = $("#categoryFilters");
  const counts = products.reduce((all, product) => { all[product.category] = (all[product.category] || 0) + 1; return all; }, {});
  target.innerHTML = CATEGORIES.map((category) => {
    const count = category.id === "all" ? products.length : (counts[category.id] || 0);
    const countText = language === "hi" ? "किस्में" : "varieties";
    const representative = category.id === "all" ? null : products.find((product) => product.category === category.id);
    const image = representative ? representative.image : "/indore-shop/images/gokul-founder.webp";
    return '<button type="button" class="category-pill category-tile ' + (activeCategory === category.id ? "active" : "") + '" data-category="' + escapeHTML(category.id) + '" aria-pressed="' + (activeCategory === category.id) + '" aria-label="' + escapeHTML(categoryName(category.id)) + ', ' + count + ' ' + countText + '"><img class="category-tile-image" src="' + escapeHTML(image) + '" alt="" loading="lazy" decoding="async"><span class="category-tile-shade" aria-hidden="true"></span><span class="category-tile-content"><span class="category-tile-label">' + (language === "hi" ? "गोकुल से" : "From Gokul") + '</span><strong>' + escapeHTML(categoryName(category.id)) + '</strong></span><span class="category-count">' + count + '</span></button>';
  }).join("");
}
function renderCounterPicks() {
  const section = $("#counterPicks");
  const grid = $("#counterPicksGrid");
  const picks = products.filter((product) => product.featured && product.category !== "sweets").slice(0, 3);
  if (!section || !grid) return;
  section.hidden = picks.length === 0;
  grid.innerHTML = picks.map((product) => {
    const price = Math.min(...product.options.map((option) => option.price));
    return '<article class="counter-pick">' +
      '<div class="counter-pick-photo"><img src="' + escapeHTML(product.image) + '" alt="" loading="lazy" decoding="async"><span>' + escapeHTML(TEXT[language].popular) + '</span></div>' +
      '<div class="counter-pick-info"><span class="product-category">' + escapeHTML(categoryName(product.category)) + '</span>' +
      '<h3>' + escapeHTML(productName(product)) + '</h3><p>' + (language === "hi" ? "पैक " : "Packs from ") + money(price) + '</p>' +
      '<button type="button" data-counter-pick="' + escapeHTML(product.id) + '">' + escapeHTML(TEXT[language].counterPickCta) + '</button></div></article>';
  }).join("");
}
function renderProducts() {
  const grid = $("#productGrid");
  let matches = products.filter((product) => {
    const categoryMatch = activeCategory === "all" || product.category === activeCategory;
    const haystack = [product.name, product.hi, product.categoryLabel].join(" ").toLocaleLowerCase();
    return categoryMatch && haystack.includes(query.toLocaleLowerCase());
  });
  if (sortMode === "low") matches.sort((a,b) => Math.min(...a.options.map((item) => item.price)) - Math.min(...b.options.map((item) => item.price)));
  if (sortMode === "high") matches.sort((a,b) => Math.max(...b.options.map((item) => item.price)) - Math.max(...a.options.map((item) => item.price)));
  if (sortMode === "az") matches.sort((a,b) => a.name.localeCompare(b.name));
  if (sortMode === "featured") matches.sort((a,b) => Number(b.featured) - Number(a.featured));
  const shown = matches.slice(0, visibleProductLimit);
  $("#productCount").textContent = String(matches.length);
  $("#resultsLabel").textContent = (activeCategory === "all" && !query ? TEXT[language].resultsAll : TEXT[language].resultsCategory).replace("{n}", matches.length).replace("{shown}", shown.length);
  $("#clearFilters").hidden = activeCategory === "all" && !query;
  $("#emptyState").hidden = shown.length > 0;
  grid.hidden = shown.length === 0;
  const loadMore = $("#loadMore");
  loadMore.hidden = shown.length >= matches.length;
  loadMore.textContent = language === "hi" ? "और उत्पाद दिखाएँ" : "Load more products";
  grid.innerHTML = shown.map((product) => {
    const first = product.options[0];
    const isWinter = product.category === "sweets";
    const options = product.options.map((option, index) => '<option value="' + index + '">' + escapeHTML(option.weight) + ' · ' + money(option.price) + '</option>').join("");
    const badge = isWinter ? TEXT[language].winter : (product.featured ? TEXT[language].popular : "");
    const meta = isWinter ? TEXT[language].packWeight : escapeHTML(first.weight);
    return '<article class="product-card" data-product-id="' + escapeHTML(product.id) + '">' +
      '<div class="product-photo"><img src="' + escapeHTML(product.image) + '" loading="lazy" decoding="async" alt="' + escapeHTML(productName(product)) + '">' +
      (badge ? '<span class="product-badge">' + escapeHTML(badge) + '</span>' : "") + '</div>' +
      '<div class="product-info"><span class="product-category">' + escapeHTML(categoryName(product.category)) + '</span>' +
      '<h3 class="product-title">' + escapeHTML(productName(product)) + '</h3>' +
      (language === "hi" ? '<span class="product-hindi">' + escapeHTML(product.name) + '</span>' : '<span class="product-hindi">' + escapeHTML(product.hi) + '</span>') +
      '<div class="product-meta"><strong class="product-price">' + money(first.price) + '</strong><span class="product-weight">' + meta + '</span></div>' +
      '<select class="product-option" data-option-id="' + escapeHTML(product.id) + '" aria-label="' + escapeHTML(language === "hi" ? "पैक चुनें" : "Choose a pack") + '">' + options + '</select>' +
      '<button class="add-button" type="button" data-add-id="' + escapeHTML(product.id) + '">' + escapeHTML(TEXT[language].add) + '</button></div></article>';
  }).join("");
}
function updateCounts() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  $("#cartCount").textContent = String(count);
  $("#mobileCartCount").textContent = String(count);
}
function renderCart() {
  const lines = $("#cartLines");
  const empty = cart.length === 0;
  const subtotal = getCartTotal();
  $("#cartEmpty").hidden = !empty;
  $("#cartSummary").hidden = empty;
  lines.hidden = empty;
  $("#cartSubtotal").textContent = money(subtotal);
  updateCounts();
  if (empty) { lines.innerHTML = ""; return; }
  lines.innerHTML = cart.map((item) => {
    const product = products.find((row) => row.id === item.id);
    if (!product) return "";
    return '<div class="cart-line"><div><strong class="cart-line-name">' + escapeHTML(productName(product)) + '</strong><span class="cart-line-meta">' + escapeHTML(item.weight) + ' × ' + item.qty + ' · ' + money(item.price) + '</span></div>' +
      '<div class="cart-line-controls"><button type="button" class="quantity-button" data-cart-action="dec" data-cart-key="' + escapeHTML(item.key) + '" aria-label="Decrease quantity">−</button><span class="quantity-number">' + item.qty + '</span><button type="button" class="quantity-button" data-cart-action="inc" data-cart-key="' + escapeHTML(item.key) + '" aria-label="Increase quantity">+</button><button type="button" class="remove-button" data-cart-action="remove" data-cart-key="' + escapeHTML(item.key) + '" aria-label="Remove item">×</button></div>' +
      '<strong class="cart-line-price">' + money(item.price * item.qty) + '</strong></div>';
  }).join("");
  const minNote = $("#minOrderNote");
  const meetsMinimum = subtotal >= MIN_ORDER;
  minNote.textContent = meetsMinimum ? TEXT[language].minOrderOk : TEXT[language].minOrderNote;
  minNote.classList.toggle("ok", meetsMinimum);
  $("#sendOrder").disabled = !meetsMinimum;
}
function addToBag(product, option) {
  const weight = option.weight;
  const key = product.id + "|" + weight;
  const existing = cart.find((item) => item.key === key);
  if (existing) existing.qty += 1;
  else cart.push({ id: product.id, key: key, weight: weight, price: option.price, qty: 1 });
  saveCart();
  renderCart();
  showToast(TEXT[language].added + ": " + productName(product));
}
function handleCartAction(action, key) {
  const item = cart.find((row) => row.key === key);
  if (!item) return;
  if (action === "inc") item.qty += 1;
  if (action === "dec") item.qty -= 1;
  if (action === "remove" || item.qty <= 0) cart = cart.filter((row) => row.key !== key);
  saveCart();
  renderCart();
}
function openCart() {
  $("#menuToggle").setAttribute("aria-expanded", "false");
  $("#mainNav").classList.remove("open");
  if (!$("#cartDialog").open) $("#cartDialog").showModal();
  renderCart();
}
function makeOrderMessage() {
  const t = TEXT[language];
  const parts = [t.orderIntro, ""];
  cart.forEach((item, index) => {
    const product = products.find((row) => row.id === item.id);
    if (product) parts.push((index + 1) + ". " + productName(product) + " — " + item.weight + " × " + item.qty + " = " + money(item.price * item.qty));
  });
  parts.push("", "----------------", t.total + ": " + money(getCartTotal()), "", t.customer + ":", "Name: " + $("#customerName").value.trim(), "Phone: " + $("#customerPhone").value.trim(), "City: " + $("#customerCity").value.trim(), "", t.availability);
  if (cart.some((item) => { const product = products.find((row) => row.id === item.id); return product && product.category === "sweets"; })) parts.push(language === "hi" ? "कृपया सर्दियों की मिठाइयों के पैक का वज़न भी बताएं।" : "Please confirm the winter sweet pack weights.");
  return parts.join("\n");
}
function changeLanguage() {
  language = language === "en" ? "hi" : "en";
  setLanguageText();
  renderCategories();
  renderCounterPicks();
  renderProducts();
  renderCart();
}

document.addEventListener("click", (event) => {
  const counterPick = event.target.closest("[data-counter-pick]");
  if (counterPick) {
    const product = products.find((row) => row.id === counterPick.dataset.counterPick);
    if (!product) return;
    activeCategory = "all";
    query = product.name.toLocaleLowerCase();
    visibleProductLimit = 16;
    $("#productSearch").value = product.name;
    renderCategories();
    renderProducts();
    $("#collection").scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  const categoryButton = event.target.closest("[data-category]");
  if (categoryButton) {
    activeCategory = categoryButton.dataset.category;
    visibleProductLimit = 16;
    renderCategories();
    renderProducts();
    $("#collection").scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  const categoryLink = event.target.closest("[data-category-link]");
  if (categoryLink) {
    event.preventDefault();
    activeCategory = categoryLink.dataset.categoryLink;
    visibleProductLimit = 16;
    query = "";
    $("#productSearch").value = "";
    renderCategories();
    renderProducts();
    $("#collection").scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  const addButton = event.target.closest("[data-add-id]");
  if (addButton) {
    const product = products.find((row) => row.id === addButton.dataset.addId);
    if (!product) return;
    const card = addButton.closest(".product-card");
    const select = card.querySelector("select");
    const option = product.options[Number(select.value)] || product.options[0];
    addToBag(product, option);
    const original = addButton.textContent;
    addButton.textContent = TEXT[language].added;
    addButton.classList.add("added");
    window.setTimeout(() => { if (addButton.isConnected) { addButton.textContent = TEXT[language].add; addButton.classList.remove("added"); } }, 900);
    return;
  }
  const actionButton = event.target.closest("[data-cart-action]");
  if (actionButton) handleCartAction(actionButton.dataset.cartAction, actionButton.dataset.cartKey);
});
document.addEventListener("change", (event) => {
  const select = event.target.closest("[data-option-id]");
  if (select) {
    const product = products.find((row) => row.id === select.dataset.optionId);
    const option = product && product.options[Number(select.value)];
    if (option) select.closest(".product-info").querySelector(".product-price").textContent = money(option.price);
  }
});
$("#productSearch").addEventListener("input", (event) => {
  query = event.target.value.trim().toLocaleLowerCase();
  visibleProductLimit = 16;
  renderProducts();
});
$("#sortSelect").addEventListener("change", (event) => { sortMode = event.target.value; visibleProductLimit = 16; renderProducts(); });
$("#loadMore").addEventListener("click", () => { visibleProductLimit += 16; renderProducts(); });
$("#clearFilters").addEventListener("click", () => {
  activeCategory = "all"; query = ""; visibleProductLimit = 16; $("#productSearch").value = "";
  renderCategories(); renderProducts();
});
$("#languageToggle").addEventListener("click", changeLanguage);
$("#cartOpen").addEventListener("click", openCart);
$("#mobileCartOpen").addEventListener("click", openCart);
$("#cartClose").addEventListener("click", () => $("#cartDialog").close());
$("#continueShopping").addEventListener("click", () => $("#cartDialog").close());
$("#cartDialog").addEventListener("click", (event) => { if (event.target === $("#cartDialog")) $("#cartDialog").close(); });
$("#menuToggle").addEventListener("click", () => {
  const nav = $("#mainNav");
  const isOpen = nav.classList.toggle("open");
  $("#menuToggle").setAttribute("aria-expanded", String(isOpen));
});
$("#mainNav").addEventListener("click", (event) => {
  if (event.target.closest("a")) { $("#mainNav").classList.remove("open"); $("#menuToggle").setAttribute("aria-expanded", "false"); }
});
$("#checkoutForm").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!event.currentTarget.reportValidity()) return;
  if (getCartTotal() < MIN_ORDER) return;
  const url = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(makeOrderMessage());
  window.open(url, "_blank", "noopener,noreferrer");
});
$("#year").textContent = String(new Date().getFullYear());
const shopShutter = $("#shopShutter");
if (shopShutter) {
  const opening = $("#shopfrontOpening");
  const hero = $("#home");
  const header = $(".site-header");
  const openingDistance = 240;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pageAlreadyScrolled = window.scrollY > 8;
  if (reducedMotion || pageAlreadyScrolled || !opening || !hero) {
    shopShutter.remove();
  } else {
    hero.classList.add("is-scroll-pinned");
    const sizeOpening = () => {
      const stickyTop = header ? header.getBoundingClientRect().height : 0;
      const openingTop = opening.getBoundingClientRect().top + window.scrollY;
      const scrollRunway = Math.max(0, openingDistance + stickyTop - openingTop);
      opening.style.height = `${hero.offsetHeight + scrollRunway}px`;
      hero.style.setProperty("--shop-sticky-top", `${stickyTop}px`);
    };
    sizeOpening();
    if ("ResizeObserver" in window) new ResizeObserver(sizeOpening).observe(hero);
    let shutterFrame = 0;
    const updateShopShutter = () => {
      if (shutterFrame) return;
      shutterFrame = requestAnimationFrame(() => {
        const progress = Math.max(0, Math.min(1, window.scrollY / openingDistance));
        shopShutter.style.transform = `translate3d(0, ${-103 * progress}%, 0)`;
        shutterFrame = 0;
      });
    };
    window.addEventListener("scroll", updateShopShutter, { passive: true });
    updateShopShutter();
  }
}
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -42px 0px" });
  document.querySelectorAll(".category-strip,.collection-section,.counter-picks,.chai-strip,.story-section,.visit-section,.instagram-section,.order-steps,.bulk-section,.faq-section").forEach((section) => {
    section.classList.add("reveal");
    revealObserver.observe(section);
  });
}
const scrollProgress = document.getElementById("scrollProgress");
let progressFrame = 0;
function updateScrollProgress() {
  if (progressFrame) return;
  progressFrame = window.requestAnimationFrame(() => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const amount = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
    if (scrollProgress) scrollProgress.style.transform = "scaleX(" + amount + ")";
    progressFrame = 0;
  });
}
window.addEventListener("scroll", updateScrollProgress, { passive: true });
window.addEventListener("resize", updateScrollProgress, { passive: true });
updateScrollProgress();
cart = loadCart();
renderCart();
fetch("/indore-shop/products.json").then((response) => {
  if (!response.ok) throw new Error("Catalogue could not be loaded");
  return response.json();
}).then((loadedProducts) => {
  products = Array.isArray(loadedProducts) ? loadedProducts : [];
  renderCategories();
  renderCounterPicks();
  setLanguageText();
  renderProducts();
  renderCart();
}).catch(() => {
  $("#productGrid").innerHTML = "";
  $("#emptyState").hidden = false;
  $("#emptyTitle").textContent = "The catalogue could not load";
  $("#emptyText").textContent = "Please refresh this page or contact Gokul for help.";
});
