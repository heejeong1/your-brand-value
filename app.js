const DIMENSIONS = [
  ["Design", "aesthetics and visual appeal"],
  ["Innovation", "new brands, emerging designers, and original styles"],
  ["Price", "price fairness and value for money"],
  ["Functional", "practicality, comfort, and everyday usability"],
  ["Quality", "craftsmanship, excellence, and durability"],
  ["Brand Philosophy", "history, identity, and long-term values"],
  ["Sustainability", "environmental, ethical, and social responsibility"],
  ["Luxury Orientation", "heritage, exclusivity, symbolic value, and premium experiences"],
];

const SECTION_INTROS = {
  Design: "Design is often the first thing people notice about a fashion brand. This section explores how important design and aesthetics are when you choose a fashion brand.",
  Innovation: "Fashion is constantly changing. This section measures how willing you are to discover and experience new brands and styles.",
  Price: "People consider price in different ways. This section measures how important price fairness and value are in your decision-making.",
  Functional: "A fashion brand is not only about appearance. This section measures practical performance and everyday usability.",
  Quality: "Some consumers focus on how well a product is made. This section measures how important product quality is when choosing a brand.",
  "Brand Philosophy": "Some brands attract consumers through what they believe in. This section measures how important philosophy and identity are to you.",
  Sustainability: "Fashion influences society and the environment. This section measures how much attention you pay to sustainability.",
  "Luxury Orientation": "Luxury is more than a high price. This section measures heritage, craftsmanship, exclusivity, and distinctive experiences.",
};

const DIMENSION_LABELS_KO = {
  Design: "디자인 가치",
  Innovation: "혁신 가치",
  Price: "가격 가치",
  Functional: "기능적 가치",
  Quality: "품질 가치",
  "Brand Philosophy": "브랜드 철학",
  Sustainability: "지속가능성",
  "Luxury Orientation": "럭셔리 지향성",
};

const SECTION_INTROS_KO = {
  Design: "디자인은 사람들이 패션 브랜드를 볼 때 가장 먼저 주목하는 요소 중 하나입니다. 이 섹션은 브랜드를 선택할 때 디자인과 미적 매력을 얼마나 중요하게 생각하는지 살펴봅니다.",
  Innovation: "패션은 끊임없이 변화합니다. 이 섹션은 새로운 브랜드와 스타일을 발견하고 경험하려는 태도를 살펴봅니다.",
  Price: "사람들은 가격을 서로 다른 방식으로 고려합니다. 이 섹션은 브랜드를 선택할 때 가격의 합리성과 지불한 만큼의 가치를 얼마나 중요하게 생각하는지 살펴봅니다.",
  Functional: "패션 브랜드는 외형만으로 선택되는 것이 아닙니다. 이 섹션은 실용성, 착용감, 관리의 편리함, 일상적 활용성을 얼마나 중요하게 생각하는지 살펴봅니다.",
  Quality: "어떤 소비자는 제품이 어떻게 만들어졌는지에 큰 관심을 둡니다. 이 섹션은 브랜드를 선택할 때 제품의 품질과 완성도를 얼마나 중요하게 생각하는지 살펴봅니다.",
  "Brand Philosophy": "어떤 브랜드는 제품으로, 어떤 브랜드는 자신이 지향하는 가치로 소비자를 끌어당깁니다. 이 섹션은 브랜드의 철학과 정체성을 얼마나 중요하게 생각하는지 살펴봅니다.",
  Sustainability: "패션은 소비자뿐 아니라 사회와 환경에도 영향을 미칩니다. 이 섹션은 브랜드를 선택할 때 지속가능성을 얼마나 고려하는지 살펴봅니다.",
  "Luxury Orientation": "럭셔리는 단순히 높은 가격만을 의미하지 않습니다. 이 섹션은 헤리티지, 장인정신, 희소성, 특별한 경험을 얼마나 중요하게 생각하는지 살펴봅니다.",
};

const COUNTRIES = [
  { code: "KR", name: "South Korea", local: "대한민국", aliases: ["korea", "kor", "south korea", "한국"] },
  { code: "US", name: "United States", local: "미국", aliases: ["usa", "us", "america", "미국"] },
  { code: "JP", name: "Japan", local: "일본", aliases: ["japan", "jp", "일본"] },
  { code: "CN", name: "China", local: "중국", aliases: ["china", "cn", "중국"] },
  { code: "GB", name: "United Kingdom", local: "영국", aliases: ["uk", "britain", "england", "영국"] },
  { code: "FR", name: "France", local: "프랑스", aliases: ["france", "fr", "프랑스"] },
  { code: "IT", name: "Italy", local: "이탈리아", aliases: ["italy", "it", "이탈리아"] },
  { code: "DE", name: "Germany", local: "독일", aliases: ["germany", "de", "독일"] },
  { code: "ES", name: "Spain", local: "스페인", aliases: ["spain", "es", "스페인"] },
  { code: "CA", name: "Canada", local: "캐나다", aliases: ["canada", "ca", "캐나다"] },
  { code: "AU", name: "Australia", local: "호주", aliases: ["australia", "au", "호주"] },
  { code: "SG", name: "Singapore", local: "싱가포르", aliases: ["singapore", "sg", "싱가포르"] },
  { code: "TW", name: "Taiwan", local: "대만", aliases: ["taiwan", "tw", "대만"] },
  { code: "HK", name: "Hong Kong", local: "홍콩", aliases: ["hong kong", "hk", "홍콩"] },
];

const MARKET_OPTIONS = [
  { value: "womenswear", label: "여성복" },
  { value: "menswear", label: "남성복" },
  { value: "both", label: "여성복과 남성복 모두" },
  { value: "gender_neutral", label: "젠더 뉴트럴 패션" },
];

