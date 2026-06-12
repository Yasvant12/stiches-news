import CategoryPage from "@/components/CategoryPage";

const cards = [
  {
    title: "AI copilots reshape how teams build products",
    description: "Startups are shipping faster with AI assistants that help write, test, and review code in real time.",
    tag: "TECHNOLOGY",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1516321165247-4aa89a48be28?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "New chip design boosts battery efficiency for mobile devices",
    description: "The latest silicon roadmap is focused on lower power use, faster AI inference, and cooler devices.",
    tag: "GADGETS",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80",
  },
];

export default function TechPage() {
  return (
    <CategoryPage
      category="Technology"
      headline="The next wave of innovation is already visible"
      lead="Track the latest breakthroughs in AI, devices, software, and the companies driving the next decade of innovation."
      highlight="These sample stories are ready to be replaced by live technology news once you connect your API."
      cards={cards}
      topics={["#AI", "#Semiconductors", "#Cloud", "#Startups"]}
    />
  );
}
