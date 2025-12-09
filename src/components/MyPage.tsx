import { useState } from 'react';
import { StatusBar } from './StatusBar';
import { HomeIndicator } from './HomeIndicator';
import { Settings as SettingsIcon, ChevronRight, Heart, ChevronDown, Calendar } from 'lucide-react';
import svgPaths from '../imports/svg-8ubax0cint';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Settings } from './Settings';

// Mock Data (기존 데이터 유지)
const savedStores = [
  {
    id: 1,
    name: '보드게임카페 레드버튼 강남점',
    category: '보드게임',
    rating: 4.8,
    distance: '0.8km',
    image: 'https://images.unsplash.com/photo-1559149811-7f3865354317?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib2FyZCUyMGdhbWUlMjBjYWZlJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzY0MzA5MTM4fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 2,
    name: '엑스이스케이프 홍대놀이터점',
    category: '방탈출',
    rating: 4.9,
    distance: '1.2km',
    image: 'https://images.unsplash.com/photo-1569002925653-ed18f55d7292?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlc2NhcGUlMjByb29tJTIwdGhlbWV8ZW58MXx8fHwxNzY0MzA5MTM4fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 3,
    name: '키랩 보드게임카페 건대본점',
    category: '보드게임',
    rating: 4.7,
    distance: '2.1km',
    image: 'https://images.unsplash.com/photo-1574082976357-aa03ff15a5f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21pYyUyMGJvb2slMjBjYWZlfGVufDF8fHx8MTc2NDMwNjcxNnww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 4,
    name: '이스케이프탑 부산점',
    category: '방탈출',
    rating: 4.7,
    distance: '2.1km',
    image: 'https://images.unsplash.com/photo-1574082976357-aa03ff15a5f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21pYyUyMGJvb2slMjBjYWZlfGVufDF8fHx8MTc2NDMwNjcxNnww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 5,
    name: '더홀릭보드게임카페 동성로점',
    category: '보드게임',
    rating: 4.7,
    distance: '2.1km',
    image: 'https://images.unsplash.com/photo-1574082976357-aa03ff15a5f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21pYyUyMGJvb2slMjBjYWZlfGVufDF8fHx8MTc2NDMwNjcxNnww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 6,
    name: '홈즈앤루팡 보드게임카페 영통점',
    category: '방탈출',
    rating: 4.7,
    distance: '2.1km',
    image: 'https://images.unsplash.com/photo-1574082976357-aa03ff15a5f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21pYyUyMGJvb2slMjBjYWZlfGVufDF8fHx8MTc2NDMwNjcxNnww&ixlib=rb-4.1.0&q=80&w=1080',
  },
];

const savedGames = [
  {
    id: 1,
    name: '코드네임',
    players: '4-8명',
    difficulty: '쉬움',
    playtime: '15-30분',
    image: 'https://images.unsplash.com/photo-1661114544823-094e2aaccf94?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib2FyZCUyMGdhbWUlMjBib3h8ZW58MXx8fHwxNzY0MzA5MTM4fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 2,
    name: '스플렌더',
    players: '2-4명',
    difficulty: '보통',
    playtime: '30-45분',
    image: 'https://images.unsplash.com/photo-1661114544823-094e2aaccf94?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib2FyZCUyMGdhbWUlMjBib3h8ZW58MXx8fHwxNzY0MzA5MTM4fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
];

interface MyPageProps {
  persona?: {
    name: string;
    email: string;
    avatar: string;
    level: string;
  };
  darkMode?: boolean;
  onDarkModeChange?: (enabled: boolean) => void;
}

function NavigationBar({ onSettingsClick }: { onSettingsClick?: () => void }) {
  return (
    <div className="absolute bg-background h-[48px] left-0 overflow-clip top-[53px] w-[440px]" data-name="Bars/Navigation bar">
      <p className="absolute font-['SUITE'] leading-[normal] left-[calc(50%+0.5px)] not-italic text-[18px] text-foreground text-center text-nowrap top-[calc(50%-9px)] translate-x-[-50%] whitespace-pre font-bold">
        마이페이지
      </p>
      <button
        onClick={onSettingsClick}
        className="absolute right-[16px] top-[12px] size-[24px] text-foreground hover:text-primary transition-colors"
      >
        <SettingsIcon className="w-full h-full" />
      </button>
    </div>
  );
}

function RewardBadge() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="reward">
      <div className="absolute left-0 size-[20px] top-0">
        <div className="absolute bottom-0 left-[6.7%] right-[6.7%] top-0">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 20">
            <path d={svgPaths.p24f20700} fill="url(#vipGradient)" id="Polygon 2" />
            <defs>
              <linearGradient id="vipGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{ stopColor: '#FFD700', stopOpacity: 1 }} />
                <stop offset="100%" style={{ stopColor: '#FFA500', stopOpacity: 1 }} />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      <p className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-['Montserrat'] text-[10px] text-white text-center font-bold">V</p>
    </div>
  );
}

