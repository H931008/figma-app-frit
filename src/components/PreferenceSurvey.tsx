import { useState } from 'react';
import { Circle, CheckCircle2, RotateCcw, ChevronLeft, Square, SquareCheckBig, ChevronRight } from 'lucide-react';
import { StatusBar } from './StatusBar';
import { HomeIndicator } from './HomeIndicator';

interface PreferenceSurveyProps {
  onComplete: (preferences: string[]) => void;
}

export function PreferenceSurvey({ onComplete }: PreferenceSurveyProps) {
  const [step, setStep] = useState(1);
  const [contentType, setContentType] = useState<string>('');
  const [features, setFeatures] = useState<string[]>([]);
  const [showSkipModal, setShowSkipModal] = useState(false);

  const contentTypes = [
    { id: 'boardgame', label: '보드게임카페' },
    { id: 'escape', label: '방탈출' },
    { id: 'manga', label: '만화카페' },
    { id: 'similar', label: '모두 비슷해요' },
  ];

  const featureTypes = [
    { id: 'search', label: '게임/테마/만화 탐색' },
    { id: 'benefits', label: '쿠폰·할인/포인트 혜택 보기' },
    { id: 'reservation', label: '매장 예약' },
  ];

  const handleContentSelect = (id: string) => {
    setContentType(id);
  };

  const handleFeatureToggle = (id: string) => {
    setFeatures((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const handleNext = () => {
    if (step === 1 && contentType) {
      setStep(2);
    } else if (step === 2 && features.length > 0) {
      onComplete([contentType, ...features]);
    }
  };

  const handleBack = () => {
    if (step === 2) {
      setStep(1);
    }
  };

  const resetSelection = () => {
    if (step === 1) {
      setContentType('');
    } else {
      setFeatures([]);
    }
  };

  const handleSkip = () => {
    setShowSkipModal(true);
  };

  const confirmSkip = () => {
    onComplete([]);
  };

  return (
    <div className="bg-background relative h-[956px] w-[440px] mx-auto flex flex-col transition-colors duration-300">
      <StatusBar />

      {/* Navigation Bar - 실선 제거 */}
      <div className="absolute top-[53px] left-0 right-0 h-[48px] bg-background flex items-center justify-between px-[16px] z-10">
        <button
          onClick={handleBack}
          disabled={step === 1}
          className="p-1 disabled:opacity-0 flex items-center justify-center w-[24px] h-[24px]"
        >
          <ChevronLeft className="w-6 h-6 text-foreground" />
        </button>
        <h2 className="font-['SUITE'] font-bold text-[18px] text-foreground absolute left-1/2 -translate-x-1/2">
          선호설정
        </h2>
        <button
          onClick={handleSkip}
          className="flex items-center gap-1 hover:opacity-70 transition-opacity h-[24px]"
        >
          <span className="font-['SUITE'] text-[14px] text-foreground leading-none">건너뛰기</span>
          <ChevronRight className="w-4 h-4 text-foreground" strokeWidth={2} />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center px-4 pt-12 pb-8">
        <div className="w-full max-w-[408px] h-full max-h-[450px]">
          {/* Title and Reset */}
          <div className="mb-12">
            <h1 className="font-['SUITE'] text-[24px] text-foreground text-center mb-8">
              {step === 1
                ? '어떤 콘텐츠를 자주 이용하시나요?'
                : '주로 어떤 기능을 사용하실 건가요?'}
            </h1>
            <button
              onClick={resetSelection}
              className="flex items-center gap-2 ml-auto font-['SUITE'] text-[17px] text-foreground"
            >
              <span>선택 초기화</span>
              <RotateCcw className="w-5 h-5 rotate-180 scale-y-[-1]" />
            </button>
          </div>

          {/* Options */}
          <div className="flex flex-col gap-3 mb-8">
            {step === 1 ? (
              // Step 1: Single selection with circles
              contentTypes.map((type) => (
                <button
                  key={type.id}
                  onClick={() => handleContentSelect(type.id)}
                  className="bg-background border border-[#8f8f8f] h-[60px] rounded-[10px] flex items-center px-7 transition-colors hover:bg-muted"
                >
                  {contentType === type.id ? (
                    <CheckCircle2 className="w-6 h-6 text-foreground" />
                  ) : (
                    <Circle className="w-6 h-6 text-foreground" />
                  )}
                  <span className="font-['SUITE'] text-[17px] text-foreground ml-auto mr-auto">
                    {type.label}
                  </span>
                </button>
              ))
            ) : (
              // Step 2: Multiple selection with squares
              featureTypes.map((feature) => (
                <button
                  key={feature.id}
                  onClick={() => handleFeatureToggle(feature.id)}
                  className="bg-background border border-[#8f8f8f] h-[60px] rounded-[10px] flex items-center px-7 transition-colors hover:bg-muted"
                >
                  {features.includes(feature.id) ? (
                    <SquareCheckBig className="w-6 h-6 text-foreground" />
                  ) : (
                    <Square className="w-6 h-6 text-foreground" />
                  )}
                  <span className="font-['SUITE'] text-[17px] text-foreground ml-auto mr-auto">
                    {feature.label}
                  </span>
                </button>
              ))
            )}
          </div>
        </div>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Action Buttons */}
        <div className="flex gap-[18px] w-full max-w-[408px]">
          {step === 2 && (
            <button
              onClick={handleBack}
              className="flex-1 h-[49px] bg-background border border-[#888888] rounded-[6px] font-['SUITE'] text-[18px] text-[#888888] transition-colors hover:bg-muted"
            >
              이전
            </button>
          )}
          <button
            onClick={handleNext}
            disabled={(step === 1 && !contentType) || (step === 2 && features.length === 0)}
            className={`${step === 1 ? 'w-full' : 'flex-1'} h-[62px] rounded-[6px] font-['SUITE'] text-[18px] transition-colors ${(step === 1 && contentType) || (step === 2 && features.length > 0)
              ? 'bg-[#888888] text-white hover:bg-[#777777]'
              : 'bg-[#cccccc] text-white cursor-not-allowed'
              }`}
          >
            다음
          </button>
        </div>
      </div>

      <HomeIndicator />

      {/* Skip Confirmation Modal */}
      {showSkipModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setShowSkipModal(false)}
          />

          {/* Modal */}
          <div className="relative w-[340px] bg-card rounded-[16px] overflow-hidden shadow-2xl border border-border">
            {/* Header */}
            <div className="p-6 text-center">
              <h3 className="font-['SUITE'] text-[20px] text-foreground mb-3 font-bold">
                선호설정을 건너뛰시겠어요?
              </h3>
              <p className="font-['SUITE'] text-[15px] text-muted-foreground leading-relaxed">
                선호설정은 더 나은 서비스를<br></br>제공하기 위해 사용됩니다.
              </p>
              <p className="font-['SUITE'] text-[15px] text-muted-foreground leading-relaxed mt-2">
                언제든지 <span className="text-primary font-bold">마이페이지 &gt; 설정</span>에서<br></br> 변경하실 수 있습니다.
              </p>
            </div>

            {/* Actions */}
            <div className="flex gap-2 p-4 border-t border-border">
              <button
                onClick={() => setShowSkipModal(false)}
                className="flex-1 h-[48px] bg-muted text-foreground rounded-[8px] font-['SUITE'] text-[15px] hover:bg-muted/80 transition-colors"
              >
                취소
              </button>
              <button
                onClick={confirmSkip}
                className="flex-1 h-[48px] bg-primary text-primary-foreground rounded-[8px] font-['SUITE'] text-[15px] hover:bg-primary/90 transition-colors"
              >
                건너뛰기
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}