import { getTranslations } from "next-intl/server"
import { Link } from "@/shared/i18n/navigation"
import { Container } from "@/shared/client/ui"
import { GitHubIcon } from "@/shared/client/ui/icons"
import {
  ArrowRight,
  Gauge,
  Layers,
  LayoutDashboard,
  Palette,
  ShieldCheck,
  Star,
  Vibrate,
} from "lucide-react"

const REPO = "https://github.com/nfluvv/nxt-v2"

const FACTS = [
  { value: "16", label: "Next.js" },
  { value: "v5", label: "Auth.js" },
  { value: "MIT", label: "License" },
] as const

const FEATURES = [
  { id: "auth", icon: ShieldCheck },
  { id: "stars", icon: Star },
  { id: "fsd", icon: Layers },
  { id: "theme", icon: Palette },
  { id: "haptic", icon: Vibrate },
  { id: "admin", icon: LayoutDashboard },
  { id: "rateLimit", icon: Gauge },
] as const

const STACK = [
  "Next.js 16",
  "React 19",
  "TypeScript",
  "Auth.js v5",
  "Prisma",
  "PostgreSQL",
  "Tailwind 4",
  "shadcn/ui",
  "Zustand",
  "TanStack Query",
  "Zod",
  "Vitest",
] as const

const QUICK_START = `git clone ${REPO}
cd nxt-v2 && npm install
cp .env.example .env
npx prisma migrate dev
npm run dev`

const SECTION_TITLE = "px-1 text-xl font-extrabold tracking-tight"

async function Hero() {
  const t = await getTranslations("landing")

  return (
    <section className="flex flex-col gap-6 pt-4">
      <div className="space-y-3">
        <h1 className="text-6xl leading-none font-black tracking-tighter">
          nxt {" "}<span className="text-primary">v2</span>
        </h1>
        <p className="max-w-sm text-base leading-7 text-muted-foreground">
          {t("subtitle")}
        </p>
      </div>

      <div className="flex flex-col gap-3">
        <a
          href={REPO}
          target="_blank"
          rel="noreferrer"
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-primary px-4 py-3.5 font-semibold text-primary-foreground transition-transform active:scale-[0.98] sm:flex-1"
        >
          <GitHubIcon className="size-5 shrink-0" />
          {t("ctaGithub")}
        </a>

        <Link
          href="/profile"
          className="flex w-full items-center justify-center gap-1.5 rounded-2xl border border-border px-5 py-3.5 font-semibold transition-transform active:scale-[0.98] sm:w-auto"
        >
          {t("ctaTry")}
          <ArrowRight className="size-4 shrink-0" />
        </Link>
      </div>

      <dl className="grid grid-cols-3 divide-x divide-border rounded-2xl border border-border bg-card py-3 text-center">
        {FACTS.map(({ value, label }) => (
          <div key={label}>
            <dt className="text-xl font-black tabular-nums">{value}</dt>
            <dd className="text-xs text-muted-foreground">{label}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

async function Features() {
  const t = await getTranslations("landing")

  return (
    <section className="flex flex-col gap-3">
      <h2 className={SECTION_TITLE}>{t("featuresTitle")}</h2>
      <div className="grid grid-cols-2 gap-3">
        {FEATURES.map(({ id, icon: Icon }, i) => (
          <div
            key={id}
            className={`flex flex-col gap-2 rounded-2xl bg-card p-4 ${
              i === 0 ? "col-span-2" : ""
            }`}
          >
            <span className="flex size-9 items-center justify-center rounded-xl bg-primary/15 text-primary">
              <Icon className="size-5" />
            </span>
            <h3 className="leading-tight font-bold">
              {t(`features.${id}.title`)}
            </h3>
            <p className="text-xs leading-5 text-muted-foreground">
              {t(`features.${id}.description`)}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

async function Stack() {
  const t = await getTranslations("landing")

  return (
    <section className="flex flex-col gap-3">
      <h2 className={SECTION_TITLE}>{t("stackTitle")}</h2>
      <ul className="flex flex-wrap gap-2">
        {STACK.map((name) => (
          <li
            key={name}
            className="rounded-full bg-secondary px-3 py-1.5 text-xs font-medium"
          >
            {name}
          </li>
        ))}
      </ul>
    </section>
  )
}

async function QuickStart() {
  const t = await getTranslations("landing")

  return (
    <section className="flex flex-col gap-3">
      <h2 className={SECTION_TITLE}>{t("startTitle")}</h2>
      <pre className="overflow-x-auto rounded-2xl bg-card p-4 font-mono text-xs leading-6">
        <code>{QUICK_START}</code>
      </pre>
    </section>
  )
}

async function FinalCta() {
  const t = await getTranslations("landing")

  return (
    <section className="flex flex-col items-center gap-3 rounded-3xl bg-card p-6 text-center">
      <Star className="size-8 fill-current text-primary" />
      <h2 className="text-lg font-extrabold">{t("finalTitle")}</h2>
      <p className="max-w-xs text-sm text-muted-foreground">
        {t("finalDescription")}
      </p>
      <a
        href={REPO}
        target="_blank"
        rel="noreferrer"
        className="mt-1 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-transform active:scale-95"
      >
        {t("finalCta")}
      </a>
    </section>
  )
}

export function DashboardView() {
  return (
    <main>
      <Container className="flex flex-col gap-10 py-2">
        <Hero />
        <Features />
        <Stack />
        <QuickStart />
        <FinalCta />
      </Container>
    </main>
  )
}