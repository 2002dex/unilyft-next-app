import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const benefits = [
  "Unbiased review of your existing offer or admission",
  "Evaluation of your chosen university's reputation and outcomes",
  "Cost-benefit analysis of your plan vs. alternatives",
  "Visa feasibility and timeline assessment",
  "Honest feedback — even if it means saying your current plan is great",
];

const SecondOpinion = () => {
  const handleWhatsAppClick = () => {
    const message =
      "Hi! I'm interested in studying abroad. Can you help me get started?";
    const phoneNumber = "+919313050017";
    const url = `https://wa.me/${phoneNumber.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <div className="py-16 md:py-20">
      <div className="container max-w-4xl">
        <h1 className="text-3xl font-bold text-foreground md:text-4xl">
          Second Opinion
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Already have an offer letter or a study abroad plan? Get an expert,
          unbiased review before you make your final decision.
        </p>

        <div className="mt-10 rounded-lg border bg-muted/40 p-6">
          <h2 className="text-xl font-semibold text-foreground">
            What you get
          </h2>
          <ul className="mt-4 space-y-3">
            {benefits.map((b) => (
              <li
                key={b}
                className="flex items-start gap-3 text-muted-foreground"
              >
                <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <span className="text-sm">{b}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <Button
            onClick={handleWhatsAppClick}
            className="bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp/90"
          >
            Chat on WhatsApp
          </Button>
          <Link to="/contact">
            <Button variant="outline">Contact Us</Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SecondOpinion;
