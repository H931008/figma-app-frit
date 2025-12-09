import svgPaths from "./svg-blfapm75pk";

function Text() {
  return (
    <div className="absolute content-stretch flex items-center left-[calc(50%-0.5px)] top-[11px] translate-x-[-50%]" data-name="text">
      <p className="font-['SUITE:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#999999] text-[14px] text-nowrap whitespace-pre">매장명, 지역, 키워드 검색</p>
    </div>
  );
}

function Placeholder() {
  return (
    <div className="h-[40px] relative rounded-[2px] shrink-0 w-[376px]" data-name="placeholder">
      <div className="h-[40px] overflow-clip relative rounded-[inherit] w-[376px]">
        <Text />
      </div>
      <div aria-hidden="true" className="absolute border border-black border-solid inset-0 pointer-events-none rounded-[2px]" />
    </div>
  );
}

function Search() {
  return (
    <div className="absolute content-stretch flex gap-[8px] items-center left-[32px] top-[111px] w-[376px]" data-name="search">
      <Placeholder />
    </div>
  );
}

function Menu() {
  return (
    <div className="box-border content-stretch flex gap-[10px] h-[40px] items-center justify-center px-[28px] py-[4px] relative shrink-0 w-[94px]" data-name="menu01">
      <p className="font-['SUITE:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#999999] text-[18px] text-center text-nowrap whitespace-pre">전체</p>
    </div>
  );
}

function Menu1() {
  return (
    <div className="box-border content-stretch flex gap-[10px] h-[40px] items-center justify-center px-[28px] py-[4px] relative shrink-0 w-[94px]" data-name="menu02">
      <div aria-hidden="true" className="absolute border-[0px_0px_3px] border-black border-solid inset-0 pointer-events-none" />
      <p className="font-['SUITE:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[18px] text-black text-center text-nowrap whitespace-pre">보드게임</p>
    </div>
  );
}

function Menu2() {
  return (
    <div className="box-border content-stretch flex gap-[10px] h-[40px] items-center justify-center px-[28px] py-[4px] relative shrink-0 w-[94px]" data-name="menu03">
      <p className="font-['SUITE:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#999999] text-[18px] text-center text-nowrap whitespace-pre">방탈출</p>
    </div>
  );
}

function Menu3() {
  return (
    <div className="box-border content-stretch flex gap-[10px] h-[40px] items-center justify-center px-[28px] py-[4px] relative shrink-0 w-[94px]" data-name="menu04">
      <p className="font-['SUITE:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#999999] text-[18px] text-center text-nowrap whitespace-pre">만화카페</p>
    </div>
  );
}

function Category() {
  return (
    <div className="absolute content-stretch flex items-center left-[32px] top-[161px]" data-name="category">
      <Menu />
      <Menu1 />
      <Menu2 />
      <Menu3 />
    </div>
  );
}