const QUESTIONS = [
  q("D1", "Design", "I am attracted to fashion brands with outstanding design.", "나는 디자인이 뛰어난 패션 브랜드에 매력을 느낀다."),
  q("D2", "Design", "I notice design details that many people tend to overlook.", "나는 다른 사람들이 지나치기 쉬운 디자인의 특징을 알아차리는 편이다."),
  q("D3", "Design", "I feel strongly drawn to brands with excellent design.", "나는 디자인이 뛰어난 브랜드에 강하게 끌린다."),
  q("D4", "Design", "When I truly like a brand's design, I want to buy it.", "브랜드의 디자인이 마음에 들면 구매하고 싶은 마음이 생긴다."),
  q("D5", "Design", "Beautiful design strongly influences my purchase decisions.", "아름다운 디자인은 나의 구매 결정에 큰 영향을 미친다."),
  q("I1", "Innovation", "I like to try newly launched fashion brands.", "나는 새롭게 출시된 패션 브랜드를 경험해보는 것을 좋아한다."),
  q("I2", "Innovation", "I become interested when a new fashion brand is introduced.", "새로운 패션 브랜드가 소개되면 관심이 생긴다."),
  q("I3", "Innovation", "I enjoy discovering newly launched fashion brands.", "나는 새롭게 등장한 패션 브랜드를 발견하는 것을 즐긴다."),
  q("I4", "Innovation", "I like brands created by emerging designers.", "나는 신진 디자이너 브랜드를 좋아한다."),
  q("I5", "Innovation", "I prefer brands that present original and innovative styles.", "나는 새롭고 독창적인 스타일을 제안하는 브랜드를 선호한다."),
  q("P1", "Price", "I prefer brands that provide good value for money.", "나는 가격 대비 가치가 높은 브랜드를 선호한다."),
  q("P2", "Price", "I prefer brands with reasonable prices.", "나는 가격이 합리적인 브랜드를 선호한다."),
  q("P3", "Price", "I believe a brand should be worth the price I pay.", "나는 브랜드가 지불한 가격만큼의 가치를 제공해야 한다고 생각한다."),
  q("P4", "Price", "I think a brand's price should reflect its overall value.", "나는 브랜드의 가격이 전체적인 가치를 잘 반영해야 한다고 생각한다."),
  q("F1", "Functional", "I prefer clothing that can be worn in a variety of situations.", "나는 다양한 상황에서 착용할 수 있는 의류를 선호한다."),
  q("F2", "Functional", "I prefer clothing that is easy to care for.", "나는 관리하기 쉬운 의류를 선호한다."),
  q("F3", "Functional", "Comfort is an important factor when I choose clothing.", "나는 의류를 선택할 때 착용감을 중요하게 생각한다."),
  q("F4", "Functional", "I value clothing that provides practical functions, such as protection from weather or stains.", "나는 날씨나 오염으로부터 보호하는 실용적 기능을 중요하게 생각한다."),
  q("F5", "Functional", "I prefer clothing that can be worn for a long time.", "나는 오래 사용할 수 있는 의류를 선호한다."),
  q("Q1", "Quality", "I value products made with excellent craftsmanship.", "나는 뛰어난 장인정신으로 만들어진 제품을 중요하게 생각한다."),
  q("Q2", "Quality", "I prefer brands that consistently offer high-quality products.", "나는 꾸준히 품질 높은 제품을 제공하는 브랜드를 선호한다."),
  q("Q3", "Quality", "I value products that maintain their quality over time.", "나는 시간이 지나도 품질이 유지되는 제품을 중요하게 생각한다."),
  q("Q4", "Quality", "I trust brands with expertise in the products they make.", "나는 해당 분야의 전문성을 갖춘 브랜드를 신뢰한다."),
  q("B1", "Brand Philosophy", "I value brands with a long history.", "나는 오랜 역사를 가진 브랜드를 중요하게 생각한다."),
  q("B2", "Brand Philosophy", "I value brands that remain relevant over time.", "나는 시간이 지나도 가치를 유지하는 브랜드를 중요하게 생각한다."),
  q("B3", "Brand Philosophy", "I value brands that are timeless.", "나는 시대를 초월하는 브랜드를 중요하게 생각한다."),
  q("B4", "Brand Philosophy", "I value brands that add meaning to people's lives.", "나는 사람들의 삶에 의미를 더하는 브랜드를 중요하게 생각한다."),
  q("B5", "Brand Philosophy", "I value brands that help people express who they truly are.", "나는 사람들이 자신을 표현하도록 돕는 브랜드를 중요하게 생각한다."),
  q("S1", "Sustainability", "I value brands that reduce their environmental impact.", "나는 환경 영향을 줄이기 위해 노력하는 브랜드를 중요하게 생각한다."),
  q("S2", "Sustainability", "I value brands that consider animal welfare.", "나는 동물복지를 고려하는 브랜드를 중요하게 생각한다."),
  q("S3", "Sustainability", "I value brands that promote gender equality and diversity.", "나는 성평등과 다양성을 실천하는 브랜드를 중요하게 생각한다."),
  q("S4", "Sustainability", "I know where to find sustainable fashion brands.", "나는 지속가능한 패션 브랜드를 어디에서 찾을 수 있는지 알고 있다."),
  q("S5", "Sustainability", "I know where to find information about sustainable fashion and materials.", "나는 지속가능한 패션과 소재 정보를 어디에서 찾을 수 있는지 알고 있다."),
  q("L1", "Luxury Orientation", "I believe a well-established reputation makes a brand more attractive.", "오랫동안 쌓아온 명성은 브랜드를 더 매력적으로 만든다고 생각한다."),
  q("L2", "Luxury Orientation", "I am attracted to brands that are not easily available.", "나는 쉽게 접할 수 없는 브랜드에 매력을 느낀다."),
  q("L3", "Luxury Orientation", "I believe luxury brands provide unique experiences.", "나는 럭셔리 브랜드가 특별한 경험을 제공한다고 생각한다."),
  q("L4", "Luxury Orientation", "I believe luxury brands can express a distinctive lifestyle.", "나는 럭셔리 브랜드가 차별화된 라이프스타일을 표현할 수 있다고 생각한다."),
  q("L5", "Luxury Orientation", "I believe traditional craftsmanship increases the value of a brand.", "전통적인 장인정신은 브랜드의 가치를 높인다고 생각한다."),
].map((item, index) => ({ ...item, order: index + 1 }));

const BRANDS = [
  brand("Loewe", "조형적인 가죽 제품과 예술적인 디자인 감각으로 알려진 스페인 기반의 크래프트 중심 패션 하우스입니다.", ["Design", "Quality", "Luxury Orientation"], ["Brand Philosophy"], ["Price"], ["Puzzle bag", "Anagram pieces", "Leather craft"]),
  brand("Issey Miyake", "실험적인 소재, 플리츠, 움직임, 기술적 혁신을 통해 독창적인 패션 언어를 구축한 일본 브랜드입니다.", ["Innovation", "Design"], ["Functional", "Brand Philosophy"], ["Luxury Orientation"], ["Pleats Please", "Bao Bao", "A-POC"]),
  brand("Patagonia", "기능성, 수선 문화, 환경적 책임을 브랜드 정체성의 중요한 축으로 삼는 아웃도어 브랜드입니다.", ["Sustainability", "Functional"], ["Quality", "Brand Philosophy"], ["Luxury Orientation"], ["Fleece jackets", "Shells", "Worn Wear"]),
  brand("Uniqlo", "일상에서 입기 좋은 기본 의류, 실용성, 합리적인 가격 가치를 중심으로 전개되는 라이프웨어 브랜드입니다.", ["Price", "Functional"], ["Quality", "Innovation"], ["Luxury Orientation"], ["Heattech", "Airism", "Ultra Light Down"]),
  brand("Hermes", "뛰어난 장인정신, 희소성, 오랜 상징적 가치를 강조하는 헤리티지 럭셔리 메종입니다.", ["Luxury Orientation", "Quality", "Brand Philosophy"], ["Design"], ["Price"], ["Birkin", "Carre scarves", "Leather goods"]),
  brand("A.P.C.", "절제된 미니멀리즘, 균형 잡힌 디자인, 오래 입을 수 있는 옷장 기본 아이템으로 알려진 파리 기반 브랜드입니다.", ["Design", "Quality"], ["Brand Philosophy", "Functional"], ["Sustainability"], ["Raw denim", "Minimal coats", "Everyday leather goods"]),
  brand("COS", "절제된 디자인, 입기 쉬운 실루엣, 접근 가능한 프리미엄 기본 아이템의 균형을 추구하는 현대적 브랜드입니다.", ["Design", "Functional"], ["Price", "Quality"], ["Luxury Orientation"], ["Tailoring", "Knitwear", "Modern essentials"]),
  brand("Marine Serre", "업사이클링, 미래지향적 실루엣, 강한 시각적 정체성으로 알려진 컨템포러리 패션 브랜드입니다.", ["Sustainability", "Innovation", "Design"], ["Brand Philosophy"], ["Price"], ["Moon print", "Regenerated materials", "Hybrid garments"]),
  brand("The Row", "정교한 비율, 고급 소재, 극도로 절제된 표현을 통해 조용한 럭셔리를 보여주는 브랜드입니다.", ["Quality", "Design", "Luxury Orientation"], ["Brand Philosophy"], ["Price"], ["Tailoring", "Leather sandals", "Cashmere"]),
  brand("Nike", "퍼포먼스, 혁신, 브랜드 정체성, 폭넓은 접근성을 결합한 글로벌 스포츠웨어 브랜드입니다.", ["Functional", "Innovation"], ["Brand Philosophy", "Design"], ["Luxury Orientation"], ["Air Max", "Dri-FIT", "Performance footwear"]),
  brand("Stella McCartney", "지속가능성, 동물성 소재 대안, 세련된 테일러링을 브랜드 철학과 연결해 온 디자이너 브랜드입니다.", ["Sustainability", "Brand Philosophy"], ["Design", "Luxury Orientation"], ["Price"], ["Falabella", "Tailoring", "Vegan alternatives"]),
  brand("Muji", "단순함, 기능적 실용성, 합리적인 가격을 중심으로 생활 전반의 기본 가치를 제안하는 브랜드입니다.", ["Functional", "Price"], ["Design", "Sustainability"], ["Luxury Orientation"], ["Basics", "Travel goods", "Cotton staples"]),
];

