// Hero工廠 — "Behind the cake": one giant word per slide, set behind a cut-out of the real cake (photo on every slide).
import { Link } from "@tanstack/react-router";
import { HeroStage, type HeroSlide } from "@/components/hero-stage";
import heart from "@/assets/hero-heart.webp";
import strawberry from "@/assets/hero-strawberry.webp";
import ocean from "@/assets/hero-ocean.webp";
import cherry from "@/assets/hero-cherry.webp";
import heartCut from "@/assets/hero-heart-cut.webp";
import strawberryCut from "@/assets/hero-strawberry-cut.webp";
import oceanCut from "@/assets/hero-ocean-cut.webp";
import cherryCut from "@/assets/hero-cherry-cut.webp";
import { DepthSlide } from "@/components/hero-depth";

type To = "/collection" | "/ordering" | "/contact" | "/about";

// header is transparent and sits over the hero (96px mobile, 128px md+), so its height is added to every target
const HERO_H =
  "h-[max(536px,min(656px,calc(100svh-120px)))] md:h-[min(calc(70svh+128px),768px)] lg:h-[max(588px,min(calc(80svh+128px),878px,calc(100svh-64px)))]";

function Notes({
  eyebrow,
  line,
  primary,
  secondary,
}: {
  eyebrow: string;
  line: string;
  primary: { label: string; to: To };
  secondary: { label: string; to: To };
}) {
  return (
    <div className="flex h-full w-full flex-col justify-end px-6 pb-20 md:px-12 md:pb-24 lg:px-[3.4%] lg:[@media(max-height:800px)]:pb-20">
      <p data-hero-in className="text-[11px] uppercase tracking-luxe text-white md:text-xs">
        {eyebrow}
      </p>
      <p data-hero-in className="mt-4 max-w-[21rem] text-base leading-relaxed text-white md:text-[17px]">
        {line}
      </p>
      <div data-hero-in className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3">
        <Link
          to={primary.to}
          className="inline-flex min-h-12 items-center bg-white px-7 text-[12px] uppercase tracking-editorial text-foreground transition-colors hover:bg-[color:var(--sakura)]"
        >
          {primary.label}
        </Link>
        <Link
          to={secondary.to}
          className="inline-flex min-h-11 items-center border-b border-white/70 text-[12px] uppercase tracking-editorial text-white hover:border-white max-sm:hidden"
        >
          {secondary.label}
        </Link>
      </div>
    </div>
  );
}

const SLIDES: HeroSlide[] = [
  {
    kind: "photo",
    reveal: "fade",
    textFx: "chars",
    bg: (
      <DepthSlide
        main
        photo={strawberry}
        phoneX="42%"
        cut={strawberryCut}
        alt="Strawberry cheesecake and layered strawberry mousse cake on a cake stand"
        word="YUI"
        sub="Boutique Dessert Studio"
        wordClass="left-[5%] top-[15%] text-[52vw] md:left-[3%] md:top-[17%] md:text-[33vw] lg:text-[min(33vw,51svh)]"
      />
    ),
    content: (
      <Notes
        eyebrow="Boutique Dessert Studio"
        line="Handcrafted cakes and mousse, made for quiet moments, beautiful gatherings and seasonal celebrations."
        primary={{ label: "Explore Collection", to: "/collection" }}
        secondary={{ label: "Ordering", to: "/ordering" }}
      />
    ),
  },
  {
    kind: "photo",
    reveal: "circle",
    textFx: "blur",
    bg: (
      <DepthSlide
        photo={cherry}
        phoneX="80%"
        cut={cherryCut}
        alt="Cherry cheesecake under soft spring light"
        word="Sakura"
        wordClass="left-[4%] top-[18%] text-[31vw] md:left-[3%] md:top-[24%] md:text-[25vw] lg:text-[min(25vw,46svh)]"
      />
    ),
    content: (
      <Notes
        eyebrow="Seasonal Limited · 桜"
        line="A limited seasonal creation inspired by cherry blossoms, soft light and spring sweetness."
        primary={{ label: "Discover Seasonal Cakes", to: "/collection" }}
        secondary={{ label: "Reserve yours", to: "/ordering" }}
      />
    ),
  },
  {
    kind: "photo",
    reveal: "diagonal",
    textFx: "words",
    bg: (
      <DepthSlide
        photo={ocean}
        phoneX="46%"
        cut={oceanCut}
        alt="Ocean-glaze mousse cakes with blueberries"
        word="Mousse"
        wordClass="left-[4%] top-[18%] text-[25vw] md:left-[3%] md:top-[20%] md:text-[21vw] lg:text-[min(21.5vw,40svh)]"
      />
    ),
    content: (
      <Notes
        eyebrow="Signature · シグネチャー"
        line="Art-inspired mousse cakes designed with texture, colour and refined craftsmanship."
        primary={{ label: "View Signature Cakes", to: "/collection" }}
        secondary={{ label: "Our story", to: "/about" }}
      />
    ),
  },
  {
    kind: "photo",
    reveal: "zoom",
    textFx: "lines",
    bg: (
      <DepthSlide
        photo={heart}
        phoneX="80%"
        cut={heartCut}
        alt="Red heart-shaped mousse cake on a marble plate"
        word="Gather"
        wordClass="left-[4%] top-[16%] text-[29vw] md:left-[3%] md:top-[24%] md:text-[18vw] lg:text-[min(18.5vw,35svh)]"
      />
    ),
    content: (
      <Notes
        eyebrow="Celebrations · お祝い"
        line="Birthdays, anniversaries and slow afternoons. Share your occasion and date, and we will craft the cake around it."
        primary={{ label: "Order a cake", to: "/ordering" }}
        secondary={{ label: "Contact us", to: "/contact" }}
      />
    ),
  },
];

export function HeroSlider() {
  return <HeroStage slides={SLIDES} className={`bg-[#c98f92] ${HERO_H}`} accent="#ffffff" />;
}
