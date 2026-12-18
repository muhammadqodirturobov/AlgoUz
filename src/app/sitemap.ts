import type { MetadataRoute } from "next";
import { DSA_GUIDED_LESSONS } from "@/lib/dsa/lessons";
import { PRACTICE_PROBLEMS } from "@/lib/practice/problems";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/dsa",
    "/dsa/lessons/big-o-notation",
    "/dsa/lessons/binary-trees",
    "/dsa/lessons/heaps-priority-queues",
    "/dsa/lessons/queues-deques",
    "/dsa/lessons/graphs-foundations",
    "/dsa/lessons/topological-sorting",
    "/dsa/lessons/shortest-paths",
    "/dsa/lessons/minimum-spanning-trees",
    "/dsa/lessons/greedy-algorithms",
    "/dsa/linked-lists",
    "/code-viz",
    "/practice",
    "/system-design",
    "/interview",
    "/pricing",
  ];

  const now = new Date();

  const baseEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${SITE_URL}${route || "/"}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));

  const dsaLessonEntries: MetadataRoute.Sitemap = DSA_GUIDED_LESSONS.map(
    (lesson) => ({
      url: `${SITE_URL}/dsa/lessons/${lesson.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.75,
    })
  );

  const practiceEntries: MetadataRoute.Sitemap = PRACTICE_PROBLEMS.map((p) => ({
    url: `${SITE_URL}/practice/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...baseEntries, ...dsaLessonEntries, ...practiceEntries];
}