function LucideChevronDown() {
  return (
    <div className="relative size-[18px]" data-name="lucide/chevron-down">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="lucide/chevron-down">
          <path d="M13.5 11.25L9 6.75L4.5 11.25" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Text1() {
  return (
    <div className="absolute content-stretch flex items-center left-[calc(50%-0.5px)] top-[11px] translate-x-[-50%]" data-name="text">
      <p className="font-['SUITE:ExtraBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[14px] text-nowrap text-white whitespace-pre">보드게임</p>
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <LucideChevronDown />
        </div>
      </div>
    </div>
  );
}

function BtnAll() {
  return (
    <div className="bg-black h-[40px] overflow-clip relative rounded-[40px] shrink-0 w-[96px]" data-name="btn/all">
      <Text1 />
    </div>
  );
}

function LucideChevronDown1() {
  return (
    <div className="relative size-[18px]" data-name="lucide/chevron-down">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="lucide/chevron-down">
          <path d="M13.5 11.25L9 6.75L4.5 11.25" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Text2() {
  return (
    <div className="absolute content-stretch flex items-center left-[calc(50%-0.5px)] top-[11px] translate-x-[-50%]" data-name="text">
      <p className="font-['SUITE:ExtraBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[14px] text-nowrap text-white whitespace-pre">인원</p>
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <LucideChevronDown1 />
        </div>
      </div>
    </div>
  );
}

function BtnUser() {
  return (
    <div className="bg-black h-[40px] overflow-clip relative rounded-[40px] shrink-0 w-[96px]" data-name="btn/user">
      <Text2 />
    </div>
  );
}

function LucideChevronDown2() {
  return (
    <div className="relative size-[18px]" data-name="lucide/chevron-down">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="lucide/chevron-down">
          <path d="M13.5 11.25L9 6.75L4.5 11.25" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Text3() {
  return (
    <div className="absolute content-stretch flex items-center left-[calc(50%-0.5px)] top-[11px] translate-x-[-50%]" data-name="text">
      <p className="font-['SUITE:ExtraBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[14px] text-nowrap text-white whitespace-pre">장르</p>
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <LucideChevronDown2 />
        </div>
      </div>
    </div>
  );
}

function BtnAll1() {
  return (
    <div className="bg-black h-[40px] overflow-clip relative rounded-[40px] shrink-0 w-[96px]" data-name="btn/all">
      <Text3 />
    </div>
  );
}

function LucideChevronDown3() {
  return (
    <div className="relative size-[18px]" data-name="lucide/chevron-down">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="lucide/chevron-down">
          <path d="M13.5 11.25L9 6.75L4.5 11.25" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Text4() {
  return (
    <div className="absolute content-stretch flex items-center left-[calc(50%-0.5px)] top-[11px] translate-x-[-50%]" data-name="text">
      <p className="font-['SUITE:ExtraBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[14px] text-nowrap text-white whitespace-pre">난이도</p>
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <LucideChevronDown3 />
        </div>
      </div>
    </div>
  );
}

function BtnLevel() {
  return (
    <div className="bg-black h-[40px] overflow-clip relative rounded-[40px] shrink-0 w-[96px]" data-name="btn/level">
      <Text4 />
    </div>
  );
}

function LucideChevronDown4() {
  return (
    <div className="relative size-[18px]" data-name="lucide/chevron-down">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="lucide/chevron-down">
          <path d="M13.5 11.25L9 6.75L4.5 11.25" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Text5() {
  return (
    <div className="absolute content-stretch flex items-center left-[calc(50%-0.5px)] top-[11px] translate-x-[-50%]" data-name="text">
      <p className="font-['SUITE:ExtraBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[14px] text-nowrap text-white whitespace-pre">소요시간</p>
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <LucideChevronDown4 />
        </div>
      </div>
    </div>
  );
}

function BtnClock() {
  return (
    <div className="bg-black h-[40px] overflow-clip relative rounded-[40px] shrink-0 w-[96px]" data-name="btn/clock">
      <Text5 />
    </div>
  );
}

function Filter() {
  return (
    <div className="absolute content-stretch flex gap-[8px] items-center left-1/2 top-[211px] translate-x-[-50%] w-[376px]" data-name="filter">
      <BtnAll />
      <BtnUser />
      <BtnAll1 />
      <BtnLevel />
      <BtnClock />
    </div>
  );
}

function Inner() {
  return (
    <div className="absolute h-[956px] left-0 overflow-x-clip overflow-y-auto top-0 w-[440px]" data-name="inner">
      <Search />
      <Category />
      <Filter />
    </div>
  );
}

function LucideSlidersHorizontal() {
  return (
    <div className="relative size-[24px]" data-name="lucide/sliders-horizontal">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="lucide/sliders-horizontal">
          <path d={svgPaths.p246cef00} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function LucideChevronDown5() {
  return (
    <div className="absolute left-[72px] size-[18px] top-[3px]" data-name="lucide/chevron-down">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="lucide/chevron-down">
          <path d="M4.5 6.75L9 11.25L13.5 6.75" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Icon() {
  return (
    <div className="absolute h-[24px] left-[32px] top-[12px] w-[376px]" data-name="icon">
      <div className="absolute flex items-center justify-center left-[352px] size-[24px] top-0">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <LucideSlidersHorizontal />
        </div>
      </div>
      <LucideChevronDown5 />
    </div>
  );
}

function BarsNavigationBar() {
  return (
    <div className="absolute bg-white h-[48px] left-0 overflow-clip top-[53px] w-[440px]" data-name="Bars/Navigation bar">
      <Icon />
      <p className="absolute font-['SUITE:Bold',sans-serif] leading-[normal] left-[32px] not-italic text-[18px] text-black text-nowrap top-[calc(50%-11px)] whitespace-pre">서울 전체</p>
    </div>
  );
}

function Battery() {
  return (
    <div className="absolute contents right-[32.57px] top-[22.6px]" data-name="Battery">
      <div className="absolute border border-black border-solid h-[13px] opacity-[0.35] right-[34.8px] rounded-[4.3px] top-[22.6px] w-[25px]" data-name="Border" />
      <div className="absolute h-[4px] right-[32.57px] top-[27.27px] w-[1.328px]" data-name="Cap">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 4">
          <path d={svgPaths.p32d253c0} fill="var(--fill-0, black)" id="Cap" opacity="0.4" />
        </svg>
      </div>
      <div className="absolute bg-black h-[9px] right-[37px] rounded-[2.5px] top-[24.6px] w-[21px]" data-name="Capacity" />
    </div>
  );
}

function TimeStyle() {
  return (
    <div className="absolute h-[22px] left-[43px] overflow-clip top-[18px] w-[54px]" data-name="Time Style">
      <p className="absolute font-['SF_Pro:Semibold',sans-serif] font-[590] leading-[22px] left-[27px] text-[17px] text-black text-center top-[calc(50%-11px)] translate-x-[-50%] w-[54px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        9:41
      </p>
    </div>
  );
}

function BarsStatusBarsIPhoneLight() {
  return (
    <div className="absolute bg-white bottom-[94.46%] left-0 right-0 top-0" data-name="Bars/Status Bars/iPhone/Light">
      <Battery />
      <div className="absolute inset-[43.77%_15.26%_33.4%_80.84%]" data-name="Wifi">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 13">
          <path d={svgPaths.p2b6fb00} fill="var(--fill-0, black)" id="Wifi" />
        </svg>
      </div>
      <div className="absolute inset-[43.58%_20.86%_33.77%_74.77%]" data-name="Cellular Connection">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 12">
          <path d={svgPaths.p367a5c00} fill="var(--fill-0, black)" id="Cellular Connection" />
        </svg>
      </div>
      <TimeStyle />
    </div>
  );
}

function LucideHouse() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="lucide/house">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="lucide/house">
          <path d={svgPaths.p1efda400} id="Vector" stroke="var(--stroke-0, #999999)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Home() {
  return (
    <div className="content-stretch flex flex-col gap-[5px] items-center relative shrink-0 w-[24px]" data-name="home">
      <LucideHouse />
      <p className="font-['SUITE:Bold',sans-serif] leading-[normal] min-w-full not-italic relative shrink-0 text-[#999999] text-[12px] text-center w-[min-content]">홈</p>
    </div>
  );
}

function LucideMapSearch() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="lucide/map-search">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="lucide/map-search">
          <path d={svgPaths.p9403300} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p19880fc0} id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function MapSearch() {
  return (
    <div className="content-stretch flex flex-col gap-[5px] items-center relative shrink-0 w-[24px]" data-name="map-search">
      <LucideMapSearch />
      <p className="font-['SUITE:Bold',sans-serif] leading-[normal] min-w-full not-italic relative shrink-0 text-[12px] text-black text-center w-[min-content]">탐색</p>
    </div>
  );
}

function LucideCalendarClock() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="lucide/calendar-clock">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="lucide/calendar-clock">
          <path d={svgPaths.p23b890c0} id="Vector" stroke="var(--stroke-0, #999999)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function CalendarClock() {
  return (
    <div className="content-stretch flex flex-col gap-[5px] items-center relative shrink-0 w-[24px]" data-name="calendar-clock">
      <LucideCalendarClock />
      <p className="font-['SUITE:Bold',sans-serif] leading-[normal] min-w-full not-italic relative shrink-0 text-[#999999] text-[12px] text-center w-[min-content]">예약</p>
    </div>
  );
}

function LucideGift() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="lucide/gift">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="lucide/gift">
          <path d={svgPaths.p2d684680} id="Vector" stroke="var(--stroke-0, #999999)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Gift() {
  return (
    <div className="content-stretch flex flex-col gap-[5px] items-center relative shrink-0 w-[31px]" data-name="gift">
      <LucideGift />
      <p className="font-['SUITE:Bold',sans-serif] leading-[normal] min-w-full not-italic relative shrink-0 text-[#999999] text-[12px] text-center w-[min-content]">리워드</p>
    </div>
  );
}

function LucideUserRound() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="lucide/user-round">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="lucide/user-round">
          <path d={svgPaths.pea1e2e0} id="Vector" stroke="var(--stroke-0, #999999)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function User() {
  return (
    <div className="content-stretch flex flex-col gap-[5px] items-center relative shrink-0 w-[24px]" data-name="user">
      <LucideUserRound />
      <p className="font-['SUITE:Bold',sans-serif] leading-[normal] min-w-full not-italic relative shrink-0 text-[#999999] text-[12px] text-center w-[min-content]">마이</p>
    </div>
  );
}

function IconDock() {
  return (
    <div className="content-stretch flex gap-[62px] items-center relative shrink-0 w-full" data-name="icon/dock">
      <Home />
      <MapSearch />
      <CalendarClock />
      <Gift />
      <User />
    </div>
  );
}

function Dock() {
  return (
    <div className="absolute box-border content-stretch flex flex-col gap-[10px] items-start left-1/2 px-[32px] py-[2px] top-[10px] translate-x-[-50%] w-[440px]" data-name="dock">
      <IconDock />
    </div>
  );
}

function BarsTabBarIPhoneLight() {
  return (
    <div className="absolute bg-white h-[98px] left-0 top-[858px] w-[440px]" data-name="Bars/Tab bar/iPhone/Light">
      <Dock />
    </div>
  );
}

function BarsHomeIndicatorsIPhoneLightPortrait() {
  return (
    <div className="absolute bg-white bottom-0 h-[34px] left-1/2 translate-x-[-50%] w-[140px]" data-name="Bars/Home Indicators/iPhone/Light - Portrait">
      <div className="absolute bg-black bottom-[8px] h-[5px] left-1/2 rounded-[100px] translate-x-[-50%] w-[140px]" data-name="Home Indicator" />
    </div>
  );
}

export default function Component03Search() {
  return (
    <div className="bg-white relative size-full" data-name="03. Search">
      <BarsNavigationBar />
      <BarsStatusBarsIPhoneLight />
      <BarsTabBarIPhoneLight />
      <BarsHomeIndicatorsIPhoneLightPortrait />
      <Inner />
    </div>
  );
}