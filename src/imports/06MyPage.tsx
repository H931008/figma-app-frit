import svgPaths from "./svg-8ubax0cint";
import imgPersonaImageJunhoPark from "figma:asset/92382b2e8aced5ac57598e8ba7acc500a047ad09.png";
import imgImage01 from "figma:asset/ee8a1b51e82c3d0140da17d92560e1e3e0eedd26.png";
import imgImage02 from "figma:asset/8d573aa365834c2ce784432f3ba779be09044d69.png";
import imgImage03 from "figma:asset/96a34c080c8c15fd880b74a53ef134b179cc1dd7.png";
import imgImage04 from "figma:asset/61929c0e5d42968ef285f2419fa6935be092130e.png";

function FlowUser() {
  return (
    <div className="content-stretch flex gap-[10px] items-center overflow-clip relative rounded-[100px] shrink-0" data-name="flow user">
      <div className="relative shrink-0 size-[112px]" data-name="persona-image-junho-park">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgPersonaImageJunhoPark} />
      </div>
    </div>
  );
}

function Reword() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[10px] items-start px-[6px] py-[4px] relative shrink-0 size-[20px]" data-name="reword-">
      <div className="absolute left-0 size-[20px] top-0">
        <div className="absolute bottom-0 left-[6.7%] right-[6.7%] top-0">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 20">
            <path d={svgPaths.p24f20700} fill="var(--fill-0, #FAD0E9)" id="Polygon 2" />
          </svg>
        </div>
      </div>
      <p className="font-['Montserrat:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[#e84393] text-[10px] text-center text-nowrap whitespace-pre">V</p>
    </div>
  );
}

function Nickname() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="nickname">
      <Reword />
      <p className="font-['SUITE:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[24px] text-black text-center text-nowrap whitespace-pre">보드게임방탈출마케터준호님</p>
    </div>
  );
}

function ChevronRight() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="chevron-right">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="chevron-right">
          <path d="M6.75 13.5L11.25 9L6.75 4.5" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function NoticeReword() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="notice-reword">
      <p className="font-['SUITE:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[14px] text-black text-nowrap whitespace-pre">등급 안내 보기</p>
      <ChevronRight />
    </div>
  );
}

function BtnText() {
  return (
    <div className="bg-white h-[32px] relative rounded-[15px] shrink-0 w-[140px]" data-name="btn/text">
      <div className="box-border content-stretch flex gap-[10px] h-[32px] items-center justify-center overflow-clip px-[27px] py-[3px] relative rounded-[inherit] w-[140px]">
        <p className="font-['SUITE:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[16px] text-black text-nowrap whitespace-pre">프로필 편집</p>
      </div>
      <div aria-hidden="true" className="absolute border border-black border-solid inset-0 pointer-events-none rounded-[15px]" />
    </div>
  );
}

function Profile() {
  return (
    <div className="absolute bg-white box-border content-stretch flex flex-col gap-[10px] items-center left-1/2 px-[141px] py-[15px] top-[101px] translate-x-[-50%] w-[440px]" data-name="profile">
      <FlowUser />
      <Nickname />
      <p className="font-['SUITE:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[15px] text-black text-nowrap whitespace-pre">playjunho@example.com</p>
      <NoticeReword />
      <BtnText />
    </div>
  );
}

function LucideCalendarCheckStroke() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="lucide/calendar-check-stroke">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="lucide/calendar-check-stroke">
          <path d={svgPaths.p99277c0} id="Vector" stroke="var(--stroke-0, #999999)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function IconCalendarCheck() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-center relative shrink-0 w-[48px]" data-name="icon/calendar-check">
      <LucideCalendarCheckStroke />
      <p className="font-['SUITE:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#999999] text-[14px] text-nowrap whitespace-pre">예약내역</p>
    </div>
  );
}

function Component() {
  return (
    <div className="box-border content-stretch flex gap-[10px] h-[94px] items-center px-[23px] py-[22px] relative shrink-0" data-name="01">
      <IconCalendarCheck />
    </div>
  );
}

function LucideReceiptTextStroke() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="lucide/receipt-text-stroke">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="lucide/receipt-text-stroke">
          <path d={svgPaths.p102b6500} id="Vector" stroke="var(--stroke-0, #999999)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function IconReceipt() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[10px] grow items-center min-h-px min-w-px relative shrink-0" data-name="icon/receipt">
      <LucideReceiptTextStroke />
      <p className="font-['SUITE:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#999999] text-[14px] text-nowrap whitespace-pre">나의 주문내역</p>
    </div>
  );
}

