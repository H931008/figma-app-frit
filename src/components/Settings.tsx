import { useState } from 'react';
import { StatusBar } from './StatusBar';
import { HomeIndicator } from './HomeIndicator';
import { ChevronLeft } from 'lucide-react';
import svgPaths from '../imports/svg-tvaa338o7h';

interface SettingsProps {
  onBack?: () => void;
  darkMode?: boolean;
  onDarkModeChange?: (enabled: boolean) => void;
}

function NavigationBar({ onBack }: { onBack?: () => void }) {
  return (
    <div className="absolute bg-background h-[48px] left-0 overflow-clip top-[53px] w-[440px] border-0" data-name="Bars/Navigation bar">
      <button
        onClick={onBack}
        className="absolute left-[32px] top-[12px] size-[24px] text-foreground hover:text-primary transition-colors"
      >
        <ChevronLeft className="w-full h-full" strokeWidth={2} />
      </button>
      <p className="absolute font-['SUITE'] font-bold leading-[normal] left-[calc(50%+0.5px)] not-italic text-[18px] text-foreground text-center text-nowrap top-[calc(50%-11px)] translate-x-[-50%] whitespace-pre">
        설정
      </p>
    </div>
  );
}

function SectionDivider() {
  return (
    <div className="h-0 relative shrink-0 w-full">
      <div className="absolute bottom-0 left-0 right-0 top-[-1px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 376 1">
          <line stroke="#A7ADAF" x2="376" y1="0.5" y2="0.5" />
        </svg>
      </div>
    </div>
  );
}

function SectionTitle({ title }: { title: string }) {
  return (
    <div className="content-stretch flex gap-[5px] items-end relative shrink-0">
      <p className="font-['SUITE'] font-bold text-[20px] text-foreground">{title}</p>
    </div>
  );
}

function MenuItem({ icon, label, onClick }: { icon: React.ReactNode; label: string; onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className="content-stretch flex items-center gap-[5px] hover:opacity-70 transition-opacity text-left"
    >
      <div className="size-[24px] text-foreground">{icon}</div>
      <p className="font-['SUITE'] font-medium text-[18px] text-foreground">{label}</p>
    </button>
  );
}

function MenuItemWithValue({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="content-stretch flex items-center justify-between w-full">
      <div className="content-stretch flex items-center gap-[5px]">
        <div className="size-[24px] text-foreground">{icon}</div>
        <p className="font-['SUITE'] font-medium text-[18px] text-foreground">{label}</p>
      </div>
      <p className="font-['SUITE'] font-medium text-[14px] text-foreground">{value}</p>
    </div>
  );
}

function Toggle({ enabled, onChange }: { enabled: boolean; onChange?: (enabled: boolean) => void }) {
  return (
    <button
      onClick={() => onChange?.(!enabled)}
      className={`h-[37px] relative rounded-[20px] w-[61px] transition-colors ${
        enabled ? 'bg-foreground' : 'bg-border'
      }`}
    >
      <div
        className={`absolute bg-background rounded-[20px] size-[33px] top-1/2 -translate-y-1/2 transition-all ${
          enabled ? 'left-[26px]' : 'left-[2px]'
        }`}
      />
    </button>
  );
}

function MenuItemWithToggle({
  icon,
  label,
  enabled,
  onChange,
}: {
  icon: React.ReactNode;
  label: string;
  enabled: boolean;
  onChange?: (enabled: boolean) => void;
}) {
  return (
    <div className="content-stretch flex items-center justify-between w-full">
      <div className="content-stretch flex items-center gap-[5px]">
        <div className="size-[24px] text-foreground">{icon}</div>
        <p className="font-['SUITE'] font-medium text-[18px] text-foreground">{label}</p>
      </div>
      <Toggle enabled={enabled} onChange={onChange} />
    </div>
  );
}

