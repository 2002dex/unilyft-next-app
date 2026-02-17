import { Card, CardContent } from "@/components/ui/card";

const stats = [
  { value: "500+", label: "Students Guided" },
  { value: "95%", label: "Visa Success Rate" },
  { value: "4", label: "Countries Covered" },
  { value: "98%", label: "Student Satisfaction" },
];

const testimonials = [
  {
    name: "Priya S.",
    country: "Australia",
    quote:
      "UniLyft Global gave me clarity when I was overwhelmed with options. Their honest advice helped me choose the right university and course.",
  },
  {
    name: "Rahul M.",
    country: "Germany",
    quote:
      "I saved thousands in tuition thanks to their recommendation to study in Germany. The guidance on blocked accounts and visa was spot on.",
  },
  {
    name: "Ananya K.",
    country: "UK",
    quote:
      "The second opinion service was invaluable. They reviewed my offer and suggested a better-ranked university that I hadn't considered.",
  },
];

const Outcomes = () => (
  <div className="py-16 md:py-20">
    <div className="container max-w-5xl">
      <h1 className="text-3xl font-bold text-foreground md:text-4xl">
        Outcomes
      </h1>
      <p className="mt-4 text-lg text-muted-foreground">
        Real results from real students. Here's what our guidance has helped
        achieve.
      </p>

      {/* Stats */}
      <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label} className="text-center">
            <CardContent className="pt-6">
              <p className="text-3xl font-bold text-foreground">{s.value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Testimonials */}
      <h2 className="mb-6 mt-16 text-2xl font-bold text-foreground">
        What Students Say
      </h2>
      <div className="grid gap-6 md:grid-cols-3">
        {testimonials.map((t) => (
          <Card key={t.name}>
            <CardContent className="pt-6">
              <p className="text-sm italic text-muted-foreground">
                "{t.quote}"
              </p>
              <p className="mt-4 text-sm font-semibold text-foreground">
                {t.name}
              </p>
              <p className="text-xs text-muted-foreground">
                Studied in {t.country}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </div>
);

export default Outcomes;