function Component1() {
  return (
    <div className="box-border content-stretch flex gap-[10px] items-center justify-center px-[9px] py-[22px] relative shrink-0 size-[94px]" data-name="02">
      <IconReceipt />
    </div>
  );
}

function LucideHeartFill() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="lucide/heart-fill">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="lucide/heart-fill">
          <path d={svgPaths.p3f86cd40} fill="var(--fill-0, #FF3D3D)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function IconHeart() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-center justify-center relative shrink-0 w-[51px]" data-name="icon/heart">
      <LucideHeartFill />
      <p className="font-['SUITE:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[14px] text-black text-center text-nowrap whitespace-pre">찜한 항목</p>
    </div>
  );
}

function Component2() {
  return (
    <div className="box-border content-stretch flex gap-[10px] items-center justify-center px-[21px] py-[22px] relative shrink-0 size-[94px]" data-name="03">
      <IconHeart />
    </div>
  );
}

function LucideEyeStroke() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="lucide/eye-stroke">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="lucide/eye-stroke">
          <g id="Vector">
            <path d={svgPaths.p3c563480} stroke="var(--stroke-0, #999999)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            <path d={svgPaths.p3cccb600} stroke="var(--stroke-0, #999999)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function IconEye() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[10px] grow items-center min-h-px min-w-px relative shrink-0" data-name="icon/eye">
      <LucideEyeStroke />
      <p className="font-['SUITE:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#999999] text-[14px] text-nowrap whitespace-pre">최근 본 항목</p>
    </div>
  );
}

function Component3() {
  return (
    <div className="box-border content-stretch flex gap-[10px] items-center justify-center px-[13px] py-[21px] relative shrink-0 size-[94px]" data-name="04">
      <IconEye />
    </div>
  );
}

function Btn() {
  return (
    <div className="content-stretch flex h-[94px] items-center relative shrink-0 w-full" data-name="btn">
      <Component />
      <Component1 />
      <Component2 />
      <Component3 />
    </div>
  );
}

function Menu01Shop() {
  return (
    <div className="box-border content-stretch flex gap-[10px] items-center justify-center px-[32px] py-[9px] relative shrink-0 w-[94px]" data-name="menu01-shop">
      <div aria-hidden="true" className="absolute border-[0px_0px_3px] border-black border-solid inset-0 pointer-events-none" />
      <p className="font-['SUITE:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[18px] text-black text-center text-nowrap whitespace-pre">매장</p>
    </div>
  );
}

function Menu02Game() {
  return (
    <div className="box-border content-stretch flex gap-[10px] items-center justify-center px-[32px] py-[9px] relative shrink-0 w-[94px]" data-name="menu02-game">
      <p className="font-['SUITE:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#999999] text-[18px] text-center text-nowrap whitespace-pre">게임</p>
    </div>
  );
}

function Menu03Theme() {
  return (
    <div className="box-border content-stretch flex gap-[10px] items-center justify-center px-[32px] py-[9px] relative shrink-0 w-[94px]" data-name="menu03-theme">
      <p className="font-['SUITE:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#999999] text-[18px] text-center text-nowrap whitespace-pre">테마</p>
    </div>
  );
}

function Menu04Bookcafe() {
  return (
    <div className="box-border content-stretch flex gap-[10px] items-center justify-center px-[32px] py-[9px] relative shrink-0 w-[94px]" data-name="menu04-bookcafe">
      <p className="font-['SUITE:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#999999] text-[18px] text-center text-nowrap whitespace-pre">작품</p>
    </div>
  );
}

function QuickMenuCategory() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="quick-menu-category03">
      <Menu01Shop />
      <Menu02Game />
      <Menu03Theme />
      <Menu04Bookcafe />
    </div>
  );
}

