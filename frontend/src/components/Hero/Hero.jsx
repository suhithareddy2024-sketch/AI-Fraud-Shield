import "./Hero.css";
import { ShieldCheck } from "lucide-react";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-icon">
        <ShieldCheck size={70} strokeWidth={1.5} />
      </div>

      <h1>
        AI Fraud Shield
      </h1>

      <h3>
        Secure. Detect. Protect.
      </h3>

      <p>
        AI Fraud Shield helps citizens identify digital scams,
        detect counterfeit currency, and stay protected from
        cyber fraud through intelligent AI-powered solutions.
      </p>

      <div className="hero-buttons">

        <button className="primary-btn">
          Get Started
        </button>

        <button className="secondary-btn">
          Learn More
        </button>

      </div>

    </section>
  );
}

export default Hero;