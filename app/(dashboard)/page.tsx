import { GetFormStats, GetForms } from "@/actions/form";
import CreateFormBtn from "@/components/CreateFormBtn";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { StatsCardProps, StatsCardsProps } from "@/types/StatsCards";
import { Form } from "@prisma/client";
import { formatDistance } from "date-fns";
import {
  ArrowRight,
  ChartNoAxesCombined,
  Eye,
  FileCheck2,
  FilePenLine,
  MousePointerClick,
  Sparkles,
  TimerReset,
} from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";

export default function Home() {
  return (
    <div className="w-full">
      <div className="mx-auto flex w-full  flex-col gap-8 pb-10 pt-2">
        <section className="relative overflow-hidden rounded-[34px] border border-white/10 bg-white/[0.03] p-6 shadow-[0_35px_120px_-70px_rgba(168,85,247,0.55)] sm:p-8">
          <div className="relative flex flex-col gap-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="flex items-center gap-2 justify-between w-full">
                <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1.5 text-xs font-medium uppercase tracking-[0.24em] text-white/60">
                  <Sparkles className="h-3.5 w-3.5 text-fuchsia-300" />
                  Dashboard overview
                </span>

                <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1.5 text-xs font-medium uppercase tracking-[0.24em] text-white/60">
                  <ChartNoAxesCombined className="h-3.5 w-3.5" />
                  Live
                </span>
              </div>
            </div>
            <Suspense fallback={<StatsCards loading={true} />}>
              <CardStatsWrapper />
            </Suspense>
          </div>
        </section>

        <section className="space-y-5">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.24em] text-fuchsia-200/70">
                Your forms
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white">
                Manage what you have shipped
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            <CreateFormBtn />
            <Suspense
              fallback={[1, 2, 3, 4].map((el) => (
                <FormCardSkeleton key={el} />
              ))}
            >
              <FormCards />
            </Suspense>
          </div>
        </section>
      </div>
    </div>
  );
}

async function CardStatsWrapper() {
  const stats = await GetFormStats();

  return <StatsCards loading={false} data={stats} />;
}

function StatsCards(props: StatsCardsProps) {
  const { data, loading } = props;
  const items: Omit<StatsCardProps, "loading">[] = [
    {
      title: "Total Visits",
      icon: <Eye className="h-5 w-5" />,
      helperText: "All-time traffic across your published forms",
      value: data ? data.visits.toLocaleString() : "0",
      accent: "from-sky-500/30 to-cyan-400/20",
    },
    {
      title: "Total Submissions",
      icon: <FileCheck2 className="h-5 w-5" />,
      helperText: "Responses captured from every live form",
      value: data ? data.submissions.toLocaleString() : "0",
      accent: "from-emerald-500/30 to-teal-400/20",
    },
    {
      title: "Submission Rate",
      icon: <MousePointerClick className="h-5 w-5" />,
      helperText: "Visitors who completed a form successfully",
      value: formatPercentage(data?.submissionRate),
      accent: "from-fuchsia-500/30 to-violet-400/20",
    },
    {
      title: "Bounce Rate",
      icon: <TimerReset className="h-5 w-5" />,
      helperText: "Visitors who left before submitting",
      value: formatPercentage(data?.bounceRate),
      accent: "from-amber-500/30 to-orange-400/20",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => (
        <StatsCard key={item.title} loading={loading} {...item} />
      ))}
    </div>
  );
}

