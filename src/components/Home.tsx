import { useState } from 'react';
import svgPaths from "../imports/svg-ixm8pne459";
import { ImageWithFallback } from './figma/ImageWithFallback';
import { LocationModal } from './LocationModal';
import { StatusBar } from './StatusBar';
import { HomeIndicator } from './HomeIndicator';
import { useHorizontalScroll } from '../hooks/useHorizontalScroll';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Calendar, BookOpen, Ticket, Search, ChevronRight, Sparkles, Bell } from 'lucide-react';

interface HomeProps {
  onNavigate?: (page: string) => void;
  userNickname?: string;
  persona?: 'guest' | 'minsoo' | 'jihye' | 'soyeon';
}

interface StoreCardProps {
  category: string;
  name: string;
  distance: string;
  rating: number;
  reviewCount: number;
  badges: string[];
  imageUrl: string;
  address?: string;
  openStatus?: string;
}

// 기존 데이터 유지 + 추가
const MOCK_STORES_DATA: Record<string, StoreCardProps[]> = {
  '서울·강남역': [
    {
      category: '보드게임',
      name: '보드게임카페 레드버튼 강남점',
      distance: '300m',
      rating: 4.69,
      reviewCount: 4624,
      badges: ['쿠폰', '패키지'],
      imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&type=w560_sharpen&src=https%3A%2F%2Fldb-phinf.pstatic.net%2F20200714_191%2F1594692117518m98Pf_PNG%2FSD4j7Ov_QKqYplhzyVAMOQUl.png',
      address: '서울 강남구 강남대로 442 1층',
      openStatus: '영업 전 · 13:00에 영업 시작'
    },
    {
      category: '보드게임',
      name: '보드게임카페 레드버튼 시네마강남',
      distance: '450m',
      rating: 4.52,
      reviewCount: 2341,
      badges: ['무료체험', '쿠폰'],
      imageUrl: 'https://search.pstatic.net/common/?autoRotate=true&type=w560_sharpen&src=https%3A%2F%2Fldb-phinf.pstatic.net%2F20240819_135%2F1724053307920mIkw2_JPEG%2F_KSL2848.jpg',
      address: '서울 강남구 테헤란로 123',
      openStatus: '영업 중 · 23:00에 영업 종료'
    },
    {
      category: '방탈출',
      name: '미스터리룸 강남점',
      distance: '620m',
      rating: 4.81,
      reviewCount: 3892,
      badges: ['패키지', '쿠폰'],
      imageUrl: '',
      address: '서울 강남구 역삼동 789-12',
      openStatus: '영업 중 · 22:00에 영업 종료'
    },
    {
      category: '보드게임',
      name: '게임홀릭 강남점',
      distance: '720m',
      rating: 4.75,
      reviewCount: 3156,
      badges: ['쿠폰', '무료체험'],
      imageUrl: 'https://images.unsplash.com/photo-1559149811-7f3865354317?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib2FyZCUyMGdhbWUlMjBjYWZlfGVufDF8fHx8MTc2NDI5ODU1Mnww&ixlib=rb-4.1.0&q=80&w=1080',
      address: '서울 강남구 강남대로 556',
      openStatus: '영업 중 · 22:00에 영업 종료'
    },
    {
      category: '방탈출',
      name: '넥스트이스케이프 강남점',
      distance: '850m',
      rating: 4.88,
      reviewCount: 5231,
      badges: ['패키지'],
      imageUrl: 'https://images.unsplash.com/photo-1569002925653-ed18f55d7292?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlc2NhcGUlMjByb29tfGVufDF8fHx8MTc2NDI5ODU1Mnww&ixlib=rb-4.1.0&q=80&w=1080',
      address: '서울 강남구 논현동 123-45',
      openStatus: '영업 중 · 23:00에 영업 종료'
    },
    {
      category: '보드게임',
      name: '보드마스터 강남점',
      distance: '920m',
      rating: 4.63,
      reviewCount: 2789,
      badges: ['쿠폰'],
      imageUrl: 'https://images.unsplash.com/photo-1559149811-7f3865354317?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib2FyZCUyMGdhbWUlMjBjYWZlfGVufDF8fHx8MTc2NDI5ODU1Mnww&ixlib=rb-4.1.0&q=80&w=1080',
      address: '서울 강남구 삼성동 234-56',
      openStatus: '영업 중 · 24:00에 영업 종료'
    },
    {
      category: '방탈출',
      name: '스토리룸 강남점',
      distance: '1.1km',
      rating: 4.72,
      reviewCount: 4156,
      badges: ['패키지', '쿠폰'],
      imageUrl: 'https://images.unsplash.com/photo-1569002925653-ed18f55d7292?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlc2NhcGUlMjByb29tfGVufDF8fHx8MTc2NDI5ODU1Mnww&ixlib=rb-4.1.0&q=80&w=1080',
      address: '서울 강남구 역삼동 678-90',
      openStatus: '영업 중 · 22:00에 영업 종료'
    },
    {
      category: '만화카페',
      name: '코믹스라운지 강남점',
      distance: '580m',
      rating: 4.58,
      reviewCount: 1892,
      badges: ['쿠폰'],
      imageUrl: 'https://images.unsplash.com/photo-1574082976357-aa03ff15a5f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21pYyUyMGJvb2slMjBjYWZlfGVufDF8fHx8MTc2NDMwNjcxNnww&ixlib=rb-4.1.0&q=80&w=1080',
      address: '서울 강남구 테헤란로 58',
      openStatus: '영업 중 · 24:00에 영업 종료'
    },
  ],
};