const COMPANION_BRANDS = [
  companionBrand("SANSAN GEAR", "도시형 아웃도어와 유틸리티 감각을 통해 기능성과 실험적 디자인을 함께 탐색할 수 있는 한국 브랜드입니다.", ["Functional", "Innovation", "Design"], ["gender_neutral", "menswear", "both"]),
  companionBrand("LEESLE", "현대 한복과 일상복의 접점을 통해 한국적 정체성, 브랜드 철학, 전통의 재해석을 살펴볼 수 있는 브랜드입니다.", ["Brand Philosophy", "Design", "Luxury Orientation"], ["womenswear", "both", "gender_neutral"]),
  companionBrand("Post Archive Faction", "기능적 구조, 실험적 패턴, 테크니컬 디자인을 통해 혁신과 기능성을 탐색하기 좋은 브랜드입니다.", ["Innovation", "Functional", "Design"], ["menswear", "both", "gender_neutral"]),
  companionBrand("Andersson Bell", "한국 컨템포러리 감성과 젠더 믹스, 섬세한 스타일링을 통해 디자인 가치와 브랜드 정체성을 함께 볼 수 있습니다.", ["Design", "Innovation", "Brand Philosophy"], ["womenswear", "menswear", "both", "gender_neutral"]),
  companionBrand("RECTO", "절제된 실루엣과 현대적인 여성복 감각을 통해 디자인, 품질, 브랜드 철학을 차분하게 비교해 볼 수 있는 브랜드입니다.", ["Design", "Quality", "Brand Philosophy"], ["womenswear", "both"]),
  companionBrand("DANHA", "한국적 모티프와 지속가능성, 현대적 전통 해석을 통해 브랜드 철학과 지속가능성을 함께 탐색할 수 있습니다.", ["Sustainability", "Brand Philosophy", "Design"], ["womenswear", "both", "gender_neutral"]),
  companionBrand("thisisneverthat", "스트리트웨어, 로컬 문화, 접근 가능한 브랜드 경험을 통해 혁신과 가격 가치의 다른 방향을 볼 수 있습니다.", ["Innovation", "Price", "Design"], ["menswear", "both", "gender_neutral"]),
  companionBrand("KIJUN", "명확한 시각 정체성과 컨템포러리 스타일링을 통해 디자인 가치와 젊은 브랜드 이미지를 탐색하기 좋습니다.", ["Design", "Innovation", "Brand Philosophy"], ["womenswear", "both", "gender_neutral"]),
];

const MARKET_RELEVANCE = {
  Loewe: ["womenswear", "menswear", "both", "gender_neutral"],
  "Issey Miyake": ["womenswear", "menswear", "both", "gender_neutral"],
  Patagonia: ["menswear", "both", "gender_neutral"],
  Uniqlo: ["womenswear", "menswear", "both", "gender_neutral"],
  Hermes: ["womenswear", "menswear", "both"],
  "A.P.C.": ["womenswear", "menswear", "both", "gender_neutral"],
  COS: ["womenswear", "menswear", "both", "gender_neutral"],
  "Marine Serre": ["womenswear", "both", "gender_neutral"],
  "The Row": ["womenswear", "both"],
  Nike: ["womenswear", "menswear", "both", "gender_neutral"],
  "Stella McCartney": ["womenswear", "both"],
  Muji: ["womenswear", "menswear", "both", "gender_neutral"],
};

const state = {
  screen: "home",
  sectionIndex: 0,
  questionIndex: 0,
  answers: loadAnswers(),
  reflection: "",
  countryQuery: "",
  calibration: loadCalibration(),
  expandedBrand: null,
  activeTab: "overview",
  search: "",
  searchedBrand: null,
  cache: {},
};

const app = document.querySelector("#app");

function q(id, dimension, question_en, question_ko) {
  return { id, dimension, question_en, question_ko };
}

function brand(name, overview, core, strong, less, products) {
  return { name, overview, core, strong, less, products };
}

function companionBrand(name, overview, values, markets) {
  return { name, overview, values, markets };
}

function render() {
  const content = {
    home: Home,
    intro: Intro,
    section: SectionIntro,
    question: Question,
    pause: Pause,
    loading: Loading,
    reflection: Reflection,
    calibration: Calibration,
    results: Results,
  }[state.screen]();
  app.innerHTML = content;
  bind();
}

function Shell(inner, label = "Assessment") {
  return `<main class="shell"><nav class="topbar"><button class="brandmark button text" data-go="home">What's Your Brand Value?</button><span>${label}</span></nav>${inner}</main>`;
}

function Home() {
  return Shell(`<section class="hero">
    <div>
      <h1 class="hero-title">What's Your<br />Brand Value?</h1>
      <p class="lede">패션 선택 뒤에 있는<br />나의 가치를 발견해보세요.</p>
    </div>
    <div class="meta-row">
      <div><strong>예상 소요 시간</strong>5분</div>
      <div><strong>문항 수</strong>38</div>
      <div><strong>가치 차원</strong>8</div>
    </div>
    <div class="actions"><button class="button primary" data-go="intro">시작</button></div>
  </section>`, "Quiet Luxury Assessment");
}

function Intro() {
  return Shell(`<section class="panel intro-grid">
    <div>
      <p class="eyebrow">Welcome</p>
      <h2 lang="ko">모든 패션 브랜드는 하나의 이야기를 담고 있습니다.</h2>
    </div>
    <div>
      <p class="copy" lang="ko">우리가 선택하는 브랜드 역시 우리 자신에 대한 이야기를 보여줍니다. 이 평가는 패션 브랜드를 선택할 때 무의식적으로 중요하게 생각하는 가치를 발견하도록 돕습니다.</p>
      <p class="copy" lang="ko">정답은 없습니다. 자신의 생각과 가장 가까운 선택지를 골라 주세요.</p>
      <div class="scale-guide">${[1, 2, 3, 4, 5].map((n) => `<span>${n}</span>`).join("")}</div>
      <div class="scale-labels"><span>전혀 그렇지 않다</span><span>매우 그렇다</span></div>
      <div class="footer-actions"><button class="button" data-go="home">이전</button><button class="button primary" data-start>평가 시작</button></div>
    </div>
  </section>`, "Introduction");
}

