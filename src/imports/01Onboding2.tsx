import svgPaths from "./svg-rj3mtsfzpn";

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
          <g clipPath="url(#clip0_5_589)">
            <rect fill="var(--fill-0, white)" height="300" rx="10" width="408" />
            <path d="M0 299L408 0" id="Vector 3" stroke="var(--stroke-0, #8F8F8F)" />
            <path d="M408 299L6.95475e-06 0" id="Vector 4" stroke="var(--stroke-0, #8F8F8F)" />
          </g>
          <rect height="299" rx="9.5" stroke="var(--stroke-0, #8F8F8F)" width="407" x="0.5" y="0.5" />
        </g>
        <defs>
          <clipPath id="clip0_5_589">
            <rect fill="white" height="300" rx="10" width="408" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function BtnBack() {
  return (
    <div className="bg-white h-[49px] relative rounded-[6px] shrink-0 w-[200px]" data-name="btn/back">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex gap-[10px] h-[49px] items-center justify-center px-[143px] py-[14px] relative w-[200px]">
          <p className="font-['SUITE:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#888888] text-[18px] text-nowrap tracking-[-0.72px] whitespace-pre">이전</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#888888] border-solid inset-0 pointer-events-none rounded-[6px]" />
    </div>
  );
}

function BtnNext() {
  return (
    <div className="bg-[#888888] h-[49px] relative rounded-[6px] shrink-0 w-[200px]" data-name="btn/next">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex gap-[10px] h-[49px] items-center justify-center px-[143px] py-[14px] relative w-[200px]">
          <p className="font-['SUITE:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[18px] text-nowrap text-white tracking-[-0.72px] whitespace-pre">다음</p>
        </div>
      </div>
    </div>
  );
}

function Btn() {
  return (
    <div className="absolute content-stretch flex items-center justify-between left-[16px] top-[725px] w-[408px]" data-name="btn">
      <BtnBack />
      <BtnNext />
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
    <div className="bg-white relative size-full" data-name="0-1. onboding2">
      <BarsNavigationBar />
      <BarsHomeIndicatorsIPhoneLightPortrait />
      <Logo />
      <p className="absolute font-['SUITE:SemiBold',sans-serif] leading-[22px] left-1/2 not-italic text-[24px] text-black text-center text-nowrap top-[calc(50%-7px)] translate-x-[-50%] whitespace-pre">내 주변 매장을 쉽게 찾고</p>
      <p className="absolute font-['SUITE:SemiBold',sans-serif] leading-[22px] left-1/2 not-italic text-[16px] text-black text-center text-nowrap top-[calc(50%+35px)] translate-x-[-50%] whitespace-pre">위치 기반 추천으로 가까운 곳을 바로 찾아요.</p>
      <Btn />
      <BarsStatusBarsIPhoneLight />
    </div>
  );
}