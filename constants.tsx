
import React from 'react';
import { 
  Zap, Flame, Shield, Search, Trophy, MessageCircle, Cpu, User, 
  Star, Bomb, Heart, Wrench, Gamepad2, FileText 
} from 'lucide-react';
import { Character } from './types';

export const CHARACTERS: Character[] = [
  { 
    id: 1, name: "김주현", title: "가스라이팅 리더", 
    fact: "이 방의 절대 권력자. '이야~' 한마디로 사람들을 지옥의 프로젝트로 끌어들임.", 
    skill: "무한 업무 투척", spicy: 5, power: 99, 
    icon: <Trophy />, monsterName: "가스라이팅 드래곤", monsterEmoji: "🐲", monsterColor: "from-yellow-400 to-orange-600",
    analysis: {
      threatAssessment: "광역 가스라이팅 오라 보유. 타겟의 캘린더를 순식간에 프로젝트로 도배함.",
      hiddenWeakness: "칭찬에 매우 약함. '역시 최고십니다' 한마디면 업무량이 5% 감소함.",
      recommendedCounter: "단톡방 알람을 끄고 생존을 도모하십시오."
    }
  },
  { 
    id: 2, name: "정영천", title: "행동대장", 
    fact: "기획력이 공포스러운 수준. 입을 열면 누군가는 강사로 끌려가야 함.", 
    skill: "강제 강사 차출", spicy: 5, power: 95, 
    icon: <Zap />, monsterName: "플래닝 썬더", monsterEmoji: "⚡", monsterColor: "from-orange-500 to-red-600",
    analysis: {
      threatAssessment: "0.1초 만에 새로운 교육과정을 설계하는 기계적 뇌 보유.",
      hiddenWeakness: "예상치 못한 기획 무산에 일시적인 렉(Lag)이 발생함.",
      recommendedCounter: "눈이 마주치면 즉시 '이미 다른 강의가 있다'고 거짓말하십시오."
    }
  },
  { 
    id: 3, name: "김홍순", title: "정보계의 변태", 
    fact: "기술적 결벽증 의심됨. GPT의 밑바닥까지 긁어오는 집요함.", 
    skill: "딥 다이빙 분석", spicy: 4, power: 98, 
    icon: <Search />, monsterName: "데이터 크라켄", monsterEmoji: "🐙", monsterColor: "from-blue-500 to-indigo-700",
    analysis: {
      threatAssessment: "데이터 누락을 참지 못함. 틀린 정보를 말하면 밤새도록 수정당함.",
      hiddenWeakness: "오프라인 모임의 아날로그 감성에 취약함.",
      recommendedCounter: "정확한 팩트만 전달하고 논쟁을 피하십시오."
    }
  },
  { 
    id: 4, name: "강은영", title: "행정의 지배자", 
    fact: "단톡방의 안방마님. 행정 처리가 칼 같아서 대충 넘어가려다간 레이더망에 걸림.", 
    skill: "보물상자 소환", spicy: 4, power: 90, 
    icon: <Shield />, monsterName: "페이퍼 가디언", monsterEmoji: "🛡️", monsterColor: "from-red-400 to-rose-600",
    analysis: {
      threatAssessment: "정산 서류 1원 오차도 잡아내는 '매의 눈' 시스템 가동 중.",
      hiddenWeakness: "따뜻한 응원 멘트와 간식 조공에 가드가 해제됨.",
      recommendedCounter: "영수증을 버리지 마십시오. 절대로."
    }
  },
  { 
    id: 5, name: "나동철", title: "팩폭 제조기", 
    fact: "리액션 머신 같지만 뼈 때리는 한마디의 장인. 분위기 숙연하게 만드는 팩트의 달인.", 
    skill: "분위기 급랭", spicy: 5, power: 88, 
    icon: <MessageCircle />, monsterName: "아이스 팩트", monsterEmoji: "🧊", monsterColor: "from-purple-500 to-fuchsia-800",
    analysis: {
      threatAssessment: "감정을 배제한 순수 팩트 폭격으로 멘탈을 가루로 만듦.",
      hiddenWeakness: "본인의 농담이 안 통할 때 당황함.",
      recommendedCounter: "뼈를 맞기 전에 미리 철갑옷을 입으십시오."
    }
  },
  { 
    id: 6, name: "성원경", title: "AI 도파민 중독자", 
    fact: "새 모델 나오면 1분 안에 써봐야 함. AI보다 답변 속도가 더 빠름.", 
    skill: "광속 테스트", spicy: 3, power: 92, 
    icon: <Cpu />, monsterName: "사이보그 래빗", monsterEmoji: "🐰", monsterColor: "from-green-400 to-emerald-600",
    analysis: {
      threatAssessment: "인간을 초월한 정보 습득 속도. 24시간 깨어있는 것으로 추정.",
      hiddenWeakness: "인터넷이 안 되는 오지에서 급격한 성능 저하 발생.",
      recommendedCounter: "최신 논문을 미끼로 던지고 도망치십시오."
    }
  },
  { 
    id: 7, name: "박웅빈", title: "학구파 선비", 
    fact: "중학교 교사인데 대화 수준은 거의 석박사급. IRB 따지면서 세미나로 만듦.", 
    skill: "연구 윤리 공격", spicy: 4, power: 85, 
    icon: <FileText />, monsterName: "에듀 아울", monsterEmoji: "🦉", monsterColor: "from-slate-400 to-slate-700",
    analysis: {
      threatAssessment: "토론이 시작되면 3시간은 기본. 윤리적 결함 발견 시 집요하게 파고듦.",
      hiddenWeakness: "B급 감성의 드립에 당혹감을 느낌.",
      recommendedCounter: "대화 중 '논문'이라는 단어를 언급하지 마십시오."
    }
  },
  { 
    id: 8, name: "김영준", title: "겸손병 환자", 
    fact: "실력은 만렙인데 맨날 부족하다고 함. 주변 사람들 바보 만드는 고도의 캐릭터.", 
    skill: "자아 성찰 빔", spicy: 3, power: 87, 
    icon: <Star />, monsterName: "샤이닝 험블", monsterEmoji: "✨", monsterColor: "from-yellow-200 to-yellow-500",
    analysis: {
      threatAssessment: "지나친 겸손으로 상대방의 자존감을 상대적으로 깎아내림.",
      hiddenWeakness: "자신의 실력을 인정할 수밖에 없는 명백한 증거 앞에서는 침묵함.",
      recommendedCounter: "더 과한 겸손으로 맞대응하여 무한 루프에 빠뜨리십시오."
    }
  },
  { 
    id: 9, name: "박근혜", title: "글로벌 선동가", 
    fact: "인맥 관리의 신. 갑자기 호주 가자고 바람 잡는 등 스케일이 우주급임.", 
    skill: "호주 여행 바람잡기", spicy: 4, power: 91, 
    icon: <Flame />, monsterName: "글로벌 피닉스", monsterEmoji: "🦜", monsterColor: "from-red-500 to-orange-700",
    analysis: {
      threatAssessment: "강력한 여행 선동력. 홀린 듯이 비행기 티켓을 예매하게 됨.",
      hiddenWeakness: "비행기 마일리지 소진 시 활동력 급감.",
      recommendedCounter: "여권을 금고에 넣고 열쇠를 버리십시오."
    }
  },
  { 
    id: 10, name: "김동영", title: "야심찬 내비게이터", 
    fact: "장관 표창, 연구대회 정보 헌터. 멤버들의 명예욕을 자극해 열정 페이 유도.", 
    skill: "표창장 미끼 던지기", spicy: 4, power: 89, 
    icon: <Trophy />, monsterName: "메달 헌터", monsterEmoji: "🎖️", monsterColor: "from-blue-600 to-cyan-500",
    analysis: {
      threatAssessment: "화려한 명예의 길로 유인하여 노동력을 착취함.",
      hiddenWeakness: "상장 수여가 없는 봉사활동에는 흥미가 없음.",
      recommendedCounter: "명예보다 현찰이 중요하다고 강조하십시오."
    }
  },
  { 
    id: 11, name: "임동관", title: "냉혈 분석가", 
    fact: "데이터에 미친 사람. 감성 따윈 개나 주고 수치와 효율로 뼈를 때림.", 
    skill: "데이터 팩폭", spicy: 5, power: 90, 
    icon: <Search />, monsterName: "넘버 크런처", monsterEmoji: "🔢", monsterColor: "from-cyan-400 to-blue-700",
    analysis: {
      threatAssessment: "이성적인 논리로 무장하여 감정 호소를 원천 봉쇄함.",
      hiddenWeakness: "감성적인 시(Poetry)나 음악적 접근에 혼란을 겪음.",
      recommendedCounter: "엑셀 시트를 숨기고 손편지로 대응하십시오."
    }
  },
  { 
    id: 12, name: "권석영", title: "공포의 회장님", 
    fact: "기술적 오류 찾아낼 때 제일 행복해 보임. 찬물 끼얹는 현실 직시 전문가.", 
    skill: "찬물 샤워", spicy: 5, power: 93, 
    icon: <User />, monsterName: "에러 디텍터", monsterEmoji: "🚫", monsterColor: "from-indigo-400 to-purple-700",
    analysis: {
      threatAssessment: "장밋빛 미래를 꿈꾸는 이들에게 '안 되는 이유'를 즉석에서 나열함.",
      hiddenWeakness: "완벽하게 작동하는 무결점 시스템 앞에서는 무력해짐.",
      recommendedCounter: "발표 직전에 미리 검수를 받아 독기를 빼놓으십시오."
    }
  },
  { 
    id: 13, name: "염재무", title: "감성 탈출러", 
    fact: "애 핑계 대고 모임 빠지기 1등. 하지만 입담이 좋아서 미워할 수 없는 캐릭터.", 
    skill: "육아 핑계 시전", spicy: 2, power: 80, 
    icon: <Heart />, monsterName: "베이비 이스케이퍼", monsterEmoji: "🍼", monsterColor: "from-pink-400 to-rose-600",
    analysis: {
      threatAssessment: "결정적인 순간에 '애가 울어서'라는 무적 방어권 사용.",
      hiddenWeakness: "아이들이 잠든 밤 10시 이후의 자유 시간에 매우 취약함.",
      recommendedCounter: "심야 회의를 잡아서 탈출구를 원천 봉쇄하십시오."
    }
  },
  { 
    id: 14, name: "이건전", title: "엑셀 마왕", 
    fact: "코딩 고수들 앞에서 엑셀 수식 하나로 기를 죽임. VBA 데이터 장인.", 
    skill: "무한 수식 루프", spicy: 3, power: 88, 
    icon: <FileText />, monsterName: "엑셀 서몬", monsterEmoji: "📊", monsterColor: "from-green-500 to-emerald-800",
    analysis: {
      threatAssessment: "복잡한 문제도 엑셀 시트 한 장으로 정리하여 코딩 무용론을 설파함.",
      hiddenWeakness: "파일 용량이 1GB를 넘어가면 시스템 과부하 발생.",
      recommendedCounter: "구글 시트의 협업 기능을 강조하여 엑셀을 고립시키십시오."
    }
  },
  { 
    id: 15, name: "구현민", title: "프로 불편러", 
    fact: "학교 무선망 안 터진다고 세상에서 제일 크게 화냄. 고통 중계 채널.", 
    skill: "현장 불만 샤우팅", spicy: 4, power: 82, 
    icon: <Bomb />, monsterName: "와이파이 고스트", monsterEmoji: "👻", monsterColor: "from-orange-600 to-red-800",
    analysis: {
      threatAssessment: "불편한 진실을 가감 없이 외쳐 주변의 혈압을 상승시킴.",
      hiddenWeakness: "기가비트급 초고속 인터넷 환경에서는 온순해짐.",
      recommendedCounter: "개인 핫스팟을 켜서 불만을 잠재우십시오."
    }
  },
  { 
    id: 16, name: "이주리", title: "영재 발굴단장", 
    fact: "자기 학생 자랑이 은근함. 초등 교육의 탈을 쓴 영재 교육 홍보 대사.", 
    skill: "제자 자랑 공격", spicy: 2, power: 84, 
    icon: <Star />, monsterName: "천재 키우기", monsterEmoji: "🐥", monsterColor: "from-yellow-400 to-amber-600",
    analysis: {
      threatAssessment: "제자의 성과를 통해 자신의 교육 철학을 강제로 주입함.",
      hiddenWeakness: "평범한 학생들의 일상 이야기에는 리액션이 고갈됨.",
      recommendedCounter: "말썽꾸러기 학생 이야기를 던져 화제를 전환하십시오."
    }
  },
  { 
    id: 17, name: "송영재", title: "평가 집착광", 
    fact: "모든 걸 평가 도구로 보려 함. 동료 결과물에 날카로운 질문 던지는 프로 질문러.", 
    skill: "압박 면접 질문", spicy: 4, power: 86, 
    icon: <FileText />, monsterName: "스코어 마스터", monsterEmoji: "💯", monsterColor: "from-emerald-400 to-teal-700",
    analysis: {
      threatAssessment: "질문의 끝이 없음. 답변할수록 더 큰 구덩이에 빠지는 기분을 느끼게 함.",
      hiddenWeakness: "'평가 기준 없음'이라는 상태에 극심한 불안을 느낌.",
      recommendedCounter: "역으로 '평가의 철학적 근거'를 물어 시간을 버십시오."
    }
  },
  { 
    id: 18, name: "김민주", title: "영혼 없는 호응러", 
    fact: "일단 좋다고 함. 1등으로 감탄사 내뱉지만 내용을 다 이해했는지는 모름.", 
    skill: "무조건 리액션", spicy: 1, power: 75, 
    icon: <MessageCircle />, monsterName: "에코 봇", monsterEmoji: "🗣️", monsterColor: "from-sky-400 to-blue-600",
    analysis: {
      threatAssessment: "과도한 긍정으로 진정성 있는 피드백을 원천 차단함.",
      hiddenWeakness: "구체적인 기술 질문을 던지면 리액션이 정지됨.",
      recommendedCounter: "리액션에 속지 말고 끝까지 이해했는지 확인하십시오."
    }
  },
  { 
    id: 19, name: "함초롱", title: "인간 비타민", 
    fact: "기술 대화로 삭막해진 방을 유치원 수준의 따뜻함으로 정화함.", 
    skill: "정화의 오라", spicy: 1, power: 78, 
    icon: <Heart />, monsterName: "캔디 엔젤", monsterEmoji: "🍭", monsterColor: "from-red-300 to-pink-500",
    analysis: {
      threatAssessment: "공격 의사를 상실하게 만드는 무한 긍정 에너지 발산.",
      hiddenWeakness: "너무 강력한 비논리적 주장에는 정화 시스템이 마비됨.",
      recommendedCounter: "따뜻한 차 한 잔을 주고 조용히 지나가십시오."
    }
  },
  { 
    id: 20, name: "박수아", title: "링크 큐레이터", 
    fact: "어디서 이런 링크를 찾았나 싶을 정도로 신기한 자료를 가져옴.", 
    skill: "무한 링크 공유", spicy: 2, power: 83, 
    icon: <Zap />, monsterName: "링크 스파이더", monsterEmoji: "🕷️", monsterColor: "from-yellow-500 to-orange-400",
    analysis: {
      threatAssessment: "타임라인을 순식간에 링크로 도배하여 정보 과부하를 유도함.",
      hiddenWeakness: "URL이 없는 오프라인 서적 정보에 취약함.",
      recommendedCounter: "링크를 클릭하지 않고 '이미 봤다'고 말하십시오."
    }
  },
  { 
    id: 21, name: "홍준의", title: "무자비한 메이커", 
    fact: "손재주가 너무 좋아서 다른 사람들 손을 다 똥손으로 만듦.", 
    skill: "장인 정신 발동", spicy: 3, power: 94, 
    icon: <Wrench />, monsterName: "골렘 메이커", monsterEmoji: "🧱", monsterColor: "from-gray-500 to-slate-800",
    analysis: {
      threatAssessment: "완벽한 결과물을 통해 타인의 창작 의욕을 꺾어버림.",
      hiddenWeakness: "재료 수급이 어려운 희귀 메이커 환경에 약함.",
      recommendedCounter: "기성품의 편리함을 찬양하여 고립시키십시오."
    }
  },
  { 
    id: 22, name: "김진우", title: "은둔형 고수", 
    fact: "평소엔 조용하다가 핵심만 툭 던지고 사라짐. 존재감이 곧 정답이 됨.", 
    skill: "한마디 팩트", spicy: 2, power: 87, 
    icon: <Shield />, monsterName: "사일런트 몽크", monsterEmoji: "🧘", monsterColor: "from-blue-600 to-indigo-800",
    analysis: {
      threatAssessment: "가장 조용하지만 가장 치명적인 정답으로 토론을 강제 종료함.",
      hiddenWeakness: "긴 수다와 일상적인 가십거리 대화에 적응하지 못함.",
      recommendedCounter: "결론을 내지 말고 잡담을 길게 이어가십시오."
    }
  },
  { 
    id: 23, name: "이서윤", title: "정중한 신입", 
    fact: "예의가 너무 발라서 무서울 정도. 모든 권위를 인정하며 배우겠다는 자세.", 
    skill: "폴더 인사", spicy: 1, power: 70, 
    icon: <User />, monsterName: "매너 슬라임", monsterEmoji: "💧", monsterColor: "from-green-300 to-teal-500",
    analysis: {
      threatAssessment: "지나친 정중함으로 선배들에게 거절하기 힘든 부탁을 함.",
      hiddenWeakness: "비격식적인 자리나 막말이 오가는 술자리에 취약함.",
      recommendedCounter: "반말을 권장하여 예의의 벽을 허무십시오."
    }
  },
  { 
    id: 24, name: "여은미", title: "칭찬 봇", 
    fact: "리더들의 자존감을 하늘 끝까지 띄워주는 일등 공신.", 
    skill: "풀 파워 치켜세우기", spicy: 1, power: 77, 
    icon: <Star />, monsterName: "버블 치어리더", monsterEmoji: "📣", monsterColor: "from-pink-300 to-fuchsia-500",
    analysis: {
      threatAssessment: "칭찬으로 리더를 조종하여 더 힘든 일을 하게 만듦.",
      hiddenWeakness: "부정적인 비판이 필요한 냉정한 상황에서 기능 정지.",
      recommendedCounter: "스스로 부족한 점을 10가지 말해보라고 시키십시오."
    }
  },
  { 
    id: 25, name: "김수민", title: "자료 퍼주기 빌런", 
    fact: "자기가 만든 노하우를 아낌없이 다 뿌림. 남들이 가져가서 자기 것인 양 써도 허허 웃음.", 
    skill: "무조건 오픈 소스", spicy: 2, power: 85, 
    icon: <FileText />, monsterName: "소스 위자드", monsterEmoji: "🧙", monsterColor: "from-orange-300 to-orange-600",
    analysis: {
      threatAssessment: "자신도 모르게 정보의 희소성을 파괴하여 시장 가격을 하락시킴.",
      hiddenWeakness: "저작권과 라이선스에 대한 엄격한 법적 잣대에 피로감을 느낌.",
      recommendedCounter: "그의 자료를 비싸게 팔아보겠다고 제안하여 도망가게 하십시오."
    }
  },
  { 
    id: 26, name: "강승훈", title: "고무줄총 엔터테이너", 
    fact: "유머와 장비 욕심의 끝판왕. 고무줄총으로 멤버들 마음 쏘고 다니는 분위기 메이커.", 
    skill: "고무줄총 난사", spicy: 3, power: 81, 
    icon: <Gamepad2 />, monsterName: "고무줄 저격수", monsterEmoji: "🎯", monsterColor: "from-purple-500 to-indigo-600",
    analysis: {
      threatAssessment: "진지한 분위기를 순식간에 초등학생 놀이터로 변질시킴.",
      hiddenWeakness: "고무줄이 다 떨어지면 전투력이 0으로 수렴함.",
      recommendedCounter: "고무줄을 모두 압수하고 두꺼운 전공 서적을 주십시오."
    }
  },
  { 
    id: 27, name: "김기태", title: "연구 하이에나", 
    fact: "뭐만 하면 연구하고 싶다고 달려듦. 열정이 너무 넘쳐서 주변 사람들을 피곤하게 만듦.", 
    skill: "끝없는 연구 신청", spicy: 4, power: 84, 
    icon: <Search />, monsterName: "논문 늑대", monsterEmoji: "🐺", monsterColor: "from-red-400 to-orange-600",
    analysis: {
      threatAssessment: "모든 일상을 연구 주제로 변환하여 주변인을 피실험자로 만듦.",
      hiddenWeakness: "결과가 뻔한 단순 반복 노동에는 흥미가 없음.",
      recommendedCounter: "결과가 이미 나온 과거 데이터를 주어 만족시키십시오."
    }
  },
  { 
    id: 28, name: "지정학", title: "질문 빌런", 
    fact: "사소한 기술 문제로 고수들의 지식 배틀을 유도함. 본인은 그냥 구경만 함.", 
    skill: "논쟁의 도화선", spicy: 3, power: 79, 
    icon: <MessageCircle />, monsterName: "퀘스천 폭스", monsterEmoji: "🦊", monsterColor: "from-gray-400 to-slate-600",
    analysis: {
      threatAssessment: "질문 하나로 전문가들 사이의 피 튀기는 전쟁을 유도하고 방관함.",
      hiddenWeakness: "직접 답을 찾아보라는 단호한 명령에 약함.",
      recommendedCounter: "질문을 다시 그에게 돌려주어 스스로 답하게 하십시오."
    }
  },
  { 
    id: 29, name: "이은지", title: "열혈 팬클럽", 
    fact: "100번째 멤버 부심 있음. 연구사님 만난 걸 가문의 영광으로 생각함.", 
    skill: "열혈 찬양", spicy: 1, power: 76, 
    icon: <Heart />, monsterName: "팬돔 리틀", monsterEmoji: "🧸", monsterColor: "from-rose-400 to-red-600",
    analysis: {
      threatAssessment: "맹목적인 찬양으로 타겟의 객관적인 판단력을 흐리게 함.",
      hiddenWeakness: "우상의 인간적인 실수나 허술함을 보게 되면 혼란에 빠짐.",
      recommendedCounter: "인간미 넘치는 실수를 일부러 보여주어 환상을 깨십시오."
    }
  },
  { 
    id: 30, name: "김정한", title: "신비주의 낙하산", 
    fact: "인맥으로 들어와서 아직 간 보는 중. 실력은 베일에 싸여 있음.", 
    skill: "잠복 관찰", spicy: 2, power: 72, 
    icon: <User />, monsterName: "미스틱 카멜레온", monsterEmoji: "🦎", monsterColor: "from-slate-400 to-slate-900",
    analysis: {
      threatAssessment: "정보가 없어 대응이 불가능함. 무엇을 노리고 있는지 알 수 없음.",
      hiddenWeakness: "갑작스러운 실무 투입이나 책임 있는 자리에 취약함.",
      recommendedCounter: "프로젝트의 팀장으로 임명하여 본색을 드러내게 하십시오."
    }
  },
];