function Line() {
  return (
    <div className="absolute h-[80px] left-[126px] top-[7px] w-[188px]" data-name="line">
      <div className="absolute bottom-0 left-0 right-[-0.29%] top-0">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 189 80">
          <g id="line">
            <line id="Line 8" stroke="var(--stroke-0, #9AA0A3)" strokeWidth="0.55" x1="0.275004" x2="0.275" y1="9.81276e-09" y2="80" />
            <line id="Line 7" stroke="var(--stroke-0, #9AA0A3)" strokeWidth="0.55" x1="94.275" x2="94.275" y1="9.81276e-09" y2="80" />
            <line id="Line 6" stroke="var(--stroke-0, #9AA0A3)" strokeWidth="0.55" x1="188.275" x2="188.275" y1="9.81276e-09" y2="80" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function QuickMenu() {
  return (
    <div className="absolute bg-white box-border content-stretch flex flex-col gap-[10px] h-[144px] items-start left-0 px-[32px] py-0 top-[382px] w-[440px]" data-name="quick-menu">
      <Btn />
      <QuickMenuCategory />
      <Line />
    </div>
  );
}

function Img() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[10px] items-start left-0 overflow-clip rounded-tl-[10px] rounded-tr-[10px] top-0 w-[376px]" data-name="img">
      <div className="aspect-[376/146] relative shrink-0 w-full" data-name="image01">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 overflow-hidden">
            <img alt="" className="absolute h-[171.92%] left-[-0.11%] max-w-none top-[-35.62%] w-[100.22%]" src={imgImage01} />
          </div>
          <div className="absolute bg-[rgba(0,0,0,0.3)] inset-0" />
        </div>
      </div>
    </div>
  );
}

function LucideHeartFill1() {
  return (
    <div className="absolute bottom-[156px] right-[10px] size-[24px]" data-name="lucide/heart-fill">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="lucide/heart-fill">
          <path d={svgPaths.p3f86cd40} fill="var(--fill-0, #FF3D3D)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function BtnBack() {
  return (
    <div className="bg-white h-[44px] relative rounded-[6px] shrink-0 w-[175px]" data-name="btn/back">
      <div className="box-border content-stretch flex gap-[10px] h-[44px] items-center justify-center overflow-clip px-[60px] py-[10px] relative rounded-[inherit] w-[175px]">
        <p className="font-['SUITE:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#888888] text-[16px] text-nowrap whitespace-pre">상세보기</p>
      </div>
      <div aria-hidden="true" className="absolute border border-[#888888] border-solid inset-0 pointer-events-none rounded-[6px]" />
    </div>
  );
}

function BtnNext() {
  return (
    <div className="bg-[#888888] box-border content-stretch flex gap-[10px] h-[44px] items-center justify-center overflow-clip px-[60px] py-[10px] relative rounded-[6px] shrink-0 w-[175px]" data-name="btn/next">
      <p className="font-['SUITE:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[16px] text-nowrap text-white whitespace-pre">예약하기</p>
    </div>
  );
}

function Btn1() {
  return (
    <div className="absolute content-stretch flex gap-[8px] items-center left-1/2 top-[239px] translate-x-[-50%]" data-name="btn">
      <BtnBack />
      <BtnNext />
    </div>
  );
}

function Card() {
  return (
    <div className="absolute h-[292px] left-0 top-0 w-[376px]" data-name="card01">
      <Img />
      <div className="absolute bg-[#d9d9d9] h-[146px] left-0 rounded-bl-[10px] rounded-br-[10px] top-[146px] w-[376px]" data-name="card01-bg" />
      <LucideHeartFill1 />
      <Btn1 />
    </div>
  );
}

function Img1() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[10px] items-start left-0 overflow-clip rounded-tl-[10px] rounded-tr-[10px] top-0 w-[376px]" data-name="img">
      <div className="h-[146px] relative shrink-0 w-[376px]" data-name="image02">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <img alt="" className="absolute max-w-none object-50%-50% object-cover size-full" src={imgImage02} />
          <div className="absolute bg-[rgba(0,0,0,0.2)] inset-0" />
        </div>
      </div>
    </div>
  );
}

