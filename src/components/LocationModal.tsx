import { useState } from 'react';
import { X, MapPin, ChevronRight, Search } from 'lucide-react';

interface LocationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectLocation: (location: string) => void;
  currentLocation: string;
}

// 지역별 좌표 매핑 (정적 지도 이미지용)
const LOCATION_COORDINATES: Record<string, { lat: number; lng: number; zoom: number }> = {
  '서울·강남역': { lat: 37.4979, lng: 127.0276, zoom: 15 },
  '서울·홍대입구': { lat: 37.5563, lng: 126.9236, zoom: 15 },
  '서울·신촌': { lat: 37.5559, lng: 126.9366, zoom: 15 },
  '서울·건대입구': { lat: 37.5403, lng: 127.0695, zoom: 15 },
  '서울·신림': { lat: 37.4842, lng: 126.9298, zoom: 15 },
  '경기·수원': { lat: 37.2636, lng: 127.0286, zoom: 14 },
  '경기·분당': { lat: 37.3834, lng: 127.1212, zoom: 14 },
  '인천·부평': { lat: 37.5069, lng: 126.7214, zoom: 14 },
  '서울 전체': { lat: 37.5665, lng: 126.9780, zoom: 11 },
  '경기 전체': { lat: 37.4138, lng: 127.5183, zoom: 10 },
  '인천 전체': { lat: 37.4563, lng: 126.7052, zoom: 11 },
};

