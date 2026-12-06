import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Briefcase,
  Check,
  Clock,
  FileText,
  Globe,
  GraduationCap,
  Mail,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { company } from "@/lib/company";
import {
  internshipProgramCategories,
  internshipProgramDurationOptions,
  internshipProgramEnrollmentSchema,
  internshipPrograms,
  type InternshipProgram,
  type InternshipProgramCategory,
} from "@/lib/internship-programs";

const supportEmail = "support.nexorabloom@axonbloom.com";
const categories = ["All", ...internshipProgramCategories] as const;
type CategoryFilter = (typeof categories)[number];
type LegalPanel = "privacy" | "terms" | null;

const assurances = [
  { icon: Globe, label: "100% Remote / Work From Home" },
  { icon: Clock, label: "Duration: 1–3 Months" },
  { icon: Sparkles, label: "Flexible Self-Paced Start" },
  { icon: BadgeCheck, label: "Verified Offer Letter & Certificate" },
];

const processSteps = [
  {
    number: "01",
    title: "Explore & Select Your Domain",
    description: "Review all 44 tracks, syllabus details, and deliverables before making any payment.",
    icon: Search,
  },
  {
    number: "02",
    title: "Complete One-Time Enrollment Fee",
    description: "Select your preferred track and pay the one-time fee stated in your email.",
    icon: Check,
  },
  {
    number: "03",
    title: "Credentials & Flexible Start",
    description: "After payment is verified, receive your payment receipt and LMS credentials by email, then begin at your convenience.",
    icon: GraduationCap,
  },
];

const faqs = [
  {
    question: "When do I get my login credentials?",
    answer:
      "After your enrollment payment is completed and verified, your official payment receipt and internship credentials are sent to your email.",
  },
  {
    question: "Can I complete the internship at my own pace?",
    answer:
      "Yes. The remote learning experience is self-paced, with a preferred duration of 1, 2, or 3 months.",
  },
  {
    question: "Will I receive an Offer Letter and Completion Certificate?",
    answer:
      "The program includes an official offer letter and a completion certificate, subject to the program requirements.",
  },
  {
    question: "Are there any additional fees after enrollment?",
    answer: "No—one-time transparent enrollment fee only. There are no hidden or secondary fees.",
  },
];

export const Route = createFileRoute("/internship-programs")({
  head: () => ({
    meta: [
      { title: `Remote Internship Programs — ${company.name}` },
      {
        name: "description",
        content:
          "Explore 44 remote internship tracks at Nexorabloom Solutions. Compare program skills, review details, and continue to enrollment.",
      },
      { property: "og:title", content: `Remote Internship Programs — ${company.name}` },
      {
        property: "og:description",
        content: "Explore 44 industry-aligned remote internship programs and review each track before enrollment.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${company.url}/internship-programs` },
      { property: "og:site_name", content: company.name },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: `Remote Internship Programs — ${company.name}` },
      {
        name: "twitter:description",
        content: "Explore 44 remote internship programs and choose a track for enrollment.",
      },
    ],
    links: [{ rel: "canonical", href: `${company.url}/internship-programs` }],
  }),
  component: InternshipProgramsPage,
});

