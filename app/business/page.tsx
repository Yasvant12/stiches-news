import CategoryPage from "@/components/CategoryPage";

const cards = [
  {
    title: "Market confidence rises as consumer spending rebounds",
    description: "Retail and services are showing stronger demand, pushing optimism higher across key sectors.",
    tag: "BUSINESS",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Small firms adopt smarter finance tools for faster decisions",
    description: "Cloud analytics and automation are helping companies make decisions with better precision.",
    tag: "FINANCE",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=900&q=80",
  },
];

export default function BusinessPage() {
  return (
    <CategoryPage
      category="Business"
      headline="Economic momentum is shifting toward practical growth"
      lead="Follow enterprise trends, finance, markets, and startup activity with a layout designed for easy API replacement."
      highlight="This page can be fed from live news sources once your integration is ready."
      cards={cards}
      topics={["#Markets", "#Finance", "#Startups", "#Economy"]}
    />
  );
}
