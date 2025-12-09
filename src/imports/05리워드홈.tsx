import svgPaths from "./svg-igblxvv6t9";

function LucideHandCoins() {
  return (
    <div className="absolute right-0 size-[24px] top-0" data-name="lucide/hand-coins">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="lucide/hand-coins">
          <path d={svgPaths.p3ad90df0} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Icon() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="icon">
      <LucideHandCoins />
    </div>
  );
}

function BarsNavigationBar() {
  return (
    <div className="absolute bg-white box-border content-stretch flex flex-col gap-[10px] items-start left-0 overflow-clip px-[32px] py-[12px] top-[53px] w-[440px]" data-name="Bars/Navigation bar">
      <Icon />
      <p className="absolute font-['SUITE:Bold',sans-serif] h-[22px] leading-[normal] left-[calc(50%-23px)] not-italic text-[18px] text-black top-[calc(50%-11px)] w-[47px]">리워드</p>
    </div>
  );
}

function LucideCircleQuestionMark() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="lucide/circle-question-mark">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="lucide/circle-question-mark">
          <path d={svgPaths.p39ee6532} fill="var(--fill-0, black)" id="Vector" />
          <path d={svgPaths.pf53ff00} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function TxtPoint() {
  return (
    <div className="content-stretch flex gap-[5px] items-end relative shrink-0" data-name="txt/point">
      <p className="font-['SUITE:Heavy',sans-serif] leading-[normal] not-italic relative shrink-0 text-[0px] text-[48px] text-black text-center text-nowrap whitespace-pre">
        23,400<span className="font-['SUITE:Regular',sans-serif]"> </span>
        <span className="font-['SUITE:Light',sans-serif]">P</span>
      </p>
      <LucideCircleQuestionMark />
    </div>
  );
}

function ChevronRight() {
  return (
    <div className="absolute left-[148px] size-[18px] top-0" data-name="chevron-right">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="chevron-right">
          <path d="M6.75 13.5L11.25 9L6.75 4.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Reword() {
  return (
    <div className="h-[18px] relative shrink-0 w-[166px]" data-name="reword-">
      <p className="absolute font-['SUITE:Regular',sans-serif] leading-[normal] left-0 not-italic text-[14px] text-black text-nowrap top-[0.5px] whitespace-pre">등급 기준·혜택 자세히 보기</p>
      <ChevronRight />
    </div>
  );
}

function Text() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[10px] items-center left-[calc(50%+0.5px)] top-[171px] translate-x-[-50%] w-[315px]" data-name="text">
      <p className="font-['SUITE:Medium',sans-serif] leading-[normal] min-w-full not-italic relative shrink-0 text-[18px] text-black text-center w-[min-content]">
        <span className="font-['SUITE:Bold',sans-serif]">보드게임방탈출마케터준호님</span>의 보유 포인트
      </p>
      <TxtPoint />
      <p className="font-['SUITE:Medium',sans-serif] leading-[normal] min-w-full not-italic relative shrink-0 text-[14px] text-black w-[min-content]">
        <span className="font-['SUITE:Bold',sans-serif]">[V] VIP등급</span>
        <span>{` · VIP 유지 시 다음 분기 `}</span>
        <span className="font-['SUITE:Bold',sans-serif]">3,000P 자동 지급</span>
      </p>
      <p className="font-['SUITE:Bold',sans-serif] leading-[normal] min-w-full not-italic relative shrink-0 text-[14px] text-black text-center w-[min-content]">
        PREMIUM<span className="font-['SUITE:Regular',sans-serif]">{`까지 `}</span>게시물 70개·친구 80명<span className="font-['SUITE:Regular',sans-serif]">{` 남았어요!`}</span>
      </p>
      <Reword />
    </div>
  );
}