// 페르소나별 이벤트
const getEventsForPersona = (persona: 'guest' | 'minsoo' | 'jihye' | 'soyeon') => {
  if (persona === 'guest') {
    return [
      { title: '신규 회원 특별 쿠폰', description: '첫 예약 시 30% 할인', bgColor: 'linear-gradient(135deg, #FF6F00 0%, #FF3D00 100%)', emoji: '🎉' },
      { title: '회원가입 포인트 증정', description: '가입 즉시 10,000P 지급', bgColor: 'linear-gradient(135deg, #8BC34A 0%, #689F38 100%)', emoji: '💰' },
      { title: '첫 리뷰 작성 이벤트', description: '리뷰 작성 시 5,000P 추가', bgColor: 'linear-gradient(135deg, #9C27B0 0%, #7B1FA2 100%)', emoji: '✨' },
      { title: '친구 초대 이벤트', description: '친구 초대 시 양쪽 모두 5,000P', bgColor: 'linear-gradient(135deg, #4CAF50 0%, #388E3C 100%)', emoji: '🎁' },
      { title: '오늘의 신규 매장 탐색', description: '새로 입점한 매장 확인하기', bgColor: 'linear-gradient(135deg, #00BCD4 0%, #0097A7 100%)', emoji: '🏪' },
      { title: '앱 설치 감사 쿠폰', description: '다운로드 기념 2,000P', bgColor: 'linear-gradient(135deg, #FF5722 0%, #E64A19 100%)', emoji: '📱' },
      { title: '인기 매장 TOP 10', description: '지금 가장 핫한 매장은?', bgColor: 'linear-gradient(135deg, #673AB7 0%, #512DA8 100%)', emoji: '🔥' },
      { title: '카테고리별 추천', description: '취향에 맞는 매장 찾기', bgColor: 'linear-gradient(135deg, #E91E63 0%, #C2185B 100%)', emoji: '🎯' },
      { title: '주말 특가 혜택', description: '이번 주말 한정 특가', bgColor: 'linear-gradient(135deg, #FFC107 0%, #FF9800 100%)', emoji: '⏰' },
      { title: '프릿 앱 사용법', description: '처음 사용하시나요? 가이드 확인', bgColor: 'linear-gradient(135deg, #607D8B 0%, #455A64 100%)', emoji: '📖' },
    ];
  } else if (persona === 'minsoo') {
    return [
      { title: '보드게임 룰 북 무료 제공', description: '인기 게임 20종 룰 가이드', bgColor: 'linear-gradient(135deg, #8BC34A 0%, #689F38 100%)', emoji: '📚' },
      { title: '방탈출 테마 추천 이벤트', description: 'AI가 추천하는 나만의 테마', bgColor: 'linear-gradient(135deg, #003366 0%, #001f3f 100%)', emoji: '🎯' },
      { title: '단체 예약 특별 할인', description: '6인 이상 단체 20% 추가 할인', bgColor: 'linear-gradient(135deg, #FF6F00 0%, #FF3D00 100%)', emoji: '👥' },
      { title: '보드게임 마스터 챌린지', description: '게임 승리 시 포인트 적립', bgColor: 'linear-gradient(135deg, #FFC107 0%, #FF9800 100%)', emoji: '🏆' },
      { title: '신작 보드게임 체험 이벤트', description: '최신 게임 무료 체험 기회', bgColor: 'linear-gradient(135deg, #9C27B0 0%, #7B1FA2 100%)', emoji: '✨' },
      { title: '방탈출 연속 예약 할인', description: '2회 이상 예약 시 20% 할인', bgColor: 'linear-gradient(135deg, #673AB7 0%, #512DA8 100%)', emoji: '🎊' },
      { title: '포인트 2배 적립 이벤트', description: '이번 주말 한정 특별 혜택', bgColor: 'linear-gradient(135deg, #FF9800 0%, #F57C00 100%)', emoji: '🔥' },
      { title: '평일 오후 타임 특가', description: '15:00~18:00 최대 40% 할인', bgColor: 'linear-gradient(135deg, #00BCD4 0%, #0097A7 100%)', emoji: '💎' },
      { title: '리뷰 작성 포인트 증정', description: '리뷰 작성 시 1,000P 지급', bgColor: 'linear-gradient(135deg, #E91E63 0%, #C2185B 100%)', emoji: '💝' },
      { title: '보드게임 VIP 회원 혜택', description: '월 정기권 구매 시 추가 할인', bgColor: 'linear-gradient(135deg, #4CAF50 0%, #388E3C 100%)', emoji: '💳' },
    ];
  } else if (persona === 'jihye') {
    return [
      { title: '방탈출 빠른 예약 혜택', description: '당일 예약 즉시 10% 할인', bgColor: 'linear-gradient(135deg, #003366 0%, #001f3f 100%)', emoji: '⚡' },
      { title: '실시간 취소표 알림', description: 'AI가 알려주는 취소 매장', bgColor: 'linear-gradient(135deg, #FF6F00 0%, #FF3D00 100%)', emoji: '🔔' },
      { title: '방탈출 테마 추천', description: '난이도별 맞춤 테마 추천', bgColor: 'linear-gradient(135deg, #9C27B0 0%, #7B1FA2 100%)', emoji: '🎯' },
      { title: '리뷰 작성 포인트 2배', description: '방탈출 리뷰 작성 시 2,000P', bgColor: 'linear-gradient(135deg, #E91E63 0%, #C2185B 100%)', emoji: '💝' },
      { title: '주말 방탈출 페스티벌', description: '인기 테마 추가 할인 진행', bgColor: 'linear-gradient(135deg, #673AB7 0%, #512DA8 100%)', emoji: '🎊' },
      { title: '신규 테마 오픈 이벤트', description: '이번 주 신규 테마 5종 공개', bgColor: 'linear-gradient(135deg, #00BCD4 0%, #0097A7 100%)', emoji: '🆕' },
      { title: '방탈출 연속 도전 할인', description: '2회 이상 예약 시 25% 할인', bgColor: 'linear-gradient(135deg, #8BC34A 0%, #689F38 100%)', emoji: '🎁' },
      { title: '평일 저녁 타임 특가', description: '18:00~21:00 최대 30% 할인', bgColor: 'linear-gradient(135deg, #FF9800 0%, #F57C00 100%)', emoji: '🌙' },
      { title: '포인트 적립 2배', description: '이번 주말 포인트 2배 적립', bgColor: 'linear-gradient(135deg, #FFC107 0%, #FF9800 100%)', emoji: '💰' },
      { title: '친구와 함께 할인', description: '2인 이상 예약 시 추가 할인', bgColor: 'linear-gradient(135deg, #4CAF50 0%, #388E3C 100%)', emoji: '👫' },
    ];
  } else { // soyeon
    return [
      { title: '만화카페 신간 도착', description: '이번 주 신간 100권 업데이트', bgColor: 'linear-gradient(135deg, #9C27B0 0%, #7B1FA2 100%)', emoji: '📚' },
      { title: '무제한 이용권 특가', description: '3시간 → 5시간 무료 연장', bgColor: 'linear-gradient(135deg, #FF5722 0%, #E64A19 100%)', emoji: '⏰' },
      { title: '만화카페 도서 검색', description: '원하는 작품 위치/재고 확인', bgColor: 'linear-gradient(135deg, #8BC34A 0%, #689F38 100%)', emoji: '🔍' },
      { title: '할인 쿠폰 모음', description: '이번 달 사용 가능한 쿠폰 확인', bgColor: 'linear-gradient(135deg, #FF6F00 0%, #FF3D00 100%)', emoji: '🎫' },
      { title: '포인트 2배 적립', description: '만화카페 이용 시 포인트 2배', bgColor: 'linear-gradient(135deg, #FFC107 0%, #FF9800 100%)', emoji: '💰' },
      { title: '신작 만화 미리보기', description: '출간 전 신작 미리 읽기', bgColor: 'linear-gradient(135deg, #E91E63 0%, #C2185B 100%)', emoji: '✨' },
      { title: '작가 사인회 이벤트', description: '인기 작가 사인회 안내', bgColor: 'linear-gradient(135deg, #673AB7 0%, #512DA8 100%)', emoji: '✍️' },
      { title: '평일 오후 타임 할인', description: '14:00~18:00 최대 40% 할인', bgColor: 'linear-gradient(135deg, #00BCD4 0%, #0097A7 100%)', emoji: '💎' },
      { title: '친구 초대 이벤트', description: '친구 초대 시 양쪽 5,000P', bgColor: 'linear-gradient(135deg, #4CAF50 0%, #388E3C 100%)', emoji: '🎁' },
      { title: '리뷰 작성 포인트', description: '만화카페 리뷰 작성 시 2,000P', bgColor: 'linear-gradient(135deg, #003366 0%, #001f3f 100%)', emoji: '💝' },
    ];
  }
};

