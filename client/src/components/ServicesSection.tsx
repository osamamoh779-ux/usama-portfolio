/**
 * Services: short Arabic cards, worded the way clients in the Gulf search
 * (ميديا باير، إعلانات ممولة، سبونسر).
 */
import { motion } from "framer-motion";
import {
  BarChart3,
  Clapperboard,
  Instagram,
  MessageCircle,
  Search,
  Target,
} from "lucide-react";
import { whatsappUrl } from "@/data/contact";

const services = [
  {
    icon: Instagram,
    title: "سبونسر انستجرام وفيسبوك",
    titleEn: "Meta Ads",
    description:
      "حملات ميتا للرسائل والحجوزات والمبيعات، من الإعداد إلى التقرير.",
  },
  {
    icon: Search,
    title: "سبونسر جوجل",
    titleEn: "Google Ads",
    description: "إعلانات تظهر لمن يبحث عن خدمتك الآن في بحث جوجل ويوتيوب.",
  },
  {
    icon: Clapperboard,
    title: "إعلانات تيك توك وسناب شات",
    titleEn: "TikTok & Snapchat Ads",
    description: "حملات فيديو للوصول والمبيعات بمحتوى يناسب جمهور الخليج.",
  },
  {
    icon: MessageCircle,
    title: "حملات رسائل واتساب",
    titleEn: "Messaging Campaigns",
    description: "إعلانات ممولة تفتح محادثة مباشرة مع العميل المهتم.",
  },
  {
    icon: Target,
    title: "استهداف وإعادة استهداف",
    titleEn: "Targeting & Retargeting",
    description: "الوصول للجمهور الأقرب للشراء، ثم الرجوع لمن تفاعل ولم يكمل.",
  },
  {
    icon: BarChart3,
    title: "تحليل وتحسين الأداء",
    titleEn: "Optimization & Scaling",
    description: "متابعة تكلفة النتيجة، إيقاف الضعيف، وزيادة ميزانية الرابح.",
  },
];

export default function ServicesSection() {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 gold-line" />

      <div className="container">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p
            className="text-[oklch(0.72_0.16_200)] text-lg mb-2 italic"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Services
          </p>
          <div lang="ar" dir="rtl">
            <h2
              className="text-3xl md:text-4xl text-white mb-4 font-bold leading-snug"
              style={{ fontFamily: "'Cairo', sans-serif" }}
            >
              ميديا باير وأخصائي سبونسر في الكويت والخليج
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              أسامة محمد، أدير الإعلانات الممولة للعيادات والمتاجر والشركات في
              الكويت والسعودية ومصر، بهدف واضح: عملاء ورسائل بتكلفة مدروسة.
            </p>
          </div>
        </motion.div>

        <div
          lang="ar"
          dir="rtl"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.titleEn}
              className="glass-card rounded-xl p-5 flex items-start gap-4 hover:border-[oklch(0.72_0.16_200)]/40 transition-colors"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
            >
              <div className="shrink-0 w-11 h-11 rounded-xl bg-[oklch(0.72_0.16_200)]/15 flex items-center justify-center border border-[oklch(0.78_0.13_85)]/20">
                <service.icon className="w-5 h-5 text-[oklch(0.72_0.16_200)]" />
              </div>
              <div>
                <h3
                  className="text-white font-semibold text-lg leading-snug"
                  style={{ fontFamily: "'Cairo', sans-serif" }}
                >
                  {service.title}
                </h3>
                <p
                  lang="en"
                  className="text-[oklch(0.72_0.16_200)] text-xs mb-1"
                >
                  {service.titleEn}
                </p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center mt-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            lang="ar"
            dir="rtl"
            className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-[oklch(0.72_0.16_200)] to-[oklch(0.78_0.13_85)] text-[oklch(0.14_0.05_250)] font-semibold hover:opacity-90 transition-opacity"
          >
            ابدأ حملتك عبر واتساب
          </a>
        </motion.div>
      </div>
    </section>
  );
}