function SectionIntro() {
  const dimension = DIMENSIONS[state.sectionIndex][0];
  return Shell(`<section class="panel intro-grid">
    <div>
      <p class="eyebrow">Section ${state.sectionIndex + 1} / ${DIMENSIONS.length}</p>
      <h2 lang="ko">${dimensionTitleKo(dimension)}</h2>
    </div>
    <div>
      <p class="eyebrow">이 섹션은 무엇을 측정하나요?</p>
      <p class="copy" lang="ko">${SECTION_INTROS_KO[dimension]} 정답은 없습니다. 자신의 생각과 가장 가까운 응답을 선택해 주세요.</p>
      <div class="footer-actions"><button class="button" data-back-section>이전</button><button class="button primary" data-start-section>문항 시작</button></div>
    </div>
  </section>`, "Section Introduction");
}

function Progress() {
  const answered = Object.keys(state.answers).length;
  const pct = Math.round((answered / QUESTIONS.length) * 100);
  return `<div class="progress-wrap">
    <div class="progress-meta"><span>문항 ${Math.min(state.questionIndex + 1, QUESTIONS.length)} / ${QUESTIONS.length}</span><span>${QUESTIONS.length - answered}개 남음</span><span>${pct}%</span></div>
    <div class="bar" aria-hidden="true" style="--progress:${pct}%"><span></span></div>
  </div>`;
}

function Question() {
  const item = QUESTIONS[state.questionIndex];
  const sectionQuestions = QUESTIONS.filter((question) => question.dimension === item.dimension);
  const inSection = sectionQuestions.findIndex((question) => question.id === item.id) + 1;
  const selected = state.answers[item.id];
  return Shell(`${Progress()}<section class="question-area">
    <div class="question-card" data-internal-english="${escapeHtml(item.question_en)}">
      <div>
        <p class="eyebrow">${dimensionTitleKo(item.dimension)} · 문항 ${inSection} / ${sectionQuestions.length}</p>
        <h1 class="question-text" lang="ko">${item.question_ko}</h1>
      </div>
      <div>
        <div class="likert" role="radiogroup" aria-label="응답 척도">${[1, 2, 3, 4, 5]
          .map((n) => `<button class="${selected === n ? "selected" : ""}" data-answer="${n}" aria-pressed="${selected === n}">${n}</button>`)
          .join("")}</div>
        <div class="scale-labels"><span>전혀<br />그렇지 않다</span><span>매우<br />그렇다</span></div>
      </div>
      <div class="footer-actions">
        <button class="button" data-prev ${state.questionIndex === 0 ? "disabled" : ""}>이전</button>
        <button class="button primary" data-next ${selected ? "" : "disabled"}>${state.questionIndex === QUESTIONS.length - 1 ? "완료" : "다음"}</button>
      </div>
    </div>
  </section>`, "Assessment");
}

function Pause() {
  const next = DIMENSIONS[state.sectionIndex]?.[0] || "Results";
  return Shell(`<section class="pause"><div><h1>좋습니다.<br />다음은<br />${dimensionTitleKo(next)}입니다.</h1></div></section>`, "Transition");
}

function Loading() {
  return Shell(`<section class="loading"><div><h1>감사합니다.<br />당신의 브랜드 가치를<br />분석하고 있습니다.</h1><div class="pulse-line"></div><p class="copy" lang="ko">응답을 바탕으로 가치 프로필을 정리하는 중입니다...</p></div></section>`, "분석 중");
}

function Reflection() {
  const profile = getProfile();
  return Shell(`<section class="panel intro-grid">
    <div><p class="eyebrow">Reflection</p><h2 lang="ko">이 결과가 당신과 비슷한가요?</h2></div>
    <div>
      <p class="copy" lang="ko">응답을 바탕으로 보면, 당신은 ${listKo(profile.top)}을/를 특히 중요하게 생각하는 편입니다. 반면 ${listKo(profile.lower)}은/는 상대적으로 덜 중심적인 가치로 나타났습니다. 이 설명이 자신에게 얼마나 잘 맞는지 잠시 생각해 보세요.</p>
      <div class="actions">
        ${["매우 잘 맞아요", "어느 정도 맞아요", "잘 모르겠어요"].map((label) => `<button class="button ${state.reflection === label ? "primary" : ""}" data-reflection="${label}">${label}</button>`).join("")}
      </div>
      <div class="footer-actions"><button class="button" data-go="question">이전</button><button class="button primary" data-go="calibration" ${state.reflection ? "" : "disabled"}>마지막 단계로 이동</button></div>
    </div>
  </section>`, "성찰");
}

function Calibration() {
  const isReady = calibrationComplete();
  const matches = countryMatches();
  return Shell(`<section class="panel intro-grid calibration-screen">
    <div>
      <p class="eyebrow">Recommendation Calibration</p>
      <h2 lang="ko">마지막 단계입니다.</h2>
    </div>
    <div>
      <p class="copy" lang="ko">패션 브랜드 소비 가치 프로필이 완성되었습니다. 보다 적합한 브랜드를 추천하기 위해 세 가지 짧은 질문에 답해 주세요.</p>
      <p class="copy" lang="ko">이 응답은 브랜드 추천 맥락을 보완하는 데만 사용되며, 진단 결과에는 영향을 주지 않습니다.</p>
    </div>
  </section>
  <section class="panel calibration-grid">
    <div class="calibration-block">
      <p class="eyebrow">01 · 필수</p>
      <h3>국가 / 지역</h3>
      <p class="copy" lang="ko">현재 어느 국가 또는 지역에 거주하고 있나요?</p>
      <div class="country-select">
        <input data-country-search value="${escapeHtml(state.countryQuery)}" placeholder="국가 또는 지역 검색" aria-label="국가 또는 지역 검색" />
        <div class="country-list" role="listbox">
          ${matches.length ? matches.map((country) => `<button class="country-option ${state.calibration.country?.code === country.code ? "selected" : ""}" data-country="${country.code}" role="option">${country.local}<span>${country.name}</span></button>`).join("") : `<p class="empty-copy">일치하는 국가 또는 지역을 찾을 수 없습니다.</p>`}
        </div>
      </div>
    </div>
    <div class="calibration-block">
      <p class="eyebrow">02 · 필수</p>
      <h3>패션 관심도</h3>
      <p class="copy" lang="ko">패션 브랜드에 얼마나 관심이 있나요?</p>
      <div class="likert compact" role="radiogroup" aria-label="패션 관심도">
        ${[1, 2, 3, 4, 5].map((n) => `<button class="${state.calibration.fashion_interest === n ? "selected" : ""}" data-interest="${n}" aria-pressed="${state.calibration.fashion_interest === n}">${n}</button>`).join("")}
      </div>
      <div class="scale-labels"><span>관심이<br />매우 낮음</span><span>관심이<br />매우 높음</span></div>
    </div>
    <div class="calibration-block">
      <p class="eyebrow">03 · 필수</p>
      <h3>선호 패션 시장</h3>
      <p class="copy" lang="ko">어떤 패션 시장의 브랜드를 주로 탐색하고 싶나요?</p>
      <div class="market-options">
        ${MARKET_OPTIONS.map((option) => `<button class="market-option ${state.calibration.preferred_market === option.value ? "selected" : ""}" data-market="${option.value}">${option.label}</button>`).join("")}
      </div>
    </div>
  </section>
  <div class="footer-actions"><button class="button" data-go="reflection">이전</button><button class="button primary" data-go="results" ${isReady ? "" : "disabled"}>추천 결과 보기</button></div>`, "추천 보정");
}

