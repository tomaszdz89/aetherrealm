export default function UpcomingPage() {
  const upcomingFeatures = [
    {
      label: "Daily Login Rewards",
      description:
        "Log in each day to claim increasing rewards and build your streak.",
    },
    {
      label: "First Raid Bonus",
      description:
        "Your first raid of the day grants extra rewards and experience.",
    },
    {
      label: "Skill-Based Raids",
      description:
        "Unlock special raids that require specific skill levels to enter.",
    },
    {
      label: "Player Forum",
      description:
        "Connect with other players, share strategies, and discuss the game.",
    },
    {
      label: "Guild System",
      description:
        "Create or join guilds and complete raids together for bonus rewards.",
    },
    {
      label: "Special Events",
      description:
        "Limited-time events with unique challenges and greater rewards.",
    },
  ];
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 space-y-8 px-6 pt-28 pb-20">
      <section className="font-cabinet space-y-3 text-center">
        <p className="label">project evolution</p>
        <h1 className="text-4xl font-black tracking-tighter uppercase italic md:text-6xl">
          Upcoming{" "}
          <span className="gradient-text inline-block pr-2">Features</span>
        </h1>
        <p className="font-satoshi max-w-3xl text-sm leading-relaxed text-slate-400 md:text-base">
          Take a look at what’s coming next. We’re actively developing new
          features, systems, and improvements to evolve the game. Stay tuned as
          we continue to bring new content and ideas to life.
        </p>
      </section>
      <section className="mx-auto max-w-6xl">
        {upcomingFeatures && (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {upcomingFeatures.map((item) => (
              <div
                key={item.label}
                className="glass rounded-4xl border-white/5 p-10"
              >
                <h3 className="text-2xl font-black tracking-tight uppercase italic">
                  {item.label}
                </h3>
                <p className="text-sm leading-relaxed text-slate-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