function InternshipProgramsPage() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("All");
  const [selectedProgram, setSelectedProgram] = useState<InternshipProgram | null>(null);
  const [selectedDomain, setSelectedDomain] = useState("");
  const [selectedDuration, setSelectedDuration] = useState("");
  const [legalPanel, setLegalPanel] = useState<LegalPanel>(null);
  const [loading, setLoading] = useState(false);

  const normalizedQuery = query.trim().toLowerCase();
  const filteredPrograms = internshipPrograms.filter((program) => {
    const matchesCategory = category === "All" || program.category === category;
    const matchesQuery =
      normalizedQuery.length === 0 ||
      [program.title, program.category, ...program.skills].some((value) =>
        value.toLowerCase().includes(normalizedQuery),
      );
    return matchesCategory && matchesQuery;
  });

  function enrollInProgram(program: InternshipProgram) {
    setSelectedDomain(program.title);
    setSelectedProgram(null);
    window.requestAnimationFrame(() => {
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      document.getElementById("enrollment")?.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "start",
      });
    });
  }

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <header className="border-b border-border bg-background">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/" aria-label={`${company.name} home`} className="flex min-w-0 items-center gap-3">
            <img
              src="/nexorabloom-nb-logo.png"
              alt={`${company.name} NB mark`}
              width={40}
              height={40}
              className="h-10 w-10 shrink-0 rounded-md object-contain"
            />
            <span className="truncate font-display text-base font-semibold sm:text-lg">{company.name}</span>
          </Link>
          <span className="hidden items-center gap-2 text-sm text-muted-foreground sm:inline-flex">
            <ShieldCheck className="h-4 w-4 text-primary" />
            Verified internship portal
          </span>
        </div>
      </header>

      <main>
        <section className="border-b border-border bg-muted/40">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="max-w-4xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-muted-foreground sm:text-sm">
                <BadgeCheck className="h-4 w-4 shrink-0 text-primary" />
                <span>{company.name} • Verified Remote Internship &amp; Training Portal</span>
              </div>
              <h1 className="mt-6 max-w-4xl font-display text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                Explore 44+ Industry-Aligned Remote Internship Programs
              </h1>
              <p className="mt-5 max-w-3xl text-base leading-7 text-muted-foreground sm:text-lg">
                Gain practical, real-world project experience with flexible self-paced learning, mentor guidance, and
                verified certification from {company.name}.
              </p>
              <div className="mt-7 flex flex-wrap gap-2.5">
                {assurances.map(({ icon: Icon, label }) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-2 rounded-md border border-border bg-background px-3 py-2 text-xs font-medium sm:text-sm"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-primary" />
                    {label}
                  </span>
                ))}
              </div>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" className="w-full sm:w-auto">
                  <a href="#program-catalog">
                    Explore All 44 Programs <ArrowDown className="h-4 w-4" />
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
                  <a href="#enrollment">Complete Enrollment</a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section id="program-catalog" className="scroll-mt-8 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold text-primary">Program catalog</p>
              <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">Find your next direction</h2>
              <p className="mt-3 max-w-2xl text-muted-foreground">
                Compare focus areas and key skills across all 44 remote internship tracks.
              </p>
            </div>
            <div className="relative w-full lg:max-w-sm">
              <Label htmlFor="program-search" className="sr-only">
                Search programs
              </Label>
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="program-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search roles, categories, or skills"
                className="h-11 pl-10"
              />
            </div>
          </div>

          <div className="mt-7 flex flex-wrap gap-2" role="group" aria-label="Filter programs by category">
            {categories.map((item) => {
              const count =
                item === "All"
                  ? internshipPrograms.length
                  : internshipPrograms.filter((program) => program.category === item).length;
              return (
                <Button
                  key={item}
                  type="button"
                  size="sm"
                  variant={category === item ? "default" : "outline"}
                  aria-pressed={category === item}
                  onClick={() => setCategory(item)}
                  className="h-auto min-h-9 whitespace-normal px-3 py-2 text-left"
                >
                  {item} ({count})
                </Button>
              );
            })}
          </div>

          <div className="mt-6 flex items-center justify-between gap-3 text-sm text-muted-foreground" aria-live="polite">
            <span>
              Showing {filteredPrograms.length} {filteredPrograms.length === 1 ? "program" : "programs"}
            </span>
            {(query || category !== "All") && (
              <Button
                type="button"
                variant="link"
                size="sm"
                onClick={() => {
                  setQuery("");
                  setCategory("All");
                }}
              >
                Clear filters
              </Button>
            )}
          </div>

          {filteredPrograms.length > 0 ? (
            <div className="mt-4 grid items-stretch gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {filteredPrograms.map((program) => (
                <Card
                  key={program.title}
                  className="flex h-full flex-col rounded-[8px] border-border bg-card p-5 shadow-none transition-shadow hover:shadow-elegant"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                      <Briefcase className="h-3.5 w-3.5" />
                      {program.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Globe className="h-3.5 w-3.5" /> Remote
                    </span>
                  </div>
                  <h3 className="mt-4 min-h-14 font-display text-lg font-semibold leading-6">{program.title}</h3>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" /> Duration: 1–3 Months
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {program.skills.map((skill) => (
                      <span key={skill} className="rounded-md border border-border bg-muted/50 px-2 py-1 text-xs">
                        {skill}
                      </span>
                    ))}
                  </div>
                  <div className="mt-auto grid grid-cols-1 gap-2 pt-5 sm:grid-cols-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedProgram(program)}
                      className="h-auto min-h-9 whitespace-normal px-2.5 py-2"
                    >
                      View Syllabus &amp; Details
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      onClick={() => enrollInProgram(program)}
                      className="h-auto min-h-9 px-2.5 py-2"
                    >
                      Enroll Now <ArrowRight className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <div className="mt-4 rounded-lg border border-dashed border-border bg-muted/30 px-5 py-12 text-center">
              <Search className="mx-auto h-6 w-6 text-muted-foreground" />
              <h3 className="mt-3 font-semibold">No programs match this search</h3>
              <p className="mt-1 text-sm text-muted-foreground">Try another role, skill, or category.</p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="mt-4"
                onClick={() => {
                  setQuery("");
                  setCategory("All");
                }}
              >
                Show all 44 programs
              </Button>
            </div>
          )}
        </section>

        <section className="border-y border-border bg-muted/40">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-8 lg:py-20">
            <div>
              <p className="text-sm font-semibold text-primary">A clear path from learning to proof</p>
              <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">How it works</h2>
              <p className="mt-4 max-w-xl leading-7 text-muted-foreground">
                Review the learning track and its deliverables first. Your selected duration and program are carried into
                the existing payment handoff.
              </p>
              <div className="mt-6 flex items-start gap-3 rounded-md border border-primary/20 bg-background p-4">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <p className="font-semibold">No hidden or secondary fees</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Only the one-time enrollment fee stated in your email applies.
                  </p>
                </div>
              </div>
            </div>
            <ol className="grid gap-3">
              {processSteps.map(({ number, title, description, icon: Icon }) => (
                <li key={number} className="flex gap-4 rounded-md border border-border bg-background p-5">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-primary">STEP {number}</p>
                    <h3 className="mt-1 font-semibold">{title}</h3>
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">{description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold text-primary">Remote learning, with support</p>
              <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">Official learning documents</h2>
              <p className="mt-4 leading-7 text-muted-foreground">
                The internship journey includes an official offer letter and completion certificate. These previews are
                illustrative; issued documents are provided through the enrollment process.
              </p>
              <a
                href={`mailto:${supportEmail}`}
                className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-primary underline underline-offset-4"
              >
                <Mail className="h-4 w-4" /> Dedicated Onboarding Support: {supportEmail}
              </a>
              <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                <BookOpen className="h-4 w-4 shrink-0 text-primary" /> Self-Paced Remote LMS Access
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <DocumentPreview title="Offer Letter" subtitle="Internship appointment" documentLabel="OFFER LETTER" />
              <DocumentPreview
                title="Completion Certificate"
                subtitle="Program completion record"
                documentLabel="CERTIFICATE"
              />
            </div>
          </div>
        </section>

        <section id="enrollment" className="scroll-mt-8 border-y border-border bg-muted/40">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8 lg:py-20">
            <div className="lg:sticky lg:top-8 lg:self-start">
              <p className="text-sm font-semibold text-primary">Enrollment &amp; onboarding</p>
              <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">Take the next step</h2>
              <p className="mt-4 leading-7 text-muted-foreground">
                Choose a track and share your contact details. We’ll carry your selection into the payment page.
              </p>
              <div className="mt-6 space-y-3">
                <TrustLine icon={ShieldCheck} text="Verified corporate internship portal" />
                <TrustLine icon={Globe} text="100% remote, self-paced learning" />
                <TrustLine icon={BadgeCheck} text="One-time fee, no extra charges" />
              </div>
            </div>

            <Card className="rounded-[8px] border-border bg-background p-5 shadow-none sm:p-8">
              <div className="flex items-start gap-3">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-primary/10 text-primary">
                  <Briefcase className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold">Enrollment details</h3>
                  <p className="mt-1 text-sm text-muted-foreground">All fields are required.</p>
                </div>
              </div>

              <form
                className="mt-6 grid gap-5"
                onSubmit={async (event) => {
                  event.preventDefault();
                  if (loading) return;

                  const formData = new FormData(event.currentTarget);
                  const parsed = internshipProgramEnrollmentSchema.safeParse({
                    internship_domain: selectedDomain,
                    full_name: formData.get("full_name"),
                    email: formData.get("email"),
                    phone: formData.get("phone"),
                    preferred_duration: selectedDuration,
                  });

                  if (!parsed.success) {
                    toast.error(parsed.error.issues[0]?.message ?? "Check your enrollment details and try again.");
                    return;
                  }

                  setLoading(true);
                  try {
                    sessionStorage.setItem(
                      "axon_membership",
                      JSON.stringify({
                        full_name: parsed.data.full_name,
                        email: parsed.data.email,
                        mobile: parsed.data.phone,
                        position: parsed.data.internship_domain,
                        preferred_duration: parsed.data.preferred_duration,
                      }),
                    );
                    toast.success("Details saved. Continuing to payment.");
                    await navigate({ to: "/payment-page" });
                    window.requestAnimationFrame(() => window.scrollTo(0, 0));
                  } catch (error) {
                    console.error("Saving internship enrollment failed:", error);
                    toast.error("We couldn't save your details. Please try again.");
                  } finally {
                    setLoading(false);
                  }
                }}
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <Label htmlFor="internship_domain">Internship Domain</Label>
                    <Select value={selectedDomain} onValueChange={setSelectedDomain}>
                      <SelectTrigger id="internship_domain" aria-required="true" className="mt-2 h-11 bg-background">
                        <SelectValue placeholder="Choose a program track" />
                      </SelectTrigger>
                      <SelectContent>
                        {internshipPrograms.map((program) => (
                          <SelectItem key={program.title} value={program.title}>
                            {program.title}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <FormField id="full_name" label="Full Name" name="full_name" autoComplete="name" />
                  <FormField
                    id="email"
                    label="Email Address"
                    name="email"
                    type="email"
                    autoComplete="email"
                  />
                  <FormField
                    id="phone"
                    label="Phone Number"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="e.g. +91 98765 43210"
                  />
                  <div>
                    <Label htmlFor="preferred_duration">Preferred Duration</Label>
                    <Select value={selectedDuration} onValueChange={setSelectedDuration}>
                      <SelectTrigger id="preferred_duration" aria-required="true" className="mt-2 h-11 bg-background">
                        <SelectValue placeholder="Select duration" />
                      </SelectTrigger>
                      <SelectContent>
                        {internshipProgramDurationOptions.map((duration) => (
                          <SelectItem key={duration} value={duration}>
                            {duration} {duration === "1" ? "Month" : "Months"}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="rounded-md border border-primary/20 bg-primary/5 p-4 text-sm leading-6 text-foreground">
                  <p className="font-semibold">
                    “After completion of your Enrollment fees, you will receive your official Payment Receipt and
                    Internship credentials to start your internship as per your convenience.”
                  </p>
                </div>

                <Button type="submit" size="lg" disabled={loading} className="w-full">
                  {loading ? "Saving details…" : "Continue to Payment"}
                  {!loading && <ArrowRight className="h-4 w-4" />}
                </Button>
                <p className="text-center text-xs leading-5 text-muted-foreground">
                  Your details are kept for this browser session and passed to the payment page.
                </p>
              </form>
            </Card>
          </div>
        </section>

        <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="text-center">
            <p className="text-sm font-semibold text-primary">Clear answers</p>
            <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">Frequently asked questions</h2>
          </div>
          <Accordion type="single" collapsible className="mt-8">
            {faqs.map((faq, index) => (
              <AccordionItem key={faq.question} value={`faq-${index}`}>
                <AccordionTrigger className="text-left text-base">{faq.question}</AccordionTrigger>
                <AccordionContent className="leading-6 text-muted-foreground">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
      </main>

      <footer className="border-t border-border bg-background">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex flex-col gap-1">
            <span className="font-semibold">{company.name}</span>
            <a href={`mailto:${supportEmail}`} className="text-muted-foreground underline underline-offset-4">
              {supportEmail}
            </a>
          </div>
          <div className="flex items-center gap-2 self-start sm:self-auto">
            <Button type="button" variant="link" size="sm" onClick={() => setLegalPanel("privacy")}>
              Privacy
            </Button>
            <span className="text-muted-foreground" aria-hidden="true">·</span>
            <Button type="button" variant="link" size="sm" onClick={() => setLegalPanel("terms")}>
              Terms
            </Button>
          </div>
        </div>
      </footer>

      <Dialog open={selectedProgram !== null} onOpenChange={(open) => !open && setSelectedProgram(null)}>
        {selectedProgram && (
          <DialogContent className="max-h-[90dvh] w-[calc(100%-2rem)] overflow-y-auto rounded-lg sm:max-w-2xl">
            <DialogHeader>
              <span className="w-fit rounded-md bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                {selectedProgram.category}
              </span>
              <DialogTitle className="pr-6 pt-2 text-left font-display text-2xl">{selectedProgram.title}</DialogTitle>
              <DialogDescription className="text-left">
                Remote internship track · 1–3 months · Self-paced LMS access
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-5 py-2">
              <div>
                <h3 className="font-semibold">Program overview</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Build practical capability in {selectedProgram.title} through guided exercises and project work
                  focused on {selectedProgram.skills.join(", ")}.
                </p>
              </div>
              <div>
                <h3 className="font-semibold">Key skills</h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {selectedProgram.skills.map((skill) => (
                    <span key={skill} className="rounded-md border border-border bg-muted/50 px-2.5 py-1 text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="font-semibold">Learning deliverables</h3>
                <ul className="mt-2 grid gap-2 text-sm text-muted-foreground">
                  {[
                    `Guided practice in ${selectedProgram.skills[0]}`,
                    `A documented work sample using ${selectedProgram.skills[1]}`,
                    `A final learning summary across ${selectedProgram.skills[2]}`,
                  ].map((deliverable) => (
                    <li key={deliverable} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {deliverable}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-md border border-border bg-muted/40 p-4">
                <h3 className="flex items-center gap-2 font-semibold">
                  <FileText className="h-4 w-4 text-primary" /> Certification details
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  An official offer letter and completion certificate are included, subject to completing the program
                  requirements. The certificate records the selected track and completion.
                </p>
              </div>
            </div>
            <DialogFooter>
              <Button type="button" onClick={() => enrollInProgram(selectedProgram)} className="w-full sm:w-auto">
                Enroll in {selectedProgram.title} <ArrowRight className="h-4 w-4" />
              </Button>
            </DialogFooter>
          </DialogContent>
        )}
      </Dialog>

      <Dialog open={legalPanel !== null} onOpenChange={(open) => !open && setLegalPanel(null)}>
        {legalPanel && (
          <DialogContent className="w-[calc(100%-2rem)] rounded-lg sm:max-w-lg">
            <DialogHeader>
              <DialogTitle className="font-display text-xl">
                {legalPanel === "privacy" ? "Privacy" : "Terms"}
              </DialogTitle>
              <DialogDescription className="text-left leading-6">
                {legalPanel === "privacy"
                  ? "Enrollment details entered here are stored in this browser session so they can be carried to the payment page. This page does not submit the form to a server. For questions, contact support.nexorabloom@axonbloom.com."
                  : "Programs are remote and self-paced for 1, 2, or 3 months. The one-time enrollment fee is the amount stated in your email; there are no hidden or secondary fees. Please verify that amount before payment."}
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
}

function DocumentPreview({ title, subtitle, documentLabel }: { title: string; subtitle: string; documentLabel: string }) {
  return (
    <Card className="rounded-[8px] border-border bg-card p-4 shadow-none">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold">{title}</p>
          <p className="text-xs text-muted-foreground">{subtitle}</p>
        </div>
        <FileText className="h-5 w-5 shrink-0 text-primary" />
      </div>
      <div className="min-h-52 rounded-md border border-border bg-background p-4 shadow-sm">
        <div className="flex items-center gap-2 border-b border-border pb-3">
          <img
            src="/nexorabloom-nb-logo.png"
            alt=""
            aria-hidden="true"
            width={28}
            height={28}
            className="h-7 w-7 rounded-sm object-contain"
          />
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold">{company.name}</p>
            <p className="text-[10px] text-muted-foreground">Illustrative document preview</p>
          </div>
        </div>
        <p className="mt-4 text-center text-[10px] font-semibold tracking-wide text-primary">{documentLabel}</p>
        <div className="mx-auto mt-3 max-w-40 space-y-2">
          <div className="h-2 rounded-sm bg-muted" />
          <div className="mx-auto h-1.5 w-4/5 rounded-sm bg-muted" />
          <div className="mt-4 h-1.5 rounded-sm bg-muted" />
          <div className="h-1.5 w-11/12 rounded-sm bg-muted" />
          <div className="h-1.5 w-3/4 rounded-sm bg-muted" />
          <div className="mt-4 h-7 w-20 rounded-sm border border-border bg-muted/40" />
        </div>
      </div>
    </Card>
  );
}

function TrustLine({ icon: Icon, text }: { icon: typeof ShieldCheck; text: string }) {
  return (
    <p className="flex items-center gap-2 text-sm text-muted-foreground">
      <Icon className="h-4 w-4 shrink-0 text-primary" /> {text}
    </p>
  );
}

function FormField({
  id,
  label,
  name,
  type = "text",
  autoComplete,
  placeholder,
}: {
  id: string;
  label: string;
  name: string;
  type?: string;
  autoComplete: string;
  placeholder?: string;
}) {
  return (
    <div>
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        placeholder={placeholder}
        required
        className="mt-2 h-11 bg-background"
      />
    </div>
  );
}

void (null as InternshipProgramCategory | null);