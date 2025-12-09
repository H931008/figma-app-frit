import svgPaths from "./svg-tvaa338o7h";

function LucideInfo({ className }: { className?: string }) {
  return (
    <div className={className} data-name="lucide/info">
      <div className="absolute inset-[8.33%]" data-name="Vector">
        <div className="absolute inset-[-5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
            <path d={svgPaths.p221fdf80} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function LucidePartyPopper({ className }: { className?: string }) {
  return (
    <div className={className} data-name="lucide/party-popper">
      <div className="absolute inset-[8.33%_8.29%_8.33%_8.33%]" data-name="Vector">
        <div className="absolute inset-[-5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 23 22">
            <path d={svgPaths.pe73dd80} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Tit() {
  return (
    <div className="content-stretch flex gap-[5px] items-end relative shrink-0" data-name="tit">
      <p className="font-['SUITE:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[20px] text-black text-nowrap whitespace-pre">계정 설정</p>
    </div>
  );
}

function LucideCircleUserRound() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="lucide/circle-user-round">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="lucide/circle-user-round">
          <path d={svgPaths.pcc3b600} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Menu() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[126px]" data-name="menu01-1">
      <LucideCircleUserRound />
      <p className="font-['SUITE:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[18px] text-black text-nowrap whitespace-pre">계정정보 보기</p>
    </div>
  );
}

function LucideCreditCard() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="lucide/credit-card">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="lucide/credit-card">
          <path d={svgPaths.p234f7800} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Menu1() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[126px]" data-name="menu01-2">
      <LucideCreditCard />
      <p className="font-['SUITE:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[18px] text-black text-nowrap whitespace-pre">결제수단 관리</p>
    </div>
  );
}

function LucideLock() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="lucide/lock">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="lucide/lock">
          <path d={svgPaths.p18bfd980} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Menu2() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[126px]" data-name="menu01-3">
      <LucideLock />
      <p className="font-['SUITE:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[18px] text-black text-nowrap whitespace-pre">비밀번호 변경</p>
    </div>
  );
}

function LucideMonitorSmartphone() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="lucide/monitor-smartphone">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="lucide/monitor-smartphone">
          <path d={svgPaths.p1a8c9780} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Menu3() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-name="menu01-4">
      <LucideMonitorSmartphone />
      <p className="font-['SUITE:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[18px] text-black text-nowrap whitespace-pre">로그인 기기 관리</p>
    </div>
  );
}

function User() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full" data-name="user">
      <Tit />
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute bottom-0 left-0 right-0 top-[-1px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 376 1">
            <line id="Line 3" stroke="var(--stroke-0, #A7ADAF)" x2="376" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <Menu />
      <Menu1 />
      <Menu2 />
      <Menu3 />
    </div>
  );
}

function Tit1() {
  return (
    <div className="content-stretch flex gap-[5px] items-end relative shrink-0" data-name="tit">
      <p className="font-['SUITE:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[20px] text-black text-nowrap whitespace-pre">내 알림</p>
    </div>
  );
}

function LucideAlarmClock() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="lucide/alarm-clock">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="lucide/alarm-clock">
          <path d={svgPaths.p2ceb7080} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function IconText() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[95px]" data-name="icon-text">
      <LucideAlarmClock />
      <p className="font-['SUITE:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[18px] text-black text-nowrap whitespace-pre">예약 알림</p>
    </div>
  );
}

function BtnToggleOn() {
  return (
    <div className="bg-black h-[37px] relative rounded-[20px] shrink-0 w-[61px]" data-name="btn/toggle-on">
      <div className="absolute bg-white left-[26px] rounded-[20px] size-[33px] top-1/2 translate-y-[-50%]" />
    </div>
  );
}

function Menu4() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="menu02-1">
      <IconText />
      <BtnToggleOn />
    </div>
  );
}

function LucideTickets() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="lucide/tickets">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="lucide/tickets">
          <path d={svgPaths.p116a3d80} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function IconText1() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[150px]" data-name="icon-text">
      <LucideTickets />
      <p className="font-['SUITE:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[18px] text-black text-nowrap whitespace-pre">쿠폰·포인트 알림</p>
    </div>
  );
}

function BtnToggleOn1() {
  return (
    <div className="bg-black h-[37px] relative rounded-[20px] shrink-0 w-[61px]" data-name="btn/toggle-on">
      <div className="absolute bg-white left-[26px] rounded-[20px] size-[33px] top-1/2 translate-y-[-50%]" />
    </div>
  );
}

function Menu5() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="menu02-2">
      <IconText1 />
      <BtnToggleOn1 />
    </div>
  );
}