function LucideHeartFill2() {
  return (
    <div className="absolute bottom-[156px] right-[10px] size-[24px]" data-name="lucide/heart-fill">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="lucide/heart-fill">
          <path d={svgPaths.p3f86cd40} fill="var(--fill-0, #FF3D3D)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function BtnBack1() {
  return (
    <div className="bg-white h-[44px] relative rounded-[6px] shrink-0 w-[175px]" data-name="btn/back">
      <div className="box-border content-stretch flex gap-[10px] h-[44px] items-center justify-center overflow-clip px-[60px] py-[10px] relative rounded-[inherit] w-[175px]">
        <p className="font-['SUITE:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#888888] text-[16px] text-nowrap whitespace-pre">상세보기</p>
      </div>
      <div aria-hidden="true" className="absolute border border-[#888888] border-solid inset-0 pointer-events-none rounded-[6px]" />
    </div>
  );
}

function BtnNext1() {
  return (
    <div className="bg-[#888888] box-border content-stretch flex gap-[10px] h-[44px] items-center justify-center overflow-clip px-[60px] py-[10px] relative rounded-[6px] shrink-0 w-[175px]" data-name="btn/next">
      <p className="font-['SUITE:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[16px] text-nowrap text-white whitespace-pre">예약하기</p>
    </div>
  );
}

function Btn2() {
  return (
    <div className="absolute content-stretch flex gap-[8px] items-center left-1/2 top-[239px] translate-x-[-50%]" data-name="btn">
      <BtnBack1 />
      <BtnNext1 />
    </div>
  );
}

function Card1() {
  return (
    <div className="absolute h-[292px] left-0 top-[312px] w-[376px]" data-name="card02">
      <Img1 />
      <div className="absolute bg-[#d9d9d9] h-[146px] left-0 rounded-bl-[10px] rounded-br-[10px] top-[146px] w-[376px]" data-name="card01-bg" />
      <LucideHeartFill2 />
      <Btn2 />
    </div>
  );
}

function Img2() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[10px] items-start left-0 overflow-clip rounded-tl-[10px] rounded-tr-[10px] top-0 w-[376px]" data-name="img">
      <div className="h-[146px] relative shrink-0 w-[376px]" data-name="image03">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 overflow-hidden">
            <img alt="" className="absolute h-[257.53%] left-0 max-w-none top-[-54.11%] w-full" src={imgImage03} />
          </div>
          <div className="absolute bg-[rgba(0,0,0,0.2)] inset-0" />
        </div>
      </div>
    </div>
  );
}

function LucideHeartFill3() {
  return (
    <div className="absolute bottom-[156px] right-[10px] size-[24px]" data-name="lucide/heart-fill">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="lucide/heart-fill">
          <path d={svgPaths.p3f86cd40} fill="var(--fill-0, #FF3D3D)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function BtnBack2() {
  return (
    <div className="bg-white h-[44px] relative rounded-[6px] shrink-0 w-[175px]" data-name="btn/back">
      <div className="box-border content-stretch flex gap-[10px] h-[44px] items-center justify-center overflow-clip px-[60px] py-[10px] relative rounded-[inherit] w-[175px]">
        <p className="font-['SUITE:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#888888] text-[16px] text-nowrap whitespace-pre">상세보기</p>
      </div>
      <div aria-hidden="true" className="absolute border border-[#888888] border-solid inset-0 pointer-events-none rounded-[6px]" />
    </div>
  );
}

function BtnNext2() {
  return (
    <div className="bg-[#888888] box-border content-stretch flex gap-[10px] h-[44px] items-center justify-center overflow-clip px-[60px] py-[10px] relative rounded-[6px] shrink-0 w-[175px]" data-name="btn/next">
      <p className="font-['SUITE:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[16px] text-nowrap text-white whitespace-pre">예약하기</p>
    </div>
  );
}

function Btn3() {
  return (
    <div className="absolute content-stretch flex gap-[8px] items-center left-1/2 top-[239px] translate-x-[-50%]" data-name="btn">
      <BtnBack2 />
      <BtnNext2 />
    </div>
  );
}

function Card2() {
  return (
    <div className="absolute h-[292px] left-0 top-[624px] w-[376px]" data-name="card03">
      <Img2 />
      <div className="absolute bg-[#d9d9d9] h-[146px] left-0 rounded-bl-[10px] rounded-br-[10px] top-[146px] w-[376px]" data-name="card01-bg" />
      <LucideHeartFill3 />
      <Btn3 />
    </div>
  );
}

function Img3() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[10px] items-start left-0 overflow-clip rounded-tl-[10px] rounded-tr-[10px] top-0 w-[376px]" data-name="img">
      <div className="h-[146px] relative shrink-0 w-[376px]" data-name="image04">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 overflow-hidden">
            <img alt="" className="absolute h-[258.22%] left-[-0.13%] max-w-none top-[-30.82%] w-[100.27%]" src={imgImage04} />
          </div>
          <div className="absolute bg-[rgba(0,0,0,0.2)] inset-0" />
        </div>
      </div>
    </div>
  );
}

