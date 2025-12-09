import { useState } from 'react';
import { ChevronLeft, Eye, EyeOff } from 'lucide-react';
import { StatusBar } from './StatusBar';
import { HomeIndicator } from './HomeIndicator';

interface FindPasswordProps {
  onBack: () => void;
}

export function FindPassword({ onBack }: FindPasswordProps) {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [step, setStep] = useState<'verify' | 'reset' | 'complete'>('verify');

  const handleVerify = () => {
    // 간단한 테스트 로직
    const testAccounts = [
      { email: 'boardminsu@example.com', phone: '010-1234-5678' },
      { email: 'escapejihye@example.com', phone: '010-2345-6789' },
      { email: 'comicsoyeon@example.com', phone: '010-3456-7890' },
    ];

    const found = testAccounts.find(
      (account) => account.email === email && account.phone === phone
    );

    if (found) {
      setStep('reset');
    } else {
      alert('일치하는 정보가 없습니다.');
    }
  };

  const handleResetPassword = () => {
    if (newPassword.length < 8) {
      alert('비밀번호는 8자 이상이어야 합니다.');
      return;
    }

    if (newPassword !== confirmPassword) {
      alert('비밀번호가 일치하지 않습니다.');
      return;
    }

    // 비밀번호 업데이트 로직
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = users.findIndex((u: any) => u.email === email);
    
    if (userIndex !== -1) {
      users[userIndex].password = newPassword;
      localStorage.setItem('users', JSON.stringify(users));
      setStep('complete');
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
          비밀번호 찾기
        </h1>
        <div className="w-6"></div>
      </div>

      {/* Content */}
      <div className="absolute top-[101px] left-0 right-0 bottom-[34px] flex flex-col items-center px-[61.5px]">
        {step === 'verify' && (
          <>
            {/* 안내 문구 */}
            <div className="mt-[80px] mb-[40px]">
              <p className="font-['SUITE'] text-[16px] text-foreground text-center leading-[24px]">
                가입 시 입력한 이메일과 핸드폰 번호를<br />
                입력해 주세요.
              </p>
            </div>

            {/* 입력 폼 */}
            <div className="w-full space-y-[16px]">
              {/* 이메일 입력 */}
              <div>
                <label className="font-['SUITE'] text-[14px] text-foreground mb-[8px] block">
                  이메일
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="이메일을 입력하세요"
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

            {/* 확인 버튼 */}
            <button
              onClick={handleVerify}
              disabled={!email || !phone}
              className="w-full h-[52px] mt-[40px] bg-[#FF6F00] hover:bg-[#E66300] disabled:bg-muted-foreground/30 disabled:cursor-not-allowed rounded-[4px] font-['SUITE'] font-medium text-[16px] text-white transition-colors active:scale-[0.98]"
            >
              본인 확인
            </button>

            {/* 테스트 안내 */}
            <div className="mt-[40px] p-[16px] bg-muted/30 rounded-[8px] w-full">
              <p className="font-['SUITE'] text-[13px] text-muted-foreground text-center">
                테스트 계정<br />
                boardminsu@example.com / 010-1234-5678<br />
                escapejihye@example.com / 010-2345-6789<br />
                comicsoyeon@example.com / 010-3456-7890
              </p>
            </div>
          </>
        )}

        {step === 'reset' && (
          <>
            {/* 안내 문구 */}
            <div className="mt-[80px] mb-[40px]">
              <p className="font-['SUITE'] text-[16px] text-foreground text-center leading-[24px]">
                새로운 비밀번호를 입력해 주세요.
              </p>
            </div>

            {/* 입력 폼 */}
            <div className="w-full space-y-[16px]">
              {/* 새 비밀번호 입력 */}
              <div>
                <label className="font-['SUITE'] text-[14px] text-foreground mb-[8px] block">
                  새 비밀번호
                </label>
                <div className="relative">
                  <input
                    type={showNewPassword ? 'text' : 'password'}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="8자 이상 입력하세요"
                    className="w-full h-[48px] px-[16px] pr-[48px] bg-input-background border-[0.5px] border-border rounded-[4px] font-['SUITE'] text-[15px] text-foreground placeholder:text-muted-foreground outline-none focus:border-[#FF6F00] transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute right-[12px] top-1/2 -translate-y-1/2 size-[24px]"
                  >
                    {showNewPassword ? (
                      <EyeOff className="w-full h-full text-muted-foreground" />
                    ) : (
                      <Eye className="w-full h-full text-muted-foreground" />
                    )}
                  </button>
                </div>
              </div>

              {/* 비밀번호 확인 입력 */}
              <div>
                <label className="font-['SUITE'] text-[14px] text-foreground mb-[8px] block">
                  비밀번호 확인
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="비밀번호를 다시 입력하세요"
                    className="w-full h-[48px] px-[16px] pr-[48px] bg-input-background border-[0.5px] border-border rounded-[4px] font-['SUITE'] text-[15px] text-foreground placeholder:text-muted-foreground outline-none focus:border-[#FF6F00] transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-[12px] top-1/2 -translate-y-1/2 size-[24px]"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="w-full h-full text-muted-foreground" />
                    ) : (
                      <Eye className="w-full h-full text-muted-foreground" />
                    )}
                  </button>
                </div>
              </div>

              {/* 비밀번호 일치 여부 표시 */}
              {confirmPassword && (
                <p className={`font-['SUITE'] text-[13px] ${newPassword === confirmPassword ? 'text-[#8BC34A]' : 'text-red-500'}`}>
                  {newPassword === confirmPassword ? '✓ 비밀번호가 일치합니다' : '✗ 비밀번호가 일치하지 않습니다'}
                </p>
              )}
            </div>

            {/* 변경 버튼 */}
            <button
              onClick={handleResetPassword}
              disabled={!newPassword || !confirmPassword}
              className="w-full h-[52px] mt-[40px] bg-[#FF6F00] hover:bg-[#E66300] disabled:bg-muted-foreground/30 disabled:cursor-not-allowed rounded-[4px] font-['SUITE'] font-medium text-[16px] text-white transition-colors active:scale-[0.98]"
            >
              비밀번호 변경
            </button>
          </>
        )}

        {step === 'complete' && (
          <>
            {/* 완료 화면 */}
            <div className="mt-[80px] mb-[40px] text-center">
              <div className="w-[80px] h-[80px] mx-auto mb-[24px] bg-[#8BC34A]/20 rounded-full flex items-center justify-center">
                <svg className="w-[40px] h-[40px]" fill="none" viewBox="0 0 24 24" stroke="#8BC34A" strokeWidth="3">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="font-['SUITE'] text-[18px] text-foreground mb-[12px]">
                비밀번호가 변경되었습니다
              </p>
              <p className="font-['SUITE'] text-[14px] text-muted-foreground">
                새로운 비밀번호로 로그인해 주세요.
              </p>
            </div>

            {/* 로그인 버튼 */}
            <button
              onClick={onBack}
              className="w-full h-[52px] bg-[#FF6F00] hover:bg-[#E66300] rounded-[4px] font-['SUITE'] font-medium text-[16px] text-white transition-colors active:scale-[0.98]"
            >
              로그인하기
            </button>
          </>
        )}
      </div>
    </div>
  );
}
