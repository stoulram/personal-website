import Image from "next/image";

export default function Home() {
  const brandIconSrc: Record<
    | "bluesky"
    | "youtube"
    | "tiktok"
    | "furaffinity"
    | "reddit"
    | "twitter"
    | "instagram"
    | "facebook"
    | "soundcloud"
    | "mastodon"
    | "threads",
    string
  > = {
    bluesky: "/assets/brands/bluesky.svg",
    youtube: "/assets/brands/youtube.png",
    tiktok: "/assets/brands/tiktok.svg",
    furaffinity: "/assets/brands/furaffinity.png",
    reddit: "/assets/brands/reddit.svg",
    twitter: "/assets/brands/twitter.svg",
    instagram: "/assets/brands/instagram.svg",
    facebook: "/assets/brands/facebook.svg",
    soundcloud: "/assets/brands/soundcloud.svg",
    mastodon: "/assets/brands/mastodon.svg",
    threads: "/assets/brands/threads.svg",
  };

  const links = [
    {
      brand: "bluesky" as const,
      label: "Bluesky",
      href: "https://bsky.app/profile/stoulram.bsky.social",
      sublabel: "@stoulram.bsky.social",
    },
    {
      brand: "youtube" as const,
      label: "YouTube",
      href: "https://www.youtube.com/@stoulram",
      sublabel: "@stoulram",
    },
    {
      brand: "twitter" as const,
      label: "Twitter",
      href: "https://x.com/stoulram",
      sublabel: "@stoulram",
    },
    {
      brand: "tiktok" as const,
      label: "TikTok",
      href: "https://www.tiktok.com/@stoulram",
      sublabel: "@stoulram",
    },
    {
      brand: "furaffinity" as const,
      label: "Fur Affinity",
      href: "https://www.furaffinity.net/user/stoulram",
      sublabel: "stoulram",
    },
    {
      brand: "reddit" as const,
      label: "Reddit",
      href: "http://reddit.com/u/stoulram",
      sublabel: "u/stoulram",
    },
    {
      brand: "instagram" as const,
      label: "Instagram",
      href: "https://www.instagram.com/stou.lram/",
      sublabel: "@stoulram",
    },
    {
      brand: "facebook" as const,
      label: "Facebook",
      href: "https://www.facebook.com/profile.php?id=100089165505755",
      sublabel: "Profile",
    },
    {
      brand: "soundcloud" as const,
      label: "SoundCloud",
      href: "https://soundcloud.com/stoul-ram",
      sublabel: "stoul-ram",
    },
    {
      brand: "mastodon" as const,
      label: "Mastodon",
      href: "https://mastodon.social/@stoulram",
      sublabel: "@stoulram@mastodon.social",
    },
    {
      brand: "threads" as const,
      label: "Threads",
      href: "https://www.threads.net/@stoulram",
      sublabel: "@stoulram",
    },
  ];

  return (
    <div className="min-h-full w-full px-5 py-12">
      <main className="mx-auto w-full max-w-lg">
        <div className="relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-8 -z-10 rounded-[40px] bg-[radial-gradient(60%_50%_at_20%_10%,rgba(59,130,246,0.35),transparent_65%),radial-gradient(55%_45%_at_85%_30%,rgba(236,72,153,0.22),transparent_60%),radial-gradient(60%_55%_at_60%_90%,rgba(34,197,94,0.18),transparent_60%)] blur-2xl dark:bg-[radial-gradient(60%_50%_at_20%_10%,rgba(59,130,246,0.18),transparent_65%),radial-gradient(55%_45%_at_85%_30%,rgba(236,72,153,0.12),transparent_60%),radial-gradient(60%_55%_at_60%_90%,rgba(34,197,94,0.10),transparent_60%)]"
          />

          <div className="rounded-[28px] bg-white/70 p-6 shadow-sm ring-1 ring-black/5 backdrop-blur dark:bg-white/5 dark:ring-white/10">
            <header className="mb-6 text-center">
              <div className="mx-auto mb-4 h-20 w-20 overflow-hidden rounded-2xl bg-white/70 shadow-sm ring-1 ring-black/5 backdrop-blur dark:bg-white/10 dark:ring-white/10">
                <Image
                  src="/assets/avatar.png"
                  alt="stoulram"
                  width={160}
                  height={160}
                  priority
                  className="h-full w-full object-cover"
                />
              </div>
              <h1 className="text-2xl font-semibold tracking-tight">stoulram</h1>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
                he/him/pony | 📍ATL | SWE 💻 | aviation ✈️ | musician 🎹 | &lt;3
                MLP, Bluey, SLARPG
              </p>
            </header>

            <section className="space-y-2">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2.5 rounded-2xl bg-white/80 px-3.5 py-2.5 shadow-sm ring-1 ring-black/5 backdrop-blur transition hover:-translate-y-[1px] hover:bg-white hover:shadow-md dark:bg-white/10 dark:ring-white/10 dark:hover:bg-white/15"
                >
                  <div className="grid h-9 w-9 place-items-center overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-black/5 transition group-hover:brightness-95 dark:bg-white/95">
                    <Image
                      src={brandIconSrc[link.brand]}
                      alt=""
                      width={24}
                      height={24}
                      className="h-6 w-6 object-contain"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-3">
                      <span className="truncate font-medium">{link.label}</span>
                      <span className="text-xs text-zinc-500 transition group-hover:text-zinc-700 dark:text-zinc-400 dark:group-hover:text-zinc-200">
                        Open
                      </span>
                    </div>
                    <div className="truncate text-xs text-zinc-600 dark:text-zinc-300">
                      {link.sublabel}
                    </div>
                  </div>
                </a>
              ))}
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
