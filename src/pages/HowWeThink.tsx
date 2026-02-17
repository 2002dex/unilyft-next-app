import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Search, BarChart3, Users, ShieldCheck } from "lucide-react";

const pillars = [
  {
    icon: Search,
    title: "Research-Driven",
    description:
      "Every recommendation is backed by data — university rankings, employment rates, alumni feedback, and cost analysis.",
  },
  {
    icon: BarChart3,
    title: "Outcome-Focused",
    description:
      "We measure success by your career trajectory post-graduation, not just admission rates.",
  },
  {
    icon: Users,
    title: "Student-First",
    description:
      "Your goals, budget, and personal circumstances drive every conversation. We don't push partners or quotas.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent & Honest",
    description:
      "If a plan doesn't make sense, we'll tell you. Our credibility depends on giving you the truth.",
  },
];

const HowWeThink = () => (
  <div className="py-16 md:py-20">
    <div className="container max-w-4xl">
      <h1 className="text-3xl font-bold text-foreground md:text-4xl">
        How We Think
      </h1>
      <p className="mt-4 text-lg text-muted-foreground">
        Our approach to study abroad consulting is fundamentally different. We
        prioritize your long-term outcomes over short-term placements.
      </p>

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {pillars.map((p) => (
          <Card key={p.title}>
            <CardHeader>
              <p.icon className="mb-2 h-7 w-7 text-primary" />
              <CardTitle className="text-lg">{p.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{p.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-12 rounded-lg border bg-muted/40 p-6">
        <h2 className="text-xl font-semibold text-foreground">Our Promise</h2>
        <p className="mt-2 text-muted-foreground">
          We will never recommend a path that doesn't align with your goals. If
          studying abroad isn't the right move for you right now, we'll say so —
          and help you plan for when it is.
        </p>
      </div>
    </div>
  </div>
);

export default HowWeThink;