export function Settings({ onBack, darkMode = false, onDarkModeChange }: SettingsProps) {
  const [reservationNotif, setReservationNotif] = useState(true);
  const [couponNotif, setCouponNotif] = useState(true);
  const [eventNotif, setEventNotif] = useState(true);
  const [reviewNotif, setReviewNotif] = useState(true);

  return (
    <div className="bg-background relative w-[440px] h-[956px] mx-auto transition-colors duration-300 overflow-hidden">
      <StatusBar />
      <NavigationBar onBack={onBack} />

      {/* Scrollable Content - bottom 값 조정 및 패딩 증가 */}
      <div className="absolute left-[32px] top-[141px] bottom-[50px] w-[376px] overflow-y-auto overflow-x-hidden">
        <div className="content-stretch flex flex-col gap-[40px] items-start w-full pb-[80px]">
          {/* 계정 설정 */}
          <div className="content-stretch flex flex-col gap-[20px] items-start w-full">
            <SectionTitle title="계정 설정" />
            <SectionDivider />
            <MenuItem
              icon={
                <svg className="block size-full" fill="none" viewBox="0 0 24 24">
                  <path
                    d={svgPaths.pcc3b600}
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
              }
              label="계정정보 보기"
            />
            <MenuItem
              icon={
                <svg className="block size-full" fill="none" viewBox="0 0 24 24">
                  <path
                    d={svgPaths.p234f7800}
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
              }
              label="결제수단 관리"
            />
            <MenuItem
              icon={
                <svg className="block size-full" fill="none" viewBox="0 0 24 24">
                  <path
                    d={svgPaths.p18bfd980}
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
              }
              label="비밀번호 변경"
            />
            <MenuItem
              icon={
                <svg className="block size-full" fill="none" viewBox="0 0 24 24">
                  <path
                    d={svgPaths.p1a8c9780}
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
              }
              label="로그인 기기 관리"
            />
          </div>

          {/* 내 알림 */}
          <div className="content-stretch flex flex-col gap-[20px] items-start w-full">
            <SectionTitle title="내 알림" />
            <SectionDivider />
            <MenuItemWithToggle
              icon={
                <svg className="block size-full" fill="none" viewBox="0 0 24 24">
                  <path
                    d={svgPaths.p2ceb7080}
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
              }
              label="예약 알림"
              enabled={reservationNotif}
              onChange={setReservationNotif}
            />
            <MenuItemWithToggle
              icon={
                <svg className="block size-full" fill="none" viewBox="0 0 24 24">
                  <path
                    d={svgPaths.p116a3d80}
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
              }
              label="쿠폰·포인트 알림"
              enabled={couponNotif}
              onChange={setCouponNotif}
            />
            <MenuItemWithToggle
              icon={
                <div className="relative size-[24px]">
                  <div className="absolute inset-[8.33%_8.29%_8.33%_8.33%]">
                    <div className="absolute inset-[-5%]">
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 23 22">
                        <path
                          d={svgPaths.pe73dd80}
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              }
              label="이벤트 알림"
              enabled={eventNotif}
              onChange={setEventNotif}
            />
            <MenuItemWithToggle
              icon={
                <svg className="block size-full" fill="none" viewBox="0 0 24 24">
                  <path
                    d={svgPaths.p1a1dc120}
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
              }
              label="리뷰·댓글 알림"
              enabled={reviewNotif}
              onChange={setReviewNotif}
            />
          </div>

          {/* 앱 환경 */}
          <div className="content-stretch flex flex-col gap-[20px] items-start w-full">
            <SectionTitle title="앱 환경" />
            <SectionDivider />
            <MenuItemWithValue
              icon={
                <svg className="block size-full" fill="none" viewBox="0 0 24 24">
                  <path
                    d={svgPaths.pd4a600}
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
              }
              label="언어설정"
              value="한국어"
            />
            <button
              onClick={onDarkModeChange ? () => onDarkModeChange(!darkMode) : undefined}
              className="content-stretch flex items-center justify-between w-full hover:opacity-70 transition-opacity"
            >
              <div className="content-stretch flex items-center gap-[5px]">
                <div className="size-[24px] text-foreground">
                  <svg className="block size-full" fill="none" viewBox="0 0 24 24">
                    <path
                      d={svgPaths.p2dbf8b00}
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    />
                  </svg>
                </div>
                <p className="font-['SUITE'] font-medium text-[18px] text-foreground">테마설정</p>
              </div>
              <p className="font-['SUITE'] font-medium text-[14px] text-foreground">{darkMode ? '다크 모드' : '라이트 모드'}</p>
            </button>
            <MenuItemWithValue
              icon={
                <svg className="block size-full" fill="none" viewBox="0 0 24 24">
                  <path
                    d={svgPaths.p3f3d8e00}
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
              }
              label="권한설정"
              value="알림/위치 설정 관리 (OS 이동)"
            />
          </div>

          {/* 앱 정보 */}
          <div className="content-stretch flex flex-col gap-[20px] items-start w-full">
            <SectionTitle title="앱 정보" />
            <SectionDivider />
            <MenuItem
              icon={
                <svg className="block size-full" fill="none" viewBox="0 0 24 24">
                  <path
                    d={svgPaths.p3993f700}
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
              }
              label="공지사항"
            />
            <MenuItem
              icon={
                <svg className="block size-full" fill="none" viewBox="0 0 24 24">
                  <path
                    d={svgPaths.p14239140}
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
              }
              label="서비스 이용약관"
            />
            <MenuItem
              icon={
                <svg className="block size-full" fill="none" viewBox="0 0 24 24">
                  <path
                    d={svgPaths.p2cda3900}
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
              }
              label="개인정보 처리방침"
            />
            <MenuItem
              icon={
                <svg className="block size-full" fill="none" viewBox="0 0 24 24">
                  <path
                    d={svgPaths.p2bd84100}
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
              }
              label="취소·환불 규정"
            />
            <MenuItemWithValue
              icon={
                <div className="relative size-[24px]">
                  <div className="absolute inset-[8.33%]">
                    <div className="absolute inset-[-5%]">
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
                        <path
                          d={svgPaths.p221fdf80}
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              }
              label="버전 정보"
              value="v1.1"
            />
          </div>

          {/* 로그인/보안 */}
          <div className="content-stretch flex flex-col gap-[20px] items-start w-full">
            <SectionTitle title="로그인/보안" />
            <SectionDivider />
            <button className="content-stretch flex items-center gap-[5px] hover:opacity-70 transition-opacity">
              <div className="size-[24px]">
                <svg className="block size-full" fill="none" viewBox="0 0 24 24">
                  <path
                    d={svgPaths.p2b069980}
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
              </div>
              <p className="font-['SUITE'] font-medium text-[18px] text-[#4285f4]">로그아웃</p>
            </button>
            <button className="content-stretch flex items-center gap-[5px] hover:opacity-70 transition-opacity">
              <div className="size-[24px]">
                <svg className="block size-full" fill="none" viewBox="0 0 24 24">
                  <path
                    d={svgPaths.p23116d00}
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
              </div>
              <p className="font-['SUITE'] font-medium text-[18px] text-[#ff6155]">회원탈퇴</p>
            </button>
          </div>
        </div>
      </div>

      <HomeIndicator />
    </div>
  );
}