const quickActions = [
  { icon: Calendar, label: '빠른 예약', color: 'bg-blue-500' },
  { icon: BookOpen, label: '보드게임 룰 보기', color: 'bg-green-500' },
  { icon: Ticket, label: '방탈출 테마 추천', color: 'bg-orange-500' },
  { icon: Search, label: '만화카페 도서 검색', color: 'bg-purple-500' },
];

// 패키지 추가
const packages = [
  { title: '[보드게임 + 방탈출] 오후 데이트 패키지', subtitle: '2인 · 최대 30% 할인', stores: '5곳' },
  { title: '[만화카페 + 보드게임] 종일 패키지', subtitle: '1~2인 · 최대 25% 할인', stores: '8곳' },
  { title: '[보드게임 카페] 단체 플레이 패키지', subtitle: '4~6인 · 최대 35% 할인', stores: '12곳' },
  { title: '[방탈출 연속] 테마 투어 패키지', subtitle: '2~4인 · 2회 이상 20% 할인', stores: '7곳' },
  { title: '[보드게임] VIP 회원 전용 패키지', subtitle: '무제한 이용 · 월 정기권', stores: '15곳' },
  { title: '[방탈출 + 식사] 올인원 패키지', subtitle: '4인 기준 · 저녁 포함', stores: '9곳' },
  { title: '[보드게임 마라톤] 주말 특별 패키지', subtitle: '종일 이용 · 간식 포함', stores: '11곳' },
];

