import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Bot, Bell, BookOpen, Map, Calculator, TrendingUp, Clock } from 'lucide-react';

export function AIFeatureGuide() {
  const features = [
    {
      id: 1,
      icon: Bell,
      title: '예약 알림 설정',
      category: '방탈출 티케터',
      color: 'text-blue-600 bg-blue-50',
      description: '인기 테마의 예약 오픈 시간을 놓치지 마세요',
      examples: [
        '금요일 저녁 타임캡슐 테마 알림 설정',
        '주말 인기 시간대 자동 알림',
        '선호 매장 신규 테마 알림',
      ],
      chatExample: {
        user: '금요일 저녁 타임캡슐 예약 알림 설정해줘',
        ai: '🔐 금요일 저녁 타임캡슐 테마 알림이 설정되었습니다!\n예약 오픈 시 즉시 알려드리겠습니다.\n\n현재 잔여석: 3자리\n인기 시간대: 금 19:00~21:00',
      },
    },
    {
      id: 2,
      icon: BookOpen,
      title: '게임 룰 & 세팅 가이드',
      category: '보드게임 리더',
      color: 'text-green-600 bg-green-50',
      description: '복잡한 게임 룰과 세팅을 쉽게 이해하세요',
      examples: [
        '게임별 룰 요약 제공',
        '게임 세팅 단계별 가이드',
        '인원수별 최적 게임 추천',
      ],
      chatExample: {
        user: '스플렌더 룰이랑 세팅 알려줘',
        ai: '🎲 스플렌더 룰 & 세팅 가이드\n\n【게임 세팅】\n- 보석 토큰 각 색상별 7개 준비\n- 발전 카드 3단으로 진열\n- 귀족 타일 인원수+1개 배치\n\n【기본 룰】\n1. 턴마다 보석 토큰 가져가기 (다른 색 3개 or 같은 색 2개)\n2. 발전 카드 구매\n3. 15점 먼저 도달 시 승리',
      },
    },
    {
      id: 3,
      icon: Calculator,
      title: '점수 계산 도우미',
      category: '보드게임 리더',
      color: 'text-purple-600 bg-purple-50',
      description: '게임 진행 중 점수 계산을 도와드립니다',
      examples: [
        '실시간 점수 계산',
        '게임별 점수 집계 방법',
        '최종 승자 판정',
      ],
      chatExample: {
        user: '스플렌더 점수 계산해줘. A는 발전카드 12점, 귀족 2개. B는 발전카드 15점, 귀족 1개',
        ai: '🎲 점수 계산 결과\n\nA: 12점(카드) + 6점(귀족×2) = 18점\nB: 15점(카드) + 3점(귀족×1) = 18점\n\n동점입니다! 발전 카드 수가 적은 플레이어가 승리합니다.',
      },
    },
    {
      id: 4,
      icon: Map,
      title: '신간 재고 & 위치 검색',
      category: '만화카페 애호가',
      color: 'text-orange-600 bg-orange-50',
      description: '원하는 만화의 재고와 위치를 실시간으로 확인하세요',
      examples: [
        '신간 만화 재고 확인',
        '매장별 위치 안내',
        '시간당 가격 비교',
      ],
      chatExample: {
        user: '던전 판타지 신간 있는 곳 알려줘',
        ai: '📚 신간 만화 검색 결과\n\n1. 코믹스 라운지 (재고 O, 3권)\n   위치: 강남구 역삼동\n   가격: 시간당 5,000원\n   거리: 0.8km\n\n2. 만화천국 (재고 O, 5권)\n   위치: 서초구 방배동\n   가격: 시간당 4,500원 ⭐최저가\n   거리: 1.2km',
      },
    },
    {
      id: 5,
      icon: TrendingUp,
      title: '맞춤 추천',
      category: '전체',
      color: 'text-pink-600 bg-pink-50',
      description: '취향과 상황에 맞는 추천을 받아보세요',
      examples: [
        '인원수별 게임 추천',
        '난이도별 방탈출 테마 추천',
        '장르별 만화 추천',
      ],
      chatExample: {
        user: '4명이서 할 만한 초보자용 보드게임 추천해줘',
        ai: '🎲 4인 초보자 보드게임 추천\n\n1. 코드네임 ★추천\n   - 난이도: 하\n   - 시간: 15-20분\n   - 특징: 팀플레이, 단어 연상\n\n2. 티켓 투 라이드\n   - 난이도: 하\n   - 시간: 30-60분\n   - 특징: 전략, 수집\n\n3. 스플렌더\n   - 난이도: 중하\n   - 시간: 30분\n   - 특징: 전략, 자원 관리',
      },
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-4 pb-24">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-gray-900">AI 챗봇 기능 가이드</h1>
              <p className="text-sm text-gray-600">프릿 AI가 제공하는 스마트한 기능들</p>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="space-y-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card key={feature.id} className="overflow-hidden">
                <div className="p-5">
                  {/* Feature Header */}
                  <div className="flex items-start gap-3 mb-4">
                    <div className={`w-12 h-12 ${feature.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-gray-900 mb-1">{feature.title}</h3>
                      <Badge variant="secondary" className="text-xs">
                        {feature.category}
                      </Badge>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-gray-600 mb-4">{feature.description}</p>

                  {/* Examples */}
                  <div className="mb-4">
                    <p className="text-sm text-gray-700 mb-2">주요 기능:</p>
                    <ul className="space-y-1.5">
                      {feature.examples.map((example, idx) => (
                        <li key={idx} className="text-sm text-gray-600 flex items-start">
                          <span className="text-blue-500 mr-2">•</span>
                          <span>{example}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Chat Example */}
                  <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                    <p className="text-xs text-gray-500 mb-3">대화 예시</p>
                    <div className="flex justify-end">
                      <div className="bg-blue-500 text-white rounded-lg px-3 py-2 max-w-[80%]">
                        <p className="text-sm">{feature.chatExample.user}</p>
                      </div>
                    </div>
                    <div className="flex justify-start">
                      <div className="bg-white rounded-lg px-3 py-2 max-w-[80%] border border-gray-200">
                        <p className="text-sm text-gray-700 whitespace-pre-line">
                          {feature.chatExample.ai}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* CTA */}
        <Card className="mt-6 bg-gradient-to-r from-purple-500 to-blue-500 text-white border-0">
          <div className="p-6 text-center">
            <Bot className="w-12 h-12 mx-auto mb-3 opacity-90" />
            <h3 className="mb-2">지금 바로 AI 챗봇과 대화해보세요!</h3>
            <p className="text-sm opacity-90 mb-4">
              커뮤니티 탭에서 AI 챗봇 버튼을 눌러 시작하세요
            </p>
            <Button variant="secondary" className="mx-auto">
              AI 챗봇 시작하기
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
