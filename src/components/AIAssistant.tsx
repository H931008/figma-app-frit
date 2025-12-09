import { useState, useEffect } from 'react';
import { Bot, Send } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';

interface AIAssistantProps {
  showVIcon?: boolean;
}

export function AIAssistant({ showVIcon = false }: AIAssistantProps) {
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [chatMessages, setChatMessages] = useState<Array<{ role: 'user' | 'ai'; content: string }>>(
[
    { role: 'ai', content: '안녕하세요! 프릿 AI 어시스턴트입니다. 😊\n\n저는 이런 것들을 도와드릴 수 있어요:\n🔐 방탈출 예약 알림 (인기 테마 티케팅)\n🎲 보드게임 룰·세팅·점수 계산\n📚 신간 만화 재고·위치·가격 검색\n\n무엇이 궁금하신가요?' }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [buttonPosition, setButtonPosition] = useState({ bottom: 110, right: 36 });

  // Calculate position based on viewport width
  useEffect(() => {
    const calculatePosition = () => {
      const viewportWidth = window.innerWidth;
      const containerWidth = 440;
      const offset = 36; // right/left 여백
      const tabBarBottom = 34; // 하단 탭바 bottom 위치
      const tabBarHeight = 64; // 하단 탭바 높이
      
      // Calculate right position: center of viewport + half container width - offset from right edge
      const right = Math.max((viewportWidth - containerWidth) / 2 + offset, offset);
      
      setButtonPosition({
        bottom: tabBarBottom + tabBarHeight + offset, // 탭바 위 + 여백
        right: right
      });
    };

    calculatePosition();
    window.addEventListener('resize', calculatePosition);
    return () => window.removeEventListener('resize', calculatePosition);
  }, []);

  const handleSendMessage = () => {
    if (!chatInput.trim()) return;

    const userMessage = { role: 'user' as const, content: chatInput };
    setChatMessages(prev => [...prev, userMessage]);
    setChatInput('');

    // AI 응답 시뮬레이션
    setTimeout(() => {
      const aiResponse = getAIResponse(chatInput);
      setChatMessages(prev => [...prev, { role: 'ai', content: aiResponse }]);
    }, 1000);
  };

  const getAIResponse = (query: string): string => {
    const lowerQuery = query.toLowerCase();
    
    if (lowerQuery.includes('예약')) {
      return '예약을 도와드리겠습니다! 원하시는 매장과 날짜, 시간을 알려주세요. 보드게임카페, 방탈출, 만화카페 중 어디를 방문하고 싶으신가요?';
    } else if (lowerQuery.includes('보드게임') || lowerQuery.includes('룰')) {
      return '보드게임 룰을 찾고 계시는군요! 어떤 게임에 대해 알고 싶으신가요? 예: 스플렌더, 카탄, 다빈치코드 등';
    } else if (lowerQuery.includes('만화') || lowerQuery.includes('신간')) {
      return '신간 만화를 찾으시는군요! 장르를 선택해주시면 추천해드리겠습니다. (로맨스, 판타지, 액션, 일상 등)';
    } else if (lowerQuery.includes('방탈출') || lowerQuery.includes('테마')) {
      return '방탈출 테마를 찾으시는군요! 난이도와 공포도를 알려주시면 맞춤 추천해드리겠습니다.';
    } else {
      return '알겠습니다! 보드게임, 방탈출, 만화카페 관련해서 무엇이든 물어보세요. 예약, 정보 검색, 추천 등 도와드리겠습니다.';
    }
  };

  return (
    <>
      {/* Tooltip */}
      {showTooltip && (
        <div
          style={{
            position: 'fixed',
            bottom: `${buttonPosition.bottom + 70}px`,
            right: `${buttonPosition.right}px`,
            zIndex: 9998,
          }}
          className="bg-gray-900 text-white text-xs px-3 py-2 rounded-lg shadow-lg whitespace-nowrap font-['SUITE']"
        >
          궁금한 점, 등급/포인트/미션/문의 챗봇으로!
          <div className="absolute -bottom-1 right-4 w-2 h-2 bg-gray-900 transform rotate-45" />
        </div>
      )}

      {/* Floating AI Chatbot Button - viewport 기준 fixed, 탭바 위 */}
      <button
        onClick={() => setIsChatbotOpen(true)}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        style={{
          position: 'fixed',
          bottom: `${buttonPosition.bottom}px`,
          right: `${buttonPosition.right}px`,
          zIndex: 9999,
        }}
        className="w-14 h-14 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full shadow-lg flex items-center justify-center text-white hover:shadow-xl transition-shadow"
      >
        {showVIcon ? (
          <div className="relative">
            <Bot className="w-6 h-6" />
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-white rounded-full flex items-center justify-center">
              <span className="text-[#e84393] text-[8px] font-bold">V</span>
            </div>
          </div>
        ) : (
          <Bot className="w-6 h-6" />
        )}
      </button>

      {/* AI Chatbot Dialog */}
      <Dialog open={isChatbotOpen} onOpenChange={setIsChatbotOpen}>
        <DialogContent className="max-w-md h-[600px] flex flex-col p-0">
          <DialogHeader className="px-4 py-3 border-b border-gray-200 flex-shrink-0">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <DialogTitle>프릿 AI 어시스턴트</DialogTitle>
              </div>
            </div>
            <DialogDescription className="text-sm text-gray-600">
              AI 어시스턴트와 대화하여 예약 알림, 게임 룰, 재고 검색 등의 도움을 받을 수 있습니다.
            </DialogDescription>
          </DialogHeader>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
            {chatMessages.map((message, idx) => (
              <div
                key={idx}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-lg px-4 py-2 ${
                    message.role === 'user'
                      ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white'
                      : 'bg-gray-100 text-gray-900'
                  }`}
                >
                  <p className="text-sm whitespace-pre-wrap leading-relaxed">{message.content}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Chat Input */}
          <div className="px-4 py-3 border-t border-gray-200 flex-shrink-0">
            <div className="flex gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="메시지를 입력하세요..."
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
              <button
                onClick={handleSendMessage}
                disabled={!chatInput.trim()}
                className="px-4 py-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg hover:shadow-md transition-shadow disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}