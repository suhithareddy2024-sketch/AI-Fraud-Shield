import {
  TriangleAlert,
  Banknote,
  Bot,
  LayoutDashboard,
} from "lucide-react";

import FeatureCard from "../FeatureCard/FeatureCard";
import "./Features.css";

function Features() {
  return (
    <section className="features">

      <h2>What AI Fraud Shield Can Do</h2>

      <p>
        Powerful AI tools designed to protect citizens against
        digital fraud and cybercrime.
      </p>

      <div className="features-grid">

        <FeatureCard
          icon={<TriangleAlert size={35} />}
          title="Scam Detection"
          description="Analyze suspicious messages, calls and links using AI."
        />

        <FeatureCard
          icon={<Banknote size={35} />}
          title="Currency Detection"
          description="Detect counterfeit currency using computer vision."
        />

        <FeatureCard
          icon={<Bot size={35} />}
          title="AI Assistant"
          description="Get instant guidance for fraud prevention."
        />

        <FeatureCard
          icon={<LayoutDashboard size={35} />}
          title="Dashboard"
          description="View reports, analytics and fraud statistics."
        />

      </div>

    </section>
  );
}

export default Features;