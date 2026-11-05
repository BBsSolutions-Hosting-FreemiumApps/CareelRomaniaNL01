import svgPaths from "./svg-yvnvwrp43b";
import imgCategoryCard from "./fa2e5a3e6b39185ea00ea8e89238eb34ef07ebb9.png";
import imgCategoryCard1 from "./5dd8f315b122a24c54a0cb9f300d7b2d22ac9205.png";

function Leaf() {
  return (
    <div className="relative shrink-0 size-[28px]" data-name="leaf">
      <svg className="absolute block inset-0 size-full" fill="none" height="28" preserveAspectRatio="none" viewBox="0 0 28 28" width="28">
        <g id="leaf">
          <path d={svgPaths.pe1d3ff0} id="Vector" stroke="#117D43" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function LeafIcon() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[28px]" data-name="leaf-icon">
      <Leaf />
    </div>
  );
}

function Logo() {
  return (
    <div className="content-stretch flex gap-[6px] items-center justify-center relative shrink-0" data-name="logo">
      <LeafIcon />
      <p className="[word-break:break-word] font-['DM_Sans:ExtraBold',sans-serif] font-extrabold leading-[normal] relative shrink-0 text-[#c97a1a] text-[26px] uppercase whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 14' }}>
        CAREEL
      </p>
    </div>
  );
}

function NavBar() {
  return (
    <div className="[word-break:break-word] content-stretch flex font-['DM_Sans:Medium',sans-serif] font-medium gap-[20px] items-center justify-center leading-[normal] relative shrink-0 text-[#444] text-[13px] w-full whitespace-nowrap" data-name="nav-bar">
      <p className="relative shrink-0" style={{ fontVariationSettings: '"opsz" 14' }}>
        Kunst
      </p>
      <p className="relative shrink-0" style={{ fontVariationSettings: '"opsz" 14' }}>
        Groen Leven
      </p>
      <p className="relative shrink-0" style={{ fontVariationSettings: '"opsz" 14' }}>
        Over Ons
      </p>
      <p className="relative shrink-0" style={{ fontVariationSettings: '"opsz" 14' }}>
        Contact
      </p>
    </div>
  );
}

function HeaderSection() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-center pt-[8px] px-[24px] relative shrink-0 w-full" data-name="header-section">
      <Logo />
      <NavBar />
    </div>
  );
}

