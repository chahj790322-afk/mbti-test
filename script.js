// 지표별(E, S, T, J) 4문항씩 총 16문항의 질문 풀 정의
const QUESTION_BANK = {
  E: [
    {
      question: "주말에 약속이 없다면?",
      choices: [
        { text: "집에 있는다", indicator: null },
        { text: "밖에 나가서 사람들을 만난다", indicator: "E" },
      ],
    },
    {
      question: "모임에서 처음 본 사람과 대화할 때 나는?",
      choices: [
        { text: "상대가 먼저 말을 걸어주길 기다린다", indicator: null },
        { text: "먼저 다가가 자연스럽게 말을 건넨다", indicator: "E" },
      ],
    },
    {
      question: "하루 종일 집에만 있었을 때 드는 기분은?",
      choices: [
        { text: "완전한 평화와 충전의 시간이라 행복하다", indicator: null },
        { text: "좀이 쑤시고 누군가와 수다를 떨고 싶어진다", indicator: "E" },
      ],
    },
    {
      question: "회식이나 파티 자리가 끝난 뒤 집으로 돌아가는 길에 나는?",
      choices: [
        { text: "기운이 다 빠져서 얼른 침대에 눕고 싶다", indicator: null },
        { text: "아직도 아쉽고 텐션이 올라있어 2차를 가고 싶다", indicator: "E" },
      ],
    },
  ],
  S: [
    {
      question: "새로운 전자기기를 샀을 때 나는?",
      choices: [
        { text: "설명서를 차근차근 읽어보고 사용한다", indicator: "S" },
        { text: "일단 이것저것 직접 눌러보며 감으로 익힌다", indicator: null },
      ],
    },
    {
      question: "영화를 보고 난 뒤 친구와 이야기할 때 주로 하는 말은?",
      choices: [
        { text: "인상 깊었던 장면이나 구체적인 스토리 위주로 말한다", indicator: "S" },
        { text: "작품이 담고 있는 메시지나 열린 결말의 의미를 상상한다", indicator: null },
      ],
    },
    {
      question: "맛집을 설명할 때 내가 더 자주 하는 표현은?",
      choices: [
        { text: "면발이 쫄깃하고 국물이 진해서 간이 딱 맞다", indicator: "S" },
        { text: "한 입 먹는 순간 마치 바닷가에 온 듯한 기분이 든다", indicator: null },
      ],
    },
    {
      question: "멍 때릴 때 내 머릿속은 주로?",
      choices: [
        { text: "오늘 저녁 뭐 먹지, 내일 출근할 때 뭐 입지 같은 현실적인 생각", indicator: "S" },
        { text: "만약 갑자기 초능력이 생긴다면? 같은 꼬리를 무는 공상", indicator: null },
      ],
    },
  ],
  T: [
    {
      question: "친구가 '나 요즘 너무 힘들어'라며 고민을 털어놓을 때?",
      choices: [
        { text: "무슨 일인지 상황을 파악하고 해결 방법을 같이 찾는다", indicator: "T" },
        { text: "얼마나 속상했을지 먼저 공감하며 마음을 위로한다", indicator: null },
      ],
    },
    {
      question: "팀 프로젝트에서 의견 충돌이 생겼을 때 더 중요한 것은?",
      choices: [
        { text: "논리적으로 가장 효율적이고 타당한 결론", indicator: "T" },
        { text: "팀원 모두의 감정이 상하지 않는 원만한 합의", indicator: null },
      ],
    },
    {
      question: "친구가 '나 우울해서 앞머리 잘랐어'라고 말했을 때 첫 반응은?",
      choices: [
        { text: "사진 보내봐, 어울리는지 봐줄게 (근데 왜 우울한데?)", indicator: "T" },
        { text: "무슨 일 있었어?! 기분 전환 좀 됐어? 괜찮아?", indicator: null },
      ],
    },
    {
      question: "누군가에게 칭찬을 들었을 때 더 기분 좋은 말은?",
      choices: [
        { text: "너 진짜 일 잘한다, 역시 똑똑해", indicator: "T" },
        { text: "너 덕분에 분위기가 너무 따뜻해, 같이 있으면 편해", indicator: null },
      ],
    },
  ],
  J: [
    {
      question: "여행을 떠나기 전 나의 모습은?",
      choices: [
        { text: "시간대별 동선과 맛집 리스트를 미리 꼼꼼히 정리한다", indicator: "J" },
        { text: "큰 틀만 정해두고 그날그날 기분에 따라 움직인다", indicator: null },
      ],
    },
    {
      question: "해야 할 과제가 일주일 남았을 때 나는?",
      choices: [
        { text: "미리 계획을 세워 조금씩 여유 있게 끝내둔다", indicator: "J" },
        { text: "마감이 다가올수록 집중력이 폭발해 몰아서 해낸다", indicator: null },
      ],
    },
    {
      question: "갑작스럽게 주말 약속이 취소되었을 때 나의 반응은?",
      choices: [
        { text: "계획이 틀어져서 살짝 당황스럽고 다음 일정을 다시 짠다", indicator: "J" },
        { text: "오히려 좋아! 침대에서 뒹굴거릴 자유시간이 생겼다", indicator: null },
      ],
    },
    {
      question: "내 책상이나 스마트폰 바탕화면의 상태는?",
      choices: [
        { text: "폴더와 물건들이 나만의 규칙대로 깔끔하게 정리되어 있다", indicator: "J" },
        { text: "어디에 뭐가 있는지는 나만 알지만 나름의 자유로움이 있다", indicator: null },
      ],
    },
  ],
};

