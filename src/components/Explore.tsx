import { useState } from 'react';
import svgPaths from "../imports/svg-blfapm75pk";
import { ImageWithFallback } from './figma/ImageWithFallback';
import { StatusBar } from './StatusBar';
import { HomeIndicator } from './HomeIndicator';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Star, MapPin } from 'lucide-react';

export function Explore() {
  const [selectedCategory, setSelectedCategory] = useState('board');
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [selectedLocation, setSelectedLocation] = useState('서울 전체');
  const [sortBy, setSortBy] = useState('distance');
  const [showFilterModal, setShowFilterModal] = useState(false);

  // Mock data for stores - 기존 데이터 유지
  const stores = [
    {
      id: 1,
      category: 'board',
      name: 'OO카페 홍대점',
      distance: '500m',
      rating: 4.6,
      reviews: 95,
      coupons: '평일 10%',
      points: true,
      badges: ['무료체험', '패키지'],
      image: 'https://images.unsplash.com/photo-1559149811-7f3865354317?w=400',
      address: '서울 마포구 홍대입구역 2번 출구',
      openNow: true,
    },
    {
      id: 2,
      category: 'board',
      name: '보드게임 플레이타임',
      distance: '1.2km',
      rating: 4.8,
      reviews: 142,
      coupons: '쿠폰 있음',
      points: true,
      badges: ['인기매장'],
      image: 'https://images.unsplash.com/photo-1611891487232-90f2d8c62e10?w=400',
      address: '서울 마포구 연남동',
      openNow: true,
    },
    {
      id: 3,
      category: 'escape',
      name: '미스터리 에스케이프',
      distance: '800m',
      rating: 4.7,
      reviews: 210,
      coupons: '신규 회원 20%',
      points: true,
      badges: ['무료체험', '인기테마'],
      image: 'https://images.unsplash.com/photo-1569002925653-ed18f55d7292?w=400',
      address: '서울 강남구 역삼동',
      openNow: true,
    },
    {
      id: 4,
      category: 'manga',
      name: '코믹스 라운지',
      distance: '1.5km',
      rating: 4.5,
      reviews: 88,
      coupons: '평일 할인',
      points: true,
      badges: ['신간 다수'],
      image: 'https://images.unsplash.com/photo-1574082976357-aa03ff15a5f2?w=400',
      address: '서울 강남구 역삼동',
      openNow: false,
    },
  ];

  const filteredStores = selectedCategory === 'all'
    ? stores
    : stores.filter(store => store.category === selectedCategory);

  // 와이어프레임 컴포넌트들
  function LucideSlidersHorizontal() {
    return (
      <div className="relative size-[24px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
          <g>
            <path d={svgPaths.p246cef00} stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </g>
        </svg>
      </div>
    );
  }

  function LucideChevronDown() {
    return (
      <div className="relative size-[18px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
          <g>
            <path d="M13.5 11.25L9 6.75L4.5 11.25" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </g>
        </svg>
      </div>
    );
  }

  function BarsNavigationBar() {
    return (
      <div className="absolute bg-white h-[48px] left-0 overflow-clip top-[53px] w-[440px]">
        <div className="absolute h-[24px] left-[32px] top-[12px] w-[376px]">
          <button
            onClick={() => setShowFilterModal(true)}
            className="absolute flex items-center justify-center left-[352px] size-[24px] top-0"
          >
            <div className="flex-none rotate-[180deg] scale-y-[-100%]">
              <LucideSlidersHorizontal />
            </div>
          </button>
          <div className="absolute left-[72px] size-[18px] top-[3px]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
              <g>
                <path d="M4.5 6.75L9 11.25L13.5 6.75" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </g>
            </svg>
          </div>
        </div>
        <p className="absolute font-['SUITE'] leading-[normal] left-[32px] not-italic text-[18px] text-black text-nowrap top-[calc(50%-11px)] whitespace-pre">
          {selectedLocation}
        </p>
      </div>
    );
  }

  function Search() {
    return (
      <div className="absolute content-stretch flex gap-[8px] items-center left-[32px] top-[111px] w-[376px]">
        <div className="h-[40px] relative rounded-[2px] shrink-0 w-[376px]">
          <div className="h-[40px] overflow-clip relative rounded-[inherit] w-[376px]">
            <div className="absolute content-stretch flex items-center left-[calc(50%-0.5px)] top-[11px] translate-x-[-50%]">
              <p className="font-['SUITE'] leading-[normal] not-italic relative shrink-0 text-[#999999] text-[14px] text-nowrap whitespace-pre font-regular">
                매장명, 지역, 키워드 검색
              </p>
            </div>
          </div>
          <div aria-hidden="true" className="absolute border border-black border-solid inset-0 pointer-events-none rounded-[2px]" />
        </div>
      </div>
    );
  }

  function Menu({ label, selected, onClick }: { label: string; selected: boolean; onClick: () => void }) {
    return (
      <button
        onClick={onClick}
        className="box-border content-stretch flex gap-[10px] h-[40px] items-center justify-center px-[28px] py-[4px] relative shrink-0 w-[94px]"
      >
        {selected && (
          <div aria-hidden="true" className="absolute border-[0px_0px_3px] border-black border-solid inset-0 pointer-events-none" />
        )}
        <p className={`font-['SUITE'] leading-[normal] not-italic relative shrink-0 text-[18px] text-center text-nowrap whitespace-pre ${selected ? 'text-black' : 'text-[#999999]'
          }`}>
          {label}
        </p>
      </button>
    );
  }

  function Category() {
    const categories = [
      { id: 'all', label: '전체' },
      { id: 'board', label: '보드게임' },
      { id: 'escape', label: '방탈출' },
      { id: 'manga', label: '만화카페' }
    ];

    return (
      <div className="absolute content-stretch flex items-center left-[32px] top-[161px]">
        {categories.map(cat => (
          <Menu
            key={cat.id}
            label={cat.label}
            selected={selectedCategory === cat.id}
            onClick={() => setSelectedCategory(cat.id)}
          />
        ))}
      </div>
    );
  }

  function FilterButton({ label }: { label: string }) {
    return (
      <button className="bg-black h-[40px] overflow-clip relative rounded-[40px] shrink-0 w-[96px]">
        <div className="absolute content-stretch flex items-center left-[calc(50%-0.5px)] top-[11px] translate-x-[-50%]">
          <p className="font-['SUITE'] leading-[normal] not-italic relative shrink-0 text-[14px] text-nowrap text-white whitespace-pre">
            {label}
          </p>
          <div className="flex items-center justify-center relative shrink-0">
            <div className="flex-none scale-y-[-100%]">
              <LucideChevronDown />
            </div>
          </div>
        </div>
      </button>
    );
  }

  function Filter() {
    const filters = ['보드게임', '인원', '장르', '난이도', '소요시간'];

    return (
      <div className="absolute content-stretch flex gap-[8px] items-center left-1/2 top-[211px] translate-x-[-50%] w-[376px] overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
        {filters.map((filter, idx) => (
          <FilterButton key={idx} label={filter} />
        ))}
      </div>
    );
  }

  return (
    <div className="bg-white relative size-full">
      <BarsNavigationBar />
      <StatusBar />

      <div className="absolute h-[956px] left-0 overflow-x-clip overflow-y-auto top-0 w-[440px]">
        <Search />
        <Category />
        <Filter />

        {/* Store List - 기존 데이터 유지 */}
        <div className="absolute top-[271px] left-0 right-0 bottom-[98px] overflow-y-auto px-[32px] py-[16px]">
          {filteredStores.map(store => (
            <div key={store.id} className="mb-[16px] bg-white rounded-[12px] overflow-hidden border border-[#E5E5E5] shadow-sm">
              {/* Store Image */}
              <div className="relative h-[160px] bg-[#F5F5F5]">
                <ImageWithFallback
                  src={store.image}
                  alt={store.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-[12px] left-[12px]">
                  <Badge className="bg-black text-white">
                    [{store.category === 'board' ? '보드게임' : store.category === 'escape' ? '방탈출' : '만화카페'}]
                  </Badge>
                </div>
                {store.badges.map((badge, idx) => (
                  <Badge
                    key={idx}
                    className="absolute top-[12px] bg-[#F5F5F5] text-black"
                    style={{ right: `${12 + idx * 90}px` }}
                  >
                    {badge}
                  </Badge>
                ))}
              </div>

              {/* Store Info */}
              <div className="p-[16px]">
                <div className="flex items-start justify-between mb-[8px]">
                  <div className="flex-1">
                    <h3 className="font-['SUITE'] text-[16px] text-black mb-[4px]">
                      {store.name}
                    </h3>
                    <div className="flex items-center gap-[8px] mb-[4px]">
                      <span className="font-['SUITE'] text-[13px] text-[#666666] flex items-center gap-[4px]">
                        <MapPin className="w-[12px] h-[12px]" />
                        거리 {store.distance}
                      </span>
                      <span className="font-['SUITE'] text-[13px] text-black flex items-center gap-[4px]">
                        · ★ {store.rating} ({store.reviews})
                      </span>
                    </div>
                  </div>
                </div>

                {/* Benefits */}
                <div className="flex items-center gap-[8px] mb-[12px] flex-wrap">
                  <span className="font-['SUITE'] text-[12px] text-[#FF6F00]">
                    쿠폰: {store.coupons} · 포인트 적립
                  </span>
                </div>

                {/* Action Button */}
                <Button className="w-full h-[36px] bg-black text-white font-['SUITE'] text-[14px]">
                  예약
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 필터 모달 */}
      <Dialog open={showFilterModal} onOpenChange={setShowFilterModal}>
        <DialogContent className="max-w-[400px]">
          <DialogHeader>
            <DialogTitle className="font-['SUITE'] text-[20px]">필터</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            {/* 정렬 */}
            <div>
              <h3 className="font-['SUITE'] text-[16px] text-black mb-2">정렬</h3>
              <div className="flex flex-wrap gap-2">
                {['거리순', '평점순', '인기순', '가격 낮은 순'].map((sort) => (
                  <button
                    key={sort}
                    className="px-4 py-2 border border-[#E5E5E5] rounded-[8px] font-['SUITE'] text-[14px]"
                  >
                    {sort}
                  </button>
                ))}
              </div>
            </div>

            {/* 방문 유형 */}
            <div>
              <h3 className="font-['SUITE'] text-[16px] text-black mb-2">방문 유형</h3>
              <div className="flex flex-wrap gap-2">
                {['데이트', '친구', '가족', '혼자'].map((type) => (
                  <button
                    key={type}
                    className="px-4 py-2 border border-[#E5E5E5] rounded-[8px] font-['SUITE'] text-[14px]"
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* 혜택 */}
            <div>
              <h3 className="font-['SUITE'] text-[16px] text-black mb-2">혜택</h3>
              <div className="flex flex-wrap gap-2">
                {['쿠폰 있음', '포인트 적립', '패키지', '무료체험'].map((benefit) => (
                  <button
                    key={benefit}
                    className="px-4 py-2 border border-[#E5E5E5] rounded-[8px] font-['SUITE'] text-[14px]"
                  >
                    {benefit}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 하단 버튼 */}
          <div className="flex gap-2 mt-6">
            <Button variant="outline" className="flex-1">초기화</Button>
            <Button className="flex-1">적용하기</Button>
          </div>
        </DialogContent>
      </Dialog>

      <HomeIndicator />
    </div>
  );
}