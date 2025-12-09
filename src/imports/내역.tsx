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

function Component5() {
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
      <Component5 />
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

function Component6() {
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

function Component9() {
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

function Component10() {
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

function Component11() {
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
      <Component6 />
      <Component7 />
      <Component8 />
      <Component9 />
      <Component10 />
      <Component11 />
    </div>
  );
}

export default function Component() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative size-full" data-name="내역">
      <MenuDropdown />
      <PointList />
    </div>
  );
}