function Results() {
  const scores = getScores();
  const ranking = getRanking(scores);
  const profile = getProfile();
  const recommendations = getRecommendations(profile, state.calibration);
  const companionBrands = getCompanionBrands(profile, recommendations, state.calibration);
  return Shell(`<section class="panel">
    <p class="eyebrow">소비 가치 프로필</p>
    <h1 class="page-title" lang="ko">당신의 패션 가치가<br />정리되었습니다.</h1>
    <p class="copy" lang="ko">${summary(profile)}</p>
  </section>
  <section class="panel results-grid">
    <div>
      <h3>가치 레이더 차트</h3>
      <div class="radar-box">${radar(scores)}</div>
    </div>
    <div>
      <h3>가치 순위</h3>
      ${ranking.map((item, i) => `<div class="ranking-item"><span>${i + 1}</span><span>${dimensionTitleKo(item.dimension)}</span><strong>${item.score.toFixed(2)}</strong></div>`).join("")}
    </div>
  </section>
  <section class="panel">
    <h3>가치 그룹</h3>
    ${["top", "middle", "lower"].map((group) => `<div class="group-row"><strong>${groupTitleKo(group)}</strong><div class="chips">${profile[group].map((value) => `<span class="chip">${dimensionTitleKo(value)}</span>`).join("")}</div></div>`).join("")}
  </section>
  <section class="panel">
    <p class="eyebrow">AI Brand Recommendation</p>
    <h2 lang="ko">추천 브랜드</h2>
    <p class="copy" lang="ko">이 추천은 당신의 가치 프로필을 가장 중요한 기준으로 사용하고, 국가/지역·패션 관심도·선호 시장 응답을 추천 맥락으로만 참고했습니다. 이 보정 응답은 점수와 레이더 차트를 바꾸지 않습니다.</p>
    <div class="calibration-summary">${calibrationSummary()}</div>
    <div class="recommendations">${recommendations.map((brandItem, i) => recommendationCard(brandItem, profile, i)).join("")}</div>
  </section>
  <section class="panel">
    <p class="eyebrow">Discovery Layer</p>
    <h2 lang="ko">함께 볼 수 있는 브랜드</h2>
    <p class="copy" lang="ko">아래 브랜드는 대표 추천의 대체 순위가 아니라, 당신의 가치와 연결해 탐색을 넓혀볼 수 있는 브랜드입니다.</p>
    <div class="companion-grid">${companionBrands.map(companionCard).join("")}</div>
  </section>
  <section class="panel">
    <h3>왜 추천 목록에 없을까?</h3>
    <p class="copy" lang="ko">추천 목록에 없는 패션 브랜드도 당신의 가치와 비교해 볼 수 있습니다.</p>
    <div class="search-box"><input data-search value="${escapeHtml(state.search)}" placeholder="패션 브랜드 검색" /><button class="button primary" data-analyze>분석</button></div>
    <div class="suggestions" data-suggestions>${suggestionsMarkup(state.search)}</div>
    ${state.searchedBrand ? whyNot(state.searchedBrand, profile, recommendations) : ""}
  </section>
  <div class="footer-actions"><button class="button" data-restart>다시 시작</button><button class="button" data-save>결과 저장</button></div>`, "결과");
}

function companionCard(brandItem) {
  return `<article class="companion-card">
    <strong>${brandItem.name}</strong>
    <p>${brandItem.overview}</p>
    <div class="chips">${brandItem.values.map((value) => `<span class="chip">${dimensionTitleKo(value)}</span>`).join("")}</div>
  </article>`;
}

function recommendationCard(brandItem, profile, index) {
  const open = state.expandedBrand === brandItem.name;
  const tab = state.activeTab;
  return `<article class="card">
    <button class="card-button" data-expand="${brandItem.name}">
      <span><strong>${brandItem.name}</strong><br /><span class="copy">${brandItem.overview}</span><br /><span class="market-context">시장 맥락: ${marketLabelKo(state.calibration.preferred_market)}</span></span>
      <span class="match">${matchLabel(index)}</span>
    </button>
    ${open ? `<div class="card-body">
      <div class="tabs">${["overview", "why", "compare", "learn"].map((name) => `<button class="tab ${tab === name ? "active" : ""}" data-tab="${name}">${tabTitle(name)}</button>`).join("")}</div>
      ${tabContent(tab, brandItem, profile)}
    </div>` : ""}
  </article>`;
}

function tabContent(tab, brandItem, profile) {
  if (tab === "why") return whyThisBrand(brandItem, profile);
  if (tab === "compare") return compareWithMe(brandItem, profile);
  if (tab === "learn") return learnMore(brandItem);
  return `<p class="copy" lang="ko">${brandItem.name}은/는 당신의 핵심 가치인 ${listKo(profile.top)}과/와 브랜드가 강조하는 가치가 잘 겹치기 때문에 추천되었습니다. 이 설명은 선택한 시장 맥락인 ${marketLabelKo(state.calibration.preferred_market)}을/를 기준으로 조정되었습니다.</p><div class="chips">${brandItem.products.map((p) => `<span class="chip">${p}</span>`).join("")}</div>`;
}

function whyThisBrand(brandItem, profile) {
  return profile.top.map((value) => `<div class="why-row"><strong>${dimensionTitleKo(value)}</strong><span>${emphasis(brandItem, value)}</span><span>${reason(value, brandItem)}</span></div>`).join("");
}

function compareWithMe(brandItem, profile) {
  return DIMENSIONS.map(([value]) => `<div class="comparison-row"><strong>${dimensionTitleKo(value)}</strong><span>${userLevel(profile, value)}</span><span>${emphasis(brandItem, value)}</span></div>`).join("") + `<p class="copy" lang="ko">종합하면, ${brandItem.name}은/는 당신이 중요하게 생각하는 가치와 브랜드가 공개적으로 강조하는 정체성이 어디에서 만나는지 살펴보기에 좋은 비교 대상입니다. 동시에 상대적으로 낮게 나타난 가치와의 차이도 브랜드 이해를 넓히는 단서가 됩니다.</p>`;
}

function learnMore(brandItem) {
  const items = [
    ["개요", brandItem.overview],
    ["디자인 철학", `${brandItem.name}은/는 주로 ${listKo([...brandItem.core, ...brandItem.strong].slice(0, 3))}을/를 통해 이해할 수 있습니다.`],
    ["대표 제품", brandItem.products.join(", ")],
    ["추천 소비자", "유행을 따르는 것보다 자신의 패션 가치가 브랜드 선택에 어떻게 반영되는지 알고 싶은 소비자에게 적합합니다."],
    ["지속가능성", brandItem.core.includes("Sustainability") || brandItem.strong.includes("Sustainability") ? "지속가능성은 이 브랜드의 가치 지향에서 비교적 뚜렷하게 드러나는 요소입니다." : "지속가능성이 일부 나타날 수 있지만, 이번 추천에서 가장 중심적인 이유는 아닙니다."],
    ["탐색 포인트", "제품 디자인, 매장 연출, 캠페인, 브랜드 언어를 비교해 보면 이 브랜드를 더 입체적으로 이해할 수 있습니다."],
  ];
  return items.map(([head, body]) => `<details class="learn-item" open><summary><strong>${head}</strong></summary><p class="copy" lang="ko">${body}</p></details>`).join("");
}

