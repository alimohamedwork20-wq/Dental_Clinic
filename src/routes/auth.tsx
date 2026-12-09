import { createFileRoute } from "@tanstack/react-router";
import AuthPage from "@/pages/Auth/AuthPage";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "تسجيل الدخول | عيادة الابتسامة" },
      { name: "description", content: "سجّل دخولك أو أنشئ ملف مريض جديد في عيادة الابتسامة." },
      { property: "og:title", content: "تسجيل الدخول | عيادة الابتسامة" },
      { property: "og:description", content: "دخول المرضى والموظفين إلى نظام العيادة." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AuthPage,
});
