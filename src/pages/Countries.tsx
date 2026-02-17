import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const countries = [
  {
    name: "Australia",
    highlights: [
      "World-class universities",
      "Post-study work visa options",
      "Multicultural environment",
      "High quality of life",
    ],
    description:
      "Australia offers globally recognized degrees, a welcoming culture, and excellent career opportunities for international students.",
  },
  {
    name: "Dubai (UAE)",
    highlights: [
      "Tax-free income potential",
      "Growing international campus hub",
      "Strategic global location",
      "Modern infrastructure",
    ],
    description:
      "Dubai has emerged as a dynamic study destination with international branch campuses, industry connections, and a cosmopolitan lifestyle.",
  },
  {
    name: "Germany",
    highlights: [
      "Low or no tuition fees",
      "Strong engineering & STEM programs",
      "Europe's largest economy",
      "Rich cultural heritage",
    ],
    description:
      "Germany combines academic excellence with affordability, making it one of the most attractive destinations for international students.",
  },
  {
    name: "United Kingdom",
    highlights: [
      "Prestigious university tradition",
      "1-year Master's programs",
      "Global alumni networks",
      "Diverse student community",
    ],
    description:
      "The UK is home to some of the world's oldest and most respected universities, offering rigorous academics and unmatched global recognition.",
  },
];

const Countries = () => (
  <div className="py-16 md:py-20">
    <div className="container max-w-5xl">
      <h1 className="text-3xl font-bold text-foreground md:text-4xl">
        Countries We Evaluate
      </h1>
      <p className="mt-4 text-lg text-muted-foreground">
        We provide in-depth evaluations for four key study destinations. Each
        country is assessed on academics, affordability, lifestyle, and career
        outcomes.
      </p>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {countries.map((c) => (
          <Card key={c.name} className="flex flex-col">
            <CardHeader>
              <CardTitle className="text-xl">{c.name}</CardTitle>
            </CardHeader>
            <CardContent className="flex-1">
              <p className="mb-4 text-sm text-muted-foreground">
                {c.description}
              </p>
              <ul className="space-y-1">
                {c.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-center gap-2 text-sm text-muted-foreground"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {h}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </div>
);

export default Countries;