function IconText2() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[110px]" data-name="icon-text">
      <LucidePartyPopper className="overflow-clip relative shrink-0 size-[24px]" />
      <p className="font-['SUITE:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[18px] text-black text-nowrap whitespace-pre">이벤트 알림</p>
    </div>
  );
}

function BtnToggleOn2() {
  return (
    <div className="bg-black h-[37px] relative rounded-[20px] shrink-0 w-[61px]" data-name="btn/toggle-on">
      <div className="absolute bg-white left-[26px] rounded-[20px] size-[33px] top-1/2 translate-y-[-50%]" />
    </div>
  );
}

function Menu6() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="menu02-3">
      <IconText2 />
      <BtnToggleOn2 />
    </div>
  );
}

function LucideMessageCircle() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="lucide/message-circle">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="lucide/message-circle">
          <path d={svgPaths.p1a1dc120} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function IconText3() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[135px]" data-name="icon-text">
      <LucideMessageCircle />
      <p className="font-['SUITE:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[18px] text-black text-nowrap whitespace-pre">리뷰·댓글 알림</p>
    </div>
  );
}

function BtnToggleOn3() {
  return (
    <div className="bg-black h-[37px] relative rounded-[20px] shrink-0 w-[61px]" data-name="btn/toggle-on">
      <div className="absolute bg-white left-[26px] rounded-[20px] size-[33px] top-1/2 translate-y-[-50%]" />
    </div>
  );
}

function Menu7() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="menu02-4">
      <IconText3 />
      <BtnToggleOn3 />
    </div>
  );
}

function Bell() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full" data-name="bell">
      <Tit1 />
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute bottom-0 left-0 right-0 top-[-1px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 376 1">
            <line id="Line 3" stroke="var(--stroke-0, #A7ADAF)" x2="376" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <Menu4 />
      <Menu5 />
      <Menu6 />
      <Menu7 />
    </div>
  );
}

function Tit2() {
  return (
    <div className="content-stretch flex gap-[5px] items-end relative shrink-0" data-name="tit">
      <p className="font-['SUITE:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[20px] text-black text-nowrap whitespace-pre">앱 환경</p>
    </div>
  );
}

function LucideGlobe() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="lucide/globe">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="lucide/globe">
          <path d={svgPaths.pd4a600} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function IconText4() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-name="icon-text">
      <LucideGlobe />
      <p className="font-['SUITE:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[18px] text-black text-nowrap whitespace-pre">언어설정</p>
    </div>
  );
}

function Menu8() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="menu03-1">
      <IconText4 />
      <p className="font-['SUITE:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[14px] text-black text-nowrap whitespace-pre">한국어</p>
    </div>
  );
}

function LucideSunMoon() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="lucide/sun-moon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="lucide/sun-moon">
          <path d={svgPaths.p2dbf8b00} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function IconText5() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[91px]" data-name="icon-text">
      <LucideSunMoon />
      <p className="font-['SUITE:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[18px] text-black text-nowrap whitespace-pre">테마설정</p>
    </div>
  );
}

function Menu9() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="menu03-2">
      <IconText5 />
      <p className="font-['SUITE:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[14px] text-black text-nowrap whitespace-pre">라이트 모드</p>
    </div>
  );
}

function LucideShield() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="lucide/shield">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="lucide/shield">
          <path d={svgPaths.p3f3d8e00} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function IconText6() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[91px]" data-name="icon-text">
      <LucideShield />
      <p className="font-['SUITE:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[18px] text-black text-nowrap whitespace-pre">권한설정</p>
    </div>
  );
}

function Menu10() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="menu03-3">
      <IconText6 />
      <p className="font-['SUITE:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[14px] text-black text-nowrap whitespace-pre">알림/위치 설정 관리 (OS 이동)</p>
    </div>
  );
}

function AppSettings() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full" data-name="app-settings">
      <Tit2 />
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute bottom-0 left-0 right-0 top-[-1px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 376 1">
            <line id="Line 3" stroke="var(--stroke-0, #A7ADAF)" x2="376" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <Menu8 />
      <Menu9 />
      <Menu10 />
    </div>
  );
}

function Tit3() {
  return (
    <div className="content-stretch flex gap-[5px] items-end relative shrink-0" data-name="tit">
      <p className="font-['SUITE:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[20px] text-black text-nowrap whitespace-pre">앱 환경</p>
    </div>
  );
}

function LucideMegaphone() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="lucide/megaphone">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="lucide/megaphone">
          <path d={svgPaths.p3993f700} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Menu11() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[91px]" data-name="menu04-1">
      <LucideMegaphone />
      <p className="font-['SUITE:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[18px] text-black text-nowrap whitespace-pre">공지사항</p>
    </div>
  );
}

