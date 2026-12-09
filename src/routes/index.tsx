import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarCheck, Bot, FileHeart, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "عيادة الابتسامة | نظام إدارة عيادة الأسنان" },
      { name: "description", content: "احجز موعدك في عيادة الأسنان وتابع ملفك الطبي بسهولة، مع حجز وتأكيد عبر المساعد الذكي." },
      { property: "og:title", content: "عيادة الابتسامة لطب الأسنان" },
      { property: "og:description", content: "حجز المواعيد وملفات المرضى والخدمات في نظام عربي بسيط." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <div className="flex items-center gap-2 font-display text-xl font-bold">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-primary-foreground"><Sparkles className="h-5 w-5" /></span>
          عيادة الابتسامة
        </div>
        <Button asChild variant="outline"><Link to="/auth">تسجيل الدخول</Link></Button>
      </header>

      <main className="mx-auto max-w-6xl px-6 pb-20 pt-10">
        <section className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <span className="inline-block rounded-full bg-accent px-3 py-1 text-sm text-accent-foreground">ابتسامتك تبدأ من هنا</span>
            <h1 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">
              احجز موعدك مع طبيب الأسنان <span className="text-primary">بخطوات بسيطة</span>
            </h1>
            <p className="mt-5 text-lg text-muted-foreground">
              أنشئ ملفك الطبي، اختر الخدمة والوقت المناسب، وتابع زياراتك وعلاجك من مكان واحد.
            </p>
            <div className="mt-8 flex gap-3">
              <Button asChild size="lg"><Link to="/auth">احجز موعدك الآن</Link></Button>
              <Button asChild size="lg" variant="secondary"><Link to="/auth">دخول الموظفين</Link></Button>
            </div>
          </div>
          <div className="relative rounded-3xl bg-gradient-to-br from-primary to-sidebar p-8 text-primary-foreground shadow-xl">
            <div className="space-y-4">
              {[
                { icon: FileHeart, t: "ملف طبي مبسط", d: "بياناتك وزياراتك محفوظة بأمان" },
                { icon: CalendarCheck, t: "حجز وتأكيد فوري", d: "جدول مواعيد منظم بالتاريخ" },
                { icon: Bot, t: "مساعد ذكي", d: "احجز وأكّد موعدك عبر المحادثة" },
              ].map((x) => (
                <div key={x.t} className="flex items-center gap-4 rounded-2xl bg-card/10 p-4 backdrop-blur">
                  <x.icon className="h-8 w-8 shrink-0" />
                  <div>
                    <div className="font-semibold">{x.t}</div>
                    <div className="text-sm opacity-80">{x.d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
