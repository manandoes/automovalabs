import ArcGallery, { type ArcItem } from "../components/ui/arc-gallery";

// Each portfolio screenshot paired with the live site it leads to. A click on
// the panel's picture opens the matching project in a new tab.
const projects: ArcItem[] = [
  {
    title: "IRONFORGE",
    caption: "Portfolio template, cast in iron.",
    image: "/screenshots/ironforge.png",
    href: "https://ironforge-lovat.vercel.app/",
  },
  {
    title: "WORKPULSE",
    caption: "One system for people and projects.",
    image: "/screenshots/workpulse.png",
    href: "https://www.talkinglensmedia.org/",
  },
  {
    title: "LUMINA",
    caption: "Handcrafted candles, lit slowly.",
    image: "/screenshots/lumina.png",
    href: "https://luminacandles.vercel.app/",
  },
  {
    title: "WORKX",
    caption: "All the services, right at your fingertips.",
    image: "/screenshots/workx.png",
    href: "https://work-x-delta.vercel.app/",
  },
  {
    title: "CRYPTIX",
    caption: "Markets, on a single trading dashboard.",
    image: "/screenshots/ryptix.png",
    href: "https://ryptix.vercel.app/",
  },
  {
    title: "STREETWEAR",
    caption: "A lookbook that moves like the season.",
    image: "/screenshots/streetwear.png",
    href: "https://streetwear-teal.vercel.app/",
  },
  {
    title: "VILLA",
    caption: "A portfolio, quiet as the villa itself.",
    image: "/screenshots/villa.png",
    href: "https://villaportfolio-rosy.vercel.app/",
  },
  {
    title: "PALACE",
    caption: "A portfolio, dressed for the palace.",
    image: "/screenshots/palace.png",
    href: "https://palaceportfolio.vercel.app/",
  },
];

export default function Demo() {
  return (
    <ArcGallery
      items={projects}
      curve={1}
      split={1}
      parallax={1}
      ratio={1.78}
      accent="#ffffff"
      ink="rgba(255,255,255,0.62)"
      titleWeight={700}
      captionWeight={400}
      cursor={
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-[10px] font-bold uppercase tracking-[0.18em] text-black shadow-[0_16px_36px_-12px_rgba(0,0,0,0.7)]">
          View
        </span>
      }
      className="work"
    >
      {/* Night-sky backdrop, dimmed the way the video backdrops are in the
          other sections: soft over the sky, hard black at the edges. */}
      <img
        src="/posters/work.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, #010103 0%, rgba(1,1,3,0.30) 22%, rgba(1,1,3,0.30) 74%, rgba(1,1,3,0.6) 92%, #010103 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[180px]"
        style={{ background: "linear-gradient(to bottom, #010103, transparent)" }}
      />
    </ArcGallery>
  );
}
