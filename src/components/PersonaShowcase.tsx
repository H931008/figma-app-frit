import { Card } from './ui/card';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { Bell, BookOpen, Map } from 'lucide-react';

export function PersonaShowcase() {
  const personas = [
    {
      id: 1,
      name: '김지혜',
      type: '방탈출 티케터',
      age: '20대 여성 직장인',
      avatar: 'JH',
      color: 'from-blue-500 to-blue-600',
      icon: Bell,
      mainNeed: '금요일 저녁 인기 테마',
      painPoint: '"또 놓쳤다니! 내 조건에 딱 맞는 방탈출카페, 금요일 저녁에 바로 예약하고 싶어요."',
      solution: '예약 알림 설정으로 인기 테마 티케팅 성공률 향상',
      features: ['실시간 예약 알림', '즉시 예약 가능', '인기 테마 우선 알림'],
    },
    {
      id: 2,
      name: '박민수',
      type: '보드게임 리더',
      age: '30대 초반 남성',
      avatar: 'MS',
      color: 'from-green-500 to-green-600',
      icon: BookOpen,
      mainNeed: '게임 룰·세팅·점수 계산',
      painPoint: '"모임 날, 매번 새로운 게임 세팅과 룰 설명은 진이 빠집니다. 챗봇이 규칙과 세팅은 물론 점수까지 알아서 도와주면 딱이겠어요."',
      solution: 'AI 챗봇이 룰 설명, 세팅 가이드, 점수 계산 지원',
      features: ['게임 룰 요약', '세팅 가이드', '점수 계산 도우미'],
    },
    {
      id: 3,
      name: '이소연',
      type: '만화카페 애호가',
      age: '20대 초반 여성 대학생',
      avatar: 'SY',
      color: 'from-orange-500 to-orange-600',
      icon: Map,
      mainNeed: '신간 재고·위치·가격',
      painPoint: '"신간 만화 보려다 원하는 책 있는 매장을 못 찾은 적 많아요. 챗봇이 곧장 위치·재고·최저가까지 안내해주면 시간도, 돈도 아낄 수 있을 텐데요."',
      solution: 'AI 챗봇이 실시간 재고, 매장 위치, 최저가 검색',
      features: ['신간 재고 확인', '매장 위치 안내', '가격 비교'],
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <h1 className="text-gray-900 mb-2">프릿 사용자 페르소나</h1>
          <p className="text-sm text-gray-600">
            각 사용자 유형의 니즈에 맞춘 AI 챗봇 기능
          </p>
        </div>

        <div className="space-y-4">
          {personas.map((persona) => {
            const Icon = persona.icon;
            return (
              <Card key={persona.id} className="overflow-hidden">
                <div className={`bg-gradient-to-r ${persona.color} text-white p-4`}>
                  <div className="flex items-start gap-3">
                    <Avatar className="w-14 h-14 border-2 border-white">
                      <AvatarFallback className="bg-white/20 text-white">
                        {persona.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3>{persona.name}</h3>
                        <Badge variant="secondary" className="bg-white/20 text-white border-0 text-xs">
                          {persona.type}
                        </Badge>
                      </div>
                      <p className="text-sm opacity-90">{persona.age}</p>
                    </div>
                    <Icon className="w-6 h-6" />
                  </div>
                </div>

                <div className="p-4 space-y-4">
                  {/* Main Need */}
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm text-blue-600">주요 니즈</span>
                    </div>
                    <p className="text-gray-900">{persona.mainNeed}</p>
                  </div>

                  {/* Pain Point */}
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-sm text-gray-700 italic">{persona.painPoint}</p>
                  </div>

                  {/* Solution */}
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm text-green-600">솔루션</span>
                    </div>
                    <p className="text-sm text-gray-700">{persona.solution}</p>
                  </div>

                  {/* Features */}
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm text-purple-600">제공 기능</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {persona.features.map((feature, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Summary */}
        <Card className="mt-6 bg-gradient-to-r from-purple-500 to-blue-500 text-white border-0">
          <div className="p-6">
            <h3 className="mb-3">프릿 AI 챗봇의 강점</h3>
            <div className="space-y-2 text-sm">
              <p>✓ 사용자별 맞춤형 응답 (예약 알림, 게임 룰, 재고 검색)</p>
              <p>✓ 실시간 정보 제공 (재고, 위치, 가격)</p>
              <p>✓ 즉시성과 편의성 중시 (빠른 예약, 간편한 룰 설명)</p>
              <p>✓ 커뮤니티 통합으로 사용자 경험 공유</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
