export const ALL_PRODUCTS = [
  // Men's Products

  // main에 있는 문자가 메인페이지에서 보여지는 카테고리에 올라오는 이름이고
  // sub이 그 큰 카테고리를 클릭하면 큰 카테고리에 있는 자식 sub 카테고리를 보여주면서 거기에 속한 상품을 보여준느 페이지
  {
    id: 1,
    category: { main: "Men", sub: "Running" },
    name: "1번 상품",
    price: "179,000원",
    imageUrl:
      "https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=600",
    description:
      "최상의 쿠셔닝과 유연성을 제공하는 남성용 러닝화입니다. 일상적인 조깅부터 마라톤까지 모든 활동에 적합합니다.",
  },
  {
    id: 2,
    category: { main: "Men", sub: "Boots" },
    name: "첼시 부츠",
    price: "220,000원",
    imageUrl:
      "https://images.pexels.com/photos/292999/pexels-photo-292999.jpeg?auto=compress&cs=tinysrgb&w=600",
    description:
      "클래식한 디자인의 남성용 첼시 부츠. 고급 가죽으로 제작되어 착용감이 뛰어납니다.",
  },
  {
    id: 3,
    category: { main: "Men", sub: "Casual" },
    name: "화이트 스니커즈",
    price: "129,000원",
    imageUrl:
      "https://images.pexels.com/photos/4464819/pexels-photo-4464819.jpeg?auto=compress&cs=tinysrgb&w=600",
    description:
      "어떤 옷에나 잘 어울리는 미니멀한 디자인의 화이트 스니커즈입니다.",
  },
  {
    id: 4,
    category: { main: "Men", sub: "Lifestyle" },
    name: "드라이빙 슈즈",
    price: "198,000원",
    imageUrl:
      "https://images.pexels.com/photos/2759791/pexels-photo-2759791.jpeg?auto=compress&cs=tinysrgb&w=600",
    description:
      "편안한 착용감과 세련된 스타일을 동시에 만족시키는 드라이빙 슈즈입니다.",
  },
  {
    id: 5,
    category: { main: "Men", sub: "Running" },
    name: "어반 러너 2.0",
    price: "159,000원",
    imageUrl:
      "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=600",
    description:
      "도심 러닝에 최적화된 디자인과 기능을 갖춘 어반 러너 시리즈의 최신 모델입니다.",
  },
  {
    id: 6,
    category: { main: "Men", sub: "Lifestyle" },
    name: "클래식 레더 로퍼",
    price: "189,000원",
    imageUrl:
      "https://images.pexels.com/photos/267301/pexels-photo-267301.jpeg?auto=compress&cs=tinysrgb&w=600",
    description:
      "포멀한 룩과 캐주얼 룩 모두에 어울리는 클래식한 디자인의 가죽 로퍼입니다.",
  },
  {
    id: 7,
    category: { main: "Men", sub: "Casual" },
    name: "캔버스 하이탑",
    price: "119,000원",
    imageUrl:
      "https://images.pexels.com/photos/1032110/pexels-photo-1032110.jpeg?auto=compress&cs=tinysrgb&w=600",
    description:
      "빈티지한 매력의 캔버스 하이탑 스니커즈. 스트릿 패션에 포인트를 더해보세요.",
  },
  {
    id: 8,
    category: { main: "Men", sub: "Boots" },
    name: "워커 부츠",
    price: "250,000원",
    imageUrl:
      "https://images.pexels.com/photos/167703/pexels-photo-167703.jpeg?auto=compress&cs=tinysrgb&w=600",
    description:
      "견고한 내구성과 터프한 디자인이 특징인 남성용 워커 부츠입니다.",
  },
  {
    id: 9,
    category: { main: "Men", sub: "Running" },
    name: "트레일 러닝화",
    price: "189,000원",
    imageUrl:
      "https://images.pexels.com/photos/12628400/pexels-photo-12628400.jpeg?auto=compress&cs=tinysrgb&w=600",
    description:
      "거친 지형에서도 안정적인 접지력을 제공하는 트레일 러닝화입니다.",
  },
  {
    id: 10,
    category: { main: "Men", sub: "Casual" },
    name: "에스파드류",
    price: "99,000원",
    imageUrl:
      "https://images.pexels.com/photos/450214/pexels-photo-450214.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "여름철 시원하고 편안하게 신을 수 있는 에스파드류 슈즈입니다.",
  },
  {
    id: 11,
    category: { main: "Women", sub: "Sandals" },
    name: "플랫 샌들",
    price: "95,000원",
    imageUrl:
      "https://images.pexels.com/photos/137603/pexels-photo-137603.jpeg?auto=compress&cs=tinysrgb&w=600",
    description:
      "여름 데일리 룩에 어울리는 심플하고 편안한 여성용 플랫 샌들입니다.",
  },
  {
    id: 12,
    category: { main: "Women", sub: "Boots" },
    name: "스웨이드 앵클 부츠",
    price: "240,000원",
    imageUrl:
      "https://images.pexels.com/photos/336372/pexels-photo-336372.jpeg?auto=compress&cs=tinysrgb&w=600",
    description:
      "부드러운 스웨이드 소재로 제작된 세련된 디자인의 앵클 부츠입니다.",
  },
  {
    id: 13,
    category: { main: "Women", sub: "Running" },
    name: "에어리 런",
    price: "169,000원",
    imageUrl:
      "https://images.pexels.com/photos/2529157/pexels-photo-2529157.jpeg?auto=compress&cs=tinysrgb&w=600",
    description:
      "가볍고 통기성이 뛰어난 소재를 사용하여 최상의 러닝 경험을 제공합니다.",
  },
  {
    id: 14,
    category: { main: "Women", sub: "Casual" },
    name: "가죽 뮬",
    price: "145,000원",
    imageUrl:
      "https://images.pexels.com/photos/267202/pexels-photo-267202.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "신고 벗기 편하면서도 스타일리시한 매력을 주는 가죽 뮬입니다.",
  },
  {
    id: 15,
    category: { main: "Women", sub: "Sandals" },
    name: "스트랩 힐",
    price: "125,000원",
    imageUrl:
      "https://images.pexels.com/photos/1445696/pexels-photo-1445696.jpeg?auto=compress&cs=tinysrgb&w=600",
    description:
      "발목을 감싸는 스트랩이 여성스러운 매력을 더해주는 힐 샌들입니다.",
  },
  {
    id: 16,
    category: { main: "Women", sub: "Boots" },
    name: "롱 부츠",
    price: "280,000원",
    imageUrl:
      "https://images.pexels.com/photos/1537635/pexels-photo-1537635.jpeg?auto=compress&cs=tinysrgb&w=600",
    description:
      "다리 라인을 아름답게 연출해주는 클래식한 디자인의 롱 부츠입니다.",
  },
  {
    id: 17,
    category: { main: "Women", sub: "Running" },
    name: "라이트 조깅화",
    price: "139,000원",
    imageUrl:
      "https://images.pexels.com/photos/965324/pexels-photo-965324.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "가벼운 조깅이나 산책에 적합한 초경량 여성용 조깅화입니다.",
  },
  {
    id: 18,
    category: { main: "Women", sub: "Casual" },
    name: "플랫폼 스니커즈",
    price: "155,000원",
    imageUrl:
      "https://images.pexels.com/photos/1159670/pexels-photo-1159670.jpeg?auto=compress&cs=tinysrgb&w=600",
    description:
      "트렌디한 플랫폼 디자인으로 스타일에 포인트를 줄 수 있는 스니커즈입니다.",
  },
  {
    id: 19,
    category: { main: "Women", sub: "Sandals" },
    name: "웨지 샌들",
    price: "110,000원",
    imageUrl:
      "https://images.pexels.com/photos/273935/pexels-photo-273935.jpeg?auto=compress&cs=tinysrgb&w=600",
    description:
      "편안하면서도 다리가 길어 보이는 효과를 주는 웨지힐 샌들입니다.",
  },
  {
    id: 20,
    category: { main: "Women", sub: "Boots" },
    name: "레이스업 워커",
    price: "265,000원",
    imageUrl:
      "https://images.pexels.com/photos/2048548/pexels-photo-2048548.jpeg?auto=compress&cs=tinysrgb&w=600",
    description:
      "시크하고 스타일리시한 룩을 연출할 수 있는 여성용 레이스업 워커입니다.",
  },
];

export const SLIDER_IMAGES = [
  {
    id: 1,
    src: "https://images.pexels.com/photos/1478442/pexels-photo-1478442.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    alt: "슬라이드 이미지 1",
  },
  {
    id: 2,
    src: "https://images.pexels.com/photos/1580267/pexels-photo-1580267.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    alt: "슬라이드 이미지 2",
  },
  {
    id: 3,
    src: "https://images.pexels.com/photos/1464625/pexels-photo-1464625.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    alt: "슬라이드 이미지 3",
  },
];

export const STATIC_PRODUCTS = ALL_PRODUCTS.slice(0, 10);
