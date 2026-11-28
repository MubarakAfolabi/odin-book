export default function TrendingTags() {
  const trendingTags = [
    {
      tag: "nextjs",
      trendingRate: "Popular today",
    },
    {
      tag: "prisma",
      trendingRate: "Rising",
    },
    {
      tag: "odinproject",
      trendingRate: "Popular this week",
    },
    {
      tag: "building in public",
      trendingRate: "Rising",
    },
  ];

  return (
    <div className="text-white flex flex-col gap-3 rounded-lg border border-border bg-card py-4">
      <h1 className="px-5">Trending Tags</h1>

      <ul>
        {trendingTags.map((trend, index) => (
          <li key={index} className="hover:bg-surface-3/50 cursor-pointer">
            <div className="flex items-center gap-6 px-5 py-2">
              <p className="text-muted-foreground text-xl">{index + 1}</p>
              <div>
                <p className="text-lg font-bold text-primary">#{trend.tag}</p>
                <p className="text-sm text-muted-foreground">
                  {trend.trendingRate}
                </p>
              </div>
            </div>
            <hr
              className={`border-border ${index + 1 >= trendingTags.length ? "hidden" : ""}`}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