function Profile({ persona }: MyPageProps) {
  const defaultPersona = {
    name: '보드게임매니아민수님',
    email: 'boardminsu@example.com',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
    level: 'VIP',
  };

  const user = persona || defaultPersona;

  return (
    <div className="absolute bg-background box-border content-stretch flex flex-col gap-[10px] items-center left-1/2 px-[20px] py-[15px] top-[101px] translate-x-[-50%] w-[440px]" data-name="profile">
      {/* Profile Image */}
      <div className="relative shrink-0 size-[112px] rounded-full overflow-hidden">
        <ImageWithFallback
          src={user.avatar}
          alt="Profile"
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>

      {/* Nickname with Badge */}
      <div className="content-stretch flex gap-[4px] items-center">
        <RewardBadge />
        <p className="font-['SUITE'] text-[24px] text-foreground text-center">{user.name}</p>
      </div>

      {/* Email */}
      <p className="font-['SUITE'] text-[15px] text-muted-foreground">{user.email}</p>

      {/* 포인트/등급/뱃지/미션 요약 */}
      <div className="w-full px-4 py-2 bg-muted rounded-lg border border-border">
        <p className="font-['SUITE'] text-[13px] text-foreground text-center">
          💎VIP등급 · <span className="text-primary">23,400P</span> · 🎖️ 후기왕 · 미션1개 진행중
        </p>
      </div>

      {/* Grade Notice */}
      <button className="content-stretch flex items-center gap-1 hover:opacity-70 transition-opacity">
        <p className="font-['SUITE'] text-[14px] text-foreground">등급 안내 보기</p>
        <div className="size-[18px]">
          <ChevronRight className="w-full h-full" strokeWidth={1.5} />
        </div>
      </button>

      {/* Edit Profile Button */}
      <button className="bg-background border border-foreground h-[32px] rounded-[15px] w-[140px] hover:bg-muted transition-colors">
        <p className="font-['SUITE'] text-[16px] text-foreground">프로필 편집</p>
      </button>
    </div>
  );
}

function QuickMenuButton({ icon, label, active = false, onClick }: { icon: React.ReactNode; label: string; active?: boolean; onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className="flex-1 box-border content-stretch flex flex-col gap-[10px] items-center justify-center px-[9px] py-[22px]"
    >
      <div className={`size-[24px] ${active ? 'text-primary' : 'text-muted-foreground'}`}>
        {icon}
      </div>
      <p className={`font-['SUITE'] text-[14px] ${active ? 'text-foreground' : 'text-muted-foreground'}`}>
        {label}
      </p>
    </button>
  );
}

function QuickMenu() {
  return (
    <div className="absolute bg-background h-[94px] left-0 top-[382px] w-[440px]" data-name="quick-menu">
      <div className="content-stretch flex items-center w-full h-full px-[23px]">
        <QuickMenuButton
          icon={
            <svg className="block size-full" fill="none" viewBox="0 0 24 24">
              <path d={svgPaths.p99277c0} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
          }
          label="예약내역"
        />
        <div className="w-[1px] h-[60px] bg-border" />
        <QuickMenuButton
          icon={
            <svg className="block size-full" fill="none" viewBox="0 0 24 24">
              <path d={svgPaths.p102b6500} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
          }
          label="나의 주문내역"
        />
        <div className="w-[1px] h-[60px] bg-border" />
        <QuickMenuButton
          icon={
            <svg className="block size-full" fill="none" viewBox="0 0 24 24">
              <path d={svgPaths.p3f86cd40} fill="currentColor" />
            </svg>
          }
          label="찜한 항목"
          active={true}
        />
        <div className="w-[1px] h-[60px] bg-border" />
        <QuickMenuButton
          icon={
            <svg className="block size-full" fill="none" viewBox="0 0 24 24">
              <g>
                <path d={svgPaths.p3c563480} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d={svgPaths.p3cccb600} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </g>
            </svg>
          }
          label="최근 본 항목"
        />
      </div>
    </div>
  );
}

function CategoryTab({ label, active = false, onClick }: { label: string; active?: boolean; onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`box-border content-stretch flex gap-[10px] items-center justify-center px-[32px] py-[9px] relative shrink-0 w-[110px] ${active ? 'border-b-[3px] border-foreground' : ''
        }`}
    >
      <p className={`font-['SUITE'] text-[18px] text-center ${active ? 'text-foreground' : 'text-muted-foreground'}`}>
        {label}
      </p>
    </button>
  );
}

function CategoryTabs({ activeTab, onTabChange }: { activeTab: string; onTabChange: (tab: string) => void }) {
  return (
    <div className="absolute bg-background h-[50px] left-0 top-[476px] w-[440px]">
      <div className="content-stretch flex items-center w-full h-full">
        <CategoryTab label="매장" active={activeTab === 'store'} onClick={() => onTabChange('store')} />
        <CategoryTab label="게임" active={activeTab === 'game'} onClick={() => onTabChange('game')} />
        <CategoryTab label="테마" active={activeTab === 'theme'} onClick={() => onTabChange('theme')} />
        <CategoryTab label="작품" active={activeTab === 'work'} onClick={() => onTabChange('work')} />
      </div>
    </div>
  );
}