export function LocationModal({ isOpen, onClose, onSelectLocation, currentLocation }: LocationModalProps) {
  const [activeTab, setActiveTab] = useState<'list' | 'map'>('list');
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOpen) return null;

  const regions = [
    {
      name: '서울 전체',
      districts: ['강남구', '서초구', '송파구', '강동구', '마포구', '용산구', '성동구', '광진구']
    },
    {
      name: '경기 전체',
      districts: ['수원시', '성남시', '고양시', '용인시', '부천시', '안산시', '남양주시', '화성시']
    },
    {
      name: '인천 전체',
      districts: ['중구', '동구', '미추홀구', '연수구', '남동구', '부평구', '계양구', '서구']
    },
  ];

  const popularLocations = [
    '서울·강남역',
    '서울·홍대입구',
    '서울·신촌',
    '서울·건대입구',
    '경기·수원',
    '경기·분당',
    '인천·부평',
    '서울·신림',
  ];

  // 현재 선택된 위치의 좌표
  const currentCoords = LOCATION_COORDINATES[currentLocation] || LOCATION_COORDINATES['서울·강남역'];

  // OpenStreetMap 정적 이미지 URL 생성 (무료, 인증 불필요)
  const getStaticMapUrl = () => {
    const { lat, lng, zoom } = currentCoords;
    // OpenStreetMap 타일 서버를 사용한 정적 지도
    return `https://www.openstreetmap.org/export/embed.html?bbox=${lng - 0.02},${lat - 0.02},${lng + 0.02},${lat + 0.02}&layer=mapnik&marker=${lat},${lng}`;
  };

  // 검색 필터링
  const filteredLocations = popularLocations.filter(loc => 
    loc.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative w-[400px] max-h-[800px] bg-background rounded-[16px] overflow-hidden flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="font-['SUITE'] font-bold text-[20px] text-foreground">지역 선택</h2>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-foreground" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-border">
          <button
            onClick={() => setActiveTab('list')}
            className={`flex-1 py-3 font-['SUITE'] font-medium text-[15px] transition-colors ${
              activeTab === 'list'
                ? 'text-primary border-b-2 border-primary'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            목록으로 선택
          </button>
          <button
            onClick={() => setActiveTab('map')}
            className={`flex-1 py-3 font-['SUITE'] font-medium text-[15px] transition-colors ${
              activeTab === 'map'
                ? 'text-primary border-b-2 border-primary'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            지도로 선택
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4">
          {activeTab === 'list' ? (
            <>
              {/* Current Location */}
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <MapPin className="w-5 h-5 text-primary" />
                  <h3 className="font-['SUITE'] font-semibold text-[16px] text-foreground">현재 위치</h3>
                </div>
                <button 
                  className="w-full p-3 bg-primary/10 text-primary rounded-[8px] font-['SUITE'] text-[14px] font-medium hover:bg-primary/20 transition-colors"
                  onClick={() => {
                    onSelectLocation(currentLocation);
                    onClose();
                  }}
                >
                  {currentLocation}
                </button>
              </div>

              {/* Search */}
              <div className="mb-6">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="지역 검색"
                    className="w-full h-[44px] pl-10 pr-4 bg-input-background border border-border rounded-[8px] font-['SUITE'] text-[14px] text-foreground placeholder:text-muted-foreground outline-none focus:border-primary transition-colors"
                  />
                </div>
              </div>

              {/* Popular Locations */}
              <div className="mb-6">
                <h3 className="font-['SUITE'] font-semibold text-[16px] text-foreground mb-3">인기 지역</h3>
                <div className="grid grid-cols-2 gap-2">
                  {filteredLocations.map((location) => (
                    <button
                      key={location}
                      onClick={() => {
                        onSelectLocation(location);
                        onClose();
                      }}
                      className={`p-3 rounded-[8px] font-['SUITE'] text-[14px] font-medium transition-all ${
                        location === currentLocation
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-card border border-border text-foreground hover:bg-muted'
                      }`}
                    >
                      {location}
                    </button>
                  ))}
                </div>
              </div>

              {/* Regions */}
              <div>
                <h3 className="font-['SUITE'] font-semibold text-[16px] text-foreground mb-3">전체 지역</h3>
                <div className="space-y-2">
                  {regions.map((region) => (
                    <div key={region.name} className="border border-border rounded-[8px] overflow-hidden">
                      <button
                        onClick={() => {
                          onSelectLocation(region.name);
                          onClose();
                        }}
                        className="w-full p-3 flex items-center justify-between bg-card hover:bg-muted transition-colors"
                      >
                        <span className="font-['SUITE'] font-medium text-[15px] text-foreground">{region.name}</span>
                        <ChevronRight className="w-5 h-5 text-muted-foreground" />
                      </button>
                      <div className="p-3 pt-0 bg-card">
                        <div className="flex flex-wrap gap-2">
                          {region.districts.map((district) => (
                            <button
                              key={district}
                              onClick={() => {
                                onSelectLocation(`${region.name.split(' ')[0]}·${district}`);
                                onClose();
                              }}
                              className="px-3 py-1.5 bg-muted text-muted-foreground rounded-[6px] font-['SUITE'] text-[13px] hover:bg-primary hover:text-primary-foreground transition-colors"
                            >
                              {district}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Map Tab */}
              <div className="mb-4">
                <div className="flex items-center gap-2 mb-3">
                  <MapPin className="w-5 h-5 text-primary" />
                  <h3 className="font-['SUITE'] font-semibold text-[16px] text-foreground">
                    {currentLocation}
                  </h3>
                </div>
                
                {/* Interactive Map using OpenStreetMap */}
                <div className="w-full h-[400px] bg-muted rounded-[12px] overflow-hidden border-2 border-border relative">
                  <iframe
                    src={getStaticMapUrl()}
                    className="w-full h-full border-0"
                    title={`${currentLocation} 지도`}
                    loading="lazy"
                  />
                  {/* Map overlay with location info */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                    <p className="font-['SUITE'] font-bold text-[16px] text-white">
                      {currentLocation}
                    </p>
                    <p className="font-['SUITE'] text-[13px] text-white/80">
                      위도: {currentCoords.lat.toFixed(4)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick location buttons */}
              <div className="mt-4">
                <h3 className="font-['SUITE'] font-semibold text-[16px] text-foreground mb-3">빠른 선택</h3>
                <div className="grid grid-cols-2 gap-2">
                  {popularLocations.slice(0, 6).map((location) => (
                    <button
                      key={location}
                      onClick={() => {
                        onSelectLocation(location);
                      }}
                      className={`p-3 rounded-[8px] font-['SUITE'] text-[14px] font-medium transition-all ${
                        location === currentLocation
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-card border border-border text-foreground hover:bg-muted'
                      }`}
                    >
                      {location}
                    </button>
                  ))}
                </div>
              </div>

              {/* Map info */}
              <div className="mt-4 p-3 bg-muted/50 rounded-[8px]">
                <p className="font-['SUITE'] text-[12px] text-muted-foreground text-center">
                  💡 지도는 OpenStreetMap을 사용합니다
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
