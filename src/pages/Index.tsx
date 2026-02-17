import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, RefreshCw, Globe, Brain, TrendingUp } from "lucide-react";

const sections = [
  {
    title: "Before You Decide",
    description:
      "Understand the key factors — finances, lifestyle, and career — before committing to studying abroad.",
    icon: BookOpen,
    to: "/before-you-decide",
  },
  {
    title: "Second Opinion",
    description:
      "Already have a plan? Let our experts review and validate your study abroad decision.",
    icon: RefreshCw,
    to: "/second-opinion",
  },
  {
    title: "Countries We Evaluate",
    description:
      "Explore opportunities in Australia, Dubai, Germany, and the UK with our detailed evaluations.",
    icon: Globe,
    to: "/countries",
  },
  {
    title: "How We Think",
    description:
      "Our methodology is rooted in data-driven analysis and honest, student-first advice.",
    icon: Brain,
    to: "/how-we-think",
  },
  {
    title: "Outcomes",
    description:
      "See the results — real stories and statistics from students we've helped succeed globally.",
    icon: TrendingUp,
    to: "/outcomes",
  },
];

const Index = () => {
  const handleWhatsAppClick = () => {
    const message =
      "Hi! I'm interested in studying abroad. Can you help me get started?";
    const phoneNumber = "+919313050017";
    const url = `https://wa.me/${phoneNumber.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <>
      {/* Hero */}
      <section className="bg-muted/40 py-20 md:py-28">
        <div className="container text-center">
          <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
            Your Global Education Journey Starts Here
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground md:text-xl">
            UniLyft Global helps you make informed, confident decisions about
            studying abroad — with expert guidance every step of the way.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button
              size="lg"
              onClick={handleWhatsAppClick}
              className="bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp/90"
            >
              Chat on WhatsApp
            </Button>
            <Link to="/contact">
              <Button size="lg" variant="outline">
                Get in Touch
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Overview Cards */}
      <section className="py-16 md:py-20">
        <div className="container">
          <h2 className="mb-10 text-center text-2xl font-bold text-foreground md:text-3xl">
            How We Help You
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {sections.map((s) => (
              <Link key={s.to} to={s.to} className="group">
                <Card className="h-full transition-shadow hover:shadow-md">
                  <CardHeader>
                    <s.icon className="mb-2 h-8 w-8 text-primary" />
                    <CardTitle className="text-lg">{s.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      {s.description}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Index;
