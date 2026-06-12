import CategoryPage from "@/components/CategoryPage";

const cards = [
  {
    title: "Rising teams turn underdog runs into championship momentum",
    description: "This season has featured breakout squads, late surges, and a new level of competitive parity.",
    tag: "SPORTS",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Fitness tech helps athletes monitor recovery and performance",
    description: "Wearables and performance platforms are giving players more precise insight than ever before.",
    tag: "HEALTH",
    readTime: "3 min read",
    image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=900&q=80",
  },
];

export default function SportsPage() {
  return (
    <CategoryPage
      category="Sports"
      headline="The season is full of stories beyond the final score"
      lead="Use this section for match reports, athlete updates, and performance trends across leagues and teams."
      highlight="Swap these placeholder cards for real-time sports coverage when your API is connected."
      cards={cards}
      topics={["#Football", "#Basketball", "#Olympics", "#Training"]}
    />
  );
}
