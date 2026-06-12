import CategoryPage from "@/components/CategoryPage";

const cards = [
  {
    title: "Creative communities are redefining what local culture looks like",
    description: "Art, identity, and digital storytelling are driving fresh conversations across cities and platforms.",
    tag: "CULTURE",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Film and design trends are blending old influences with new media",
    description: "A new generation of artists is creating works that feel both personal and globally connected.",
    tag: "ARTS",
    readTime: "3 min read",
    image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=900&q=80",
  },
];

export default function CulturePage() {
  return (
    <CategoryPage
      category="Culture"
      headline="Stories that shape identity, arts, and shared experiences"
      lead="Use this section for lifestyle, arts, entertainment, and cultural reporting that feels editorial and polished."
      highlight="Replace the dummy cards with real culture news when your feed is ready."
      cards={cards}
      topics={["#Arts", "#Lifestyle", "#Entertainment", "#Identity"]}
    />
  );
}
