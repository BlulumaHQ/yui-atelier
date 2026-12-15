// Hero工廠 H03 Kinetic Statement — one giant word per slide, letter-by-letter entrances.
import { Link } from "@tanstack/react-router";
import { HeroStage, type HeroSlide } from "@/components/hero-stage";
import heart from "@/assets/hero-heart.webp";
import strawberry from "@/assets/hero-strawberry.webp";
import ocean from "@/assets/hero-ocean.webp";
import cherry from "@/assets/hero-cherry.webp";
import darkTexture from "@/assets/bg-dark-texture.jpg";

type To = "/collection" | "/ordering" | "/contact" | "/about";

// header is transparent and sits over the hero (96px mobile, 128px md+), so its height is added to every target
const HERO_H =
  "h-[max(536px,min(656px,calc(100svh-120px)))] md:h-[min(calc(70svh+128px),768px)] lg:h-[max(588px,min(calc(80svh+128px),878px,calc(100svh-64px)))]";

function Statement({
  eyebrow,
  word,
  line,
  primary,
  secondary,
  main = false,
}: {
  eyebrow: string;
  word: string;
  line: string;
  primary: { label: string; to: To };
  secondary: { label: string; to: To };
  main?: boolean;
}) {
  const H = main ? "h1" : "h2";
  return (
    <div className="mx-auto flex h-full w-full max-w-[1600px] flex-col justify-end px-6 pb-20 pt-28 md:justify-center md:px-12 md:pb-10 md:pt-32">
      <p data-hero-in className="text-[10px] uppercase tracking-luxe text-white/85 md:text-[11px]">
        {eyebrow}
      </p>
      <H
        data-hero-title
        className="mt-3 font-serif font-light leading-[0.82] tracking-[-0.03em] text-white [text-shadow:0_2px_30px_rgba(40,25,25,.25)]"
      >
        <span className="block text-[clamp(4.5rem,17vw,15rem)]">{word}</span>
        {main && (
          <span className="mt-4 block font-sans text-sm uppercase tracking-editorial text-white/90 md:text-base">
            Boutique Dessert Studio
          </span>
        )}
      </H>
      <p data-hero-in className="mt-6 max-w-md text-base font-light leading-relaxed text-white/90 max-sm:text-[15px]">
        {line}
      </p>
      <div data-hero-in className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
        <Link
          to={primary.to}
          className="inline-flex min-h-11 items-center bg-white px-7 text-[11px] uppercase tracking-editorial text-foreground transition-colors hover:bg-[color:var(--sakura)]"
        >
          {primary.label}
        </Link>
        <Link
          to={secondary.to}
          className="inline-flex min-h-11 items-center border-b border-white/60 text-[11px] uppercase tracking-editorial text-white hover:border-white"
        >
          {secondary.label}
        </Link>
      </div>
    </div>
  );
}

const SLIDES: HeroSlide[] = [
  {
    kind: "designed",
    canvas: "flow",
    reveal: "fade",
    textFx: "chars",
    content: (
      <Statement
        main
        eyebrow="Pâtisserie Studio · やさしい時間のために"
        word="YUI"
        line="Handcrafted cakes and mousse, made for quiet moments, beautiful gatherings and seasonal celebrations."
        primary={{ label: "Explore Collection", to: "/collection" }}
        secondary={{ label: "How ordering works", to: "/ordering" }}
      />
    ),
  },
  {
    kind: "photo",
    src: strawberry,
    alt: "Strawberry cheesecake and layered strawberry mousse cake on a cake stand",
    reveal: "diagonal",
    textFx: "blur",
    content: (
      <Statement
        eyebrow="Spring · 春"
        word="Strawberry"
        line="Delicate layers of strawberry, cream and handcrafted elegance, made for spring gatherings."
        primary={{ label: "View Strawberry Collection", to: "/collection" }}
        secondary={{ label: "Order a cake", to: "/ordering" }}
      />
    ),
  },
  {
    kind: "photo",
    src: cherry,
    alt: "Cherry cheesecake under soft spring light",
    reveal: "circle",
    textFx: "chars",
    content: (
      <Statement
        eyebrow="Seasonal Limited · 桜"
        word="Sakura"
        line="A limited seasonal creation inspired by cherry blossoms, soft light and spring sweetness."
        primary={{ label: "Discover Seasonal Cakes", to: "/collection" }}
        secondary={{ label: "Reserve yours", to: "/ordering" }}
      />
    ),
  },
  {
    kind: "photo",
    src: ocean,
    alt: "Ocean-glaze mousse cakes with blueberries",
    reveal: "shutters",
    textFx: "words",
    content: (
      <Statement
        eyebrow="Signature · シグネチャー"
        word="Mousse"
        line="Art-inspired mousse cakes designed with texture, colour and refined craftsmanship."
        primary={{ label: "View Signature Cakes", to: "/collection" }}
        secondary={{ label: "Our story", to: "/about" }}
      />
    ),
  },
  {
    kind: "photo",
    src: heart,
    alt: "Red heart-shaped mousse cake on a marble plate",
    reveal: "zoom",
    textFx: "lines",
    content: (
      <Statement
        eyebrow="Celebrations · お祝い"
        word="Gather"
        line="Birthdays, anniversaries and slow afternoons. Share your occasion and date, and we will craft the cake around it."
        primary={{ label: "Order a cake", to: "/ordering" }}
        secondary={{ label: "Contact us", to: "/contact" }}
      />
    ),
  },
];

export function HeroSlider() {
  return (
    <HeroStage
      slides={SLIDES}
      className={HERO_H}
      overlay="linear-gradient(180deg, rgba(48,30,30,.45) 0%, rgba(48,30,30,0) 26%), linear-gradient(90deg, rgba(48,30,30,.58) 0%, rgba(48,30,30,.3) 45%, rgba(48,30,30,.04) 80%)"
      designedBg={`linear-gradient(120deg, rgba(36,26,28,.55), rgba(70,40,46,.35)), url(${darkTexture}) center / cover`}
      canvasColor="#f2c9cf"
      accent="#f2c9cf"
    />
  );
}
