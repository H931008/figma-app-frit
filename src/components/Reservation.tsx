import { useState } from 'react';
import { ChevronLeft, X, Calendar, Clock, Users, ChevronDown, ChevronRight, Check, MapPin, Dices, Gift, Bell } from 'lucide-react';
import { StatusBar } from './StatusBar';
import { HomeIndicator } from './HomeIndicator';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';

type ReservationStep = 'home' | 'step1' | 'step2' | 'step3' | 'complete';

interface ReservationData {
  storeName: string;
  storeCategory: string;
  date: string;
  time: string;
  people: number;
  theme?: string;
  selectedGame?: string;
  coupon?: string;
  points: number;
  foodOptions: Array<{ name: string; price: number; quantity: number }>;
  paymentMethod?: string;
  termsAgreed: boolean;
}

export function Reservation() {
  const [activeTab, setActiveTab] = useState<'current' | 'new'>('current');
  const [currentStep, setCurrentStep] = useState<ReservationStep>('home');
  const [selectedStore, setSelectedStore] = useState<any>(null);
  const [reservationData, setReservationData] = useState<ReservationData>({
    storeName: '',
    storeCategory: '',
    date: '',
    time: '',
    people: 2,
    points: 0,
    foodOptions: [],
    termsAgreed: false,
  });

  // Mock data for current reservations
  const currentReservations = [
    {
      id: 1,
      storeName: '보드게임카페 레드버튼 강남점',
      category: 'board',
      date: '11월28일',
      time: '18:00~19:00',
      people: 3,
      status: '예약완료',
      icon: Dices,
    },
  ];

  // Mock data for recent stores
  const recentStores = [
    {
      id: 1,
      name: '보드게임카페 레드버튼 강남점',
      category: 'board',
      lastVisit: '2024-11-15',
      image: 'https://images.unsplash.com/photo-1559149811-7f3865354317?w=400',
    },
    {
      id: 2,
      name: '미스터리 에스케이프',
      category: 'escape',
      lastVisit: '2024-11-10',
      image: 'https://images.unsplash.com/photo-1569002925653-ed18f55d7292?w=400',
    },
  ];

  // Mock data for favorite stores
  const favoriteStores = [
    {
      id: 1,
      name: 'OO카페 홍대점',
      category: 'board',
      rating: 4.6,
      image: 'https://images.unsplash.com/photo-1559149811-7f3865354317?w=400',
    },
    {
      id: 2,
      name: '코믹스 라운지',
      category: 'manga',
      rating: 4.5,
      image: 'https://images.unsplash.com/photo-1574082976357-aa03ff15a5f2?w=400',
    },
  ];

  const handleStartReservation = (store: any) => {
    setSelectedStore(store);
    setReservationData({
      ...reservationData,
      storeName: store.name,
      storeCategory: store.category,
    });
    setCurrentStep('step1');
  };

  const handleStep1Next = () => {
    if (reservationData.date && reservationData.time && reservationData.people > 0) {
      setCurrentStep('step2');
    }
  };

  const handleStep2Next = () => {
    setCurrentStep('step3');
  };

  const handlePayment = () => {
    if (reservationData.termsAgreed) {
      setCurrentStep('complete');
    } else {
      alert('예약/취소 규정에 동의해주세요.');
    }
  };

  const handleBackToHome = () => {
    setCurrentStep('home');
    setActiveTab('current');
    setReservationData({
      storeName: '',
      storeCategory: '',
      date: '',
      time: '',
      people: 2,
      points: 0,
      foodOptions: [],
      termsAgreed: false,
    });
  };

  const calculateTotalPrice = () => {
    const basePrice = 24000; // 기본 요금
    const foodTotal = reservationData.foodOptions.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const discount = reservationData.coupon === '평일 10%' ? basePrice * 0.1 : 0;
    return basePrice + foodTotal - discount - reservationData.points;
  };

  if (currentStep === 'step1') {
    return <ReservationStep1 
      data={reservationData} 
      onUpdate={setReservationData}
      onNext={handleStep1Next}
      onBack={() => setCurrentStep('home')}
      onClose={handleBackToHome}
    />;
  }

  if (currentStep === 'step2') {
    return <ReservationStep2 
      data={reservationData} 
      onUpdate={setReservationData}
      onNext={handleStep2Next}
      onBack={() => setCurrentStep('step1')}
      onClose={handleBackToHome}
      calculateTotal={calculateTotalPrice}
    />;
  }

  if (currentStep === 'step3') {
    return <ReservationStep3 
      data={reservationData} 
      onUpdate={setReservationData}
      onPay={handlePayment}
      onBack={() => setCurrentStep('step2')}
      onClose={handleBackToHome}
      totalPrice={calculateTotalPrice()}
    />;
  }

  if (currentStep === 'complete') {
    return <ReservationComplete 
      data={reservationData}
      onHome={handleBackToHome}
      totalPrice={calculateTotalPrice()}
    />;
  }

  // Home screen
  return (
    <div className="bg-background relative h-[956px] w-[440px] mx-auto transition-colors duration-300 overflow-hidden">
      <StatusBar />

      {/* Navigation Bar - 실선 제거 */}
      <div className="absolute bg-background h-[48px] left-0 overflow-clip top-[53px] w-full">
        <button className="absolute left-[32px] top-[12px] flex items-center gap-1 hover:opacity-80">
          <p className="font-['SUITE'] text-[18px] text-foreground">최근 3개월</p>
          <ChevronDown className="w-[18px] h-[18px] text-foreground" />
        </button>
        <button className="absolute right-[32px] top-[12px] hover:opacity-80">
          <Bell className="w-[24px] h-[24px] text-foreground" />
        </button>
      </div>

      {/* Tabs */}
      <div className="absolute top-[111px] left-[32px] h-[40px] w-[376px] flex">
        <button
          onClick={() => setActiveTab('current')}
          className={`flex-1 px-[28px] py-[4px] font-['SUITE'] text-[18px] relative ${
            activeTab === 'current'
              ? 'font-bold text-foreground'
              : 'font-medium text-muted-foreground'
          }`}
        >
          진행 중 예약
          {activeTab === 'current' && (
            <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-foreground" />
          )}
        </button>
        <button
          onClick={() => setActiveTab('new')}
          className={`flex-1 px-[28px] py-[4px] font-['SUITE'] text-[18px] relative ${
            activeTab === 'new'
              ? 'font-bold text-foreground'
              : 'font-medium text-muted-foreground'
          }`}
        >
          새 예약하기
          {activeTab === 'new' && (
            <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-foreground" />
          )}
        </button>
      </div>

      {/* Content */}
      <div className="absolute top-[171px] bottom-[117px] left-0 right-0 overflow-y-auto px-[32px]">
        {activeTab === 'current' ? (
          <div className="space-y-4">
            {currentReservations.length > 0 ? (
              currentReservations.map(reservation => (
                <Card key={reservation.id} className="p-4 bg-card border border-border">
                  <div className="flex items-start gap-3">
                    <div className="w-[32px] h-[32px] border border-foreground rounded-[16px] flex items-center justify-center flex-shrink-0">
                      <reservation.icon className="w-[22px] h-[22px] text-foreground" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-['SUITE'] font-medium text-[18px] text-foreground">
                          {reservation.storeName}
                        </h3>
                        <Badge className="bg-[#ff6155] text-white font-['SUITE'] text-[12px] px-[6px] py-[3px]">
                          {reservation.status}
                        </Badge>
                      </div>
                      <p className="font-['SUITE'] font-medium text-[14px] text-foreground mb-3">
                        예약일 : {reservation.date} {reservation.time}
                      </p>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="flex-1 font-['SUITE']">
                          상세보기
                        </Button>
                        <Button variant="outline" size="sm" className="flex-1 font-['SUITE']">
                          예약 취소
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))
            ) : (
              <div className="text-center py-20">
                <p className="text-muted-foreground font-['SUITE']">진행 중인 예약이 없습니다</p>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-6">
            {/* Recent Stores */}
            <div>
              <h3 className="font-['SUITE'] font-bold text-[16px] text-foreground mb-3">최근 이용 매장</h3>
              <div className="flex gap-3 overflow-x-auto pb-2">
                {recentStores.map(store => (
                  <Card key={store.id} className="flex-shrink-0 w-[280px] p-4 bg-card border border-border">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-[60px] h-[60px] rounded-lg overflow-hidden bg-muted">
                        <ImageWithFallback
                          src={store.image}
                          alt={store.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-['SUITE'] font-medium text-[14px] text-foreground mb-1">
                          {store.name}
                        </h4>
                        <p className="font-['SUITE'] text-[12px] text-muted-foreground">
                          최근 이용: {store.lastVisit}
                        </p>
                      </div>
                    </div>
                    <Button 
                      onClick={() => handleStartReservation(store)}
                      className="w-full bg-primary text-primary-foreground font-['SUITE'] text-[14px]"
                    >
                      예약하기
                    </Button>
                  </Card>
                ))}
              </div>
            </div>

            {/* Favorite Stores */}
            <div>
              <h3 className="font-['SUITE'] font-bold text-[16px] text-foreground mb-3">즐겨찾기 매장</h3>
              <div className="space-y-3">
                {favoriteStores.map(store => (
                  <Card key={store.id} className="p-4 bg-card border border-border">
                    <div className="flex items-center gap-3">
                      <div className="w-[80px] h-[80px] rounded-lg overflow-hidden bg-muted flex-shrink-0">
                        <ImageWithFallback
                          src={store.image}
                          alt={store.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-['SUITE'] font-medium text-[15px] text-foreground mb-1">
                          {store.name}
                        </h4>
                        <p className="font-['SUITE'] text-[13px] text-muted-foreground mb-2">
                          ⭐ {store.rating}
                        </p>
                        <Button 
                          onClick={() => handleStartReservation(store)}
                          size="sm" 
                          className="bg-primary text-primary-foreground font-['SUITE'] text-[13px]"
                        >
                          예약하기
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* New Store Search */}
            <div>
              <Button 
                variant="outline" 
                className="w-full h-[48px] border-2 border-dashed font-['SUITE'] text-[15px]"
              >
                새 매장 찾기 (탐색 탭으로 이동)
              </Button>
            </div>
          </div>
        )}
      </div>

      <HomeIndicator />
    </div>
  );
}

// Step 1: Condition Selection
function ReservationStep1({ data, onUpdate, onNext, onBack, onClose }: any) {
  const [selectedDate, setSelectedDate] = useState(data.date || '');
  const [selectedTime, setSelectedTime] = useState(data.time || '');
  const [people, setPeople] = useState(data.people || 2);

  const timeSlots = ['13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00'];

  const handleNext = () => {
    onUpdate({
      ...data,
      date: selectedDate,
      time: selectedTime,
      people: people,
    });
    onNext();
  };

  return (
    <div className="bg-background relative h-[956px] w-[440px] mx-auto transition-colors duration-300 overflow-hidden">
      <StatusBar />

      {/* Header */}
      <div className="absolute bg-background h-[48px] left-0 top-[53px] w-full border-b border-border flex items-center justify-between px-[32px]">
        <button onClick={onBack} className="hover:opacity-80">
          <ChevronLeft className="w-[24px] h-[24px] text-foreground" />
        </button>
        <h1 className="font-['SUITE'] font-bold text-[18px] text-foreground">
          {data.storeName} 예약
        </h1>
        <button onClick={onClose} className="hover:opacity-80">
          <X className="w-[24px] h-[24px] text-foreground" />
        </button>
      </div>

      {/* Content */}
      <div className="absolute top-[101px] bottom-[80px] left-0 right-0 overflow-y-auto px-[32px] py-[24px]">
        {/* Date Selection */}
        <div className="mb-6">
          <h3 className="font-['SUITE'] font-bold text-[16px] text-foreground mb-3">날짜 선택</h3>
          <div className="bg-card border border-border rounded-lg p-4">
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full font-['SUITE'] text-[14px] bg-transparent border-none outline-none text-foreground"
              min={new Date().toISOString().split('T')[0]}
            />
          </div>
        </div>

        {/* Time Selection */}
        <div className="mb-6">
          <h3 className="font-['SUITE'] font-bold text-[16px] text-foreground mb-3">시간 선택</h3>
          <div className="grid grid-cols-3 gap-2">
            {timeSlots.map(time => (
              <button
                key={time}
                onClick={() => setSelectedTime(time)}
                className={`py-3 rounded-lg font-['SUITE'] text-[14px] border transition-colors ${
                  selectedTime === time
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-card text-foreground border-border hover:border-primary'
                }`}
              >
                {time}
              </button>
            ))}
          </div>
        </div>

        {/* People Selection */}
        <div className="mb-6">
          <h3 className="font-['SUITE'] font-bold text-[16px] text-foreground mb-3">인원 선택</h3>
          <div className="flex items-center justify-center gap-6 bg-card border border-border rounded-lg py-4">
            <button
              onClick={() => setPeople(Math.max(1, people - 1))}
              className="w-[40px] h-[40px] rounded-full border-2 border-foreground flex items-center justify-center font-['SUITE'] font-bold text-[20px] text-foreground hover:bg-muted"
            >
              -
            </button>
            <span className="font-['SUITE'] font-bold text-[24px] text-foreground min-w-[60px] text-center">
              {people}명
            </span>
            <button
              onClick={() => setPeople(people + 1)}
              className="w-[40px] h-[40px] rounded-full border-2 border-foreground flex items-center justify-center font-['SUITE'] font-bold text-[20px] text-foreground hover:bg-muted"
            >
              +
            </button>
          </div>
        </div>

        {/* Theme Selection (for escape rooms) */}
        {data.storeCategory === 'escape' && (
          <div className="mb-6">
            <h3 className="font-['SUITE'] font-bold text-[16px] text-foreground mb-3">테마 선택</h3>
            <select className="w-full bg-card border border-border rounded-lg p-3 font-['SUITE'] text-[14px] text-foreground">
              <option>타임캡슐</option>
              <option>미스터리 하우스</option>
              <option>호러 메이즈</option>
            </select>
          </div>
        )}
      </div>

      {/* Bottom Button */}
      <div className="absolute bottom-[34px] left-0 right-0 px-[32px] pb-[16px]">
        <Button
          onClick={handleNext}
          disabled={!selectedDate || !selectedTime}
          className="w-full h-[52px] bg-primary text-primary-foreground font-['SUITE'] font-bold text-[16px]"
        >
          다음 (요금 확인)
        </Button>
      </div>

      <HomeIndicator />
    </div>
  );
}

// Step 2: Price & Benefits
function ReservationStep2({ data, onUpdate, onNext, onBack, onClose, calculateTotal }: any) {
  const [selectedCoupon, setSelectedCoupon] = useState(data.coupon || '');
  const [points, setPoints] = useState(data.points || 0);
  const [foodOptions, setFoodOptions] = useState(data.foodOptions || []);

  const availablePoints = 3500;
  const basePrice = 24000;

  const handleNext = () => {
    onUpdate({
      ...data,
      coupon: selectedCoupon,
      points: points,
      foodOptions: foodOptions,
    });
    onNext();
  };

  const toggleFoodOption = (name: string, price: number) => {
    const existing = foodOptions.find((opt: any) => opt.name === name);
    if (existing) {
      setFoodOptions(foodOptions.filter((opt: any) => opt.name !== name));
    } else {
      setFoodOptions([...foodOptions, { name, price, quantity: 1 }]);
    }
  };

  return (
    <div className="bg-background relative h-[956px] w-[440px] mx-auto transition-colors duration-300 overflow-hidden">
      <StatusBar />

      {/* Header */}
      <div className="absolute bg-background h-[48px] left-0 top-[53px] w-full border-b border-border flex items-center justify-between px-[32px]">
        <button onClick={onBack} className="hover:opacity-80">
          <ChevronLeft className="w-[24px] h-[24px] text-foreground" />
        </button>
        <h1 className="font-['SUITE'] font-bold text-[18px] text-foreground">요금 및 혜택</h1>
        <button onClick={onClose} className="hover:opacity-80">
          <X className="w-[24px] h-[24px] text-foreground" />
        </button>
      </div>

      {/* Content */}
      <div className="absolute top-[101px] bottom-[100px] left-0 right-0 overflow-y-auto px-[32px] py-[24px]">
        {/* Selected Info */}
        <Card className="p-4 mb-4 bg-card border border-border">
          <h3 className="font-['SUITE'] font-bold text-[14px] text-foreground mb-2">선택한 정보</h3>
          <div className="space-y-1 font-['SUITE'] text-[13px] text-muted-foreground">
            <p>매장: {data.storeName}</p>
            <p>날짜: {data.date}</p>
            <p>시간: {data.time}</p>
            <p>인원: {data.people}명</p>
          </div>
        </Card>

        {/* Base Price */}
        <Card className="p-4 mb-4 bg-card border border-border">
          <h3 className="font-['SUITE'] font-bold text-[14px] text-foreground mb-2">기본 요금</h3>
          <p className="font-['SUITE'] text-[20px] font-bold text-foreground">{basePrice.toLocaleString()}원</p>
          <p className="font-['SUITE'] text-[12px] text-muted-foreground">({data.people}명, 2시간 기준)</p>
        </Card>

        {/* Coupon Selection */}
        <Card className="p-4 mb-4 bg-card border border-border">
          <h3 className="font-['SUITE'] font-bold text-[14px] text-foreground mb-3">쿠폰 선택</h3>
          <div className="space-y-2">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="coupon"
                value="신규 1시간 무료"
                checked={selectedCoupon === '신규 1시간 무료'}
                onChange={(e) => setSelectedCoupon(e.target.value)}
                className="w-4 h-4"
              />
              <span className="font-['SUITE'] text-[13px] text-foreground">신규 가입 1시간 무료</span>
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="coupon"
                value="평일 10%"
                checked={selectedCoupon === '평일 10%'}
                onChange={(e) => setSelectedCoupon(e.target.value)}
                className="w-4 h-4"
              />
              <span className="font-['SUITE'] text-[13px] text-foreground">평일 10% 할인</span>
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="coupon"
                value=""
                checked={selectedCoupon === ''}
                onChange={(e) => setSelectedCoupon(e.target.value)}
                className="w-4 h-4"
              />
              <span className="font-['SUITE'] text-[13px] text-foreground">쿠폰 사용 안 함</span>
            </label>
          </div>
        </Card>

        {/* Points */}
        <Card className="p-4 mb-4 bg-card border border-border">
          <h3 className="font-['SUITE'] font-bold text-[14px] text-foreground mb-2">포인트 사용</h3>
          <p className="font-['SUITE'] text-[12px] text-muted-foreground mb-3">
            보유 포인트: {availablePoints.toLocaleString()}P
          </p>
          <input
            type="number"
            value={points}
            onChange={(e) => setPoints(Math.min(availablePoints, Math.max(0, Number(e.target.value))))}
            max={availablePoints}
            min={0}
            className="w-full bg-background border border-border rounded-lg p-2 font-['SUITE'] text-[14px] text-foreground"
            placeholder="사용할 포인트"
          />
        </Card>

        {/* Food Options */}
        <Card className="p-4 mb-4 bg-card border border-border">
          <h3 className="font-['SUITE'] font-bold text-[14px] text-foreground mb-2">추가 옵션</h3>
          <p className="font-['SUITE'] text-[12px] text-muted-foreground mb-3">
            방문 전에 음식/음료/패키지를 함께 예약할 수 있어요.
          </p>
          <div className="space-y-2">
            <label className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={foodOptions.some((opt: any) => opt.name === '음료 패키지')}
                  onChange={() => toggleFoodOption('음료 패키지', 3000)}
                  className="w-4 h-4"
                />
                <span className="font-['SUITE'] text-[13px] text-foreground">음료 패키지 (인당 1잔)</span>
              </div>
              <span className="font-['SUITE'] text-[13px] text-foreground">+3,000원/인</span>
            </label>
            <label className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={foodOptions.some((opt: any) => opt.name === '간식 세트')}
                  onChange={() => toggleFoodOption('간식 세트', 8000)}
                  className="w-4 h-4"
                />
                <span className="font-['SUITE'] text-[13px] text-foreground">간식 세트 (감자튀김 + 나초)</span>
              </div>
              <span className="font-['SUITE'] text-[13px] text-foreground">+8,000원</span>
            </label>
          </div>
        </Card>
      </div>

      {/* Bottom Summary & Button */}
      <div className="absolute bottom-[34px] left-0 right-0 px-[32px] pb-[16px] bg-background border-t border-border pt-[16px]">
        <div className="mb-3">
          <p className="font-['SUITE'] text-[13px] text-muted-foreground text-center mb-1">
            최종 결제 예상 금액
          </p>
          <p className="font-['SUITE'] font-bold text-[24px] text-primary text-center">
            {calculateTotal().toLocaleString()}원
          </p>
        </div>
        <Button
          onClick={handleNext}
          className="w-full h-[52px] bg-primary text-primary-foreground font-['SUITE'] font-bold text-[16px]"
        >
          다음 (결제)
        </Button>
      </div>

      <HomeIndicator />
    </div>
  );
}

// Step 3: Payment
function ReservationStep3({ data, onUpdate, onPay, onBack, onClose, totalPrice }: any) {
  const [paymentMethod, setPaymentMethod] = useState(data.paymentMethod || '');
  const [termsAgreed, setTermsAgreed] = useState(data.termsAgreed || false);

  const handlePayment = () => {
    if (!termsAgreed) {
      alert('예약/취소 규정에 동의해주세요.');
      return;
    }
    if (!paymentMethod) {
      alert('결제 수단을 선택해주세요.');
      return;
    }
    onUpdate({
      ...data,
      paymentMethod: paymentMethod,
      termsAgreed: termsAgreed,
    });
    onPay();
  };

  return (
    <div className="bg-background relative h-[956px] w-[440px] mx-auto transition-colors duration-300 overflow-hidden">
      <StatusBar />

      {/* Header */}
      <div className="absolute bg-background h-[48px] left-0 top-[53px] w-full border-b border-border flex items-center justify-between px-[32px]">
        <button onClick={onBack} className="hover:opacity-80">
          <ChevronLeft className="w-[24px] h-[24px] text-foreground" />
        </button>
        <h1 className="font-['SUITE'] font-bold text-[18px] text-foreground">결제</h1>
        <button onClick={onClose} className="hover:opacity-80">
          <X className="w-[24px] h-[24px] text-foreground" />
        </button>
      </div>

      {/* Content */}
      <div className="absolute top-[101px] bottom-[100px] left-0 right-0 overflow-y-auto px-[32px] py-[24px]">
        {/* Payment Summary */}
        <Card className="p-4 mb-4 bg-card border border-border">
          <h3 className="font-['SUITE'] font-bold text-[14px] text-foreground mb-3">결제 요약</h3>
          <div className="space-y-2 font-['SUITE'] text-[13px]">
            <div className="flex justify-between">
              <span className="text-muted-foreground">매장</span>
              <span className="text-foreground">{data.storeName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">날짜/시간</span>
              <span className="text-foreground">{data.date} {data.time}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">인원</span>
              <span className="text-foreground">{data.people}명</span>
            </div>
            {data.coupon && (
              <div className="flex justify-between text-primary">
                <span>쿠폰 할인</span>
                <span>-{(24000 * 0.1).toLocaleString()}원</span>
              </div>
            )}
            {data.points > 0 && (
              <div className="flex justify-between text-primary">
                <span>포인트 사용</span>
                <span>-{data.points.toLocaleString()}P</span>
              </div>
            )}
            {data.foodOptions.length > 0 && (
              <div className="pt-2 border-t border-border">
                <p className="text-foreground font-medium mb-1">추가 옵션</p>
                {data.foodOptions.map((opt: any, idx: number) => (
                  <div key={idx} className="flex justify-between text-muted-foreground">
                    <span>{opt.name}</span>
                    <span>+{(opt.price * opt.quantity).toLocaleString()}원</span>
                  </div>
                ))}
              </div>
            )}
            <div className="pt-2 border-t border-border flex justify-between font-bold text-[16px]">
              <span className="text-foreground">최종 결제 금액</span>
              <span className="text-primary">{totalPrice.toLocaleString()}원</span>
            </div>
          </div>
        </Card>

        {/* Payment Method */}
        <Card className="p-4 mb-4 bg-card border border-border">
          <h3 className="font-['SUITE'] font-bold text-[14px] text-foreground mb-3">결제 수단 선택</h3>
          <div className="space-y-2">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="payment"
                value="card"
                checked={paymentMethod === 'card'}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="w-4 h-4"
              />
              <span className="font-['SUITE'] text-[13px] text-foreground">카드 결제</span>
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="payment"
                value="simple"
                checked={paymentMethod === 'simple'}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="w-4 h-4"
              />
              <span className="font-['SUITE'] text-[13px] text-foreground">간편결제 (카카오페이/네이버페이)</span>
            </label>
          </div>
        </Card>

        {/* Terms Agreement */}
        <Card className="p-4 mb-4 bg-card border border-border">
          <label className="flex items-start gap-2">
            <input
              type="checkbox"
              checked={termsAgreed}
              onChange={(e) => setTermsAgreed(e.target.checked)}
              className="w-4 h-4 mt-0.5 flex-shrink-0"
            />
            <div className="flex-1">
              <span className="font-['SUITE'] text-[13px] text-foreground">
                예약/취소 규정을 확인했으며 동의합니다.
              </span>
              <button className="font-['SUITE'] text-[12px] text-primary ml-1 underline">
                자세히 보기
              </button>
            </div>
          </label>
        </Card>
      </div>

      {/* Bottom Button */}
      <div className="absolute bottom-[34px] left-0 right-0 px-[32px] pb-[16px] bg-background border-t border-border pt-[16px]">
        <Button
          onClick={handlePayment}
          disabled={!termsAgreed || !paymentMethod}
          className="w-full h-[52px] bg-primary text-primary-foreground font-['SUITE'] font-bold text-[16px]"
        >
          결제하기
        </Button>
      </div>

      <HomeIndicator />
    </div>
  );
}

// Complete Screen
function ReservationComplete({ data, onHome, totalPrice }: any) {
  return (
    <div className="bg-background relative h-[956px] w-[440px] mx-auto transition-colors duration-300 overflow-hidden">
      <StatusBar />

      {/* Content */}
      <div className="absolute top-[53px] bottom-[34px] left-0 right-0 overflow-y-auto px-[32px] py-[60px]">
        {/* Success Icon */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-[80px] h-[80px] rounded-full bg-green-100 flex items-center justify-center mb-4">
            <Check className="w-[48px] h-[48px] text-green-600" />
          </div>
          <h1 className="font-['SUITE'] font-bold text-[24px] text-foreground mb-2">예약이 완료되었어요!</h1>
          <p className="font-['SUITE'] text-[14px] text-muted-foreground">
            예약 정보를 확인해주세요
          </p>
        </div>

        {/* Reservation Info Card */}
        <Card className="p-6 mb-4 bg-card border border-border">
          <div className="mb-4 pb-4 border-b border-border">
            <h3 className="font-['SUITE'] font-bold text-[18px] text-foreground mb-1">
              {data.storeName}
            </h3>
            <Badge className="bg-primary text-primary-foreground">
              {data.storeCategory === 'board' ? '보드게임' : data.storeCategory === 'escape' ? '방탈출' : '만화카페'}
            </Badge>
          </div>

          <div className="space-y-3 font-['SUITE'] text-[14px] mb-4">
            <div className="flex items-center gap-2">
              <Calendar className="w-[18px] h-[18px] text-muted-foreground" />
              <span className="text-foreground">{data.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-[18px] h-[18px] text-muted-foreground" />
              <span className="text-foreground">{data.time}</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-[18px] h-[18px] text-muted-foreground" />
              <span className="text-foreground">{data.people}명</span>
            </div>
          </div>

          <div className="bg-muted rounded-lg p-4 mb-4">
            <p className="font-['SUITE'] text-[12px] text-muted-foreground mb-2 text-center">예약번호</p>
            <p className="font-['SUITE'] font-bold text-[18px] text-foreground text-center">
              RES-{Math.floor(Math.random() * 1000000)}
            </p>
          </div>

          <div className="flex justify-between items-center pt-4 border-t border-border">
            <span className="font-['SUITE'] text-[14px] text-muted-foreground">결제 금액</span>
            <span className="font-['SUITE'] font-bold text-[20px] text-primary">
              {totalPrice.toLocaleString()}원
            </span>
          </div>

          {data.foodOptions.length > 0 && (
            <div className="mt-3 pt-3 border-t border-border">
              <p className="font-['SUITE'] text-[12px] text-muted-foreground mb-2">추가 옵션</p>
              {data.foodOptions.map((opt: any, idx: number) => (
                <p key={idx} className="font-['SUITE'] text-[13px] text-foreground">
                  • {opt.name}
                </p>
              ))}
            </div>
          )}
        </Card>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button 
            variant="outline"
            className="w-full h-[48px] font-['SUITE'] text-[15px]"
          >
            <MapPin className="w-[18px] h-[18px] mr-2" />
            길찾기
          </Button>
          <Button 
            variant="outline"
            className="w-full h-[48px] font-['SUITE'] text-[15px]"
          >
            예약 내역 보기
          </Button>
          {(data.storeCategory === 'board' || data.storeCategory === 'escape') && (
            <Button 
              variant="outline"
              className="w-full h-[48px] font-['SUITE'] text-[15px]"
            >
              튜토리얼 보기
            </Button>
          )}
        </div>
      </div>

      {/* Bottom Button */}
      <div className="absolute bottom-[34px] left-0 right-0 px-[32px] pb-[16px]">
        <Button
          onClick={onHome}
          variant="ghost"
          className="w-full h-[48px] font-['SUITE'] text-[15px]"
        >
          홈으로
        </Button>
      </div>

      <HomeIndicator />
    </div>
  );
}