function whyNot(brandItem, profile, recommendations) {
  const already = recommendations.some((item) => item.name === brandItem.name);
  const alignment = profile.top.find((value) => emphasisLevel(brandItem, value) !== "less") || profile.middle[0];
  return `<div class="panel">
    <h3>${brandItem.name}</h3>
    <p class="copy" lang="ko">${already ? "이 브랜드는 이미 추천 목록에 포함되어 있습니다." : `${brandItem.name}은/는 당신의 ${dimensionTitleKo(alignment)}과/와 일부 맞닿아 있습니다. 다만 이번 추천 목록에서는 ${listKo(profile.top)}과/와 더 강하게 맞물리는 다른 브랜드들이 우선적으로 제안되었습니다.`}</p>
  </div>`;
}

function bind() {
  document.querySelectorAll("[data-go]").forEach((el) => el.addEventListener("click", () => go(el.dataset.go)));
  document.querySelector("[data-start]")?.addEventListener("click", () => {
    state.sectionIndex = 0;
    state.questionIndex = firstQuestionIndex(DIMENSIONS[0][0]);
    state.screen = "section";
    render();
  });
  document.querySelector("[data-start-section]")?.addEventListener("click", () => {
    state.questionIndex = firstQuestionIndex(DIMENSIONS[state.sectionIndex][0]);
    state.screen = "question";
    render();
  });
  document.querySelector("[data-back-section]")?.addEventListener("click", () => {
    state.screen = state.sectionIndex === 0 ? "intro" : "section";
    if (state.sectionIndex > 0) state.sectionIndex -= 1;
    render();
  });
  document.querySelectorAll("[data-answer]").forEach((el) => el.addEventListener("click", () => {
    state.answers[QUESTIONS[state.questionIndex].id] = Number(el.dataset.answer);
    saveAnswers();
    render();
  }));
  document.querySelector("[data-prev]")?.addEventListener("click", previousQuestion);
  document.querySelector("[data-next]")?.addEventListener("click", nextQuestion);
  document.querySelectorAll("[data-reflection]").forEach((el) => el.addEventListener("click", () => {
    state.reflection = el.dataset.reflection;
    render();
  }));
  document.querySelector("[data-country-search]")?.addEventListener("input", (event) => {
    state.countryQuery = event.target.value;
    render();
    document.querySelector("[data-country-search]")?.focus();
  });
  document.querySelector("[data-country-search]")?.addEventListener("keydown", (event) => {
    const first = countryMatches()[0];
    if (event.key === "Enter" && first) {
      selectCountry(first.code);
    }
  });
  document.querySelectorAll("[data-country]").forEach((el) => el.addEventListener("click", () => selectCountry(el.dataset.country)));
  document.querySelectorAll("[data-interest]").forEach((el) => el.addEventListener("click", () => {
    state.calibration.fashion_interest = Number(el.dataset.interest);
    saveCalibration();
    render();
  }));
  document.querySelectorAll("[data-market]").forEach((el) => el.addEventListener("click", () => {
    state.calibration.preferred_market = el.dataset.market;
    saveCalibration();
    render();
  }));
  document.querySelectorAll("[data-expand]").forEach((el) => el.addEventListener("click", () => {
    state.expandedBrand = state.expandedBrand === el.dataset.expand ? null : el.dataset.expand;
    state.activeTab = "overview";
    render();
  }));
  document.querySelectorAll("[data-tab]").forEach((el) => el.addEventListener("click", () => {
    state.activeTab = el.dataset.tab;
    render();
  }));
  document.querySelector("[data-search]")?.addEventListener("input", (event) => {
    state.search = event.target.value;
    const suggestions = document.querySelector("[data-suggestions]");
    if (suggestions) {
      suggestions.innerHTML = suggestionsMarkup(state.search);
      bindSuggestionButtons();
    }
  });
  bindSuggestionButtons();
  document.querySelector("[data-analyze]")?.addEventListener("click", analyzeSearch);
  document.querySelector("[data-restart]")?.addEventListener("click", restart);
  document.querySelector("[data-save]")?.addEventListener("click", saveResultsImage);
}

function go(screen) {
  if (screen === "question") state.questionIndex = Math.max(0, QUESTIONS.length - 1);
  state.screen = screen;
  render();
}

function nextQuestion() {
  if (!state.answers[QUESTIONS[state.questionIndex].id]) return;
  if (state.questionIndex === QUESTIONS.length - 1) {
    if (!isComplete()) return;
    state.screen = "loading";
    render();
    setTimeout(() => {
      state.screen = "reflection";
      render();
    }, 1800);
    return;
  }
  const currentDimension = QUESTIONS[state.questionIndex].dimension;
  const nextDimension = QUESTIONS[state.questionIndex + 1].dimension;
  state.questionIndex += 1;
  if (currentDimension !== nextDimension) {
    state.sectionIndex = DIMENSIONS.findIndex(([name]) => name === nextDimension);
    state.screen = "pause";
    render();
    setTimeout(() => {
      state.screen = "section";
      render();
    }, 800);
  } else {
    render();
  }
}

function previousQuestion() {
  if (state.questionIndex > 0) {
    state.questionIndex -= 1;
    state.sectionIndex = DIMENSIONS.findIndex(([name]) => name === QUESTIONS[state.questionIndex].dimension);
    render();
  }
}

function analyzeSearch() {
  const needle = state.search.trim().toLowerCase();
  state.searchedBrand = BRANDS.find((item) => item.name.toLowerCase() === needle) || fuzzyBrand(needle);
  if (!state.searchedBrand && needle) {
    state.searchedBrand = brand(state.search.trim(), "이 브랜드는 현재 로컬 브랜드 지식 목록에 없기 때문에 분석을 신중하게 제공합니다.", [], [], [], ["추가 조사 권장"]);
  }
  render();
}

function bindSuggestionButtons() {
  document.querySelectorAll("[data-suggest]").forEach((el) => el.addEventListener("click", () => {
    state.search = el.dataset.suggest;
    state.searchedBrand = BRANDS.find((brandItem) => brandItem.name === state.search);
    render();
  }));
}

function restart() {
  if (!confirm("평가를 다시 시작하고 현재 응답을 지울까요?")) return;
  state.answers = {};
  state.reflection = "";
  state.countryQuery = "";
  state.calibration = emptyCalibration();
  state.expandedBrand = null;
  localStorage.removeItem("brand-value-answers");
  localStorage.removeItem("brand-value-calibration");
  state.screen = "home";
  render();
}

