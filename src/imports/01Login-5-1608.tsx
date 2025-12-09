import svgPaths from "./svg-ccr4dq1sef";

function BarsHomeIndicatorsIPhoneLightPortrait() {
  return (
    <div
      className="absolute bg-white bottom-0 h-[34px] left-[calc(50%+1px)] translate-x-[-50%] w-[140px]"
      data-name="Bars/Home Indicators/iPhone/Light - Portrait"
    >
      <div
        className="absolute bg-black bottom-[8px] h-[5px] left-1/2 rounded-[100px] translate-x-[-50%] w-[140px]"
        data-name="Home Indicator"
      />
    </div>
  );
}

function Frame() {
  return (
    <div className="absolute bg-[#888888] h-[51px] left-1/2 overflow-clip rounded-[2px] top-[102px] translate-x-[-50%] w-[317px]">
      <p className="absolute font-['SUITE:Medium',sans-serif] leading-[normal] left-[calc(50%-37.5px)] not-italic text-[18px] text-nowrap text-white top-[calc(50%-11.5px)] tracking-[-0.72px] whitespace-pre">
        로그인하기
      </p>
    </div>
  );
}

function Frame1() {
  return (
    <div className="absolute bg-white border-[#8f8f8f] border-[0.5px] border-solid h-[41px] left-0 overflow-clip rounded-[2px] top-0 w-[317px]">
      <p className="absolute font-['SUITE:Regular',sans-serif] leading-[normal] left-[calc(50%-131px)] not-italic text-[#a8a8a8] text-[15px] text-nowrap top-[calc(50%-10px)] tracking-[-0.6px] whitespace-pre">
        아이디 (이메일/핸드폰)
      </p>
    </div>
  );
}