// 16가지 MBTI 유형별 별명, 한 줄 설명, 유머러스한 상황 응답 예시
const MBTI_RESULTS = {
  INTJ: {
    nickname: "치밀한 전략가",
    summary: "머릿속에 이미 플랜 A부터 플랜 Z까지 다 짜여 있는 완벽주의 설계자",
    situation: "상황: 친구가 갑자기 '오늘 즉흥 여행 갈래?'라고 물을 때",
    quote: "\"즉흥은 좋지. 다만 최소 3주 전부터 동선과 예산 시뮬레이션이 끝났을 때만.\"",
  },
  INTP: {
    nickname: "호기심 많은 사색가",
    summary: "세상의 모든 원리가 궁금하지만 막상 밖으로 나가기는 귀찮은 아이디어 뱅크",
    situation: "상황: 잠들기 직전, 갑자기 '우주의 끝은 어디일까?'가 떠올랐을 때",
    quote: "\"오 잠깐, 이거 논문 하나 검색해 보고 자야겠다 (어느덧 새벽 4시)\"",
  },
  ENTJ: {
    nickname: "타고난 대담한 리더",
    summary: "비효율을 보면 참지 못하고 순식간에 판을 정리해 버리는 추진력 끝판왕",
    situation: "상황: 조별 과제 단톡방이 10분째 아무 말 없이 조용할 때",
    quote: "\"자, 지금부터 역할 나눕니다. 제가 총괄할 테니 자료 조사 맡으실 분?\"",
  },
  ENTP: {
    nickname: "재치 넘치는 발명가",
    summary: "남들이 '왜?'라고 할 때 '왜 안 돼?'를 외치며 토론을 즐기는 천재형 말빨러",
    situation: "상황: 친구가 진지하게 고민 상담을 요청했을 때",
    quote: "\"야 근데 네 말도 맞는데, 반대쪽 입장에서 보면 또 완전 재밌는 게 뭐냐면...\"",
  },
  INFJ: {
    nickname: "통찰력 있는 예언자",
    summary: "겉으로는 한없이 온화하지만 속으로는 이미 인간관계 100수를 내다보는 선비",
    situation: "상황: 시끄러운 모임에서 혼자 조용히 미소 짓고 있을 때",
    quote: "\"(음... 저 두 사람은 3개월 뒤에 싸우겠군. 아, 난 빨리 집에 가서 쉬고 싶다.)\"",
  },
  INFP: {
    nickname: "열정적인 중재자",
    summary: "감성 한 스푼, 상상력 두 스푼으로 세상을 따뜻하게 바라보는 낭만주의자",
    situation: "상황: 길가다 떨어지는 낙엽 하나를 발견했을 때",
    quote: "\"저 낙엽도 나름의 치열한 여름을 보냈겠지... 나도 오늘부터 소설 써볼까?\"",
  },
  ENFJ: {
    nickname: "따뜻한 카리스마 멘토",
    summary: "주변 사람들이 행복해하는 모습에서 에너지를 얻는 타고난 분위기 메이커",
    situation: "상황: 모임에서 혼자 겉도는 사람이 눈에 띄었을 때",
    quote: "\"어머, 여기 앉으세요! 혹시 이거 드셔보셨어요? 저희 아까 이 얘기 중이었어요!\"",
  },
  ENFP: {
    nickname: "재기발랄한 활동가",
    summary: "넘치는 에너지와 호기심으로 매 순간을 축제처럼 만드는 인간 비타민",
    situation: "상황: 카페에서 공부하려고 노트북을 켰을 때",
    quote: "\"어? 저기 강아지 지나간다! 헐, 그러고 보니 우리 내일 한강 갈래?!\"",
  },
  ISTJ: {
    nickname: "빈틈없는 원칙주의자",
    summary: "한 번 맡은 일은 시간과 약속을 칼같이 지켜내는 믿음직한 현실의 수호자",
    situation: "상황: 친구가 약속 시간 5분 전에 '조금 늦을 것 같아'라고 연락했을 때",
    quote: "\"5분이면 14시 05분 도착 맞지? 난 이미 13시 50분에 와서 기다리고 있어.\"",
  },
  ISFJ: {
    nickname: "세심한 수호자",
    summary: "말없이 주변 사람들의 취향과 사소한 변화까지 기억해 챙겨주는 배려의 아이콘",
    situation: "상황: 여행 가방을 쌀 때",
    quote: "\"혹시 몰라서 소화제, 밴드, 여분 충전기, 우산까지 다 챙겼어. 필요하면 말해!\"",
  },
  ESTJ: {
    nickname: "철저한 관리자",
    summary: "명확한 기준과 현실 감각으로 어떤 일이든 깔끔하게 끝내는 해결사",
    situation: "상황: 친구가 '나 오늘 너무 우울해서 빵 샀어'라고 할 때",
    quote: "\"우울할 땐 당이 좋지. 근데 무슨 빵 샀어? 칼로리랑 가격 대비 맛은 괜찮아?\"",
  },
  ESFJ: {
    nickname: "다정한 사교가",
    summary: "모두가 소외되지 않고 어우러지길 바라는 센스 만점 인간관계 프로",
    situation: "상황: 식당에서 메뉴를 고르는데 다들 '아무거나'라고 할 때",
    quote: "\"그럼 호불호 없는 걸로 2개 시키고, 매운 거 못 먹는 OO이 위해 이것도 시키자!\"",
  },
  ISTP: {
    nickname: "만능 재주꾼",
    summary: "말수는 적지만 손재주와 상황 판단력은 최상급인 쿨한 효율 추구자",
    situation: "상황: 가구 조립 설명서가 30페이지나 될 때",
    quote: "\"이거 그냥 그림만 봐도 알겠는데? (10분 뒤 뚝딱 완성하고 쿨하게 퇴장)\"",
  },
  ISFP: {
    nickname: "자유로운 예술가",
    summary: "갈등은 싫고 내 침대가 최고! 현재의 감각과 평화를 사랑하는 온순한 힙스터",
    situation: "상황: 주말 아침에 알람 없이 눈을 떴을 때",
    quote: "\"오늘은 아무것도 안 하는 게 내 계획이다. 아, 이불 밖은 너무 위험해.\"",
  },
  ESTP: {
    nickname: "스릴을 즐기는 사업가",
    summary: "고민할 시간에 일단 부딪혀 보고 해결하는 행동파 분위기 장악러",
    situation: "상황: 아무도 안 해본 새로운 액티비티를 발견했을 때",
    quote: "\"야, 이거 재밌겠다! 일단 해보고 생각하자, 내가 먼저 타볼게!\"",
  },
  ESFP: {
    nickname: "자유로운 영혼의 연예인",
    summary: "있는 곳 어디든 무대로 만들어 버리는 유쾌하고 낙천적인 현재 집중러",
    situation: "상황: 노래방에 들어서자마자 마이크를 잡았을 때",
    quote: "\"여러분 분위기 띄울 준비 됐죠?! 첫 곡은 무조건 신나는 걸로 갑니다!\"",
  },
};

