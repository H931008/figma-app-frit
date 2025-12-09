import { useState, useEffect } from "react";
import { Splash } from "./components/Splash";
import { Home } from "./components/Home";
import { Explore } from "./components/Explore";
import { Reservation } from "./components/Reservation";
import { Community } from "./components/Community";
import { MyPage } from "./components/MyPage";
import { OnboardingFlow } from "./components/OnboardingFlow";
import { PreferenceSurvey } from "./components/PreferenceSurvey";
import { Login } from "./components/Login";
import { AIAssistant } from "./components/AIAssistant";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "./components/ui/dialog";
import { Button } from "./components/ui/button";
import { Home as HomeIcon, MessageCircle } from "lucide-react";
import LucideMapSearch from "./imports/LucideMapSearch";
import LucideCalendarClock from "./imports/LucideCalendarClock";
import LucideUserRound from "./imports/LucideUserRound";

type AppFlow =
  | "splash"
  | "onboarding"
  | "survey"
  | "login"
  | "main";

export default function App() {
  const [appFlow, setAppFlow] = useState<AppFlow>("splash");
  const [userPreferences, setUserPreferences] = useState<
    string[]
  >([]);
  const [currentTab, setCurrentTab] = useState("home");
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [userNickname, setUserNickname] = useState<string>("");
  const [isGuest, setIsGuest] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [persona, setPersona] = useState<
    "guest" | "minsoo" | "jihye" | "soyeon"
  >("guest");

  // Initialize dark mode from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;

    if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
      setIsDarkMode(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  // Handle dark mode toggle
  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  // Handle splash completion
  const handleSplashComplete = () => {
    setAppFlow("onboarding");
  };

  // Handle onboarding completion
  const handleOnboardingComplete = () => {
    setAppFlow("survey");
  };

  // Handle survey completion
  const handleSurveyComplete = (preferences: string[]) => {
    setUserPreferences(preferences);
    setAppFlow("login");
  };

  // Handle login completion
  const handleLoginComplete = (
    nickname: string,
    personaType: "minsoo" | "jihye" | "soyeon",
  ) => {
    setUserNickname(nickname);
    setIsGuest(false);
    setPersona(personaType);
    setAppFlow("main");
  };

  // Handle guest mode (게스트로 둘러보기)
  const handleGuestMode = () => {
    setUserNickname("게스트");
    setIsGuest(true);
    setPersona("guest");
    setAppFlow("main");
  };

  // Handle My tab click
  const handleMyTabClick = () => {
    if (isGuest) {
      setShowLoginModal(true);
    } else {
      setCurrentTab("my");
    }
  };

  // Show splash screen
  if (appFlow === "splash") {
    return <Splash onComplete={handleSplashComplete} />;
  }

  // Show onboarding flow
  if (appFlow === "onboarding") {
    return (
      <OnboardingFlow onComplete={handleOnboardingComplete} />
    );
  }

  // Show preference survey
  if (appFlow === "survey") {
    return (
      <PreferenceSurvey onComplete={handleSurveyComplete} />
    );
  }

  // Show login screen
  if (appFlow === "login") {
    return (
      <Login
        onLogin={handleLoginComplete}
        onBack={() => setAppFlow("survey")}
        onGuestMode={handleGuestMode}
      />
    );
  }

  const renderContent = () => {
    switch (currentTab) {
      case "home":
        return (
          <Home userNickname={userNickname} persona={persona} />
        );
      case "explore":
        return <Explore />;
      case "reservation":
        return <Reservation />;
      case "community":
        return <Community />;
      case "my":
        return (
          <MyPage
            darkMode={isDarkMode}
            onDarkModeChange={toggleDarkMode}
          />
        );
      default:
        return <Home userNickname={userNickname} />;
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center overflow-hidden">
      {/* AI Chatbot - 전체 화면에서 fixed로 배치 */}
      <AIAssistant showVIcon={false} />

      <div className="flex flex-col h-[956px] w-[440px] bg-background transition-colors duration-300 relative overflow-hidden">
        {/* Main Content */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden">
          {renderContent()}
        </div>

        {/* Bottom Navigation - 실선 완전 제거 및 Home Indicator와 간격 0으로 */}
        <div
          className="absolute bottom-0 left-0 right-0 w-[440px] bg-card z-50 transition-colors duration-300"
          style={{ height: "98px" }}
        >
          <nav className="h-[64px] w-full">
            <div className="flex justify-around items-center h-full">
              <button
                onClick={() => setCurrentTab("home")}
                className={`flex flex-col items-center justify-center flex-1 h-full font-['SUITE'] transition-colors ${
                  currentTab === "home"
                    ? "text-primary"
                    : "text-muted-foreground"
                }`}
              >
                <HomeIcon className="w-6 h-6" />
                <span className="text-xs mt-1">홈</span>
              </button>

              <button
                onClick={() => setCurrentTab("explore")}
                className={`flex flex-col items-center justify-center flex-1 h-full font-['SUITE'] transition-colors ${
                  currentTab === "explore"
                    ? "text-primary"
                    : "text-muted-foreground"
                }`}
              >
                <div className="w-6 h-6">
                  <LucideMapSearch />
                </div>
                <span className="text-xs mt-1">탐색</span>
              </button>

              <button
                onClick={() => setCurrentTab("reservation")}
                className={`flex flex-col items-center justify-center flex-1 h-full font-['SUITE'] transition-colors ${
                  currentTab === "reservation"
                    ? "text-primary"
                    : "text-muted-foreground"
                }`}
              >
                <div className="w-6 h-6">
                  <LucideCalendarClock />
                </div>
                <span className="text-xs mt-1">예약</span>
              </button>

              <button
                onClick={() => setCurrentTab("community")}
                className={`flex flex-col items-center justify-center flex-1 h-full font-['SUITE'] transition-colors ${
                  currentTab === "community"
                    ? "text-primary"
                    : "text-muted-foreground"
                }`}
              >
                <MessageCircle className="w-6 h-6" />
                <span className="text-xs mt-1">커뮤니티</span>
              </button>

              <button
                onClick={handleMyTabClick}
                className={`flex flex-col items-center justify-center flex-1 h-full font-['SUITE'] transition-colors ${
                  currentTab === "my"
                    ? "text-primary"
                    : "text-muted-foreground"
                }`}
              >
                <div className="w-6 h-6">
                  <LucideUserRound />
                </div>
                <span className="text-xs mt-1">마이</span>
              </button>
            </div>
          </nav>
        </div>

        {/* Guest Login Modal - 더 작게 조절 */}
        <Dialog
          open={showLoginModal}
          onOpenChange={setShowLoginModal}
        >
          <DialogContent
            className="max-w-[240px] p-4"
            aria-describedby={undefined}
          >
            <DialogHeader className="space-y-2">
              <DialogTitle className="font-['SUITE'] text-[14px] text-center">
                로그인이 필요합니다
              </DialogTitle>
              <p className="font-['SUITE'] text-[11px] text-muted-foreground text-center">
                로그인하고 더 많은 혜택을 받아보세요
              </p>
            </DialogHeader>

            <div className="flex flex-col gap-2 mt-3">
              <Button
                onClick={() => {
                  setShowLoginModal(false);
                  setAppFlow("login");
                }}
                className="w-full h-[36px] bg-primary text-primary-foreground font-['SUITE'] text-[13px]"
              >
                로그인하기
              </Button>
              <Button
                onClick={() => setShowLoginModal(false)}
                variant="outline"
                className="w-full h-[36px] font-['SUITE'] text-[13px]"
              >
                나중에
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}