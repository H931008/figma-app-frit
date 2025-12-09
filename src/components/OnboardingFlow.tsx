import { useState } from 'react';
import { StatusBar } from './StatusBar';
import { HomeIndicator } from './HomeIndicator';

interface OnboardingFlowProps {
  onComplete: () => void;
}

function Logo() {
  return (
    <div className="absolute h-[300px] left-1/2 top-[calc(50%-177px)] translate-x-[-50%] translate-y-[-50%] w-[408px]" data-name="logo">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 408 300">
        <g id="logo">
          <g clipPath="url(#clip0_5_569)">
            <rect fill="currentColor" className="text-primary" height="300" rx="10" width="408" fillOpacity="0.1" />
            <path d="M0 299L408 0" stroke="currentColor" className="text-primary" strokeWidth="2" />
            <path d="M408 299L6.95475e-06 0" stroke="currentColor" className="text-primary" strokeWidth="2" />
          </g>
          <rect height="299" rx="9.5" stroke="currentColor" className="text-primary" width="407" x="0.5" y="0.5" strokeWidth="3" />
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

function Battery() {
  return (
    <div className="absolute contents right-[32.57px] top-[22.6px]" data-name="Battery">
      <div className="absolute border border-foreground border-solid h-[13px] opacity-[0.35] right-[34.8px] rounded-[4.3px] top-[22.6px] w-[25px]" data-name="Border" />
      <div className="absolute h-[4px] right-[32.57px] top-[27.27px] w-[1.328px]" data-name="Cap">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 4">
          <path d="M0.667969 3.66699V0.333659C1.21895 0.333659 1.66797 0.782674 1.66797 1.33366V2.66699C1.66797 3.21798 1.21895 3.66699 0.667969 3.66699Z" fill="currentColor" className="text-foreground" opacity="0.4" />
        </svg>
      </div>
      <div className="absolute bg-foreground h-[9px] right-[37px] rounded-[2.5px] top-[24.6px] w-[21px]" data-name="Capacity" />
    </div>
  );
}

function TimeStyle() {
  return (
    <div className="absolute h-[22px] left-[43px] overflow-clip top-[18px] w-[54px]" data-name="Time Style">
      <p className="absolute font-['SUITE'] font-semibold leading-[22px] left-[27px] text-[17px] text-foreground text-center top-[calc(50%-11px)] translate-x-[-50%] w-[54px]">
        9:41
      </p>
    </div>
  );
}



function ChevronRight() {
  return (
    <svg className="size-[18px]" fill="none" viewBox="0 0 18 18">
      <g id="chevron-right">
        <rect fill="transparent" height="18" width="18" />
        <path d="M7 13L11.5 8.5L7 4" stroke="#FF6F00" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
      </g>
    </svg>
  );
}

function BarsNavigationBar({ onSkip }: { onSkip: () => void }) {
  return (
    <div className="absolute bg-background h-[48px] left-0 overflow-clip top-[53px] w-full flex items-center justify-end px-[16px]" data-name="Bars/Navigation bar">
      <button 
        onClick={onSkip}
        className="font-['SUITE'] font-semibold text-[18px] flex items-center gap-[2px] hover:opacity-80 active:scale-95 transition-all duration-200"
        style={{ color: '#FF6F00' }}
      >
        건너뛰기
        <ChevronRight />
      </button>
    </div>
  );
}

function ProgressIndicator({ currentStep, totalSteps }: { currentStep: number; totalSteps: number }) {
  return (
    <div className="absolute content-stretch flex gap-[9px] items-center left-1/2 top-[856px] translate-x-[-50%]" data-name="progress-indicator">
      {[...Array(totalSteps).keys()].map((index) => (
        <div 
          key={index}
          className={`rounded-[50px] shrink-0 size-[10px] transition-all duration-300 ${
            index === currentStep ? 'bg-primary scale-110' : 'bg-muted-foreground/30'
          }`} 
        />
      ))}
    </div>
  );
}

export function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [currentStep, setCurrentStep] = useState(0);

  const onboardingData = [
    {
      title: '세 가지 놀거리를 한 번에!',
      description: (
        <>
          <p className="mb-0">보드게임카페 · 방탈출 · 만화카페를</p>
          <p>프릿에서 찾고 예약하고, 음식도 미리 주문해 보세요!</p>
        </>
      ),
    },
    {
      title: '내 주변 매장을 쉽게 찾고',
      description: '위치 기반 추천으로 가까운 곳을 바로 찾아요.',
    },
    {
      title: '쿠폰과 무료체험으로 알뜰하게',
      description: '쿠폰, 포인트, 패키지로 혜택을 챙기세요.',
    },
  ];

  const handleNext = () => {
    if (currentStep < onboardingData.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete();
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSkip = () => {
    onComplete();
  };

  const currentData = onboardingData[currentStep];

  return (
    <div className="bg-background relative h-[956px] w-[440px] mx-auto transition-colors duration-300" data-name="onboarding">
      <StatusBar />
      <BarsNavigationBar onSkip={handleSkip} />
      <HomeIndicator />
      <Logo />
      
      <p className="absolute font-['SUITE'] font-semibold leading-[22px] left-1/2 not-italic text-[24px] text-foreground text-center text-nowrap top-[calc(50%-7px)] translate-x-[-50%] whitespace-pre transition-opacity duration-300">
        {currentData.title}
      </p>
      
      <div className="absolute font-['SUITE'] leading-[22px] left-1/2 not-italic text-[16px] text-muted-foreground text-center text-nowrap top-[calc(50%+35px)] translate-x-[-50%] whitespace-pre transition-opacity duration-300">
        {currentData.description}
      </div>

      <ProgressIndicator currentStep={currentStep} totalSteps={onboardingData.length} />

      {/* Buttons */}
      {currentStep === 0 && (
        <button
          onClick={handleNext}
          className="absolute bg-accent hover:bg-accent/90 hover:shadow-lg active:scale-[0.98] transition-all duration-200 box-border content-stretch flex gap-[10px] items-center justify-center left-[calc(50%-0.5px)] overflow-clip px-[143px] py-[14px] rounded-[6px] top-[725px] translate-x-[-50%]"
        >
          <p className="font-['SUITE'] font-medium leading-[normal] not-italic relative shrink-0 text-[18px] text-nowrap text-accent-foreground tracking-[-0.72px] whitespace-pre">
            다음
          </p>
        </button>
      )}

      {currentStep === 1 && (
        <div className="absolute content-stretch flex items-center justify-between left-[16px] top-[725px] w-[408px]">
          <button
            onClick={handlePrev}
            className="bg-background hover:bg-muted hover:shadow-md active:scale-[0.98] transition-all duration-200 h-[49px] relative rounded-[6px] shrink-0 w-[200px] border border-border"
          >
            <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
              <p className="font-['SUITE'] font-semibold leading-[normal] not-italic text-muted-foreground text-[18px] text-nowrap tracking-[-0.72px]">
                이전
              </p>
            </div>
          </button>
          <button
            onClick={handleNext}
            className="bg-accent hover:bg-accent/90 hover:shadow-lg active:scale-[0.98] transition-all duration-200 h-[49px] relative rounded-[6px] shrink-0 w-[200px]"
          >
            <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
              <p className="font-['SUITE'] font-semibold leading-[normal] not-italic text-[18px] text-nowrap text-accent-foreground tracking-[-0.72px]">
                다음
              </p>
            </div>
          </button>
        </div>
      )}

      {currentStep === 2 && (
        <button
          onClick={handleNext}
          className="absolute bg-primary hover:bg-primary/90 hover:shadow-lg active:scale-[0.98] transition-all duration-200 box-border content-stretch flex gap-[10px] items-center justify-center left-1/2 overflow-clip px-[143px] py-[14px] rounded-[6px] top-[725px] translate-x-[-50%]"
        >
          <p className="font-['SUITE'] font-medium leading-[normal] not-italic relative shrink-0 text-[18px] text-nowrap text-primary-foreground tracking-[-0.72px] whitespace-pre">
            시작하기
          </p>
        </button>
      )}
    </div>
  );
}