function ChevronRight1() {
  return (
    <div className="relative shrink-0 size-[10px]" data-name="chevron-right">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
        <g id="chevron-right">
          <path d="M3.75 7.5L6.25 5L3.75 2.5" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function BtnArrowRight() {
  return (
    <div className="bg-black box-border content-stretch flex gap-[10px] items-center p-px relative rounded-[6px] shrink-0 size-[12px]" data-name="btn/arrow-right">
      <ChevronRight1 />
    </div>
  );
}

function Text1() {
  return (
    <div className="content-stretch flex gap-[3px] items-center relative shrink-0" data-name="text">
      <p className="font-['SUITE:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[16px] text-black text-center text-nowrap whitespace-pre">소멸예정</p>
      <BtnArrowRight />
    </div>
  );
}

function Badge() {
  return (
    <div className="h-[20px] relative rounded-[4px] shrink-0 w-full" data-name="badge">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex gap-[10px] h-[20px] items-center justify-center px-[13px] py-[3px] relative w-full">
          <p className="font-['SUITE:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12px] text-black text-nowrap whitespace-pre">곧 소멸 예정</p>
        </div>
      </div>
    </div>
  );
}

function Component10() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-center relative shrink-0 w-[84px]" data-name="01">
      <Text1 />
      <p className="font-['SUITE:Light',sans-serif] leading-[normal] min-w-full not-italic relative shrink-0 text-[26px] text-black w-[min-content]">1,200P</p>
      <Badge />
    </div>
  );
}

function ChevronRight2() {
  return (
    <div className="relative shrink-0 size-[10px]" data-name="chevron-right">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
        <g id="chevron-right">
          <path d="M3.75 7.5L6.25 5L3.75 2.5" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function BtnArrowRight1() {
  return (
    <div className="bg-black box-border content-stretch flex gap-[10px] items-center p-px relative rounded-[6px] shrink-0 size-[12px]" data-name="btn/arrow-right">
      <ChevronRight2 />
    </div>
  );
}

function Text2() {
  return (
    <div className="content-stretch flex gap-[3px] h-[20px] items-center relative shrink-0 w-full" data-name="text">
      <p className="font-['SUITE:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[16px] text-black text-center text-nowrap whitespace-pre">다음 분기 리워드</p>
      <BtnArrowRight1 />
    </div>
  );
}

function Badge1() {
  return (
    <div className="box-border content-stretch flex gap-[10px] h-[20px] items-center justify-center px-[8px] py-[2px] relative rounded-[4px] shrink-0 w-[90px]" data-name="badge">
      <p className="font-['SUITE:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12px] text-black text-nowrap whitespace-pre">현재 등급 유지 시</p>
    </div>
  );
}

function Component11() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-center relative shrink-0 w-[118px]" data-name="02">
      <Text2 />
      <p className="font-['SUITE:Light',sans-serif] leading-[normal] min-w-full not-italic relative shrink-0 text-[26px] text-black text-center w-[min-content]">3,000P</p>
      <Badge1 />
    </div>
  );
}

function ChevronRight3() {
  return (
    <div className="absolute left-px size-[10px] top-px" data-name="chevron-right">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
        <g id="chevron-right">
          <path d="M3.75 7.5L6.25 5L3.75 2.5" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function BtnArrowRight2() {
  return (
    <div className="bg-black relative rounded-[6px] shrink-0 size-[12px]" data-name="btn/arrow-right">
      <ChevronRight3 />
    </div>
  );
}

function Text3() {
  return (
    <div className="content-stretch flex gap-[3px] h-[20px] items-center relative shrink-0 w-full" data-name="text">
      <p className="font-['SUITE:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[16px] text-black text-center text-nowrap whitespace-pre">보유 쿠폰</p>
      <BtnArrowRight2 />
    </div>
  );
}

function Badge2() {
  return (
    <div className="h-[20px] relative rounded-[4px] shrink-0 w-full" data-name="badge">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex gap-[10px] h-[20px] items-center justify-center px-[13px] py-[2px] relative w-full">
          <p className="font-['SUITE:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12px] text-black text-nowrap whitespace-pre">사용가능한 쿠폰</p>
        </div>
      </div>
    </div>
  );
}

function Component12() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-[78px]" data-name="03">
      <Text3 />
      <p className="font-['SUITE:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[26px] text-black text-center w-full">3장</p>
      <Badge2 />
    </div>
  );
}