function shuffleArray(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// 각 지표(E, S, T, J) 풀의 16문항 전체를 랜덤 순서로 출제하고, 각 선택지 순서도 섞음
function buildRandomQuestions() {
  const allQuestions = Object.values(QUESTION_BANK).flat();

  return shuffleArray(allQuestions).map((item) => ({
    question: item.question,
    choices: shuffleArray(item.choices),
  }));
}

document.addEventListener("DOMContentLoaded", () => {
  const startScreen = document.getElementById("start-screen");
  const questionScreen = document.getElementById("question-screen");
  const resultScreen = document.getElementById("result-screen");

  const startBtn = document.getElementById("start-btn");
  const restartBtn = document.getElementById("restart-btn");
  const questionNumberEl = document.getElementById("question-number");
  const progressFillEl = document.getElementById("progress-fill");
  const questionTextEl = document.getElementById("question-text");
  const choiceABtn = document.getElementById("choice-a");
  const choiceBBtn = document.getElementById("choice-b");

  const resultImageEl = document.getElementById("result-image");
  const resultTypeEl = document.getElementById("result-type");
  const resultNicknameEl = document.getElementById("result-nickname");
  const resultDescEl = document.getElementById("result-desc");
  const resultSituationEl = document.getElementById("result-situation");
  const resultQuoteEl = document.getElementById("result-quote");

  let activeQuestions = [];
  let currentIndex = 0;

  // E, S, T, J 각 지표의 점수를 0으로 초기화
  let scores = createInitialScores();

  function createInitialScores() {
    return { E: 0, S: 0, T: 0, J: 0 };
  }

  function showScreen(target) {
    [startScreen, questionScreen, resultScreen].forEach((screen) => {
      screen.classList.toggle("hidden", screen !== target);
    });
  }

  function renderQuestion() {
    const current = activeQuestions[currentIndex];
    const step = currentIndex + 1;

    questionNumberEl.textContent = `Q${step}`;
    progressFillEl.style.width = `${(step / activeQuestions.length) * 100}%`;
    questionTextEl.textContent = current.question;
    choiceABtn.textContent = current.choices[0].text;
    choiceBBtn.textContent = current.choices[1].text;
  }

  // E, S, T, J 점수를 바탕으로 최종 MBTI 유형 판별 (지표당 4문항 중 2점 이상이면 해당 지표 선택)
  function calculateMbti() {
    const ei = scores.E >= 2 ? "E" : "I";
    const sn = scores.S >= 2 ? "S" : "N";
    const tf = scores.T >= 2 ? "T" : "F";
    const jp = scores.J >= 2 ? "J" : "P";
    return `${ei}${sn}${tf}${jp}`;
  }

  function showResult() {
    const mbti = calculateMbti();
    const info = MBTI_RESULTS[mbti];

    resultImageEl.src = `images/${mbti.toLowerCase()}.png`;
    resultImageEl.alt = `${mbti} - ${info.nickname} 캐릭터 이미지`;
    resultTypeEl.textContent = mbti;
    resultNicknameEl.textContent = info.nickname;
    resultDescEl.textContent = info.summary;
    resultSituationEl.textContent = info.situation;
    resultQuoteEl.textContent = info.quote;

    showScreen(resultScreen);
  }

  function handleChoice(choiceIndex) {
    const selected = activeQuestions[currentIndex].choices[choiceIndex];

    // 선택지에 지정된 지표(E, S, T, J)가 있으면 점수 1 증가
    if (selected.indicator) {
      scores[selected.indicator] += 1;
    }

    if (currentIndex + 1 < activeQuestions.length) {
      currentIndex += 1;
      renderQuestion();
    } else {
      showResult();
    }
  }

  function startTest() {
    activeQuestions = buildRandomQuestions();
    currentIndex = 0;
    scores = createInitialScores();
    renderQuestion();
    showScreen(questionScreen);
  }

  function resetToStart() {
    activeQuestions = [];
    currentIndex = 0;
    scores = createInitialScores();
    showScreen(startScreen);
  }

  startBtn.addEventListener("click", startTest);
  restartBtn.addEventListener("click", resetToStart);
  choiceABtn.addEventListener("click", () => handleChoice(0));
  choiceBBtn.addEventListener("click", () => handleChoice(1));
});
