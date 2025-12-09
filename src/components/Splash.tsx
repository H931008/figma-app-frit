import { useEffect } from "react";
import { StatusBar } from "./StatusBar";
import { HomeIndicator } from "./HomeIndicator";

interface SplashProps {
  onComplete: () => void;
}

function Logo() {
  return (
    <div
      className="absolute left-1/2 top-1/2 translate-x-[-50%] translate-y-[-50%] text-center"
      data-name="logo"
    >
      <h1 className="font-['SUITE'] text-[72px] text-primary animate-pulse mb-3">
        프릿
      </h1>
      <p className="font-['SUITE'] text-[18px] text-muted-foreground">
        보드게임 · 방탈출 · 만화카페
      </p>
    </div>
  );
}

export function Splash({ onComplete }: SplashProps) {
  useEffect(() => {
    // 3초 후 온보딩으로 자동 전환
    const timer = setTimeout(() => {
      onComplete();
    }, 3000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div
      className="bg-background relative h-[956px] w-[440px] mx-auto transition-colors duration-300"
      data-name="Splash"
    >
      <StatusBar />
      <HomeIndicator />
      <Logo />
    </div>
  );
}