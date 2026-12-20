import { Suspense } from "react";
import HomeClient from "@/components/HomeClient";
import rawData from "@/data/site-data.json";
import type { CategoryNode, SiteData, SiteStats } from "@/types/resource";

function computeStats(nodes: CategoryNode[]): SiteStats {
  let categories = 0;
  let resources = 0;

  for (const node of nodes) {
    categories += 1;
    resources += node.resources.length;
    const childStats = computeStats(node.children);
    categories += childStats.categories;
    resources += childStats.resources;
  }

  return { categories, resources };
}

export default function HomePage() {
  const data = rawData as SiteData;
  const stats = computeStats(data.tree);

  return (
    <Suspense fallback={null}>
      <HomeClient tree={data.tree} stats={stats} site={data.site} />
    </Suspense>
  );
}