function LucideHeartFill4() {
  return (
    <div className="absolute bottom-[156px] right-[10px] size-[24px]" data-name="lucide/heart-fill">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="lucide/heart-fill">
          <path d={svgPaths.p3f86cd40} fill="var(--fill-0, #FF3D3D)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function BtnBack3() {
  return (
    <div className="bg-white h-[44px] relative rounded-[6px] shrink-0 w-[175px]" data-name="btn/back">
      <div className="box-border content-stretch flex gap-[10px] h-[44px] items-center justify-center overflow-clip px-[60px] py-[10px] relative rounded-[inherit] w-[175px]">
        <p className="font-['SUITE:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#888888] text-[16px] text-nowrap whitespace-pre">상세보기</p>
      </div>
      <div aria-hidden="true" className="absolute border border-[#888888] border-solid inset-0 pointer-events-none rounded-[6px]" />
    </div>
  );
}

function BtnNext3() {
  return (
    <div className="bg-[#888888] box-border content-stretch flex gap-[10px] h-[44px] items-center justify-center overflow-clip px-[60px] py-[10px] relative rounded-[6px] shrink-0 w-[175px]" data-name="btn/next">
      <p className="font-['SUITE:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[16px] text-nowrap text-white whitespace-pre">예약하기</p>
    </div>
  );
}

function Btn4() {
  return (
    <div className="absolute content-stretch flex gap-[8px] items-center left-1/2 top-[239px] translate-x-[-50%]" data-name="btn">
      <BtnBack3 />
      <BtnNext3 />
    </div>
  );
}

function Card3() {
  return (
    <div className="absolute h-[292px] left-0 top-[936px] w-[376px]" data-name="card04">
      <Img3 />
      <div className="absolute bg-[#d9d9d9] h-[146px] left-0 rounded-bl-[10px] rounded-br-[10px] top-[146px] w-[376px]" data-name="card01-bg" />
      <LucideHeartFill4 />
      <Btn4 />
    </div>
  );
}

function Menu01Shop1() {
  return (
    <div className="absolute h-[1346px] left-0 top-0 w-[376px]" data-name="menu01-shop">
      <Card />
      <Card1 />
      <Card2 />
      <Card3 />
    </div>
  );
}

function QuickMenuCategory03Contents() {
  return (
    <div className="absolute h-[1346px] left-[32px] top-[546px] w-[376px]" data-name="quick-menu-category03-contents">
      <Menu01Shop1 />
    </div>
  );
}

function Inner() {
  return (
    <div className="absolute bg-white h-[956px] left-0 top-0 w-[440px]" data-name="inner">
      <Profile />
      <QuickMenu />
      <QuickMenuCategory03Contents />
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

function IcSettings() {
  return (
    <div className="absolute left-[352px] size-[24px] top-0" data-name="ic/settings">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g clipPath="url(#clip0_5_2959)" id="ic/settings">
          <path d={svgPaths.p3cccb600} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p3737f500} id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
        <defs>
          <clipPath id="clip0_5_2959">
            <rect fill="white" height="24" width="24" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Icon() {
  return (
    <div className="absolute h-[24px] left-[32px] top-[12px] w-[376px]" data-name="icon">
      <IcSettings />
    </div>
  );
}

function BarsNavigationBar() {
  return (
    <div className="absolute bg-white h-[48px] left-0 overflow-clip top-[53px] w-[440px]" data-name="Bars/Navigation bar">
      <Icon />
      <p className="absolute font-['SUITE:Bold',sans-serif] leading-[normal] left-1/2 not-italic text-[18px] text-black text-center text-nowrap top-[calc(50%-11px)] translate-x-[-50%] whitespace-pre">마이페이지</p>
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
          <path d={svgPaths.pea1e2e0} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function User() {
  return (
    <div className="content-stretch flex flex-col gap-[5px] items-center relative shrink-0 w-[24px]" data-name="user">
      <LucideUserRound />
      <p className="font-['SUITE:Bold',sans-serif] leading-[normal] min-w-full not-italic relative shrink-0 text-[12px] text-black text-center w-[min-content]">마이</p>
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

export default function Component06MyPage() {
  return (
    <div className="bg-white relative size-full" data-name="06. my-page">
      <BarsNavigationBar />
      <BarsTabBarIPhoneLight />
      <BarsHomeIndicatorsIPhoneLightPortrait />
      <Inner />
      <BarsStatusBarsIPhoneLight />
    </div>
  );
}