function saveResultsImage() {
  const scores = getScores();
  const ranking = getRanking(scores);
  const profile = getProfile();
  const recommendations = getRecommendations(profile, state.calibration);
  const companionBrands = getCompanionBrands(profile, recommendations, state.calibration);
  const canvas = document.createElement("canvas");
  const scale = 2;
  const width = 1080;
  const margin = 72;
  const contentWidth = width - margin * 2;
  const lines = [];

  lines.push({ type: "eyebrow", text: "WHAT'S YOUR BRAND VALUE?" });
  lines.push({ type: "title", text: "당신의 패션 가치 진단 결과" });
  lines.push({ type: "body", text: summary(profile) });
  lines.push({ type: "space" });
  lines.push({ type: "section", text: "가치 순위" });
  ranking.forEach((item, index) => {
    lines.push({ type: "row", text: `${index + 1}. ${dimensionTitleKo(item.dimension)}  ${item.score.toFixed(2)}` });
  });
  lines.push({ type: "space" });
  lines.push({ type: "section", text: "추천 브랜드" });
  recommendations.forEach((brandItem, index) => {
    lines.push({ type: "brand", text: `${index + 1}. ${brandItem.name} · ${matchLabel(index)}` });
    lines.push({ type: "body", text: brandItem.overview });
    lines.push({ type: "caption", text: `시장 맥락: ${marketLabelKo(state.calibration.preferred_market)}` });
  });
  lines.push({ type: "space" });
  lines.push({ type: "section", text: "함께 볼 수 있는 브랜드" });
  companionBrands.forEach((brandItem) => {
    lines.push({ type: "brand", text: brandItem.name });
    lines.push({ type: "body", text: brandItem.overview });
    lines.push({ type: "caption", text: `연결 가치: ${listKo(brandItem.values)}` });
  });
  lines.push({ type: "space" });
  lines.push({ type: "caption", text: "이 결과는 구매 지시가 아니라 패션 브랜드를 가치 관점에서 탐색하기 위한 참고 자료입니다." });

  canvas.width = width * scale;
  canvas.height = estimateImageHeight(lines, contentWidth) * scale;
  const ctx = canvas.getContext("2d");
  ctx.scale(scale, scale);
  ctx.fillStyle = "#faf9f6";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  let y = 72;
  lines.forEach((line) => {
    const style = imageTextStyle(line.type);
    if (line.type === "space") {
      y += 26;
      return;
    }
    ctx.font = style.font;
    ctx.fillStyle = style.color;
    const wrapped = wrapCanvasText(ctx, line.text, contentWidth);
    wrapped.forEach((textLine) => {
      ctx.fillText(textLine, margin, y);
      y += style.lineHeight;
    });
    y += style.after;
  });

  const link = document.createElement("a");
  link.download = "brand-value-result.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
}

function estimateImageHeight(lines, width) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  let height = 110;
  lines.forEach((line) => {
    if (line.type === "space") {
      height += 26;
      return;
    }
    const style = imageTextStyle(line.type);
    ctx.font = style.font;
    height += wrapCanvasText(ctx, line.text, width).length * style.lineHeight + style.after;
  });
  return height + 60;
}

function imageTextStyle(type) {
  const styles = {
    eyebrow: { font: "500 22px Noto Sans KR, sans-serif", color: "#666666", lineHeight: 32, after: 18 },
    title: { font: "600 58px Noto Sans KR, sans-serif", color: "#111111", lineHeight: 74, after: 26 },
    section: { font: "600 34px Noto Sans KR, sans-serif", color: "#111111", lineHeight: 48, after: 14 },
    brand: { font: "600 27px Noto Sans KR, sans-serif", color: "#111111", lineHeight: 40, after: 6 },
    row: { font: "500 25px Noto Sans KR, sans-serif", color: "#111111", lineHeight: 40, after: 2 },
    caption: { font: "400 21px Noto Sans KR, sans-serif", color: "#666666", lineHeight: 32, after: 12 },
    body: { font: "400 24px Noto Sans KR, sans-serif", color: "#444444", lineHeight: 38, after: 12 },
  };
  return styles[type] || styles.body;
}

function wrapCanvasText(ctx, text, maxWidth) {
  const chars = Array.from(text);
  const lines = [];
  let line = "";
  chars.forEach((char) => {
    const test = line + char;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line.trim());
      line = char;
    } else {
      line = test;
    }
  });
  if (line.trim()) lines.push(line.trim());
  return lines;
}

function getScores() {
  return Object.fromEntries(DIMENSIONS.map(([dimension]) => {
    const items = QUESTIONS.filter((item) => item.dimension === dimension);
    const total = items.reduce((sum, item) => sum + (state.answers[item.id] || 0), 0);
    return [dimension, total / items.length];
  }));
}

function getRanking(scores = getScores()) {
  return Object.entries(scores).map(([dimension, score]) => ({ dimension, score })).sort((a, b) => b.score - a.score || DIMENSIONS.findIndex(([name]) => name === a.dimension) - DIMENSIONS.findIndex(([name]) => name === b.dimension));
}

function getProfile() {
  const ranking = getRanking();
  return {
    top: ranking.slice(0, 3).map((item) => item.dimension),
    middle: ranking.slice(3, 6).map((item) => item.dimension),
    lower: ranking.slice(6).map((item) => item.dimension),
  };
}

function getRecommendations(profile, calibration = state.calibration) {
  return BRANDS.map((brandItem) => ({
    ...brandItem,
    fit: scoreBrand(brandItem, profile, calibration),
  })).sort((a, b) => b.fit - a.fit).slice(0, 5);
}

function getCompanionBrands(profile, recommendations = [], calibration = state.calibration) {
  const recommendedNames = new Set(recommendations.map((item) => item.name));
  return COMPANION_BRANDS
    .map((brandItem) => ({
      ...brandItem,
      fit: companionScore(brandItem, profile, calibration),
    }))
    .filter((brandItem) => !recommendedNames.has(brandItem.name))
    .sort((a, b) => b.fit - a.fit)
    .slice(0, 6);
}

function companionScore(brandItem, profile, calibration) {
  const valueFit = brandItem.values.reduce((sum, value) => {
    if (profile.top.includes(value)) return sum + 5;
    if (profile.middle.includes(value)) return sum + 3;
    return sum + 1;
  }, 0);
  const marketFit = !calibration.preferred_market || calibration.preferred_market === "both" || brandItem.markets.includes(calibration.preferred_market) ? 3 : 0;
  const discoveryFit = calibration.fashion_interest >= 4 ? 2 : 0;
  return valueFit + marketFit + discoveryFit;
}

function scoreBrand(brandItem, profile, calibration) {
  const weight = { top: 4, middle: 2, lower: 0.5 };
  const valueFit = profile.top.reduce((sum, value) => sum + levelScore(brandItem, value) * weight.top, 0)
    + profile.middle.reduce((sum, value) => sum + levelScore(brandItem, value) * weight.middle, 0)
    + profile.lower.reduce((sum, value) => sum + levelScore(brandItem, value) * weight.lower, 0);
  const marketFit = marketRelevant(brandItem, calibration.preferred_market) ? 3 : -4;
  const interestFit = calibration.fashion_interest >= 4 && ["Marine Serre", "Issey Miyake", "Stella McCartney"].includes(brandItem.name) ? 1 : 0;
  return valueFit + marketFit + interestFit;
}

function levelScore(brandItem, value) {
  if (brandItem.core.includes(value)) return 4;
  if (brandItem.strong.includes(value)) return 3;
  if (brandItem.less.includes(value)) return 1;
  return 2;
}

function emphasisLevel(brandItem, value) {
  if (brandItem.core.includes(value)) return "core";
  if (brandItem.strong.includes(value)) return "strong";
  if (brandItem.less.includes(value)) return "less";
  return "present";
}

function emphasisLabelKo(level) {
  return {
    core: "핵심 강점",
    strong: "강하게 드러남",
    present: "일부 드러남",
    less: "덜 강조됨",
  }[level];
}

