import svgPaths from "./svg-abgurrhe9w";

function BarsHomeIndicatorsIPhoneLightPortrait() {
  return (
    <div className="absolute bg-white bottom-0 h-[34px] left-[calc(50%+1px)] translate-x-[-50%] w-[140px]" data-name="Bars/Home Indicators/iPhone/Light - Portrait">
      <div className="absolute bg-black bottom-[8px] h-[5px] left-1/2 rounded-[100px] translate-x-[-50%] w-[140px]" data-name="Home Indicator" />
    </div>
  );
}

function Logo() {
  return (
    <div className="absolute h-[300px] left-1/2 top-[calc(50%-177px)] translate-x-[-50%] translate-y-[-50%] w-[408px]" data-name="logo">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 408 300">
        <g id="logo">
          <g clipPath="url(#clip0_5_569)">
            <rect fill="var(--fill-0, white)" height="300" rx="10" width="408" />
            <path d="M0 299L408 0" id="Vector 3" stroke="var(--stroke-0, #8F8F8F)" />
            <path d="M408 299L6.95475e-06 0" id="Vector 4" stroke="var(--stroke-0, #8F8F8F)" />
          </g>
          <rect height="299" rx="9.5" stroke="var(--stroke-0, #8F8F8F)" width="407" x="0.5" y="0.5" />
        </g>
        <defs>
          <clipPath id="clip0_5_569">
            <rect fill="white" height="300" rx="10" width="408" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Circle() {
  return <div className="bg-[#1f4ca0] rounded-[50px] shrink-0 size-[10px]" data-name="circle" />;
}

function Circle1() {
  return <div className="bg-[#cccccc] rounded-[50px] shrink-0 size-[10px]" data-name="circle" />;
}

function Onbroadcircle() {
  return (
    <div className="content-stretch flex gap-[9px] items-center relative shrink-0" data-name="onbroadcircle">
      <Circle />
      {[...Array(3).keys()].map((_, i) => (
        <Circle1 key={i} />
      ))}
    </div>
  );
}

function OnboardTap() {
  return (
    <div className="absolute content-stretch flex flex-col h-[43px] items-center justify-between left-1/2 top-[856px] translate-x-[-50%] w-[358px]" data-name="onboard_tap">
      <Onbroadcircle />
    </div>
  );
}

function BtnNext() {
  return (
    <div className="absolute bg-[#888888] box-border content-stretch flex gap-[10px] items-center justify-center left-[calc(50%-0.5px)] overflow-clip px-[143px] py-[14px] rounded-[6px] top-[725px] translate-x-[-50%]" data-name="btn/next">
      <p className="font-['SUITE:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[18px] text-nowrap text-white tracking-[-0.72px] whitespace-pre">다음</p>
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

function ChevronRight() {
  return (
    <div className="absolute right-0 size-[18px] top-[3px]" data-name="chevron-right">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="chevron-right">
          <rect fill="white" height="18" width="18" />
          <path d="M7 13L11.5 8.5L7 4" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Icon() {
  return (
    <div className="absolute h-[24px] left-[32px] top-[12px] w-[376px]" data-name="icon">
      <ChevronRight />
    </div>
  );
}

function BarsNavigationBar() {
  return (
    <div className="absolute bg-white h-[48px] left-0 overflow-clip top-[53px] w-[440px]" data-name="Bars/Navigation bar">
      <Icon />
      <p className="absolute font-['SUITE:Bold',sans-serif] leading-[normal] left-[323px] not-italic text-[18px] text-black text-nowrap top-[calc(50%-11px)] whitespace-pre">건너뛰기</p>
    </div>
  );
}

export default function Component01Onboding() {
  return (
    <div className="bg-white relative size-full" data-name="0-1. onboding1">
      <BarsNavigationBar />
      <BarsHomeIndicatorsIPhoneLightPortrait />
      <Logo />
      <p className="absolute font-['SUITE:SemiBold',sans-serif] leading-[22px] left-1/2 not-italic text-[24px] text-black text-center text-nowrap top-[calc(50%-7px)] translate-x-[-50%] whitespace-pre">세 가지 놀거리를 한 번에!</p>
      <div className="absolute font-['SUITE:SemiBold',sans-serif] leading-[22px] left-[calc(50%+0.5px)] not-italic text-[16px] text-black text-center text-nowrap top-[calc(50%+35px)] translate-x-[-50%] whitespace-pre">
        <p className="mb-0">보드게임카페 · 방탈출 · 만화카페를</p>
        <p>프릿에서 찾고 예약하고, 음식도 미리 주문해 보세요!</p>
      </div>
      <OnboardTap />
      <BtnNext />
      <BarsStatusBarsIPhoneLight />
    </div>
  );
}