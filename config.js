// ===== مكان واحد للتعديل: الباقات والدفع =====
window.TWIN_CONFIG = {
  brand: "مهم.vip",
  // الباقات (أرقام للعرض فقط - بلاسهولدر لحد ما بهجت يعتمد)
  packages: [
    { id: "monthly", price: 1500, monthly: 500, currency: "EGP",
      name: { ar: "إعداد + اشتراك شهري", en: "Setup + monthly" },
      desc: { ar: "إعداد التوأم مرة واحدة ثم اشتراك شهري", en: "One-time setup, then monthly" } },
    { id: "once", price: 3000, monthly: 0, currency: "EGP",
      name: { ar: "دفعة واحدة", en: "One-time" },
      desc: { ar: "ادفع مرة واحدة وخلاص", en: "Pay once, done" } }
  ],
  // الـbackend (Supabase Edge Function): الدفع بإيزي كاش + حفظ التوائم والمحادثات. الأسعار الفعلية بتتحط كمان في السيرفر (twin-api: PRICES).
  api: "https://stducvaawmqtjcmsfreg.supabase.co/functions/v1/twin-api",
  // رقم واتساب للتواصل (فاضي = مش ظاهر)
  contactWhatsapp: ""
};