export function StatsCard({
  title,
  icon,
  helperText,
  value,
  loading,
  accent = "from-white/10 to-white/5",
}: StatsCardProps) {
  return (
    <Card className="overflow-hidden rounded-[28px] border-white/10 bg-black/25 shadow-[0_30px_90px_-60px_rgba(0,0,0,0.95)] backdrop-blur-sm">
      <CardHeader className="relative ">
        <div
          className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${accent}`}
        />
        <CardTitle className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-white/65">{title}</p>
            <p className="mt-2 text-xs uppercase tracking-[0.18em] text-white/35">
              Insight card
            </p>
          </div>
          <span
            className={`flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br ${accent} text-white shadow-[0_16px_45px_-26px_rgba(255,255,255,0.22)]`}
          >
            {icon}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-end justify-between gap-4">
          <div className="text-3xl font-semibold tracking-tight text-white">
            {loading ? (
              <Skeleton className="h-9 w-24 rounded-xl bg-white/10">
                <span className="opacity-0">0</span>
              </Skeleton>
            ) : (
              value
            )}
          </div>
        </div>
        <p className="text-sm leading-6 text-white/55">{helperText}</p>
      </CardContent>
    </Card>
  );
}

export function FormCardSkeleton() {
  return (
    <div className="min-h-[280px] overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.03] p-6">
      <Skeleton className="h-full w-full rounded-[22px] bg-white/10" />
    </div>
  );
}

async function FormCards() {
  const forms = await GetForms();

  return (
    <>
      {forms.map((form) => (
        <FormCard key={form.id} form={form} />
      ))}
    </>
  );
}

function FormCard({ form }: { form: Form }) {
  const isPublished = form.published;

  return (
    <Card className="group relative flex min-h-[280px] flex-col overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.03] shadow-[0_30px_90px_-60px_rgba(0,0,0,0.95)] transition-all duration-300 hover:-translate-y-1 hover:border-white/15 hover:bg-white/[0.05]">
      <div
        className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${
          isPublished
            ? "from-fuchsia-400/80 via-violet-300/80 to-cyan-300/70"
            : "from-amber-400/80 via-rose-400/70 to-transparent"
        }`}
      />
      <CardHeader className="space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-3">
            <CardTitle className="text-2xl font-semibold tracking-tight text-white">
              <span className="block truncate">{form.name}</span>
            </CardTitle>
            <CardDescription className="flex items-center gap-2 text-sm text-white/50">
              <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
              {formatDistance(form.createdAt, new Date(), {
                addSuffix: true,
              })}
            </CardDescription>
          </div>
          <Badge
            className={
              isPublished
                ? "rounded-full border border-fuchsia-300/20 bg-fuchsia-400/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-fuchsia-100 hover:bg-fuchsia-400/15"
                : "rounded-full border border-amber-300/20 bg-amber-400/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-amber-100 hover:bg-amber-400/15"
            }
          >
            {isPublished ? "Published" : "Draft"}
          </Badge>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-3 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-white/55">
            {isPublished ? (
              <>
                <FileCheck2 className="h-3.5 w-3.5 text-fuchsia-200" />
                Live form
              </>
            ) : (
              <>
                <FilePenLine className="h-3.5 w-3.5 text-amber-200" />
                In progress
              </>
            )}
          </span>
          {isPublished && (
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-3 py-1.5 text-xs text-white/60">
              <Eye className="h-3.5 w-3.5" />
              {form.visits.toLocaleString()} visits
            </span>
          )}
          {isPublished && (
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-3 py-1.5 text-xs text-white/60">
              <FileCheck2 className="h-3.5 w-3.5" />
              {form.submissions.toLocaleString()} submissions
            </span>
          )}
        </div>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col justify-between gap-6">
        <div className="rounded-[22px] border border-white/8 bg-black/20 p-4">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/35">
            Description
          </p>
          <p className="mt-3 min-h-[48px] text-sm leading-6 text-white/65">
            {form.description ||
              "No description yet. Add a short summary to make this form easier to scan later."}
          </p>
        </div>
      </CardContent>
      <CardFooter className="mt-auto">
        {isPublished ? (
          <Button
            asChild
            className="h-12 w-full rounded-2xl bg-gradient-to-r from-fuchsia-500 via-violet-500 to-cyan-400 text-base font-semibold text-white shadow-[0_22px_45px_-24px_rgba(168,85,247,1)] transition-all duration-300 hover:scale-[1.01] hover:from-fuchsia-400 hover:via-violet-500 hover:to-cyan-300"
          >
            <Link href={`/forms/${form.id}`} className="gap-2">
              View submissions
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        ) : (
          <Button
            asChild
            className="h-12 w-full rounded-2xl border border-white/10 bg-white/[0.06] text-base font-semibold text-white shadow-none transition-all duration-300 hover:bg-white/[0.1]"
          >
            <Link href={`/builder/${form.id}`} className="gap-2">
              Edit form
              <FilePenLine className="h-4 w-4" />
            </Link>
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}

function formatPercentage(value?: number) {
  if (value === undefined) {
    return "0%";
  }

  return `${value.toLocaleString(undefined, {
    maximumFractionDigits: 1,
  })}%`;
}
