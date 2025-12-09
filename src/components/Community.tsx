import { useState } from 'react';
import { MessageCircle, ThumbsUp, MessageSquare, TrendingUp, Plus, Search, Award, Target, Zap, Trophy, Gift } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Textarea } from './ui/textarea';
import { StatusBar } from './StatusBar';
import { HomeIndicator } from './HomeIndicator';

export function Community() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isWriteDialogOpen, setIsWriteDialogOpen] = useState(false);

  // 더 많은 게시글 추가 - 게스트들만 표시
  const posts = [
    {
      id: 1,
      category: 'escape',
      author: '게스트1234',
      avatar: 'G1',
      title: '금요일 저녁 타임캡슐 테마 예약 성공!',
      content: '알림 설정해두니까 바로 알림 와서 예약 성공했어요! 인기 테마는 역시 알림이 답이네요 👍',
      likes: 52,
      comments: 12,
      time: '1시간 전',
      trending: true,
    },
    {
      id: 2,
      category: 'board',
      author: '게스트5678',
      avatar: 'G2',
      title: '스플렌더 점수 계산 팁 공유',
      content: 'AI 챗봇한테 물어보니까 점수 계산법이랑 세팅까지 다 알려주더라구요. 모임 진행이 훨씬 수월해졌어요!',
      likes: 67,
      comments: 23,
      time: '3시간 전',
      trending: true,
    },
    {
      id: 3,
      category: 'manga',
      author: '게스트9012',
      avatar: 'G3',
      title: '신간 원피스 입고 정보 공유',
      content: '강남점에 원피스 최신권 들어왔대요! 재고 확인은 AI 챗봇으로 물어보면 바로 답변해줘요',
      likes: 34,
      comments: 8,
      time: '5시간 전',
      trending: false,
    },
    {
      id: 4,
      category: 'board',
      author: '게스트3456',
      avatar: 'G4',
      title: '코드네임 듀엣 후기',
      content: '연인이랑 하기 딱 좋은 게임이네요. 2인용 협력 게임 찾으시는 분들 추천합니다!',
      likes: 45,
      comments: 15,
      time: '8시간 전',
      trending: false,
    },
    {
      id: 5,
      category: 'escape',
      author: '게스트7890',
      avatar: 'G5',
      title: '신촌 미스터리 하우스 난이도 후기',
      content: '초보자도 할만해요! 힌트도 적절하게 주시고 분위기도 좋았습니다',
      likes: 28,
      comments: 9,
      time: '10시간 전',
      trending: false,
    },
    {
      id: 6,
      category: 'manga',
      author: '게스트2345',
      avatar: 'G6',
      title: '홍대 만화카페 추천',
      content: '좌석도 넓고 신간도 많아요. 음료도 맛있고 조용해서 집중하기 좋습니다',
      likes: 41,
      comments: 18,
      time: '12시간 전',
      trending: false,
    },
    {
      id: 7,
      category: 'board',
      author: '게스트6789',
      avatar: 'G7',
      title: '코드네임 룰 질문있어요',
      content: 'AI 챗봇에게 물어보니 룰 설명이랑 세팅 방법까지 알려주더라구요. 너무 편해요!',
      likes: 15,
      comments: 8,
      time: '1일 전',
      trending: false,
    },
    {
      id: 8,
      category: 'board',
      author: '게스트4567',
      avatar: 'G8',
      title: '카탄 확장팩 후기',
      content: '기본판보다 훨씬 재미있어요! 항해자 확장 강추합니다',
      likes: 38,
      comments: 14,
      time: '1일 전',
      trending: false,
    },
    {
      id: 9,
      category: 'escape',
      author: '게스트8901',
      avatar: 'G9',
      title: '좀비 테마 후기 - 공포 진짜 실화냐',
      content: '심장 약한 분들은 비추... 너무 무서워요 ㅠㅠ 그래도 재밌었어요!',
      likes: 72,
      comments: 29,
      time: '1일 전',
      trending: true,
    },
    {
      id: 10,
      category: 'manga',
      author: '게스트1357',
      avatar: 'G10',
      title: '만화카페에서 웹툰 보는 팁',
      content: '태블릿 대여해주는 곳이 있더라구요. 눈도 편하고 좋아요',
      likes: 19,
      comments: 6,
      time: '2일 전',
      trending: false,
    },
    {
      id: 11,
      category: 'board',
      author: '게스트2468',
      avatar: 'G11',
      title: '윙스팬 점수 200점 넘었어요!',
      content: '새 카드 조합이 중요한 것 같아요. 팁 공유합니다',
      likes: 56,
      comments: 21,
      time: '2일 전',
      trending: false,
    },
    {
      id: 12,
      category: 'escape',
      author: '게스트3579',
      avatar: 'G12',
      title: '범죄 현장 조사 테마 꿀잼',
      content: '추리 좋아하시는 분들 완전 강추! 스토리가 탄탄해요',
      likes: 44,
      comments: 11,
      time: '2일 전',
      trending: false,
    },
    {
      id: 13,
      category: 'board',
      author: '게스트4680',
      avatar: 'G13',
      title: '6인 이상 추천 게임 있나요?',
      content: '디셉션이랑 코드네임 해봤는데 다른 것도 궁금해요',
      likes: 32,
      comments: 27,
      time: '3일 전',
      trending: false,
    },
    {
      id: 14,
      category: 'escape',
      author: '게스트5791',
      avatar: 'G14',
      title: '첫 방탈출 해봤어요!',
      content: '생각보다 어렵지 않았어요. 힌트 적절히 받으면 클리어 가능!',
      likes: 24,
      comments: 8,
      time: '3일 전',
      trending: false,
    },
    {
      id: 15,
      category: 'manga',
      author: '게스트6802',
      avatar: 'G15',
      title: '귀멸의 칼날 완결권 재고 있는 곳',
      content: '홍대점이랑 강남점에 있더라구요. AI 챗봇으로 물어보세요!',
      likes: 39,
      comments: 12,
      time: '3일 전',
      trending: false,
    },
  ];

  const filteredPosts = selectedCategory === 'all'
    ? posts
    : posts.filter(post => post.category === selectedCategory);

  const getCategoryBadge = (category: string) => {
    switch (category) {
      case 'board': return { label: '보드게임', color: 'bg-blue-500' };
      case 'escape': return { label: '방탈출', color: 'bg-purple-500' };
      case 'manga': return { label: '만화', color: 'bg-green-500' };
      default: return { label: '전체', color: 'bg-gray-500' };
    }
  };

  return (
    <div className="bg-background relative h-[956px] w-[440px] mx-auto transition-colors duration-300 overflow-hidden">
      <StatusBar />

      {/* Header - 중앙 정렬 */}
      <div className="absolute bg-background h-[48px] left-0 top-[53px] w-full flex items-center justify-center px-[32px]">
        <h1 className="font-['SUITE'] text-[18px] text-foreground font-bold">커뮤니티</h1>
        <div className="absolute right-[32px] flex items-center gap-3">
          <button className="hover:opacity-80">
            <Search className="w-[20px] h-[20px] text-foreground" />
          </button>
          <button
            onClick={() => setIsWriteDialogOpen(true)}
            className="hover:opacity-80"
          >
            <Plus className="w-[24px] h-[24px] text-foreground" />
          </button>
        </div>
      </div>

      {/* Category Tabs - 커뮤니티 탭 제거, bottom 굵은 선 */}
      <div className="absolute top-[101px] left-0 right-0 h-[48px] px-[32px] flex items-center bg-background">
        <div className="w-full flex">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`flex-1 h-[48px] font-['SUITE'] text-[14px] relative ${selectedCategory === 'all' ? 'text-foreground' : 'text-muted-foreground'
              }`}
          >
            전체
            {selectedCategory === 'all' && (
              <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-foreground" />
            )}
          </button>
          <button
            onClick={() => setSelectedCategory('mission')}
            className={`flex-1 h-[48px] font-['SUITE'] text-[14px] relative ${selectedCategory === 'mission' ? 'text-foreground' : 'text-muted-foreground'
              }`}
          >
            미션
            {selectedCategory === 'mission' && (
              <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-foreground" />
            )}
          </button>
          <button
            onClick={() => setSelectedCategory('board')}
            className={`flex-1 h-[48px] font-['SUITE'] text-[14px] relative ${selectedCategory === 'board' ? 'text-foreground' : 'text-muted-foreground'
              }`}
          >
            보드게임
            {selectedCategory === 'board' && (
              <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-foreground" />
            )}
          </button>
          <button
            onClick={() => setSelectedCategory('escape')}
            className={`flex-1 h-[48px] font-['SUITE'] text-[14px] relative ${selectedCategory === 'escape' ? 'text-foreground' : 'text-muted-foreground'
              }`}
          >
            방탈출
            {selectedCategory === 'escape' && (
              <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-foreground" />
            )}
          </button>
          <button
            onClick={() => setSelectedCategory('manga')}
            className={`flex-1 h-[48px] font-['SUITE'] text-[14px] relative ${selectedCategory === 'manga' ? 'text-foreground' : 'text-muted-foreground'
              }`}
          >
            만화
            {selectedCategory === 'manga' && (
              <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-foreground" />
            )}
          </button>
        </div>
      </div>

      {/* 게스트용 배너 */}
      <div className="absolute top-[149px] left-0 right-0 px-[32px] py-[12px] bg-gradient-to-r from-purple-500 to-blue-500">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Trophy className="w-6 h-6 text-yellow-300" />
            <div>
              <p className="font-['SUITE'] text-white text-[14px] mb-0.5">
                로그인하고 포인트를 받으세요!
              </p>
              <p className="font-['SUITE'] text-white/80 text-[11px]">
                회원가입하면 다양한 혜택과 리워드를 받을 수 있어요 🎁
              </p>
            </div>
          </div>
          <Button size="sm" variant="secondary" className="bg-white text-purple-600 hover:bg-white/90 font-['SUITE'] text-[12px]">
            로그인
          </Button>
        </div>
      </div>

      {/* Posts List or Mission List */}
      <div className="absolute top-[225px] bottom-[117px] left-0 right-0 overflow-y-auto px-[32px] py-[16px]">
        {selectedCategory === 'mission' ? (
          <div className="space-y-4">
            {/* 미션 탭 - 로그인 유도 */}
            <Card className="p-8 bg-card border border-border text-center">
              <Target className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-['SUITE'] text-foreground mb-2">
                미션은 로그인 후 이용하실 수 있어요
              </h3>
              <p className="font-['SUITE'] text-[13px] text-muted-foreground mb-4">
                미션을 완료하고 포인트를 받아보세요!
              </p>
              <Button className="bg-primary text-primary-foreground font-['SUITE']">
                로그인하기
              </Button>
            </Card>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredPosts.map((post) => (
              <Card key={post.id} className="p-4 bg-card border border-border hover:shadow-md transition-shadow cursor-pointer">
                <div className="flex items-start gap-3">
                  <Avatar className="w-10 h-10">
                    <AvatarFallback className="bg-primary text-primary-foreground font-['SUITE'] text-[13px]">
                      {post.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-['SUITE'] text-[13px] text-foreground">{post.author}</span>
                      <span className="font-['SUITE'] text-[11px] text-muted-foreground">· {post.time}</span>
                      {post.trending && (
                        <Badge className="bg-red-500 text-white text-[10px] px-1.5 py-0">HOT</Badge>
                      )}
                    </div>
                    <div className="flex items-start gap-2 mb-2">
                      <Badge className={`${getCategoryBadge(post.category).color} text-white text-[10px] px-1.5 py-0.5`}>
                        {getCategoryBadge(post.category).label}
                      </Badge>
                      <h3 className="font-['SUITE'] text-[14px] text-foreground flex-1">{post.title}</h3>
                    </div>
                    <p className="font-['SUITE'] text-[13px] text-muted-foreground mb-3">{post.content}</p>
                    <div className="flex items-center gap-4">
                      <button className="flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors">
                        <ThumbsUp className="w-4 h-4" />
                        <span className="font-['SUITE'] text-[12px]">{post.likes}</span>
                      </button>
                      <button className="flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors">
                        <MessageSquare className="w-4 h-4" />
                        <span className="font-['SUITE'] text-[12px]">{post.comments}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Write Dialog */}
      <Dialog open={isWriteDialogOpen} onOpenChange={setIsWriteDialogOpen}>
        <DialogContent className="max-w-[360px]">
          <DialogHeader>
            <DialogTitle className="font-['SUITE'] text-[18px]">게시글 작성</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="font-['SUITE'] text-[13px] text-muted-foreground mb-2 block">카테고리</label>
              <select className="w-full p-2 border border-border rounded-md font-['SUITE'] text-[14px] bg-background text-foreground">
                <option value="board">보드게임</option>
                <option value="escape">방탈출</option>
                <option value="manga">만화</option>
              </select>
            </div>
            <div>
              <label className="font-['SUITE'] text-[13px] text-muted-foreground mb-2 block">제목</label>
              <input
                type="text"
                className="w-full p-2 border border-border rounded-md font-['SUITE'] text-[14px] bg-background text-foreground"
                placeholder="제목을 입력하세요"
              />
            </div>
            <div>
              <label className="font-['SUITE'] text-[13px] text-muted-foreground mb-2 block">내용</label>
              <Textarea
                className="w-full min-h-[120px] font-['SUITE'] text-[14px]"
                placeholder="내용을 입력하세요"
              />
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                className="flex-1 font-['SUITE']"
                onClick={() => setIsWriteDialogOpen(false)}
              >
                취소
              </Button>
              <Button className="flex-1 bg-primary text-primary-foreground font-['SUITE']">
                작성하기
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <HomeIndicator />
    </div>
  );
}