function emphasis(brandItem, value) {
  return emphasisLabelKo(emphasisLevel(brandItem, value));
}

function radar(scores) {
  const center = 170;
  const radius = 118;
  const axes = DIMENSIONS.map(([dimension], index) => {
    const angle = (Math.PI * 2 * index) / DIMENSIONS.length - Math.PI / 2;
    const valueRadius = (scores[dimension] / 5) * radius;
    return {
      dimension,
      axis: [center + Math.cos(angle) * radius, center + Math.sin(angle) * radius],
      point: [center + Math.cos(angle) * valueRadius, center + Math.sin(angle) * valueRadius],
      label: [center + Math.cos(angle) * (radius + 34), center + Math.sin(angle) * (radius + 34)],
    };
  });
  const polygon = axes.map((axis) => axis.point.join(",")).join(" ");
  return `<svg viewBox="0 0 340 340" role="img" aria-label="8개 패션 가치 점수 레이더 차트">
    ${[0.25, 0.5, 0.75, 1].map((step) => `<circle cx="${center}" cy="${center}" r="${radius * step}" fill="none" stroke="#dedbd4" />`).join("")}
    ${axes.map((axis) => `<line x1="${center}" y1="${center}" x2="${axis.axis[0]}" y2="${axis.axis[1]}" stroke="#dedbd4" /><text x="${axis.label[0]}" y="${axis.label[1]}" text-anchor="middle" dominant-baseline="middle" font-size="10" fill="#666">${shortLabel(axis.dimension)}</text>`).join("")}
    <polygon points="${polygon}" fill="rgba(68,68,68,.18)" stroke="#444" stroke-width="2" />
    ${axes.map((axis) => `<circle cx="${axis.point[0]}" cy="${axis.point[1]}" r="4" fill="#111"><title>${dimensionTitleKo(axis.dimension)}: ${scores[axis.dimension].toFixed(2)}</title></circle>`).join("")}
  </svg>`;
}

function firstQuestionIndex(dimension) {
  return QUESTIONS.findIndex((item) => item.dimension === dimension);
}

function isComplete() {
  return QUESTIONS.every((item) => state.answers[item.id]);
}

function saveAnswers() {
  localStorage.setItem("brand-value-answers", JSON.stringify(state.answers));
}

function loadAnswers() {
  try {
    return JSON.parse(localStorage.getItem("brand-value-answers") || "{}");
  } catch {
    return {};
  }
}

function emptyCalibration() {
  return {
    country: null,
    fashion_interest: null,
    preferred_market: null,
  };
}

function saveCalibration() {
  localStorage.setItem("brand-value-calibration", JSON.stringify(state.calibration));
}

function loadCalibration() {
  try {
    return { ...emptyCalibration(), ...JSON.parse(localStorage.getItem("brand-value-calibration") || "{}") };
  } catch {
    return emptyCalibration();
  }
}

function calibrationComplete() {
  return Boolean(state.calibration.country?.code && state.calibration.fashion_interest && state.calibration.preferred_market);
}

function selectCountry(code) {
  const country = COUNTRIES.find((item) => item.code === code);
  if (!country) return;
  state.calibration.country = { code: country.code, name: country.name, local: country.local };
  state.countryQuery = country.local;
  saveCalibration();
  render();
}

function countryMatches() {
  const query = state.countryQuery.trim().toLowerCase();
  const matches = COUNTRIES.filter((country) => {
    const haystack = [country.code, country.name, country.local, ...country.aliases].join(" ").toLowerCase();
    return !query || haystack.includes(query);
  });
  return matches.slice(0, 6);
}

function marketRelevant(brandItem, market) {
  if (!market || market === "both") return true;
  return (MARKET_RELEVANCE[brandItem.name] || ["both"]).includes(market);
}

function marketLabelKo(market) {
  return MARKET_OPTIONS.find((option) => option.value === market)?.label || "미선택";
}

function calibrationSummary() {
  const country = state.calibration.country?.local || "미선택";
  const interest = state.calibration.fashion_interest ? `${state.calibration.fashion_interest} / 5` : "미선택";
  const market = marketLabelKo(state.calibration.preferred_market);
  return `<div><strong>국가 / 지역</strong><span>${country}</span></div><div><strong>패션 관심도</strong><span>${interest}</span></div><div><strong>선호 시장</strong><span>${market}</span></div>`;
}

function fuzzyBrand(needle) {
  return BRANDS.find((item) => item.name.toLowerCase().includes(needle) || needle.includes(item.name.toLowerCase()));
}

function suggestionsMarkup(search) {
  return BRANDS.filter((brandItem) => brandItem.name.toLowerCase().includes(search.toLowerCase()) && search)
    .slice(0, 5)
    .map((brandItem) => `<button class="tab" data-suggest="${brandItem.name}">${brandItem.name}</button>`)
    .join("");
}

function userLevel(profile, value) {
  if (profile.top.includes(value)) return "상위 가치";
  if (profile.middle.includes(value)) return "중간 가치";
  return "하위 가치";
}

function reason(value, brandItem) {
  return `${brandItem.name}은/는 이 가치를 '${emphasis(brandItem, value)}' 수준으로 보여주기 때문에, 당신의 ${dimensionTitleKo(value)} 성향을 살펴보는 데 도움이 됩니다.`;
}

function matchLabel(index) {
  return ["매우 높은 적합도", "높은 적합도", "좋은 적합도", "좋은 적합도", "탐색 가능성"][index] || "탐색 가능성";
}

function tabTitle(name) {
  return { overview: "개요", why: "추천 이유", compare: "나와 비교", learn: "더 알아보기" }[name];
}

function dimensionTitle(dimension) {
  return ["Design", "Innovation", "Price", "Functional", "Quality"].includes(dimension) ? `${dimension} Value` : dimension;
}

function dimensionTitleKo(dimension) {
  return DIMENSION_LABELS_KO[dimension] || dimensionTitle(dimension);
}

function groupTitleKo(group) {
  return { top: "상위 가치", middle: "중간 가치", lower: "하위 가치" }[group] || group;
}

function title(value) {
  return value[0].toUpperCase() + value.slice(1);
}

function list(values) {
  return values.length <= 1 ? values.join("") : `${values.slice(0, -1).join(", ")} and ${values.at(-1)}`;
}

function listKo(values) {
  const labels = values.map(dimensionTitleKo);
  return labels.length <= 1 ? labels.join("") : `${labels.slice(0, -1).join(", ")} 그리고 ${labels.at(-1)}`;
}

function summary(profile) {
  return `당신에게 가장 두드러진 가치는 ${listKo(profile.top)}입니다. 이 가치들은 패션 브랜드를 볼 때 당신의 시선을 가장 자주 끄는 기준을 보여줍니다. ${listKo(profile.middle)}도 선택에 영향을 미치지만, ${listKo(profile.lower)}은/는 이번 평가에서 상대적으로 덜 중심적인 가치로 나타났습니다.`;
}

function shortLabel(label) {
  const labels = {
    Design: "디자인",
    Innovation: "혁신",
    Price: "가격",
    Functional: "기능",
    Quality: "품질",
    "Brand Philosophy": "철학",
    Sustainability: "지속가능성",
    "Luxury Orientation": "럭셔리",
  };
  return labels[label] || label;
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[char]));
}

render();