function Sec() {
  return (
    <div className="absolute content-stretch flex gap-[24px] h-[92px] items-center left-[32px] top-[375px] w-[376px]" data-name="sec">
      <Component10 />
      <div className="flex h-[92px] items-center justify-center relative shrink-0 w-0" style={{ "--transform-inner-width": "92", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="h-0 relative w-[92px]">
            <div className="absolute bottom-0 left-0 right-0 top-[-1px]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 92 1">
                <line id="Line 8" stroke="var(--stroke-0, #9AA0A3)" x2="92" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Component11 />
      <div className="flex h-[92px] items-center justify-center relative shrink-0 w-0" style={{ "--transform-inner-width": "92", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="h-0 relative w-[92px]">
            <div className="absolute bottom-0 left-0 right-0 top-[-1px]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 92 1">
                <line id="Line 9" stroke="var(--stroke-0, #9AA0A3)" x2="92" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Component12 />
    </div>
  );
}

function Menu() {
  return (
    <div className="box-border content-stretch flex gap-[10px] h-[40px] items-center justify-center px-[28px] py-[4px] relative shrink-0 w-[188px]" data-name="menu01">
      <div aria-hidden="true" className="absolute border-[0px_0px_3px] border-black border-solid inset-0 pointer-events-none" />
      <p className="font-['SUITE:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[18px] text-black text-center text-nowrap whitespace-pre">내역</p>
    </div>
  );
}

function Menu1() {
  return (
    <div className="box-border content-stretch flex gap-[10px] h-[40px] items-center justify-center px-[28px] py-[4px] relative shrink-0 w-[188px]" data-name="menu02">
      <p className="font-['SUITE:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#999999] text-[18px] text-center text-nowrap whitespace-pre">교환</p>
    </div>
  );
}

function Category() {
  return (
    <div className="absolute content-stretch flex h-[40px] items-center left-[32px] top-[101px] w-[376px]" data-name="category">
      <Menu />
      <Menu1 />
    </div>
  );
}

function Component1() {
  return (
    <div className="bg-white relative rounded-[36px] shrink-0" data-name="1주일">
      <div className="box-border content-stretch flex gap-[10px] items-center justify-center overflow-clip px-[13px] py-[8px] relative rounded-[inherit]">
        <p className="font-['SUITE:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#5c5c5c] text-[16px] text-center text-nowrap whitespace-pre">1주일</p>
      </div>
      <div aria-hidden="true" className="absolute border border-[#a0a0a0] border-solid inset-0 pointer-events-none rounded-[36px]" />
    </div>
  );
}

function Component2() {
  return (
    <div className="bg-black box-border content-stretch flex gap-[10px] items-center justify-center overflow-clip px-[13px] py-[8px] relative rounded-[36px] shrink-0" data-name="1개월">
      <p className="font-['SUITE:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[16px] text-center text-nowrap text-white whitespace-pre">1개월</p>
    </div>
  );
}

function Component3() {
  return (
    <div className="bg-white relative rounded-[36px] shrink-0" data-name="3개월">
      <div className="box-border content-stretch flex gap-[10px] items-center justify-center overflow-clip px-[11px] py-[8px] relative rounded-[inherit]">
        <p className="font-['SUITE:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#5c5c5c] text-[16px] text-center text-nowrap whitespace-pre">3개월</p>
      </div>
      <div aria-hidden="true" className="absolute border border-[#a0a0a0] border-solid inset-0 pointer-events-none rounded-[36px]" />
    </div>
  );
}

function Component6() {
  return (
    <div className="bg-white relative rounded-[36px] shrink-0" data-name="6개월">
      <div className="box-border content-stretch flex gap-[10px] items-center justify-center overflow-clip px-[11px] py-[8px] relative rounded-[inherit]">
        <p className="font-['SUITE:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#5c5c5c] text-[16px] text-center text-nowrap whitespace-pre">6개월</p>
      </div>
      <div aria-hidden="true" className="absolute border border-[#a0a0a0] border-solid inset-0 pointer-events-none rounded-[36px]" />
    </div>
  );
}

function Component4() {
  return (
    <div className="bg-white relative rounded-[36px] shrink-0" data-name="1년">
      <div className="box-border content-stretch flex gap-[10px] items-center justify-center overflow-clip px-[13px] py-[8px] relative rounded-[inherit]">
        <p className="font-['SUITE:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#5c5c5c] text-[16px] text-center text-nowrap whitespace-pre">1년</p>
      </div>
      <div aria-hidden="true" className="absolute border border-[#a0a0a0] border-solid inset-0 pointer-events-none rounded-[36px]" />
    </div>
  );
}

function Btn() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="btn/">
      <Component1 />
      <Component2 />
      <Component3 />
      <Component6 />
      <Component4 />
    </div>
  );
}

function ChevronDown() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="chevron-down">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="chevron-down">
          <path d="M6 9L12 15L18 9" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Btn1() {
  return (
    <div className="absolute content-stretch flex items-center justify-between left-[309px] top-0 w-[52px]" data-name="btn">
      <p className="font-['SUITE:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[16px] text-black text-center text-nowrap whitespace-pre">전체</p>
      <ChevronDown />
    </div>
  );
}

function Line() {
  return (
    <div className="absolute h-0 left-0 top-[34px] w-[376px]" data-name="line">
      <div className="absolute bottom-0 left-0 right-0 top-[-2px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 376 2">
          <g id="line">
            <line id="Line 53" stroke="var(--stroke-0, #DBDBDB)" x1="4.35951e-08" x2="376" y1="1.5" y2="1.49997" />
            <line id="Line 54" stroke="var(--stroke-0, black)" strokeWidth="2" x1="294" x2="376" y1="1" y2="1.00001" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Frame6() {
  return (
    <div className="h-[34px] relative shrink-0 w-[376px]">
      <Btn1 />
      <Line />
    </div>
  );
}

function MenuDropdown() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-name="menu/dropdown">
      <Btn />
      <p className="font-['SUITE:Regular',sans-serif] leading-[normal] min-w-full not-italic relative shrink-0 text-[#5c5c5c] text-[14px] w-[min-content]">2025.11.01 ~ 2025.11.30</p>
      <Frame6 />
    </div>
  );
}

function Frame() {
  return (
    <div className="content-start flex flex-wrap gap-[90px] h-[53px] items-start leading-[normal] not-italic relative shrink-0 text-nowrap w-full whitespace-pre">
      <p className="font-['SUITE:Medium',sans-serif] relative shrink-0 text-[#060606] text-[18px]">보드게임카페 레드버튼 강남점</p>
      <p className="font-['SUITE:Regular',sans-serif] relative shrink-0 text-[#050505] text-[18px]">
        <span className="font-['SUITE:Heavy',sans-serif] not-italic">+1,200</span>P
      </p>
      <p className="font-['SUITE:Regular',sans-serif] relative shrink-0 text-[#6b6b6b] text-[16px]">정기 보드게임 정모 예약 이용 적립 · 2025.03.31 19:20</p>
      <p className="absolute font-['SUITE:Medium',sans-serif] left-[321px] text-[#1e1e1e] text-[16px] top-[73px]">적립완료</p>
    </div>
  );
}

function Component5() {
  return (
    <div className="content-stretch flex flex-col gap-[60px] items-start relative shrink-0 w-full" data-name="01">
      <Frame />
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute bottom-0 left-0 right-0 top-[-1px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 376 1">
            <line id="Line 55" stroke="var(--stroke-0, #DBDBDB)" x2="376" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-start flex flex-wrap gap-[111px] items-start leading-[normal] not-italic relative shrink-0 text-nowrap w-[376px] whitespace-pre">
      <p className="font-['SUITE:Medium',sans-serif] relative shrink-0 text-[#060606] text-[18px]">엑스이스케이프 홍대놀이터점</p>
      <p className="font-['SUITE:Regular',sans-serif] relative shrink-0 text-[#050505] text-[18px]">
        <span className="font-['SUITE:Heavy',sans-serif] not-italic">+980</span>P
      </p>
      <p className="font-['SUITE:Regular',sans-serif] relative shrink-0 text-[#6b6b6b] text-[16px]">신작 테마 클리어 + 후기 작성 적립 · 2025.03.29 16:05</p>
      <p className="absolute font-['SUITE:Medium',sans-serif] left-[321px] text-[#1e1e1e] text-[16px] top-[73px]">적립완료</p>
    </div>
  );
}

function Component7() {
  return (
    <div className="content-stretch flex flex-col gap-[60px] items-start relative shrink-0 w-full" data-name="02">
      <Frame1 />
      <div className="h-0 relative shrink-0 w-[376px]">
        <div className="absolute bottom-0 left-0 right-0 top-[-1px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 376 1">
            <line id="Line 55" stroke="var(--stroke-0, #DBDBDB)" x2="376" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-start flex flex-wrap gap-[105px] items-start leading-[normal] not-italic relative shrink-0 text-nowrap w-[376px] whitespace-pre">
      <p className="font-['SUITE:Medium',sans-serif] relative shrink-0 text-[#060606] text-[18px]">키랩 보드게임카페 건대본점</p>
      <p className="font-['SUITE:Regular',sans-serif] relative shrink-0 text-[#050505] text-[18px]">
        <span className="font-['SUITE:Heavy',sans-serif] not-italic">-1,000</span>P
      </p>
      <p className="font-['SUITE:Regular',sans-serif] relative shrink-0 text-[#6b6b6b] text-[16px]">포인트 사용 - 30분 시간 연장 · 2025.03.24 20:40</p>
      <p className="absolute font-['SUITE:Medium',sans-serif] left-[321px] text-[#1e1e1e] text-[16px] top-[73px]">사용완료</p>
    </div>
  );
}

function Component8() {
  return (
    <div className="content-stretch flex flex-col gap-[60px] items-start relative shrink-0 w-full" data-name="03">
      <Frame2 />
      <div className="h-0 relative shrink-0 w-[376px]">
        <div className="absolute bottom-0 left-0 right-0 top-[-1px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 376 1">
            <line id="Line 55" stroke="var(--stroke-0, #DBDBDB)" x2="376" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-end flex flex-wrap gap-[55px] items-end leading-[normal] not-italic relative shrink-0 w-[376px]">
      <p className="font-['SUITE:Regular',sans-serif] relative shrink-0 text-[#050505] text-[18px] text-right w-[376px]">
        <span className="font-['SUITE:Heavy',sans-serif] not-italic">+1,100</span>P
      </p>
      <p className="font-['SUITE:Regular',sans-serif] relative shrink-0 text-[#6b6b6b] text-[16px] text-nowrap whitespace-pre">단체 예약 이용 적립 · 2025.03.19 14:20</p>
      <p className="font-['SUITE:Medium',sans-serif] relative shrink-0 text-[#1e1e1e] text-[16px] text-nowrap whitespace-pre">적립완료</p>
      <p className="absolute font-['SUITE:Medium',sans-serif] left-0 text-[#060606] text-[18px] text-nowrap top-0 whitespace-pre">이스케이프탑 부산점</p>
    </div>
  );
}

function Component13() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full" data-name="04">
      <Frame4 />
      <div className="h-0 relative shrink-0 w-[376px]">
        <div className="absolute bottom-0 left-0 right-0 top-[-1px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 376 1">
            <line id="Line 55" stroke="var(--stroke-0, #DBDBDB)" x2="376" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-end flex flex-wrap gap-[41px] h-[52px] items-end leading-[normal] not-italic relative shrink-0 w-[376px]">
      <p className="font-['SUITE:Regular',sans-serif] relative shrink-0 text-[#050505] text-[18px] text-right w-[376px]">
        <span className="font-['SUITE:Heavy',sans-serif] not-italic">+650</span>P
      </p>
      <p className="font-['SUITE:Regular',sans-serif] relative shrink-0 text-[#6b6b6b] text-[16px] text-nowrap whitespace-pre">친구 초대 첫 방문 적립 · 2025.03.12 19:10</p>
      <p className="font-['SUITE:Medium',sans-serif] relative shrink-0 text-[#1e1e1e] text-[16px] text-nowrap whitespace-pre">적립완료</p>
      <p className="absolute font-['SUITE:Medium',sans-serif] left-0 text-[#060606] text-[18px] text-nowrap top-0 whitespace-pre">더홀릭보드게임카페 동성로점</p>
    </div>
  );
}

function Component14() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full" data-name="05">
      <Frame5 />
      <div className="h-0 relative shrink-0 w-[376px]">
        <div className="absolute bottom-0 left-0 right-0 top-[-1px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 376 1">
            <line id="Line 55" stroke="var(--stroke-0, #DBDBDB)" x2="376" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="absolute h-[53px] leading-[normal] left-0 not-italic text-nowrap top-0 w-[376px] whitespace-pre">
      <p className="absolute font-['SUITE:Medium',sans-serif] left-0 text-[#060606] text-[18px] top-0">홈즈앤루팡 보드게임카페 영통점</p>
      <p className="absolute font-['SUITE:Regular',sans-serif] left-[315px] text-[#050505] text-[18px] top-0">
        <span className="font-['SUITE:Heavy',sans-serif] not-italic">-500</span>P
      </p>
      <p className="absolute font-['SUITE:Regular',sans-serif] left-0 text-[#6b6b6b] text-[16px] top-[33px]">포인트 사용 - 간식/음료 결제 · 2025.03.05 18:20</p>
      <p className="absolute font-['SUITE:Medium',sans-serif] left-[321px] text-[#1e1e1e] text-[16px] top-[73px]">사용완료</p>
    </div>
  );
}