function LucideEye() {
  return (
    <div
      className="absolute right-[8.5px] size-[24px] top-[7.5px]"
      data-name="lucide/eye"
    >
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 24 24"
      >
        <g id="lucide/eye">
          <g id="Vector">
            <path
              d={svgPaths.p3c563480}
              stroke="var(--stroke-0, #A8A8A8)"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
            <path
              d={svgPaths.p3cccb600}
              stroke="var(--stroke-0, #A8A8A8)"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Frame2() {
  return (
    <div className="absolute bg-white border-[#8f8f8f] border-[0.5px] border-solid h-[41px] left-0 overflow-clip rounded-[2px] top-[51px] w-[317px]">
      <p className="absolute font-['SUITE:Regular',sans-serif] leading-[normal] left-[calc(50%-131px)] not-italic text-[#a8a8a8] text-[15px] text-nowrap top-[calc(50%-10px)] tracking-[-0.6px] whitespace-pre">
        비밀번호
      </p>
      <LucideEye />
    </div>
  );
}

function Frame6() {
  return (
    <div className="absolute h-[182px] left-0 top-0 w-[317px]">
      <Frame />
      <Frame1 />
      <Frame2 />
      <p className="absolute font-['SUITE:Regular',sans-serif] leading-[normal] left-[calc(50%-138.5px)] not-italic text-[#a8a8a8] text-[15px] text-nowrap top-[calc(50%+72px)] tracking-[-0.6px] whitespace-pre">
        아이디(이메일) 찾기
      </p>
      <p className="absolute font-['SUITE:Regular',sans-serif] leading-[normal] left-[calc(50%+61.5px)] not-italic text-[#a8a8a8] text-[15px] text-nowrap top-[calc(50%+72px)] tracking-[-0.6px] whitespace-pre">
        비밀번호 찾기
      </p>
    </div>
  );
}

function Frame3() {
  return (
    <div className="absolute bg-white border-[0.5px] border-black border-solid h-[58px] left-1/2 overflow-clip rounded-[40px] top-[26px] translate-x-[-50%] w-[317px]">
      <p className="absolute font-['SUITE:SemiBold',sans-serif] leading-[normal] left-[calc(50%-64px)] not-italic text-[15px] text-black text-nowrap top-[calc(50%-10.5px)] tracking-[-0.6px] whitespace-pre">
        이메일로 회원가입하기
      </p>
    </div>
  );
}

function Frame8() {
  return (
    <div className="absolute h-[84px] left-0 top-[406px] w-[317px]">
      <Frame3 />
      <p className="absolute font-['SUITE:Regular',sans-serif] leading-[normal] left-[calc(50%-59.5px)] not-italic text-[13px] text-black text-nowrap top-[calc(50%-42px)] tracking-[-0.52px] whitespace-pre">
        아직 회원이 아니신가요?
      </p>
    </div>
  );
}

function SnsIconKakao() {
  return (
    <div
      className="relative shrink-0 size-[50px]"
      data-name="sns_icon_kakao"
    >
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 50 50"
      >
        <g id="sns_icon_kakao">
          <rect
            fill="var(--fill-0, #FEE500)"
            height="50"
            rx="25"
            width="50"
          />
          <path
            d={svgPaths.p1395a800}
            fill="var(--fill-0, #3C1E20)"
            id="Vector"
          />
        </g>
      </svg>
    </div>
  );
}

function SnsIconNaver() {
  return (
    <div
      className="h-[49px] relative shrink-0 w-[50px]"
      data-name="sns_icon_naver"
    >
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 50 49"
      >
        <g id="sns_icon_naver">
          <rect
            fill="var(--fill-0, #17B75E)"
            height="49"
            rx="24.5"
            width="50"
          />
          <path
            d={svgPaths.p2329a040}
            fill="var(--fill-0, white)"
            id="Vector"
          />
        </g>
      </svg>
    </div>
  );
}

function SnsIconGoogle() {
  return (
    <div
      className="relative shrink-0 size-[50px]"
      data-name="sns_icon_google"
    >
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 50 50"
      >
        <g id="sns_icon_google">
          <rect
            fill="var(--fill-0, white)"
            height="48"
            rx="24"
            width="48"
            x="1"
            y="1"
          />
          <rect
            height="48"
            rx="24"
            stroke="var(--stroke-0, #E0E0E0)"
            strokeWidth="2"
            width="48"
            x="1"
            y="1"
          />
          <g id="Google">
            <path d={svgPaths.p1552a740} fill="#4285F4" />
            <path d={svgPaths.p3f34a00} fill="#34A853" />
            <path d={svgPaths.p15e1b300} fill="#FBBC05" />
            <path
              d={svgPaths.p31f77b80}
              fill="var(--fill-0, #EA4335)"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}

function SnsIconApple() {
  return (
    <div
      className="relative shrink-0 size-[50px]"
      data-name="sns_icon_apple"
    >
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 50 50"
      >
        <g id="sns_icon_apple">
          <rect
            fill="var(--fill-0, black)"
            height="50"
            rx="25"
            width="50"
          />
          <path
            d={svgPaths.p15decf00}
            fill="var(--fill-0, white)"
            id="Vector"
          />
        </g>
      </svg>
    </div>
  );
}

function Sns() {
  return (
    <div
      className="absolute content-stretch flex gap-[15px] items-center left-1/2 top-[38px] translate-x-[-50%] w-[245px]"
      data-name="sns"
    >
      <SnsIconKakao />
      <SnsIconNaver />
      <SnsIconGoogle />
      <SnsIconApple />
    </div>
  );
}

function Frame4() {
  return (
    <div className="bg-[#b7b7b7] h-[24px] mb-[-3px] overflow-clip relative rounded-[2px] shrink-0 w-full">
      <p className="absolute font-['SUITE:Medium',sans-serif] leading-[normal] left-[calc(50%-28px)] not-italic text-[13px] text-black text-nowrap top-[calc(50%-8px)] tracking-[-0.52px] whitespace-pre">
        최근 로그인
      </p>
    </div>
  );
}

function Frame5() {
  return (
    <div className="absolute box-border content-stretch flex flex-col items-center left-[49px] pb-[3px] pt-0 px-0 top-[93px] w-[84px]">
      <div className="h-[8px] mb-[-3px] relative shrink-0 w-[11px]">
        <div className="absolute bottom-1/4 left-[6.7%] right-[6.7%] top-0">
          <svg
            className="block size-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 10 6"
          >
            <path
              d={svgPaths.p2a1ac7f0}
              fill="var(--fill-0, #B7B7B7)"
              id="Polygon 1"
            />
          </svg>
        </div>
      </div>
      <Frame4 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="absolute h-[122px] left-[36px] top-[241px] w-[245px]">
      <p className="absolute font-['SUITE:Regular',sans-serif] leading-[normal] left-[calc(50%-69.5px)] not-italic text-[#090909] text-[18px] text-nowrap top-[calc(50%-61px)] tracking-[-0.72px] whitespace-pre">
        다른 계정으로 로그인
      </p>
      <Sns />
      <Frame5 />
    </div>
  );
}

function Frame9() {
  return (
    <div className="absolute h-[490px] left-[calc(50%-0.5px)] top-[273px] translate-x-[-50%] w-[317px]">
      <Frame6 />
      <Frame8 />
      <Frame7 />
    </div>
  );
}

function Logo() {
  return (
    <div
      className="absolute h-[50px] left-[calc(25%+29px)] top-[193px] w-[160px]"
      data-name="logo"
    >
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 160 50"
      >
        <g id="logo">
          <g clipPath="url(#clip0_5_1058)">
            <rect
              fill="var(--fill-0, white)"
              height="50"
              width="160"
            />
            <path
              d={svgPaths.p7456400}
              id="Vector 3"
              stroke="var(--stroke-0, #8F8F8F)"
            />
            <path
              d={svgPaths.p348cea00}
              id="Vector 4"
              stroke="var(--stroke-0, #8F8F8F)"
            />
          </g>
          <rect
            height="49"
            stroke="var(--stroke-0, #8F8F8F)"
            width="159"
            x="0.5"
            y="0.5"
          />
        </g>
        <defs>
          <clipPath id="clip0_5_1058">
            <rect fill="white" height="50" width="160" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IcChevronRight() {
  return (
    <div
      className="h-[12px] relative shrink-0 w-[6px]"
      data-name="ic/chevron-right"
    >
      <div className="absolute inset-[-8.33%_-16.67%]">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 8 14"
        >
          <g id="ic/chevron-right">
            <path
              d="M1 13L7 7L1 1"
              id="ic/chevron-right_2"
              stroke="var(--stroke-0, black)"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}

function BtnNoLogin() {
  return (
    <div
      className="absolute content-stretch flex gap-[14px] items-center left-[calc(50%-0.5px)] top-[823px] translate-x-[-50%]"
      data-name="btn/no login"
    >
      <p className="font-['SUITE:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[14px] text-black text-center text-nowrap whitespace-pre">
        로그인 없이 둘러보기
      </p>
      <IcChevronRight />
    </div>
  );
}

function Battery() {
  return (
    <div
      className="absolute contents right-[32.57px] top-[22.6px]"
      data-name="Battery"
    >
      <div
        className="absolute border border-black border-solid h-[13px] opacity-[0.35] right-[34.8px] rounded-[4.3px] top-[22.6px] w-[25px]"
        data-name="Border"
      />
      <div
        className="absolute h-[4px] right-[32.57px] top-[27.27px] w-[1.328px]"
        data-name="Cap"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 2 4"
        >
          <path
            d={svgPaths.p32d253c0}
            fill="var(--fill-0, black)"
            id="Cap"
            opacity="0.4"
          />
        </svg>
      </div>
      <div
        className="absolute bg-black h-[9px] right-[37px] rounded-[2.5px] top-[24.6px] w-[21px]"
        data-name="Capacity"
      />
    </div>
  );
}

function TimeStyle() {
  return (
    <div
      className="absolute h-[22px] left-[43px] overflow-clip top-[18px] w-[54px]"
      data-name="Time Style"
    >
      <p
        className="absolute font-['SF_Pro:Semibold',sans-serif] font-[590] leading-[22px] left-[27px] text-[17px] text-black text-center top-[calc(50%-11px)] translate-x-[-50%] w-[54px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        9:41
      </p>
    </div>
  );
}

function BarsStatusBarsIPhoneLight() {
  return (
    <div
      className="absolute bg-white bottom-[94.46%] left-0 right-0 top-0"
      data-name="Bars/Status Bars/iPhone/Light"
    >
      <Battery />
      <div
        className="absolute inset-[43.77%_15.26%_33.4%_80.84%]"
        data-name="Wifi"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 18 13"
        >
          <path
            d={svgPaths.p2b6fb00}
            fill="var(--fill-0, black)"
            id="Wifi"
          />
        </svg>
      </div>
      <div
        className="absolute inset-[43.58%_20.86%_33.77%_74.77%]"
        data-name="Cellular Connection"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 20 12"
        >
          <path
            d={svgPaths.p367a5c00}
            fill="var(--fill-0, black)"
            id="Cellular Connection"
          />
        </svg>
      </div>
      <TimeStyle />
    </div>
  );
}

function ChevronLeft() {
  return (
    <div
      className="absolute left-[15px] size-[24px] top-0"
      data-name="chevron-left"
    >
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 24 24"
      >
        <g id="chevron-left">
          <path
            d="M15 18L9 12L15 6"
            id="Vector"
            stroke="var(--stroke-0, black)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
        </g>
      </svg>
    </div>
  );
}

function Icon() {
  return (
    <div
      className="absolute h-[24px] left-[17px] top-[12px] w-[407px]"
      data-name="icon"
    >
      <ChevronLeft />
    </div>
  );
}

function BarsNavigationBar() {
  return (
    <div
      className="absolute bg-white h-[48px] left-0 overflow-clip top-[53px] w-[440px]"
      data-name="Bars/Navigation bar"
    >
      <Icon />
      <p className="absolute font-['SUITE:Bold',sans-serif] leading-[normal] left-[calc(50%+0.5px)] not-italic text-[18px] text-black text-center text-nowrap top-[calc(50%-9px)] translate-x-[-50%] whitespace-pre">
        로그인
      </p>
    </div>
  );
}

export default function Component01Login() {
  return (
    <div
      className="bg-white relative size-full"
      data-name="01. Login"
    >
      <BarsStatusBarsIPhoneLight />
      <BarsNavigationBar />
      {[...Array(2).keys()].map((_, i) => (
        <BarsHomeIndicatorsIPhoneLightPortrait key={i} />
      ))}
      <Frame9 />
      <Logo />
      <BtnNoLogin />
    </div>
  );
}