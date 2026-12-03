/* ==========================================================================
   SEO HARU — 사이트 콘텐츠
   이 파일만 고치면 사이트 전체 문구와 사진이 바뀝니다.
   지금 들어있는 문구는 모두 [예시]입니다. 실제 내용으로 교체하세요.

   사진 넣는 법
   1) 사진을 images/ 폴더에 넣습니다.  예) images/night-shift-01.jpg
   2) 해당 이미지의 src 에 경로를 적습니다. src: "images/night-shift-01.jpg"
   3) src 가 비어 있으면 회색 자리표시 이미지가 보입니다.
      (ratio = 비율, tone = 자리표시 회색 톤. 실제 사진을 넣으면 무시됩니다.)
   캡션 아래 줄(장소, 날짜)은 프로젝트의 location·date 를 쓰고,
   이미지마다 place, date 를 따로 적으면 그 값이 우선합니다.
   featured: true 인 사진은 첫 페이지에 무작위로 한 장씩 나타납니다.
   ========================================================================== */

window.SITE = {
  name: "SEO HARU",
  nameKr: "서하루",
  realName: "Eunseo Jeon",
  realNameKr: "전은서",
  email: "yoyo321321eun@naver.com",
  phone: "010-5541-0357",
  instagram: "https://www.instagram.com/haaaaaaaaaaaaaaaaaaaaaaaaaaaru/",
  instagramHandle: "@haaaaaaaaaaaaaaaaaaaaaaaaaaaru",
  photo: "images/profile.jpg",
  // 첫 페이지 고정 사진 (caption 은 비워 두면 표시 안 함)
  homePhoto: { src: "images/home.jpg", caption: "" },              // About 페이지 프로필 사진
  base: "Seoul, KR",
  edition: "Portfolio Vol. 01",
  year: 2026,

  // 첫 페이지 소개 문단 (HTML 사용 가능)
  intro: [
    "마음에, 모험을",
    "<span class=\"mute\">Adventure, at heart.</span>"
  ],

  // Work › Intro 첫 화면 — 제목, 사진 한두 장, 내 사진의 분위기 소개
  allIntro: {
    title: "Intro",
    titleKr: "인트로",
    photos: ["images/intro.jpg"],
    text: [
      "두려움에 머물다 오래도록 바라온 것을 놓치고 싶지는 않다.",
      "<span class=\"mute\">I don’t want to linger in fear and lose what I have long hoped for.</span>"
    ]
  },

  workIntro: [
    "인물 사진, 그리고 그 밖에 찍은 것들.",
    "<span class=\"mute\">Portraits, and other things.</span>"
  ]
};

// 분야 — key 는 영문 소문자로 유지하세요
window.FIELDS = {
  portrait:  { en: "Portrait",  ko: "인물" },
  other:     { en: "Other",     ko: "그 밖에" }
};

