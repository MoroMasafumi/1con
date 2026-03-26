import {
  Header,
  Hero,
  FinancialStatements,
  ProfitabilitySection,
  SafetySection,
  EfficiencySection,
  GrowthSection,
  ValuationSection,
  PracticalTips,
  Footer,
} from "./components";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <div className="mx-auto max-w-6xl px-4 py-12 space-y-20">
        <FinancialStatements />
        <ProfitabilitySection />
        <SafetySection />
        <EfficiencySection />
        <GrowthSection />
        <ValuationSection />
        <PracticalTips />
      </div>
      <Footer />
    </main>
  );
}
