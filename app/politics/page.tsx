import CategoryPage from "@/components/CategoryPage";

const cards = [
  {
    title: "Policy talks focus on energy resilience and future investment",
    description: "Governments are looking for quicker pathways to stabilize supply, prices, and public confidence.",
    tag: "POLITICS",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Regional cooperation ramps up around public infrastructure",
    description: "New partnerships are reshaping how cities plan transport, housing, and long-term public services.",
    tag: "GOVERNMENT",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80",
  },
];

export default function PoliticsPage() {
  return (
    <CategoryPage
      category="Politics"
      headline="Policy debates are shaping the next chapter of everyday life"
      lead="This route is built for national, regional, and policy-focused coverage with a clean category layout."
      highlight="You can replace this content with live political articles as soon as your API is connected."
      cards={cards}
      topics={["#Policy", "#Government", "#Election", "#PublicAffairs"]}
    />
  );
}