// 인기 보드게임 추가
const popularGames = [
  { name: '카탄', image: 'https://images.unsplash.com/photo-1559149811-7f3865354317?w=100&h=100&fit=crop' },
  { name: '스플렌더', image: 'https://images.unsplash.com/photo-1559149811-7f3865354317?w=100&h=100&fit=crop' },
  { name: '코드네임', image: 'https://images.unsplash.com/photo-1559149811-7f3865354317?w=100&h=100&fit=crop' },
  { name: '디셉션', image: 'https://images.unsplash.com/photo-1559149811-7f3865354317?w=100&h=100&fit=crop' },
  { name: '아줄', image: 'https://images.unsplash.com/photo-1559149811-7f3865354317?w=100&h=100&fit=crop' },
  { name: '티켓 투 라이드', image: 'https://images.unsplash.com/photo-1559149811-7f3865354317?w=100&h=100&fit=crop' },
  { name: '윙스팬', image: 'https://images.unsplash.com/photo-1559149811-7f3865354317?w=100&h=100&fit=crop' },
  { name: '팬데믹', image: 'https://images.unsplash.com/photo-1559149811-7f3865354317?w=100&h=100&fit=crop' },
];

// 방탈출 테마 추가
const escapeThemes = [
  { name: '타임캡슐', difficulty: '중', horror: '하' },
  { name: '미스터리 하우스', difficulty: '상', horror: '중' },
  { name: '좀비 아포칼립스', difficulty: '상', horror: '상' },
  { name: '해리포터 마법 학교', difficulty: '중', horror: '무' },
  { name: '범죄 현장 조사', difficulty: '상', horror: '하' },
  { name: '우주 스테이션 탈출', difficulty: '중', horror: '중' },
  { name: '뱀파이어의 성', difficulty: '상', horror: '상' },
];