function IosSignal() {
  return (
    <div className="h-[11px] relative shrink-0 w-[17px]" data-name="ios-signal">
      <svg className="absolute block inset-0 size-full" fill="none" height="11" preserveAspectRatio="none" viewBox="0 0 17 11" width="17">
        <g id="ios-signal">
          <path clipRule="evenodd" d={svgPaths.p2d6ad970} fill="#1A1A1A" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function IosWifiSignal() {
  return (
    <div className="h-[11px] relative shrink-0 w-[15px]" data-name="ios-wifi-signal">
      <svg className="absolute block inset-0 size-full" fill="none" height="11" preserveAspectRatio="none" viewBox="0 0 15 11" width="15">
        <g id="ios-wifi-signal">
          <path clipRule="evenodd" d={svgPaths.p190a1500} fill="#1A1A1A" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function IosBatteryFull() {
  return (
    <div className="h-[12px] relative shrink-0 w-[25px]" data-name="ios-battery-full">
      <svg className="absolute block inset-0 size-full" fill="none" height="12" preserveAspectRatio="none" viewBox="0 0 25 12" width="25">
        <g id="ios-battery-full">
          <path d={svgPaths.pde03700} fill="#1A1A1A" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function StatusIcons() {
  return (
    <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-name="status-icons">
      <IosSignal />
      <IosWifiSignal />
      <IosBatteryFull />
    </div>
  );
}

function StatusBar() {
  return (
    <div className="content-stretch flex h-[44px] items-center justify-between px-[24px] relative shrink-0 w-full" data-name="status-bar">
      <p className="[word-break:break-word] font-['DM_Sans:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[#1a1a1a] text-[15px] whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 14' }}>
        9:41
      </p>
      <StatusIcons />
    </div>
  );
}

function Globe() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="globe">
      <svg className="absolute block inset-0 size-full" fill="none" height="16" preserveAspectRatio="none" viewBox="0 0 16 16" width="16">
        <g clipPath="url(#clip0_0_6)" id="globe">
          <path d={svgPaths.p2284ce80} id="Vector" stroke="#666666" strokeLinecap="round" strokeWidth="2" />
        </g>
        <defs>
          <clipPath id="clip0_0_6">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function LanguageSelector() {
  return (
    <div className="content-stretch flex gap-[6px] items-center justify-center px-[16px] py-[8px] relative rounded-[100px] shrink-0" data-name="language-selector">
      <div aria-hidden className="absolute border border-[#f2f2f2] border-solid inset-0 pointer-events-none rounded-[100px]" />
      <Globe />
      <p className="[word-break:break-word] font-['DM_Sans:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#1a1a1a] text-[14px] whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 14' }}>
        Nederlands
      </p>
    </div>
  );
}

function TopNavigation() {
  return (
    <div className="content-stretch flex flex-col items-center pb-[32px] pt-[12px] relative shrink-0 w-full" data-name="top-navigation">
      <LanguageSelector />
    </div>
  );
}

function HeroHeading() {
  return (
    <div className="content-stretch flex flex-col items-center pb-[40px] px-[24px] relative shrink-0 w-full" data-name="hero-heading">
      <p className="[word-break:break-word] font-['DM_Sans:ExtraBold',sans-serif] font-extrabold leading-[1.2] relative shrink-0 text-[#1a1a1a] text-[38px] text-center w-full" style={{ fontVariationSettings: '"opsz" 14' }}>
        Ontdek, Ervaar en Begrijp
      </p>
    </div>
  );
}

function ArrowRight() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="arrow-right">
      <svg className="absolute block inset-0 size-full" fill="none" height="16" preserveAspectRatio="none" viewBox="0 0 16 16" width="16">
        <g id="arrow-right">
          <path d={svgPaths.p3bfa7a00} id="Vector" stroke="white" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function ActionPill() {
  return (
    <div className="bg-[#117d43] content-stretch flex gap-[8px] items-center px-[24px] py-[14px] relative rounded-[100px] shrink-0" data-name="action-pill">
      <p className="[word-break:break-word] font-['DM_Sans:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[16px] text-white whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 14' }}>
        Verken Groen Leven
      </p>
      <ArrowRight />
    </div>
  );
}

function CategoryCard() {
  return (
    <div className="content-stretch flex flex-col h-[200px] items-start overflow-clip p-[16px] relative rounded-[36px] shadow-[0px_12px_24px_0px_rgba(0,0,0,0.07)] shrink-0 w-full" data-name="category-card">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[36px] size-full" src={imgCategoryCard} />
      <ActionPill />
    </div>
  );
}

function ArrowRight1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="arrow-right">
      <svg className="absolute block inset-0 size-full" fill="none" height="16" preserveAspectRatio="none" viewBox="0 0 16 16" width="16">
        <g id="arrow-right">
          <path d={svgPaths.p3bfa7a00} id="Vector" stroke="white" strokeLinecap="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function ActionPill1() {
  return (
    <div className="bg-[#117d43] content-stretch flex gap-[8px] items-center px-[24px] py-[14px] relative rounded-[100px] shrink-0" data-name="action-pill">
      <p className="[word-break:break-word] font-['DM_Sans:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[16px] text-white whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 14' }}>
        Verken Kunst
      </p>
      <ArrowRight1 />
    </div>
  );
}

function CategoryCard1() {
  return (
    <div className="content-stretch flex flex-col h-[200px] items-start overflow-clip p-[16px] relative rounded-[36px] shadow-[0px_12px_24px_0px_rgba(0,0,0,0.07)] shrink-0 w-full" data-name="category-card">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[36px] size-full" src={imgCategoryCard1} />
      <ActionPill1 />
    </div>
  );
}

function DescriptionSection() {
  return (
    <div className="content-stretch flex flex-col items-center pt-[32px] px-[28px] relative shrink-0 w-full" data-name="description-section">
      <p className="[word-break:break-word] font-['DM_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[#666] text-[15px] text-center w-full" style={{ fontVariationSettings: '"opsz" 14' }}>
        Bij Careel overbruggen we de levendige, emotionele wereld van de beeldende kunst met praktische, duurzame benaderingen van groen leven. Ontdek een levensstijl waar creativiteit de natuur voedt, en de natuur creativiteit inspireert.
      </p>
    </div>
  );
}

function CardsSection() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start px-[20px] relative shrink-0 w-full" data-name="cards-section">
      <CategoryCard />
      <CategoryCard1 />
      <DescriptionSection />
    </div>
  );
}

export default function CareelHomepageMobile() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start pb-[48px] relative size-full" data-name="careel-homepage-mobile">
      <HeaderSection />
      <StatusBar />
      <TopNavigation />
      <HeroHeading />
      <CardsSection />
    </div>
  );
}