function LucideFileText() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="lucide/file-text">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="lucide/file-text">
          <path d={svgPaths.p14239140} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Menu12() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-name="menu04-2">
      <LucideFileText />
      <p className="font-['SUITE:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[18px] text-black text-nowrap whitespace-pre">서비스 이용약관</p>
    </div>
  );
}

function LucideSiren() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="lucide/siren">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="lucide/siren">
          <path d={svgPaths.p2cda3900} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Menu13() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-name="menu04-3">
      <LucideSiren />
      <p className="font-['SUITE:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[18px] text-black text-nowrap whitespace-pre">개인정보 처리방침</p>
    </div>
  );
}

function LucideRedo() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="lucide/redo-2">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="lucide/redo-2">
          <path d={svgPaths.p2bd84100} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Menu14() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0 w-full" data-name="menu04-4">
      <LucideRedo />
      <p className="font-['SUITE:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[18px] text-black text-nowrap whitespace-pre">취소·환불 규정</p>
    </div>
  );
}

function IconText7() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-name="icon-text">
      <LucideInfo className="overflow-clip relative shrink-0 size-[24px]" />
      <p className="font-['SUITE:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[18px] text-black text-nowrap whitespace-pre">버전 정보</p>
    </div>
  );
}

function Menu15() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="menu04-5">
      <IconText7 />
      <p className="font-['SUITE:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[14px] text-black text-nowrap whitespace-pre">v1.1</p>
    </div>
  );
}

function Info() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full" data-name="info">
      <Tit3 />
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute bottom-0 left-0 right-0 top-[-1px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 376 1">
            <line id="Line 3" stroke="var(--stroke-0, #A7ADAF)" x2="376" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <Menu11 />
      <Menu12 />
      <Menu13 />
      <Menu14 />
      <Menu15 />
    </div>
  );
}

function Tit4() {
  return (
    <div className="content-stretch flex gap-[5px] items-end relative shrink-0" data-name="tit">
      <p className="font-['SUITE:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[20px] text-black text-nowrap whitespace-pre">로그인/보안</p>
    </div>
  );
}

function LucideLogOut() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="lucide/log-out">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="lucide/log-out">
          <path d={svgPaths.p2b069980} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Menu16() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[91px]" data-name="menu05-1">
      <LucideLogOut />
      <p className="font-['SUITE:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4285f4] text-[18px] text-nowrap whitespace-pre">로그아웃</p>
    </div>
  );
}

function LucideUserRoundX() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="lucide/user-round-x">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="lucide/user-round-x">
          <path d={svgPaths.p23116d00} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Menu17() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-name="menu05-2">
      <LucideUserRoundX />
      <p className="font-['SUITE:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#ff6155] text-[18px] text-nowrap whitespace-pre">회원탈퇴</p>
    </div>
  );
}

function Login() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full" data-name="login/">
      <Tit4 />
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute bottom-0 left-0 right-0 top-[-1px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 376 1">
            <line id="Line 3" stroke="var(--stroke-0, #A7ADAF)" x2="376" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <Menu16 />
      <Menu17 />
    </div>
  );
}

function List() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[40px] h-[1277px] items-start left-[32px] top-[141px] w-[376px]" data-name="list">
      <User />
      <Bell />
      <AppSettings />
      <Info />
      <Login />
    </div>
  );
}

function Inner() {
  return (
    <div className="absolute bg-white h-[956px] left-0 top-0 w-[440px]" data-name="inner">
      <List />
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

function ChevronLeft() {
  return (
    <div className="absolute left-0 size-[24px] top-0" data-name="chevron-left">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="chevron-left">
          <path d="M15 18L9 12L15 6" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Icon() {
  return (
    <div className="absolute h-[24px] left-[32px] top-[12px] w-[376px]" data-name="icon">
      <ChevronLeft />
    </div>
  );
}

function BarsNavigationBar() {
  return (
    <div className="absolute bg-white h-[48px] left-0 overflow-clip top-[53px] w-[440px]" data-name="Bars/Navigation bar">
      <Icon />
      <p className="absolute font-['SUITE:Bold',sans-serif] leading-[normal] left-[calc(50%+0.5px)] not-italic text-[18px] text-black text-center text-nowrap top-[calc(50%-11px)] translate-x-[-50%] whitespace-pre">설정</p>
    </div>
  );
}

export default function Component061Settings() {
  return (
    <div className="bg-white relative size-full" data-name="06-1. settings">
      <BarsNavigationBar />
      <Inner />
      <BarsStatusBarsIPhoneLight />
    </div>
  );
}