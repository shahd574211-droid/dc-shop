export const siteConfig = {
  /** الاسم المعروض في الموقع والوصف */
  name: "دنتستري كافيه شوب",
  shortName: "DCS",
  slogan: "وفّر أكثر، ابتسِم أكثر — دقة سريرية بلمسة دافئة.",
  description:
    "أدوات ومواد ومستلزمات مختارة لعيادات الأسنان في العراق، معروضة بوضوح وطلباتكم عبر واتساب.",
  url: "https://dentistrycafeshop.com",
  /** رقم العرض المحلي (العراق) */
  phoneDisplay: "07760997140",
  /** رابط اتصال دولي لنفس الرقم */
  phoneTel: "tel:+9647760997140",
  /** واتساب — الرقم بصيغة دولية بدون + داخل الرابط */
  whatsappUrl: "https://wa.me/9647760997140",
  instagramUrl: "https://www.instagram.com/dentistrycafexshop10/",
  tiktokUrl: "https://www.tiktok.com/@dc.shop90",
  email: "hello@dentistrycafeshop.com",
} as const;

export function whatsappProductMessage(productName: string, productPrice: string) {
  const text = `مرحباً ${siteConfig.name}، أود الاستفسار عن: ${productName}\nPrice: ${productPrice}`;
  return `${siteConfig.whatsappUrl}?text=${encodeURIComponent(text)}`;
}
