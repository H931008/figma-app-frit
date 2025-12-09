import { useState, useRef, useEffect } from "react";
import {
  Eye,
  EyeOff,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { StatusBar } from "./StatusBar";
import { HomeIndicator } from "./HomeIndicator";
import { SignUp } from "./SignUp";
import { FindEmail } from "./FindEmail";
import { FindPassword } from "./FindPassword";
import svgPaths from "../imports/svg-hszenb5nd8";

interface LoginProps {
  onLogin: (nickname: string, persona: 'minsoo' | 'jihye' | 'soyeon') => void;
  onBack?: () => void;
  onGuestMode?: () => void;
}

// 테스트 계정 목록
const TEST_ACCOUNTS = [
  { email: "boardminsu@example.com", password: "boardgame123" },
  { email: "escapejihye@example.com", password: "escape456" },
  { email: "comicsoyeon@example.com", password: "comic789" },
];

export function Login({ onLogin, onBack, onGuestMode }: LoginProps) {
  const [showSignUp, setShowSignUp] = useState(false);
  const [showFindEmail, setShowFindEmail] = useState(false);
  const [showFindPassword, setShowFindPassword] =
    useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showAutocomplete, setShowAutocomplete] =
    useState(false);
  const [inputFocused, setInputFocused] = useState(false);

  // 초기 사용자 데이터 설정
  useEffect(() => {
    const users = JSON.parse(
      localStorage.getItem("users") || "[]",
    );

    // 항상 최신 사용자 데이터로 업데이트 (닉네임 변경 반영)
    const usersWithNames = [
      {
        email: "boardminsu@example.com",
        password: "boardgame123",
        name: "보드게임매니아민수",
      },
      {
        email: "escapejihye@example.com",
        password: "escape456",
        name: "김지혜",
      },
      {
        email: "comicsoyeon@example.com",
        password: "comic789",
        name: "이소연",
      },
    ];
    localStorage.setItem(
      "users",
      JSON.stringify(usersWithNames),
    );

    // 현재 로그인된 사용자도 업데이트
    const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");
    if (currentUser && currentUser.email === "boardminsu@example.com") {
      currentUser.name = "보드게임매니아민수";
      localStorage.setItem("currentUser", JSON.stringify(currentUser));
    }
  }, []);

  const handleLogin = () => {
    const users = JSON.parse(
      localStorage.getItem("users") || "[]",
    );
    const user = users.find(
      (u: any) => u.email === email && u.password === password,
    );

    if (user) {
      localStorage.setItem("currentUser", JSON.stringify(user));
      onLogin(user.name, user.email === "boardminsu@example.com" ? 'minsoo' : user.email === "escapejihye@example.com" ? 'jihye' : 'soyeon');
    } else {
      alert("이메일 또는 비밀번호가 올바르지 않습니다.");
    }
  };

  const handleAccountSelect = (
    account: (typeof TEST_ACCOUNTS)[0],
  ) => {
    setEmail(account.email);
    setPassword(account.password);
    setShowAutocomplete(false);
    setInputFocused(false);
  };

  const handleSkipLogin = () => {
    // 게스트 모드로 진행
    if (onGuestMode) {
      onGuestMode();
    } else {
      // fallback: 비회원으로 로그인 처리 (게스트 + 랜덤 숫자)
      const randomNumber = Math.floor(Math.random() * 10000);
      const guestUser = {
        email: "guest@example.com",
        name: `게스트${randomNumber}`,
        isGuest: true,
      };
      localStorage.setItem(
        "currentUser",
        JSON.stringify(guestUser),
      );
      onLogin(guestUser.name, 'minsoo');
    }
  };

  const handleEmailFocus = () => {
    setInputFocused(true);
    setShowAutocomplete(true);
  };

  const handleEmailBlur = () => {
    // Delay to allow click on autocomplete items
    setTimeout(() => {
      setInputFocused(false);
      setShowAutocomplete(false);
    }, 200);
  };

  if (showSignUp) {
    return (
      <SignUp
        onSignUpComplete={() => setShowSignUp(false)}
        onBack={() => setShowSignUp(false)}
      />
    );
  }

  if (showFindEmail) {
    return <FindEmail onBack={() => setShowFindEmail(false)} />;
  }

  if (showFindPassword) {
    return (
      <FindPassword onBack={() => setShowFindPassword(false)} />
    );
  }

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
          로그인
        </h1>
        <div className="w-6"></div>
      </div>

      {/* Content */}
      <div className="absolute top-[101px] left-0 right-0 bottom-[34px]">
        {/* Logo */}
        <div className="absolute h-[50px] left-[calc(25%+29px)] top-[92px] w-[160px]">
          <svg
            className="block size-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 160 50"
          >
            <g id="logo">
              <g clipPath="url(#clip0_5_1058)">
                <rect
                  fill="var(--color-background)"
                  height="50"
                  width="160"
                />
                <path
                  d="M0.667896 49.2586L159.328 0.806654"
                  stroke="var(--color-muted-foreground)"
                />
                <path
                  d="M159.328 49.2586L0.667892 0.806641"
                  stroke="var(--color-muted-foreground)"
                />
              </g>
              <rect
                height="49"
                stroke="var(--color-muted-foreground)"
                width="159"
                x="0.5"
                y="0.5"
              />
            </g>
            <defs>
              <clipPath id="clip0_5_1058">
                <rect fill="white" height="50" width="160" />
              </clipPath>
            </defs>
          </svg>
        </div>

        {/* Form Container */}
        <div className="absolute h-[490px] left-1/2 top-[172px] -translate-x-1/2 w-[317px]">
          {/* Login Form */}
          <div className="absolute h-[182px] left-0 top-0 w-[317px]">
            {/* 로그인하기 버튼 */}
            <button
              onClick={handleLogin}
              className="absolute bg-[#FF6F00] hover:bg-[#E66300] h-[51px] left-1/2 overflow-clip rounded-[2px] top-[102px] -translate-x-1/2 w-[317px] transition-colors active:scale-[0.98]"
            >
              <p className="absolute font-['SUITE'] font-medium leading-[normal] left-[calc(50%-37.5px)] not-italic text-[18px] text-nowrap text-white top-[calc(50%-11.5px)] tracking-[-0.72px] whitespace-pre">
                로그인하기
              </p>
            </button>

            {/* 아이디 입력 */}
            <div className="absolute bg-input-background border-border border-[0.5px] border-solid h-[41px] left-0 rounded-[2px] top-0 w-[317px]">
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={handleEmailFocus}
                onBlur={handleEmailBlur}
                placeholder="아이디 (이메일/핸드폰)"
                className="absolute font-['SUITE'] leading-[normal] left-[12px] not-italic text-foreground placeholder:text-muted-foreground text-[15px] text-nowrap top-[calc(50%-10px)] tracking-[-0.6px] whitespace-pre bg-transparent border-none outline-none w-[calc(100%-24px)]"
              />
            </div>

            {/* Autocomplete Dropdown - 외부로 분리 */}
            {showAutocomplete && (
              <div className="absolute top-[42px] left-0 w-[317px] bg-card border border-border rounded-[4px] shadow-lg z-50 overflow-hidden">
                {TEST_ACCOUNTS.map((account, index) => (
                  <button
                    key={index}
                    onMouseDown={() =>
                      handleAccountSelect(account)
                    }
                    className="w-full px-[12px] py-[10px] text-left hover:bg-muted transition-colors border-b border-border last:border-b-0 flex items-center justify-between group"
                  >
                    <span className="font-['SUITE'] text-[14px] text-foreground">
                      {account.email}
                    </span>
                  </button>
                ))}
              </div>
            )}

            {/* 비밀번호 입력 */}
            <div className="absolute bg-input-background border-border border-[0.5px] border-solid h-[41px] left-0 overflow-clip rounded-[2px] top-[51px] w-[317px]">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={(e) =>
                  e.key === "Enter" && handleLogin()
                }
                placeholder="비밀번호"
                className="absolute font-['SUITE'] leading-[normal] left-[12px] not-italic text-foreground placeholder:text-muted-foreground text-[15px] text-nowrap top-[calc(50%-10px)] tracking-[-0.6px] whitespace-pre bg-transparent border-none outline-none w-[calc(100%-50px)]"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-[8.5px] size-[24px] top-[7.5px]"
              >
                {showPassword ? (
                  <EyeOff className="w-full h-full text-muted-foreground" />
                ) : (
                  <Eye className="w-full h-full text-muted-foreground" />
                )}
              </button>
            </div>

            {/* 아이디/비밀번호 찾기 */}
            <button
              onClick={() => setShowFindEmail(true)}
              className="absolute font-['SUITE'] leading-[normal] left-[calc(50%-138.5px)] not-italic text-muted-foreground text-[15px] text-nowrap top-[calc(50%+72px)] tracking-[-0.6px] whitespace-pre hover:text-foreground transition-colors"
            >
              아이디 (이메일) 찾기
            </button>
            <button
              onClick={() => setShowFindPassword(true)}
              className="absolute font-['SUITE'] leading-[normal] left-[calc(50%+61.5px)] not-italic text-muted-foreground text-[15px] text-nowrap top-[calc(50%+72px)] tracking-[-0.6px] whitespace-pre hover:text-foreground transition-colors"
            >
              비밀번호 찾기
            </button>
          </div>

          {/* 회원가입 섹션 */}
          <div className="absolute h-[84px] left-0 top-[406px] w-[317px]">
            <button
              onClick={() => setShowSignUp(true)}
              className="absolute bg-background border-[0.5px] border-[#003366] border-solid h-[58px] left-1/2 overflow-clip rounded-[40px] top-[26px] -translate-x-1/2 w-[317px] hover:bg-[#003366]/10 transition-colors active:scale-[0.98]"
            >
              <p className="absolute font-['SUITE'] font-semibold leading-[normal] left-[calc(50%-64px)] not-italic text-[15px] text-[#003366] text-nowrap top-[calc(50%-10.5px)] tracking-[-0.6px] whitespace-pre">
                이메일로 회원가입하기
              </p>
            </button>
            <p className="absolute font-['SUITE'] leading-[normal] left-[calc(50%-59.5px)] not-italic text-[13px] text-foreground text-nowrap top-[calc(50%-42px)] tracking-[-0.52px] whitespace-pre">
              아직 회원이 아니신가요?
            </p>
          </div>

          {/* SNS 로그인 섹션 */}
          <div className="absolute h-[93px] left-[36px] top-[241px] w-[245px]">
            <p className="absolute font-['SUITE'] leading-[normal] left-[calc(50%-69.5px)] not-italic text-foreground text-[18px] text-nowrap top-0 tracking-[-0.72px] whitespace-pre">
              다른 계정으로 로그인
            </p>

            {/* SNS 아이콘 */}
            <div className="absolute content-stretch flex gap-[15px] items-center justify-center left-0 right-0 top-[38px]">
              {/* 카카오톡 */}
              <button>
                <div className="relative shrink-0 size-[50px]">
                  <svg
                    className="block size-full"
                    fill="none"
                    preserveAspectRatio="none"
                    viewBox="0 0 50 50"
                  >
                    <rect
                      fill="#FEE500"
                      height="50"
                      rx="25"
                      width="50"
                    />
                    <path
                      d={svgPaths.p1395a800}
                      fill="#3C1E20"
                    />
                  </svg>
                </div>
              </button>
              {/* 네이버 */}
              <button>
                <div className="relative shrink-0 size-[50px]">
                  <svg
                    className="block size-full"
                    fill="none"
                    preserveAspectRatio="none"
                    viewBox="0 0 50 50"
                  >
                    <rect
                      fill="#03C75A"
                      height="50"
                      rx="25"
                      width="50"
                    />
                    <path d={svgPaths.p2329a040} fill="white" />
                  </svg>
                </div>
              </button>
              {/* 구글 */}
              <button>
                <div className="relative shrink-0 size-[50px]">
                  <svg
                    className="block size-full"
                    viewBox="0 0 50 50"
                  >
                    <circle
                      cx="25"
                      cy="25"
                      fill="white"
                      r="25"
                      stroke="#E0E0E0"
                      strokeWidth="2"
                    />
                    <g>
                      <path
                        d={svgPaths.p1552a740}
                        fill="#4285F4"
                      />
                      <path
                        d={svgPaths.p31f77b80}
                        fill="#EA4335"
                      />
                      <path
                        d={svgPaths.p15e1b300}
                        fill="#FBBC04"
                      />
                      <path
                        d={svgPaths.p3f34a00}
                        fill="#34A853"
                      />
                    </g>
                  </svg>
                </div>
              </button>
              {/* 애플 */}
              <button>
                <div className="relative shrink-0 size-[50px]">
                  <svg
                    className="block size-full"
                    viewBox="0 0 50 50"
                  >
                    <circle
                      cx="25"
                      cy="25"
                      fill="black"
                      r="25"
                    />
                    <g>
                      <path
                        d={svgPaths.p15decf00}
                        fill="white"
                      />
                    </g>
                  </svg>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* 로그인 없이 둘러보기 */}
        <button
          onClick={handleSkipLogin}
          className="absolute content-stretch flex gap-[14px] items-center left-[calc(50%-0.5px)] top-[722px] -translate-x-1/2 hover:opacity-70 transition-opacity"
        >
          <p className="font-['SUITE'] leading-[normal] not-italic relative shrink-0 text-[14px] text-foreground text-center text-nowrap whitespace-pre">
            로그인 없이 둘러보기
          </p>
          <div className="h-[12px] relative shrink-0 w-[6px]">
            <div className="absolute inset-[-8.33%_-16.67%]">
              <svg
                className="block size-full"
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 8 14"
              >
                <path
                  d="M1 13L7 7L1 1"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                />
              </svg>
            </div>
          </div>
        </button>
      </div>
    </div>
  );
}