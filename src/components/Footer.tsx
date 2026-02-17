import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="border-t bg-muted/50">
    <div className="container py-12">
      <div className="grid gap-8 md:grid-cols-3">
        <div>
          <h3 className="mb-3 text-lg font-bold text-foreground">
            UniLyft Global
          </h3>
          <p className="text-sm text-muted-foreground">
            Helping students make informed decisions about studying abroad.
            Expert guidance for your global education journey.
          </p>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold text-foreground">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>
              <Link
                to="/before-you-decide"
                className="hover:text-foreground transition-colors"
              >
                Before You Decide
              </Link>
            </li>
            <li>
              <Link
                to="/second-opinion"
                className="hover:text-foreground transition-colors"
              >
                Second Opinion
              </Link>
            </li>
            <li>
              <Link
                to="/countries"
                className="hover:text-foreground transition-colors"
              >
                Countries We Evaluate
              </Link>
            </li>
            <li>
              <Link
                to="/how-we-think"
                className="hover:text-foreground transition-colors"
              >
                How We Think
              </Link>
            </li>
            <li>
              <Link
                to="/outcomes"
                className="hover:text-foreground transition-colors"
              >
                Outcomes
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold text-foreground">
            Contact
          </h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>Phone: +91 93130 50017</li>
            <li>
              <Link
                to="/contact"
                className="hover:text-foreground transition-colors"
              >
                Send us a message →
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="mt-8 border-t pt-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} UniLyft Global. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
