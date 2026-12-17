import { Metadata } from "next";
import { ResearchLayout } from "@/components/layout/ResearchLayout";
import { getPublishedQuestions } from "@/lib/questions";
import { DisclosureBanner } from "@/components/ui/DisclosureBanner";
import { SectionCard } from "@/components/ui/SectionCard";
import { QuestionsExplorer } from "@/components/ui/QuestionsExplorer";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Enterprise AI Questions & Analysis",
  description: "Answers to enterprise AI questions. Research on Salesforce, Microsoft, SAP, and AI sales platforms from Reviews CXO analysts.",
  alternates: { canonical: `${SITE.url}/questions` },
  openGraph: {
    title: "Enterprise AI Questions & Analysis",
    description: "Answers to enterprise AI questions from Reviews CXO analysts.",
    url: `${SITE.url}/questions`,
    siteName: "Reviews CXO",
    locale: "en_US",
    type: "website",
  },
};

const questions = getPublishedQuestions();

export default function QuestionsPage() {
  return (
      <ResearchLayout
        badge="Research Archive"
        title="Enterprise AI Questions, Answered"
        description="Real questions from enterprise teams evaluating AI sales platforms. Analysts provide evidence-based answers grounded in the ASCS framework — no vendor bias, no marketing fluff."
        backHref="/"
        backLabel="Home"
      >
      <div className="space-y-6">
        <DisclosureBanner />

        <SectionCard title="How It Works">
          <p className="text-xs sm:text-sm text-muted leading-relaxed">
            Enterprise teams face difficult decisions when evaluating AI sales platforms. Reviews CXO collects questions from across the industry and produces research-based responses. Every answer is grounded in the ASCS framework, references documented data sources, and provides actionable recommendations. No fabricated questions, no paid placements, no vendor influence.
          </p>
        </SectionCard>

        <QuestionsExplorer questions={questions} />
      </div>
    </ResearchLayout>
  );
}
