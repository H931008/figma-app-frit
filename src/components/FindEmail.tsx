import { useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import { StatusBar } from './StatusBar';
import { HomeIndicator } from './HomeIndicator';

interface FindEmailProps {
  onBack: () => void;
}

export function FindEmail({ onBack }: FindEmailProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [foundEmail, setFoundEmail] = useState('');
  const [showResult, setShowResult] = useState(false);

  const handleFindEmail = () => {
    // 간단한 테스트 로직
    const testAccounts = [
      { name: '박민수', phone: '010-1234-5678', email: 'boardminsu@example.com' },
      { name: '김지혜', phone: '010-2345-6789', email: 'escapejihye@example.com' },
      { name: '이소연', phone: '010-3456-7890', email: 'comicsoyeon@example.com' },
    ];

    const found = testAccounts.find(
      (account) => account.name === name && account.phone === phone
    );

    if (found) {
      setFoundEmail(found.email);
      setShowResult(true);
    } else {
      alert('일치하는 정보가 없습니다.');
    }
  };

  const handlePhoneChange = (value: string) => {
    // 숫자만 추출
    const numbers = value.replace(/[^0-9]/g, '');

    // 자동으로 하이픈 추가
    let formatted = numbers;
    if (numbers.length > 3 && numbers.length <= 7) {
      formatted = numbers.slice(0, 3) + '-' + numbers.slice(3);
    } else if (numbers.length > 7) {
      formatted = numbers.slice(0, 3) + '-' + numbers.slice(3, 7) + '-' + numbers.slice(7, 11);
    }

    setPhone(formatted);
  };

  return (
    <div className="bg-background relative w-[440px] h-[956px] mx-auto transition-colors duration-300 overflow-hidden">
      <StatusBar />
      <HomeIndicator />

      {/* Navigation Bar */}
      <div className="absolute bg-background h-[48px] left-0 top-[53px] w-full border-b border-border flex items-center justify-between px-[16px]">
        <button
          onClick={onBack}
          className="p-1 hover:opacity-70 transition-opacity"
        >
          <ChevronLeft className="w-6 h-6 text-foreground" />
        </button>
        <h1 className="absolute left-1/2 -translate-x-1/2 font-['SUITE'] font-bold text-[18px] text-foreground">
          아이디 찾기
        </h1>
        <div className="w-6"></div>
      </div>

      {/* Content */}
      <div className="absolute top-[101px] left-0 right-0 bottom-[34px] flex flex-col items-center px-[61.5px]">
        {!showResult ? (
          <>
            {/* 안내 문구 */}
            <div className="mt-[80px] mb-[40px]">
              <p className="font-['SUITE'] text-[16px] text-foreground text-center leading-[24px]">
                가입 시 입력한 이름과 핸드폰 번호를<br />
                입력해 주세요.
              </p>
            </div>

            {/* 입력 폼 */}
            <div className="w-full space-y-[16px]">
              {/* 이름 입력 */}
              <div>
                <label className="font-['SUITE'] text-[14px] text-foreground mb-[8px] block">
                  이름
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="이름을 입력하세요"
                  className="w-full h-[48px] px-[16px] bg-input-background border-[0.5px] border-border rounded-[4px] font-['SUITE'] text-[15px] text-foreground placeholder:text-muted-foreground outline-none focus:border-[#FF6F00] transition-colors"
                />
              </div>

              {/* 핸드폰 번호 입력 */}
              <div>
                <label className="font-['SUITE'] text-[14px] text-foreground mb-[8px] block">
                  핸드폰 번호
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => handlePhoneChange(e.target.value)}
                  placeholder="010-0000-0000"
                  maxLength={13}
                  className="w-full h-[48px] px-[16px] bg-input-background border-[0.5px] border-border rounded-[4px] font-['SUITE'] text-[15px] text-foreground placeholder:text-muted-foreground outline-none focus:border-[#FF6F00] transition-colors"
                />
              </div>
            </div>

            {/* 찾기 버튼 */}
            <button
              onClick={handleFindEmail}
              disabled={!name || !phone}
              className="w-full h-[52px] mt-[40px] bg-[#FF6F00] hover:bg-[#E66300] disabled:bg-muted-foreground/30 disabled:cursor-not-allowed rounded-[4px] font-['SUITE'] font-medium text-[16px] text-white transition-colors active:scale-[0.98]"
            >
              아이디 찾기
            </button>

            {/* 테스트 안내 */}
            <div className="mt-[40px] p-[16px] bg-muted/30 rounded-[8px] w-full">
              <p className="font-['SUITE'] text-[13px] text-muted-foreground text-center">
                테스트 계정<br />
                박민수 / 010-1234-5678<br />
                김지혜 / 010-2345-6789<br />
                이소연 / 010-3456-7890
              </p>
            </div>
          </>
        ) : (
          <>
            {/* 결과 화면 */}
            <div className="mt-[80px] mb-[40px] text-center">
              <div className="w-[80px] h-[80px] mx-auto mb-[24px] bg-[#8BC34A]/20 rounded-full flex items-center justify-center">
                <svg className="w-[40px] h-[40px]" fill="none" viewBox="0 0 24 24" stroke="#8BC34A" strokeWidth="3">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="font-['SUITE'] text-[18px] text-foreground mb-[12px]">
                아이디를 찾았습니다
              </p>
              <p className="font-['SUITE'] text-[14px] text-muted-foreground">
                회원님의 아이디는 다음과 같습니다.
              </p>
            </div>

            {/* 이메일 표시 */}
            <div className="w-full p-[24px] bg-muted/30 rounded-[8px] mb-[24px]">
              <p className="font-['SUITE'] text-[20px] text-[#FF6F00] text-center">
                {foundEmail}
              </p>
            </div>

            {/* 버튼 그룹 */}
            <div className="w-full space-y-[12px]">
              <button
                onClick={onBack}
                className="w-full h-[52px] bg-[#FF6F00] hover:bg-[#E66300] rounded-[4px] font-['SUITE'] font-medium text-[16px] text-white transition-colors active:scale-[0.98]"
              >
                로그인하기
              </button>
              <button
                onClick={() => {
                  setShowResult(false);
                  setName('');
                  setPhone('');
                  setFoundEmail('');
                }}
                className="w-full h-[52px] bg-background border-[0.5px] border-border hover:bg-muted/30 rounded-[4px] font-['SUITE'] font-medium text-[16px] text-foreground transition-colors active:scale-[0.98]"
              >
                다시 찾기
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