function StoreCard({ store }: { store: typeof savedStores[0] }) {
  return (
    <div className="bg-background rounded-[10px] overflow-hidden mb-4 shadow-sm border border-border">
      {/* Image */}
      <div className="relative w-full h-[146px] overflow-hidden">
        <ImageWithFallback
          src={store.image}
          alt={store.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20" />
        <button className="absolute bottom-[10px] right-[10px] size-[24px] text-primary">
          <Heart className="w-full h-full fill-current" />
        </button>
      </div>

      {/* Info */}
      <div className="bg-muted p-4">
        <h3 className="font-['SUITE'] text-[16px] text-foreground mb-1">{store.name}</h3>
        <div className="flex items-center justify-between mb-3">
          <span className="font-['SUITE'] text-[13px] text-muted-foreground">{store.category}</span>
          <div className="flex items-center gap-2">
            <span className="font-['SUITE'] text-[13px] text-foreground">⭐ {store.rating}</span>
            <span className="font-['SUITE'] text-[13px] text-muted-foreground">{store.distance}</span>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-2">
          <button className="flex-1 bg-background border border-muted-foreground h-[44px] rounded-[6px] hover:bg-muted transition-colors">
            <p className="font-['SUITE'] text-[16px] text-muted-foreground">상세보기</p>
          </button>
          <button className="flex-1 bg-accent h-[44px] rounded-[6px] hover:bg-accent/90 transition-colors">
            <p className="font-['SUITE'] text-[16px] text-accent-foreground">예약하기</p>
          </button>
        </div>
      </div>
    </div>
  );
}

function GameCard({ game }: { game: typeof savedGames[0] }) {
  return (
    <div className="bg-background rounded-[10px] overflow-hidden mb-4 shadow-sm border border-border">
      {/* Image */}
      <div className="relative w-full h-[146px] overflow-hidden">
        <ImageWithFallback
          src={game.image}
          alt={game.name}
          className="w-full h-full object-cover"
        />
        <button className="absolute bottom-[10px] right-[10px] size-[24px] text-primary">
          <Heart className="w-full h-full fill-current" />
        </button>
      </div>

      {/* Info */}
      <div className="bg-muted p-4">
        <h3 className="font-['SUITE'] text-[16px] text-foreground mb-2">{game.name}</h3>
        <div className="flex flex-col gap-1 mb-3">
          <div className="flex items-center justify-between">
            <span className="font-['SUITE'] text-[13px] text-muted-foreground">인원</span>
            <span className="font-['SUITE'] text-[13px] text-foreground">{game.players}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-['SUITE'] text-[13px] text-muted-foreground">난이도</span>
            <span className="font-['SUITE'] text-[13px] text-foreground">{game.difficulty}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-['SUITE'] text-[13px] text-muted-foreground">플레이타임</span>
            <span className="font-['SUITE'] text-[13px] text-foreground">{game.playtime}</span>
          </div>
        </div>

        {/* Button */}
        <button className="w-full bg-accent h-[44px] rounded-[6px] hover:bg-accent/90 transition-colors flex items-center justify-center gap-1">
          <p className="font-['SUITE'] text-[16px] text-accent-foreground">이 게임 보유 매장 보기</p>
          <ChevronRight className="w-4 h-4 text-accent-foreground" />
        </button>
      </div>
    </div>
  );
}

export function MyPage({ persona, darkMode = false, onDarkModeChange }: MyPageProps) {
  const [activeTab, setActiveTab] = useState('store');
  const [showSettings, setShowSettings] = useState(false);

  if (showSettings) {
    return (
      <Settings
        onBack={() => setShowSettings(false)}
        darkMode={darkMode}
        onDarkModeChange={onDarkModeChange}
      />
    );
  }

  return (
    <div className="bg-background relative w-[440px] h-[956px] mx-auto transition-colors duration-300 overflow-hidden" data-name="06. MyPage">
      <StatusBar />
      <NavigationBar onSettingsClick={() => setShowSettings(true)} />
      <Profile persona={persona} />
      <QuickMenu />
      <CategoryTabs activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Content Area - Scrollable */}
      <div className="absolute left-0 top-[526px] bottom-[117px] w-full overflow-y-auto overflow-x-hidden px-[32px] py-[16px] pb-[120px]">
        {activeTab === 'store' && (
          <div>
            {savedStores.map((store) => (
              <StoreCard key={store.id} store={store} />
            ))}
          </div>
        )}
        {activeTab === 'game' && (
          <div>
            {savedGames.map((game) => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        )}
        {activeTab === 'theme' && (
          <div className="py-8 text-center">
            <p className="font-['SUITE'] text-[14px] text-muted-foreground">찜한 테마가 없습니다</p>
          </div>
        )}
        {activeTab === 'work' && (
          <div className="py-8 text-center">
            <p className="font-['SUITE'] text-[14px] text-muted-foreground">찜한 작품이 없습니다</p>
          </div>
        )}
      </div>

      <HomeIndicator />
    </div>
  );
}