// 공지사항 추가
const announcements = [
  { title: '신규 제휴 : 보드게임카페 레드버튼 홍대점 오픈', date: '2025.12.01' },
  { title: '앱 v1.1 업데이트 안내', date: '2025.11.28' },
  { title: '12월 방탈출 신규 테마 5종 추가!', date: '2025.11.28' },
  { title: '보드게임 룰 북 PDF 다운로드 서비스 시작', date: '2025.11.22' },
  { title: '겨울 시즌 할인 이벤트 안내', date: '2025.10.20' },
  { title: '주말 예약 혼잡 시간대 안내', date: '2025.08.16' },
  { title: '포인트 적립 정책 변경 안내', date: '2025.08.07' },
];

// 와이어프레임 컴포넌트들
function ChevronDown() {
  return (
    <div className="absolute left-[92px] size-[18px] top-1/2 translate-y-[-50%]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g>
          <path d="M4.5 6.75L9 11.25L13.5 6.75" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function LucideBell() {
  return (
    <div className="absolute right-0 size-[24px] top-0">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g>
          <path d={svgPaths.p6420300} stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function BarsNavigationBar({ currentLocation, onLocationClick }: { currentLocation: string; onLocationClick: () => void }) {
  return (
    <div className="absolute bg-white h-[48px] left-0 overflow-clip top-[53px] w-[440px]">
      <div className="absolute h-[24px] left-[32px] top-[12px] w-[376px]">
        <LucideBell />
        <ChevronDown />
      </div>
      <button onClick={onLocationClick} className="absolute font-['SUITE'] leading-[normal] left-[32px] not-italic text-[18px] text-black text-nowrap top-[calc(50%-11px)] whitespace-pre">
        {currentLocation}
      </button>
    </div>
  );
}

function Menu({ label, selected, onClick }: { label: string; selected: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick} className="relative h-[49px] shrink-0 w-[110px]">
      <p className={`font-['SUITE'] leading-[normal] not-italic relative shrink-0 text-[18px] text-center text-nowrap whitespace-pre ${selected ? 'text-black' : 'text-[#999999]'}`}>
        {label}
      </p>
    </button>
  );
}

function Category({ selected, onSelect }: { selected: string; onSelect: (cat: string) => void }) {
  const categories = ['전체', '보드게임', '방탈출', '만화카페'];
  return (
    <div className="absolute content-stretch flex items-center left-[32px] top-[121px]">
      {categories.map(cat => (
        <Menu key={cat} label={cat} selected={selected === cat} onClick={() => onSelect(cat)} />
      ))}
    </div>
  );
}

export function Home({ userNickname = '게스트', persona = 'guest' }: HomeProps) {
  const [currentLocation, setCurrentLocation] = useState('서울·강남역');
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);

  // 페르소나별 기본 카테고리
  const getDefaultCategory = () => {
    if (persona === 'minsoo') return '보드게임';
    if (persona === 'jihye') return '방탈출';
    if (persona === 'soyeon') return '만화카페';
    return '전체';
  };

  const [selectedCategory, setSelectedCategory] = useState(getDefaultCategory());
  const storeScrollRef = useHorizontalScroll<HTMLDivElement>();
  const eventScrollRef = useHorizontalScroll<HTMLDivElement>();
  const packageScrollRef = useHorizontalScroll<HTMLDivElement>();

  const stores = MOCK_STORES_DATA[currentLocation] || [];
  const filteredStores = selectedCategory === '전체'
    ? stores
    : stores.filter(store => store.category === selectedCategory);

  const events = getEventsForPersona(persona);

  // 페르소나별 AI 챗봇 문구
  const getAIChatbotDescription = () => {
    if (persona === 'minsoo') return '"게임 룰 설명", "점수 계산", "팀 추천 게임" 등';
    if (persona === 'jihye') return '"취소표", "빠른 예약", "테마 추천" 등';
    if (persona === 'soyeon') return '"신간 재고", "위치 검색", "할인 정보" 등';
    return '"매장 찾기", "혜택 확인", "인기 게임" 등';
  };

  // 페르소나별 닉네임 처리 - userNickname을 그대로 사용
  const getDisplayName = () => {
    return userNickname;
  };

  return (
    <div className="bg-white relative size-full">
      <BarsNavigationBar currentLocation={currentLocation} onLocationClick={() => setIsLocationModalOpen(true)} />
      <StatusBar />
      <Category selected={selectedCategory} onSelect={setSelectedCategory} />

      {/* Inner - 스크롤 가능한 컨텐츠 */}
      <div className="absolute h-[858px] left-0 overflow-x-clip overflow-y-auto top-[181px] w-[440px]">
        <div className="px-[32px] pb-[120px]">

          {/* 사용자 인사말 */}
          <div className="mb-6">
            <h1 className="font-['SUITE'] text-black mb-1">
              안녕하세요, <span className="text-[#FF6F00] font-bold">{getDisplayName()}</span>님!
            </h1>
            <p className="font-['SUITE'] text-[14px] text-[#666666]">
              오늘은 어디로 떠나볼까요?
            </p>
          </div>

          {/* AI 챗봇 빠른 추천 배너 */}
          <div className="mb-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-[16px] p-4 cursor-pointer hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-2xl">
                🤖
              </div>
              <div className="flex-1">
                <p className="font-['SUITE'] text-white mb-1">AI 챗봇에게 물어보세요!</p>
                <p className="font-['SUITE'] text-[12px] text-white/80">
                  {getAIChatbotDescription()}
                </p>
              </div>
              <Sparkles className="w-6 h-6 text-yellow-300" />
            </div>
          </div>

          {/* 섹션 1: 내 주변 추천 매장 */}
          <div className="mb-8">
            <h2 className="font-['SUITE'] text-[20px] text-black mb-3 font-bold">내 주변 추천 매장</h2>
            <div ref={storeScrollRef} className="flex gap-4 overflow-x-auto -mx-[32px] px-[32px]" style={{ scrollbarWidth: 'none' }}>
              {filteredStores.map((store, idx) => (
                <div key={idx} className="flex-shrink-0 w-[376px] bg-white rounded-[8px] overflow-hidden border border-[#E5E5E5]">
                  <div className="relative h-[190px] bg-[#F5F5F5]">
                    <ImageWithFallback
                      src={store.imageUrl}
                      alt={store.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/20" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-['SUITE'] text-[24px] text-black mb-2">{store.name}</h3>
                    <p className="font-['SUITE'] text-[14px] text-black mb-2">
                      거리 {store.distance} · ★{store.rating} ({store.reviewCount})
                    </p>
                    <div className="flex items-center justify-between">
                      <Button size="sm">예약</Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 섹션 2: 오늘의 혜택 */}
          <div className="mb-8">
            <h2 className="font-['SUITE'] text-[20px] text-black mb-3 font-bold">오늘의 혜택</h2>
            <div ref={eventScrollRef} className="flex gap-3 overflow-x-auto pb-2 -mx-[32px] px-[32px]" style={{ scrollbarWidth: 'none' }}>
              {events.map((event, idx) => (
                <div
                  key={idx}
                  className="flex-shrink-0 w-[340px] rounded-[12px] p-5 text-white flex flex-col justify-between"
                  style={{ background: event.bgColor, minHeight: '140px' }}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="font-['SUITE'] text-[16px] mb-1">{event.title}</p>
                      <p className="font-['SUITE'] text-[14px] mb-3 opacity-90">{event.description}</p>
                      <button className="px-4 py-2 bg-white/20 backdrop-blur-sm text-white rounded-[6px] font-['SUITE'] text-[13px]">
                        자세히 보기
                      </button>
                    </div>
                    <div className="text-[40px] ml-3">{event.emoji}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 섹션 3: 퀵 액션 */}
          <div className="mb-8">
            <h2 className="font-['SUITE'] text-[20px] text-black mb-3 font-bold">빠른 메뉴</h2>
            <div className="grid grid-cols-2 gap-3">
              {quickActions.map((action, idx) => (
                <button
                  key={idx}
                  className="flex flex-col items-center justify-center h-[100px] bg-white border border-[#E5E5E5] rounded-[12px]"
                >
                  <div className={`w-12 h-12 ${action.color} rounded-full flex items-center justify-center mb-2`}>
                    <action.icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="font-['SUITE'] text-[14px] text-black">{action.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 섹션 4: 패키지로 더 알뜰하게 */}
          <div className="mb-8">
            <h2 className="font-['SUITE'] text-[20px] text-black mb-3 font-bold">패키지로 더 알뜰하게</h2>
            <div ref={packageScrollRef} className="flex gap-3 overflow-x-auto -mx-[32px] px-[32px]" style={{ scrollbarWidth: 'none' }}>
              {packages.map((pkg, idx) => (
                <div key={idx} className="flex-shrink-0 w-[320px] bg-white border border-[#E5E5E5] rounded-[12px] p-4">
                  <h3 className="font-['SUITE'] text-[16px] text-black mb-1">{pkg.title}</h3>
                  <p className="font-['SUITE'] text-[14px] text-[#666666] mb-1">{pkg.subtitle}</p>
                  <p className="font-['SUITE'] text-[12px] text-[#999999] mb-3">사용 가능 매장 {pkg.stores}</p>
                  <div className="flex gap-2">
                    <Button size="sm" className="flex-1">예약하기</Button>
                    <Button size="sm" variant="outline">자세히</Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 섹션 5: 인기 콘텐츠 */}
          <div className="mb-8">
            <h2 className="font-['SUITE'] text-[20px] text-black mb-3 font-bold">인기 콘텐츠</h2>

            {/* 블록1: 요즘 인기 보드게임 */}
            <div className="mb-4">
              <h3 className="font-['SUITE'] text-[16px] text-black mb-2 font-bold">요즘 인기 보드게임</h3>
              <div className="flex gap-3 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
                {popularGames.map((game, idx) => (
                  <div key={idx} className="flex-shrink-0 w-[100px]">
                    <div className="w-[100px] h-[100px] bg-[#F5F5F5] rounded-[8px] mb-2">
                      <ImageWithFallback
                        src={game.image}
                        alt={game.name}
                        className="w-full h-full object-cover rounded-[8px]"
                      />
                    </div>
                    <p className="font-['SUITE'] text-[12px] text-black text-center">{game.name}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 블록2: 인기 방탈출 테마 */}
            <div className="mb-4">
              <h3 className="font-['SUITE'] text-[16px] text-black mb-2 font-bold">인기 방탈출 테마</h3>
              <div className="space-y-2">
                {escapeThemes.map((theme, idx) => (
                  <div key={idx} className="bg-white border border-[#E5E5E5] rounded-[8px] p-3 flex items-center justify-between">
                    <span className="font-['SUITE'] text-[14px] text-black">{theme.name}</span>
                    <div className="flex gap-2">
                      <span className="font-['SUITE'] text-[11px] text-[#666666]">난이도: {theme.difficulty}</span>
                      <span className="font-['SUITE'] text-[11px] text-[#666666]">공포: {theme.horror}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 블록3: 인기 만화카페 & 작품 - 페르소나별 처리 */}
            <div>
              <h3 className="font-['SUITE'] text-[16px] text-black mb-2 font-bold">인기 만화카페 & 작품</h3>
              {(persona === 'minsoo' || persona === 'jihye') ? (
                <div className="bg-[#F5F5F5] border border-[#E5E5E5] rounded-[8px] p-4 text-center">
                  <p className="font-['SUITE'] text-[14px] text-[#666666]">
                    만화카페는 이용하지 않으시네요!
                  </p>
                  <p className="font-['SUITE'] text-[12px] text-[#999999] mt-1">
                    다른 콘텐츠를 확인해보세요 😊
                  </p>
                </div>
              ) : (
                <div className="bg-white border border-[#E5E5E5] rounded-[8px] p-3">
                  <p className="font-['SUITE'] text-[14px] text-black mb-2">코믹스라운지 신촌점</p>
                  <div className="flex gap-2">
                    <span className="px-2 py-1 bg-[#F5F5F5] rounded-[4px] font-['SUITE'] text-[12px] text-black">원피스</span>
                    <span className="px-2 py-1 bg-[#F5F5F5] rounded-[4px] font-['SUITE'] text-[12px] text-black">나루토</span>
                    <span className="px-2 py-1 bg-[#F5F5F5] rounded-[4px] font-['SUITE'] text-[12px] text-black">귀멸의 칼날</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* 섹션 6: 공지/업데이트 */}
          <div>
            <h2 className="font-['SUITE'] text-[20px] text-black mb-3 font-bold ">공지사항</h2>
            <div className="space-y-2">
              {announcements.map((ann, idx) => (
                <button
                  key={idx}
                  className="w-full bg-white border border-[#E5E5E5] rounded-[8px] p-3 flex items-center justify-between"
                >
                  <div className="text-left">
                    <p className="font-['SUITE'] text-[14px] text-black mb-1">{ann.title}</p>
                    <p className="font-['SUITE'] text-[12px] text-[#999999]">{ann.date}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-[#999999]" />
                </button>
              ))}
            </div>
          </div>

        </div>
      </div>

      <LocationModal
        isOpen={isLocationModalOpen}
        onClose={() => setIsLocationModalOpen(false)}
        currentLocation={currentLocation}
        onSelectLocation={setCurrentLocation}
      />

      <HomeIndicator />
    </div>
  );
}