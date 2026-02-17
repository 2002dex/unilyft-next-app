import { DollarSign, GraduationCap, Heart, FileText } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const topics = [
  {
    icon: DollarSign,
    title: "Financial Planning",
    description:
      "Understand tuition fees, living costs, scholarships, and how to budget for your entire study abroad journey.",
  },
  {
    icon: GraduationCap,
    title: "Course Selection",
    description:
      "Choosing the right program is crucial. We help you match your academic goals with the best-fit courses worldwide.",
  },
  {
    icon: Heart,
    title: "Lifestyle Considerations",
    description:
      "Culture, climate, safety, and social life — factors that matter as much as academics for a fulfilling experience.",
  },
  {
    icon: FileText,
    title: "Visa & Documentation",
    description:
      "Navigate the visa process with clarity. We break down requirements so you know exactly what's needed.",
  },
];

const BeforeYouDecide = () => (
  <div className="py-16 md:py-20">
    <div className="container max-w-4xl">
      <h1 className="text-3xl font-bold text-foreground md:text-4xl">
        Before You Decide
      </h1>
      <p className="mt-4 text-lg text-muted-foreground">
        Studying abroad is a life-changing decision. Before you commit, take
        time to understand the key factors that will shape your experience and
        outcomes.
      </p>

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {topics.map((t) => (
          <Card key={t.title}>
            <CardHeader>
              <t.icon className="mb-2 h-7 w-7 text-primary" />
              <CardTitle className="text-lg">{t.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{t.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-12 rounded-lg border bg-muted/40 p-6">
        <h2 className="text-xl font-semibold text-foreground">
          Not sure where to start?
        </h2>
        <p className="mt-2 text-muted-foreground">
          Reach out to us on WhatsApp or through our contact form. We'll help
          you evaluate your options with zero pressure.
        </p>
      </div>
    </div>
  </div>
);

export default BeforeYouDecide;
