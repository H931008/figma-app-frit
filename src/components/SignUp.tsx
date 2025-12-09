import { useState } from 'react';
import { ChevronLeft, Eye, EyeOff } from 'lucide-react';
import { StatusBar } from './StatusBar';
import { HomeIndicator } from './HomeIndicator';

interface SignUpProps {
  onSignUpComplete: () => void;
  onBack: () => void;
}

export function SignUp({ onSignUpComplete, onBack }: SignUpProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSignUp = () => {
    if (!email || !password || !confirmPassword || !name) {
      alert('모든 필드를 입력해주세요.');
      return;
    }

    if (password !== confirmPassword) {
      alert('비밀번호가 일치하지 않습니다.');
      return;
    }

    // 로컬스토리지에 사용자 정보 저장
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    // 이미 존재하는 이메일 확인
    if (users.some((user: any) => user.email === email)) {
      alert('이미 등록된 이메일입니다.');
      return;
    }

    users.push({ email, password, name });
    localStorage.setItem('users', JSON.stringify(users));
    
    alert('회원가입이 완료되었습니다!');
    onSignUpComplete();
  };

  return (
    <div className="bg-background relative w-[440px] h-[956px] mx-auto transition-colors duration-300 overflow-hidden">
      <StatusBar />
      <HomeIndicator />

      {/* Navigation Bar */}
      <div className="absolute bg-background h-[48px] left-0 top-[53px] w-full border-b border-border flex items-center">
        <button onClick={onBack} className="absolute left-[16px] hover:opacity-70 transition-opacity">
          <ChevronLeft className="w-6 h-6 text-foreground" strokeWidth={2} />
        </button>
        <h1 className="absolute left-1/2 -translate-x-1/2 font-['SUITE'] font-bold text-[18px] text-foreground">
          회원가입
        </h1>
      </div>

      {/* Scrollable Content */}
      <div className="absolute top-[101px] bottom-[34px] left-0 right-0 overflow-y-auto overflow-x-hidden px-[32px]">
        <div className="py-8">
          <h2 className="font-['SUITE'] font-bold text-[24px] text-foreground mb-2">
            프릿과 함께<br />시작해보세요
          </h2>
          <p className="font-['SUITE'] text-[14px] text-muted-foreground mb-8">
            보드게임 · 방탈출 · 만화카페
          </p>

          {/* Form Fields */}
          <div className="space-y-4">
            {/* 이름 */}
            <div>
              <label className="font-['SUITE'] text-[13px] text-foreground mb-2 block">
                이름
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="이름을 입력하세요"
                className="w-full h-[48px] px-4 bg-input-background border border-border rounded-[8px] font-['SUITE'] text-[15px] text-foreground placeholder:text-muted-foreground outline-none focus:border-primary transition-colors"
              />
            </div>

            {/* 이메일 */}
            <div>
              <label className="font-['SUITE'] text-[13px] text-foreground mb-2 block">
                이메일
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@email.com"
                className="w-full h-[48px] px-4 bg-input-background border border-border rounded-[8px] font-['SUITE'] text-[15px] text-foreground placeholder:text-muted-foreground outline-none focus:border-primary transition-colors"
              />
            </div>

            {/* 비밀번호 */}
            <div>
              <label className="font-['SUITE'] text-[13px] text-foreground mb-2 block">
                비밀번호
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="비밀번호를 입력하세요"
                  className="w-full h-[48px] px-4 pr-12 bg-input-background border border-border rounded-[8px] font-['SUITE'] text-[15px] text-foreground placeholder:text-muted-foreground outline-none focus:border-primary transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* 비밀번호 확인 */}
            <div>
              <label className="font-['SUITE'] text-[13px] text-foreground mb-2 block">
                비밀번호 확인
              </label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="비밀번호를 다시 입력하세요"
                  className="w-full h-[48px] px-4 pr-12 bg-input-background border border-border rounded-[8px] font-['SUITE'] text-[15px] text-foreground placeholder:text-muted-foreground outline-none focus:border-primary transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </div>

          {/* 회원가입 버튼 */}
          <button
            onClick={handleSignUp}
            className="w-full h-[52px] bg-primary rounded-[8px] font-['SUITE'] font-bold text-[16px] text-primary-foreground mt-8 hover:bg-primary/90 active:scale-[0.98] transition-all"
          >
            회원가입하기
          </button>

          {/* 로그인으로 돌아가기 */}
          <div className="text-center mt-6">
            <p className="font-['SUITE'] text-[14px] text-muted-foreground">
              이미 계정이 있으신가요?{' '}
              <button
                onClick={onBack}
                className="text-primary font-bold hover:underline"
              >
                로그인
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