// 프로젝트 — 이 순서대로 Work 페이지에 놓입니다
window.PROJECTS = [
  {
    id: "01",
    title: "단절된 자유",
    titleEn: "Disconnected Freedom",
    field: "portrait",
    year: 2025,
    date: "2025. 6.",
    location: "Studio, Seoul",
    hero: 4,                      // 크게 보여줄 사진 번호
    desc: [
      "우리는 자유롭지만, 스스로 선택하지 않음으로써 세상의 넓이를 단정짓고 있었던 건 아닐까. 선택의 자유를 가지고 있음에도 스스로 그 가능성을 제한하는 인간의 모순을 다룬 작업이다. 자유를 상징하는 날개와 비행이 불가능한 수중 공간을 대비시켜 무력함과 자발적 고립을 표현했다. 외부의 억압이 아닌 스스로 단절시킨 자유에 대해 질문을 던진다.",
      "<span class=\"mute\">We are free — yet by not choosing, have we been deciding for ourselves how wide the world can be? This work looks at the human contradiction of holding the freedom to choose while limiting its possibilities on our own. Wings, a symbol of freedom, are set against an underwater space where flight is impossible, expressing helplessness and self-imposed isolation. It asks about a freedom cut off not by outside oppression, but by ourselves.</span>"
    ],
    images: [
      { src: "images/severed/severed-01.jpg", ratio: "1714/2400", caption: "" },
      { src: "images/severed/severed-02.jpg", ratio: "1598/2400", caption: "" },
      { src: "images/severed/severed-03.jpg", ratio: "1714/2400", caption: "" },
      { src: "images/severed/severed-04.jpg", ratio: "1714/2400", caption: "" },
      { src: "images/severed/severed-05.jpg", ratio: "1714/2400", caption: "" },
      { src: "images/severed/severed-06.jpg", ratio: "2400/1714", caption: "" }
    ]
  },
  {
    id: "02",
    title: "자기애성 인격장애",
    titleEn: "Narcissism",
    field: "portrait",
    year: 2025,
    date: "2025. 12.",
    location: "Studio, Seoul",
    hero: 2,                      // 크게 보여줄 사진 번호
    desc: [
      "자기 자신을 향한 왜곡된 사랑과 집착을 시각화한 작업이다. 진주는 과도한 자기 치장과 완벽에 대한 강박을, 곰팡이와 부패한 사물은 그 이면의 내적 붕괴를 상징한다. 외면의 아름다움과 내면의 부패를 대비시켜 자기애의 모순을 표현했다.",
      "<span class=\"mute\">A visualisation of a distorted love for, and obsession with, the self. Pearls stand for excessive self-adornment and the compulsion to be perfect; mould and decaying objects for the inner collapse beneath. Setting outer beauty against inner decay, the work expresses the contradiction of self-love.</span>"
    ],
    images: [
      { src: "images/narcissism/narcissism-01.jpg", ratio: "2400/1500", caption: "" },
      { src: "images/narcissism/narcissism-02.jpg", ratio: "2400/1500", caption: "" },
      { src: "images/narcissism/narcissism-03.jpg", ratio: "1714/2400", caption: "" },
      { src: "images/narcissism/narcissism-04.jpg", ratio: "1599/2400", caption: "" },
      { src: "images/narcissism/narcissism-05.jpg", ratio: "1714/2400", caption: "" }
    ]
  },
  {
    id: "03",
    title: "수경",
    titleEn: "PISUISFREE",
    field: "portrait",
    year: 2026,
    date: "2026",
    location: "Studio, Seoul",
    hero: 6,                      // 크게 보여줄 사진 번호
    desc: [
      "수경이와의 작업은 늘 즐겁다. 함께할 때마다 새로운 자극을 받고, 서로 조금씩 성장해 나가는 기분이 든다.",
      "<span class=\"mute\">Working with Sugyeong is always a joy. Each time we work together I find something new to spark me, and it feels as though we are both growing, little by little.</span>"
    ],
    images: [
      { src: "images/untitled/untitled-01.jpg", ratio: "2400/2400", caption: "" },
      { src: "images/untitled/untitled-02.jpg", ratio: "2400/1714", caption: "" },
      { src: "images/untitled/untitled-03.jpg", ratio: "1714/2400", caption: "" },
      { src: "images/untitled/untitled-04.jpg", ratio: "1714/2400", caption: "" },
      { src: "images/untitled/untitled-05.jpg", ratio: "1714/2400", caption: "" },
      { src: "images/untitled/untitled-06.jpg", ratio: "1350/2400", caption: "" },
      { src: "images/untitled/untitled-07.jpg", ratio: "1713/2400", caption: "" },
      { src: "images/untitled/untitled-08.jpg", ratio: "1714/2400", caption: "" },
      { src: "images/untitled/untitled-09.jpg", ratio: "1599/2400", caption: "" }
    ]
  },
  {
    id: "04",
    title: "희정",
    titleEn: "Heejeong",
    field: "portrait",
    year: 2026,
    date: "2026. 6.",
    location: "Studio, Seoul",
    hero: 6,                      // 크게 보여줄 사진 번호
    desc: [
      "희정님을 대학 때 과제로 처음 뵙고, 시간이 흘러 어느새 긴 인연이 되었다.",
      "<span class=\"mute\">I first met Heejeong for a university assignment; time passed, and before I knew it, it had become a long connection.</span>"
    ],
    images: [
      { src: "images/profile-series/profile-01.jpg", ratio: "1599/2400", caption: "" },
      { src: "images/profile-series/profile-02.jpg", ratio: "1715/2400", caption: "" },
      { src: "images/profile-series/profile-03.jpg", ratio: "1714/2400", caption: "" },
      { src: "images/profile-series/profile-04.jpg", ratio: "1599/2400", caption: "" },
      { src: "images/profile-series/profile-05.jpg", ratio: "1599/2400", caption: "" },
      { src: "images/profile-series/profile-06.jpg", ratio: "1598/2400", caption: "" },
      { src: "images/profile-series/profile-07.jpg", ratio: "1598/2400", caption: "" }
    ]
  },
  {
    id: "05",
    title: "추의 미학",
    titleEn: "Aesthetics of Ugliness",
    field: "portrait",
    year: 2025,
    date: "2025. 3.",
    location: "Studio, Seoul",
    credits: [["Director", "Luciysuu"]],
        hero: 6,                      // 크게 보여줄 사진 번호
    desc: [
      "기존의 미적 기준에서 배제된 형태와 불완전함을 탐구한 작업이다. 인간의 신체를 조각적 오브제로 바라보고, 비정형적인 자세와 낯선 질감을 통해 아름다움과 추함의 경계에 질문을 던진다.",
      "<span class=\"mute\">A study of the forms and imperfections left out of conventional standards of beauty. Treating the human body as a sculptural object, the work questions the line between beauty and ugliness through irregular poses and unfamiliar textures.</span>"
    ],
    images: [
      { src: "images/ugliness/ugliness-01.jpg", ratio: "1713/2400", caption: "" },
      { src: "images/ugliness/ugliness-02.jpg", ratio: "1599/2400", caption: "" },
      { src: "images/ugliness/ugliness-03.jpg", ratio: "1714/2400", caption: "" },
      { src: "images/ugliness/ugliness-04.jpg", ratio: "1714/2400", caption: "" },
      { src: "images/ugliness/ugliness-05.jpg", ratio: "1598/2400", caption: "" },
      { src: "images/ugliness/ugliness-06.jpg", ratio: "1599/2400", caption: "" }
    ]
  },
  {
    id: "06",
    title: "무제",
    titleEn: "Untitled",
    field: "portrait",
    year: 2026,
    date: "2026. 10.",
    location: "Studio, Seoul",
    hero: 10,                      // 크게 보여줄 사진 번호
    desc: [
      "[작업 설명이 들어갑니다.]",
      "<span class=\"mute\">[English text]</span>"
    ],
    images: [
      { src: "images/untitled-2/untitled2-01.jpg", ratio: "1714/2400", caption: "" },
      { src: "images/untitled-2/untitled2-02.jpg", ratio: "1599/2400", caption: "" },
      { src: "images/untitled-2/untitled2-03.jpg", ratio: "1714/2400", caption: "" },
      { src: "images/untitled-2/untitled2-04.jpg", ratio: "2400/1919", caption: "" },
      { src: "images/untitled-2/untitled2-05.jpg", ratio: "1714/2400", caption: "" },
      { src: "images/untitled-2/untitled2-06.jpg", ratio: "1920/2400", caption: "" },
      { src: "images/untitled-2/untitled2-07.jpg", ratio: "1714/2400", caption: "" },
      { src: "images/untitled-2/untitled2-08.jpg", ratio: "2400/1350", caption: "" },
      { src: "images/untitled-2/untitled2-09.jpg", ratio: "2400/1714", caption: "" },
      { src: "images/untitled-2/untitled2-10.jpg", ratio: "2400/1920", caption: "" }
    ]
  },
  {
    id: "07",
    title: "재현",
    titleEn: "teethmasterpiece",
    field: "portrait",
    year: 2026,
    date: "2026. 8.",
    location: "Studio, Seoul",
    desc: [
      "반짝이는 별 같은 사람.",
      "<span class=\"mute\">Someone like a shining star.</span>"
    ],
    images: [
      { src: "images/untitled-3/untitled3-01.jpg", ratio: "1954/2400", caption: "" },
      { src: "images/untitled-3/untitled3-02.jpg", ratio: "1920/2400", caption: "" },
      { src: "images/untitled-3/untitled3-03.jpg", ratio: "1714/2400", caption: "" },
      { src: "images/untitled-3/untitled3-04.jpg", ratio: "1599/2400", caption: "" },
      { src: "images/untitled-3/untitled3-05.jpg", ratio: "2400/1714", caption: "" },
      { src: "images/untitled-3/untitled3-06.jpg", ratio: "1920/2400", caption: "" },
      { src: "images/untitled-3/untitled3-07.jpg", ratio: "1714/2400", caption: "" }
    ]
  },
  {
    id: "08",
    title: "현",
    titleEn: "hi.kari.u",
    field: "portrait",
    year: 2026,
    date: "2026. 8.",
    location: "Studio, Seoul",
    desc: [
      "촬영 당시 직접 만들어 오신 초커가 그분의 분위기와 무척 잘 어울렸다. 섬세한 감각에 감탄했던 기억이 난다.",
      "<span class=\"mute\">The handmade choker brought to the shoot suited the mood perfectly. I remember being struck by such a delicate sense of detail.</span>"
    ],
    images: [
      { src: "images/hyeon/hyeon-01.jpg", ratio: "1954/2400", caption: "" },
      { src: "images/hyeon/hyeon-02.jpg", ratio: "1714/2400", caption: "" },
      { src: "images/hyeon/hyeon-03.jpg", ratio: "1714/2400", caption: "" },
      { src: "images/hyeon/hyeon-04.jpg", ratio: "1599/2400", caption: "" },
      { src: "images/hyeon/hyeon-05.jpg", ratio: "1714/2400", caption: "" },
      { src: "images/hyeon/hyeon-06.jpg", ratio: "1714/2400", caption: "" },
      { src: "images/hyeon/hyeon-07.jpg", ratio: "1714/2400", caption: "" }
    ]
  },
  {
    id: "09",
    title: "청",
    titleEn: "k1mche0ng",
    field: "portrait",
    year: 2026,
    date: "2026. 4.",
    location: "Studio, Seoul",
    desc: [
      "우리 다음엔 뭐할까?",
      "<span class=\"mute\">What shall we do next?</span>"
    ],
    images: [
      { src: "images/cheong/cheong-01.jpg", ratio: "1901/2400", caption: "" },
      { src: "images/cheong/cheong-02.jpg", ratio: "1920/2400", caption: "" },
      { src: "images/cheong/cheong-03.jpg", ratio: "1920/2400", caption: "" },
      { src: "images/cheong/cheong-04.jpg", ratio: "1599/2400", caption: "" },
      { src: "images/cheong/cheong-05.jpg", ratio: "1779/2400", caption: "" },
      { src: "images/cheong/cheong-06.jpg", ratio: "1920/2400", caption: "" }
    ]
  },
  {
    id: "10",
    title: "요괴",
    titleEn: "Yogoe",
    field: "portrait",
    year: 2025,
    date: "2025. 9.",
    location: "Studio, Seoul",
    desc: [
      "영혼의 무게는 21그램이라는 말이 있다.",
      "<span class=\"mute\">They say the soul weighs 21 grams.</span>"
    ],
    images: [
      { src: "images/yogoe/yogoe-01.jpg", ratio: "1954/2400", caption: "" },
      { src: "images/yogoe/yogoe-02.jpg", ratio: "2400/1714", caption: "" },
      { src: "images/yogoe/yogoe-03.jpg", ratio: "2400/1800", caption: "" },
      { src: "images/yogoe/yogoe-04.jpg", ratio: "1919/2400", caption: "" },
      { src: "images/yogoe/yogoe-05.jpg", ratio: "1920/2400", caption: "" },
      { src: "images/yogoe/yogoe-06.jpg", ratio: "1919/2400", caption: "" }
    ]
  },
  {
    id: "11",
    title: "수경",
    titleEn: "Luciysuu",
    field: "portrait",
    year: 2026,
    date: "2026. 3.",
    location: "Namsan Studio, Seoul",
    desc: [
      "신기한 인연,",
      "<span class=\"mute\">A curious connection,</span>"
    ],
    images: [
      { src: "images/sugyeong/sugyeong-01.jpg", ratio: "1714/2400", caption: "" },
      { src: "images/sugyeong/sugyeong-02.jpg", ratio: "2400/2400", caption: "" },
      { src: "images/sugyeong/sugyeong-03.jpg", ratio: "2400/1598", caption: "" },
      { src: "images/sugyeong/sugyeong-04.jpg", ratio: "2400/1598", caption: "" },
      { src: "images/sugyeong/sugyeong-05.jpg", ratio: "2400/1714", caption: "" },
      { src: "images/sugyeong/sugyeong-06.jpg", ratio: "1920/2400", caption: "" }
    ]
  },
  {
    id: "12",
    title: "제주",
    titleEn: "Jeju",
    field: "portrait",
    year: 2025,
    date: "2025. 4.",
    location: "Udo, Jeju",
    desc: [
      "우도를 한 바퀴 돌며 여러 해변과 섬 곳곳을 구석구석 누비고 다녔다. 발길이 닿는 곳마다 사진을 남겼다.",
      "<span class=\"mute\">We circled Udo, wandering its beaches and every corner of the island. Wherever our feet took us, we left photographs behind.</span>"
    ],
    images: [
      { src: "images/jeju/jeju-01.jpg", ratio: "2400/1350", caption: "" },
      { src: "images/jeju/jeju-02.jpg", ratio: "1598/2400", caption: "" },
      { src: "images/jeju/jeju-03.jpg", ratio: "2400/1599", caption: "" },
      { src: "images/jeju/jeju-04.jpg", ratio: "2400/1598", caption: "" },
      { src: "images/jeju/jeju-05.jpg", ratio: "2400/1350", caption: "" },
      { src: "images/jeju/jeju-06.jpg", ratio: "2400/1714", caption: "" },
      { src: "images/jeju/jeju-07.jpg", ratio: "2400/1350", caption: "" },
      { src: "images/jeju/jeju-08.jpg", ratio: "1599/2400", caption: "" },
      { src: "images/jeju/jeju-09.jpg", ratio: "2400/1350", caption: "" }
    ]
  },
  {
    id: "13",
    title: "컴카드",
    titleEn: "Comp Card",
    field: "portrait",
    year: 2026,
    date: "2026. 9.",
    location: "Studio, Seoul",
    // 맨 위 메인 사진 (컴카드에는 들어가지 않는 따로 한 장)
    lead: { src: "images/compcard/lead.jpg", ratio: "1920/2400", caption: "" },
    desc: [
      "날것의 모습을 담는 것이 좋다. 꾸밈없는 순간에 그 사람만의 분위기가 고스란히 묻어난다.",
      "<span class=\"mute\">I like to capture people as they are. In unadorned moments, a person’s own atmosphere comes through, whole.</span>"
    ],
    // 모델별 컴카드: 첫 장이 크게, 나머지 4장이 오른쪽에 작게
    groups: [
      { label: "수경", images: [
          { src: "images/compcard/m1-01.jpg", ratio: "1598/2400", caption: "" },
          { src: "images/compcard/m1-02.jpg", ratio: "1598/2400", caption: "" },
          { src: "images/compcard/m1-03.jpg", ratio: "1599/2400", caption: "" },
          { src: "images/compcard/m1-04.jpg", ratio: "1598/2400", caption: "" },
          { src: "images/compcard/m1-05.jpg", ratio: "1599/2400", caption: "" }
      ] },
      { label: "수빈", images: [
          { src: "images/compcard/m2-01.jpg", ratio: "1714/2400", caption: "" },
          { src: "images/compcard/m2-02.jpg", ratio: "1714/2400", caption: "" },
          { src: "images/compcard/m2-03.jpg", ratio: "1714/2400", caption: "" },
          { src: "images/compcard/m2-04.jpg", ratio: "1714/2400", caption: "" },
          { src: "images/compcard/m2-05.jpg", ratio: "1598/2400", caption: "" }
      ] },
      { label: "신비", images: [
          { src: "images/compcard/m3-01.jpg", ratio: "1920/2400", caption: "" },
          { src: "images/compcard/m3-02.jpg", ratio: "1920/2400", caption: "" },
          { src: "images/compcard/m3-03.jpg", ratio: "1919/2400", caption: "" },
          { src: "images/compcard/m3-04.jpg", ratio: "1902/2400", caption: "" },
          { src: "images/compcard/m3-05.jpg", ratio: "1920/2400", caption: "" }
      ] }
    ]
  },
  {
    id: "14",
    title: "몸",
    titleEn: "Body",
    field: "portrait",
    year: 2025,
    date: "2025. 12.",
    location: "Studio, Seoul",
    desc: [
      "인체의 신비.",
      "<span class=\"mute\">The mystery of the human body.</span>"
    ],
    images: [
      { src: "images/body/body-01.jpg", ratio: "1714/2400", caption: "" },
      { src: "images/body/body-02.jpg", ratio: "1714/2400", caption: "" },
      { src: "images/body/body-03.jpg", ratio: "1714/2400", caption: "" },
      { src: "images/body/body-04.jpg", ratio: "2400/1714", caption: "" }
    ]
  },
  {
    id: "15",
    title: "서둘러, 우린 꿈을 꾸고 있어",
    titleEn: "Hurry, We Are Dreaming",
    field: "portrait",
    year: 2026,
    date: "2026. 4.",
    location: "Seoul",
    desc: [
      "꽃을 잡고 버텨, 저 아랜 낭떠러지라고!",
      "<span class=\"mute\">Hold on to the flowers — there’s a cliff down there!</span>"
    ],
    images: [
      { src: "images/dream/dream-01.jpg", ratio: "1714/2400", caption: "" },
      { src: "images/dream/dream-02.jpg", ratio: "2400/1920", caption: "" },
      { src: "images/dream/dream-03.jpg", ratio: "1714/2400", caption: "" },
      { src: "images/dream/dream-04.jpg", ratio: "2400/1598", caption: "" },
      { src: "images/dream/dream-05.jpg", ratio: "1920/2400", caption: "" },
      { src: "images/dream/dream-06.jpg", ratio: "2400/1598", caption: "" },
      { src: "images/dream/dream-07.jpg", ratio: "2400/1349", caption: "" },
      { src: "images/dream/dream-08.jpg", ratio: "2400/1920", caption: "" },
      { src: "images/dream/dream-09.jpg", ratio: "2400/1598", caption: "" },
      { src: "images/dream/dream-10.jpg", ratio: "1920/2400", caption: "" }
    ]
  },
  {
    id: "16",
    title: "국회 앞",
    titleEn: "Outside the National Assembly",
    field: "other",
    year: 2024,
    date: "2024. 12.",
    location: "Yeouido, Seoul",
    desc: [
      "2024년 12월, 비상계엄 선포 이후 서울 여의도 국회 앞에서 대통령 탄핵 촉구 집회가 열렸다.",
      "<span class=\"mute\">December 2024 — A rally calling for the president’s impeachment was held outside the National Assembly in Yeouido, Seoul, following the declaration of martial law.</span>"
    ],
    images: [
      { src: "images/news/assembly-01.jpg", ratio: "1714/2400", caption: "국회의사당을 배경으로 깃발이 나부끼고 있다.", captionEn: "Flags fly in front of the National Assembly building." },
      { src: "images/news/assembly-02.jpg", ratio: "2400/1714", caption: "탄핵을 요구하는 손팻말을 든 시민이 국회 앞 도로를 걷고 있다.", captionEn: "A man carries placards calling for impeachment along the road outside the Assembly." },
      { src: "images/news/assembly-03.jpg", ratio: "1714/2400", caption: "바닥에 붙은 ‘윤석열 체포’ 전단.", captionEn: "Leaflets calling for the president's arrest, stuck to the pavement." },
      { src: "images/news/assembly-04.jpg", ratio: "2400/1714", caption: "발밑에 밟힌 손팻말과 신문.", captionEn: "Placards and newspapers underfoot." },
      { src: "images/news/assembly-05.jpg", ratio: "1714/2400", caption: "낮은 햇빛 속, 목도리와 마스크로 얼굴을 가린 집회 참가자들.", captionEn: "Protesters wrapped in scarves and masks in the low winter sun." },
      { src: "images/news/assembly-06.jpg", ratio: "2400/1600", caption: "‘내란동조 탄핵거부’ 전광판을 든 참가자.", captionEn: "A protester holds up an LED sign." }
    ]
  },
  {
    id: "17",
    title: "한남동 관저 앞",
    titleEn: "Hannam-dong",
    field: "other",
    year: 2025,
    date: "2025. 1.",
    location: "Hannam-dong, Seoul",
    desc: [
      "2025년 1월, 서울 용산구 한남동 대통령 관저 인근에서 대통령 탄핵 찬반 집회가 열렸다.",
      "<span class=\"mute\">January 2025 — Rallies for and against the president’s impeachment were held near the presidential residence in Hannam-dong, Yongsan-gu, Seoul.</span>"
    ],
    images: [
      { src: "images/news/hannam-01.jpg", ratio: "1714/2400", caption: "태극기와 성조기를 든 지지자들이 관저 앞 거리를 걷고 있다.", captionEn: "Supporters carrying Korean and American flags walk outside the residence." },
      { src: "images/news/hannam-02.jpg", ratio: "1714/2400", caption: "손팻말을 든 집회 참가자들.", captionEn: "Rally participants holding placards." },
      { src: "images/news/hannam-03.jpg", ratio: "1714/2400", caption: "햇빛을 받으며 구호를 외치는 참가자들.", captionEn: "Participants chant in the afternoon light." },
      { src: "images/news/hannam-04.jpg", ratio: "1714/2400", caption: "손팻말을 든 중절모 차림의 노인과 사람들.", captionEn: "An elderly man in a fedora holds a placard among the crowd." },
      { src: "images/news/hannam-05.jpg", ratio: "2400/1021", caption: "관저 앞 도로 양옆으로 늘어선 경찰.", captionEn: "Police officers line both sides of the road near the residence." },
      { src: "images/news/hannam-06.jpg", ratio: "1714/2400", caption: "성조기와 태극기를 꽂은 채 걸어오는 참가자.", captionEn: "A protester walks with American and Korean flags on his back." },
      { src: "images/news/hannam-07.jpg", ratio: "2400/1600", caption: "버스 창밖으로 보이는 관저 앞 집회.", captionEn: "The rally outside the residence, seen through a bus window." },
      { src: "images/news/hannam-08.jpg", ratio: "2400/1600", caption: "이태원역 표지판 아래 줄지어 선 경찰.", captionEn: "Police stand in line beneath the Itaewon Station sign." }
    ]
  },
  {
    id: "18",
    title: "올림픽 핸드볼경기장 앞",
    titleEn: "Olympic Handball Arena",
    field: "other",
    year: 2026,
    date: "2026. 6.",
    location: "Olympic Park, Seoul",
    desc: [
      "2026년 6월, 서울 송파구 올림픽공원 핸드볼경기장 앞에서 투표용지 부족 사태에 항의하는 재선거 촉구 집회가 열렸다.",
      "<span class=\"mute\">June 2026 — A rally calling for a re-election was held outside the Handball Arena in Olympic Park, Songpa-gu, Seoul, in protest over a shortage of ballot papers.</span>"
    ],
    images: [
      { src: "images/news/olympic-01.jpg", ratio: "1920/2400", caption: "‘STOP THE STEAL! 재선거!’ 손팻말을 든 참가자.", captionEn: "A participant holds a sign reading “Stop the steal! Re-election!”" },
      { src: "images/news/olympic-02.jpg", ratio: "1599/2400", caption: "닫힌 셔터 앞, 양산 뒤에 앉은 참가자들.", captionEn: "Participants seated behind umbrellas in front of a closed shutter." },
      { src: "images/news/olympic-03.jpg", ratio: "1598/2400", caption: "‘재선거’ 종이를 가슴에 건 참가자.", captionEn: "A participant wearing a “re-election” sign." },
      { src: "images/news/olympic-04.jpg", ratio: "1598/2400", caption: "계단을 메운 참가자들 앞에서 한 남성이 주먹을 들어 올리고 있다.", captionEn: "A man raises his fist in front of participants filling the steps." },
      { src: "images/news/olympic-05.jpg", ratio: "1599/2400", caption: "‘재선거 stop the steal’ 손팻말과 치켜든 주먹.", captionEn: "A raised fist and a ‘Stop the Steal’ sign outside the arena." },
      { src: "images/news/olympic-06.jpg", ratio: "1598/2400", caption: "KOREA 우산 아래 태극기를 든 참가자들.", captionEn: "Protesters with Korean flags under a KOREA umbrella." },
      { src: "images/news/olympic-07.jpg", ratio: "2400/1598", caption: "바닥에 펼쳐 놓은 손글씨 구호들.", captionEn: "Handwritten slogans laid out on the pavement." },
      { src: "images/news/olympic-08.jpg", ratio: "2400/1598", caption: "난간에 붙은 ‘재선거’ 손팻말들.", captionEn: "‘Re-election’ signs taped along a railing." },
      { src: "images/news/olympic-09.jpg", ratio: "2400/1598", caption: "창가에 붙은 구호를 읽는 사람.", captionEn: "A woman reads the notes taped to the windows." },
      { src: "images/news/olympic-10.jpg", ratio: "1599/2400", caption: "태극기를 메고 걸어가는 참가자.", captionEn: "A protester walks past carrying a Korean flag." }
    ],
    // follow-up set, shown under its own subtitle after the photos above
    parts: [
      {
        title: "떠나간 투표함, 이후",
        titleEn: "After the Ballot Boxes Left",
        date: "2026. 11.",
        images: [
          { src: "images/news/olympic-after-01.jpg", ratio: "1142/1600", caption: "‘출입금지 및 퇴거 고지’ 안내판 앞에 손팻말을 들고 앉은 참가자.", captionEn: "A participant sits holding a handwritten sign in front of a no-entry and eviction notice." },
          { src: "images/news/olympic-after-02.jpg", ratio: "1600/1142", caption: "가림막 앞에서 북을 치고 태극기를 흔드는 참가자들.", captionEn: "Participants beat drums and wave Korean flags in front of a temporary fence." },
          { src: "images/news/olympic-after-03.jpg", ratio: "1065/1600", caption: "천막 앞에 세워진 안내 게시판.", captionEn: "A notice board standing in front of tents." },
          { src: "images/news/olympic-after-04.jpg", ratio: "1600/1066", caption: "그늘진 돌 틈에 떨어진 ‘STOP THE STEAL’ 인쇄물.", captionEn: "A “Stop the Steal” printed card lying among stones in the shade." },
          { src: "images/news/olympic-after-05.jpg", ratio: "1600/1065", caption: "출입 통제선 앞, 지팡이를 짚은 시민과 관리 인력.", captionEn: "A person with a walking stick and a staff member at the entry cordon." },
          { src: "images/news/olympic-after-06.jpg", ratio: "1600/1066", caption: "‘적치물 이송·보관 안내’ 입간판이 놓인 2-2 출입구.", captionEn: "A notice on the removal and storage of belongings at Gate 2-2." },
          { src: "images/news/olympic-after-07.jpg", ratio: "1600/1066", caption: "자진 철수 기한을 알리는 현수막이 걸린 2-5 출입구.", captionEn: "A banner giving the deadline for voluntary removal hangs over Gate 2-5." },
          { src: "images/news/olympic-after-08.jpg", ratio: "1600/1066", caption: "경기장 둘레의 가림막 옆을 지나는 시민.", captionEn: "A passer-by walks along the temporary fence around the arena." },
          { src: "images/news/olympic-after-09.jpg", ratio: "1600/1066", caption: "문을 닫은 매표소.", captionEn: "The closed ticket box." }
        ]
      }
    ]
  }
];