function Component15() {
  return (
    <div className="h-[53px] relative shrink-0 w-full" data-name="06">
      <div className="size-full">
        <div className="box-border content-stretch flex gap-[10px] h-[53px] items-start p-[10px] relative w-full">
          <Frame3 />
        </div>
      </div>
    </div>
  );
}

function PointList() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] h-[792px] items-start relative shrink-0 w-full" data-name="point-list">
      <Component5 />
      <Component7 />
      <Component8 />
      <Component13 />
      <Component14 />
      <Component15 />
    </div>
  );
}

function Component() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[10px] h-[813px] items-start left-[32px] top-[497px] w-[376px]" data-name="내역">
      <MenuDropdown />
      <PointList />
    </div>
  );
}

function Inner() {
  return (
    <div className="absolute h-[956px] left-0 overflow-x-clip overflow-y-auto top-0 w-[440px]" data-name="inner">
      <BarsNavigationBar />
      <Text />
      <Sec />
      <Category />
      <Component />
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
          <path d={svgPaths.p9403300} id="Vector" stroke="var(--stroke-0, #999999)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p19880fc0} id="Vector_2" stroke="var(--stroke-0, #999999)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function MapSearch() {
  return (
    <div className="content-stretch flex flex-col gap-[5px] items-center relative shrink-0 w-[24px]" data-name="map-search">
      <LucideMapSearch />
      <p className="font-['SUITE:Bold',sans-serif] leading-[normal] min-w-full not-italic relative shrink-0 text-[#999999] text-[12px] text-center w-[min-content]">탐색</p>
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
          <path d={svgPaths.p2d684680} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Gift() {
  return (
    <div className="content-stretch flex flex-col gap-[5px] items-center relative shrink-0 w-[31px]" data-name="gift">
      <LucideGift />
      <p className="font-['SUITE:Bold',sans-serif] leading-[normal] min-w-full not-italic relative shrink-0 text-[12px] text-black text-center w-[min-content]">리워드</p>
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

export default function Component9() {
  return (
    <div className="bg-white relative size-full" data-name="05. 리워드 홈">
      <BarsTabBarIPhoneLight />
      <BarsHomeIndicatorsIPhoneLightPortrait />
      <Inner />
      <BarsStatusBarsIPhoneLight />
    </div>
  );
}