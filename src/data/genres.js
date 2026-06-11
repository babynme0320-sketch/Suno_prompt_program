// Genre database: per-genre tag pools (subgenre, vocals, tempo, instruments, mood, ...).
// Extracted from the original monolithic app.js (behaviour unchanged).

/**
 * Suno AI Music Prompt Generator - Expanded Engine
 */

// --- 1. Genre Database (Expanded) ---
const GENRE_DATABASE = {
  jazz: {
    name: '재즈 (Jazz)',
    engTag: 'jazz',
    subgenres: [
      { name: '스윙 재즈', eng: 'swing jazz', desc: '경쾌하고 흥겨운 그루브의 고전 재즈' },
      { name: '보사노바', eng: 'bossa nova', desc: '브라질 풍의 부드럽고 낭만적인 리듬' },
      { name: '로파이 재즈', eng: 'lofi jazz', desc: '아늑하고 따뜻한 빈티지 사운드' },
      { name: '퓨전 재즈', eng: 'fusion jazz', desc: '락, 펑크가 가미된 기교적 사운드' },
      { name: '비밥 재즈', eng: 'bebop', desc: '빠르고 즉흥 연주가 돋보이는 모던 재즈' },
      { name: '재즈 보컬', eng: 'vocal jazz', desc: '보컬의 감성이 강조된 스탠다드 재즈' },
      { name: '쿨 재즈', eng: 'cool jazz', desc: '차분하고 절제된 지적 감성의 재즈' },
      { name: '집시 재즈', eng: 'gypsy jazz', desc: '어쿠스틱 기타와 바이올린 위주의 빠른 스윙' },
      {
        name: '하드밥',
        eng: 'hard bop jazz',
        desc: '블루스와 가스펠이 짙게 배인 50-60년대 모던 재즈',
      },
      {
        name: '라틴 재즈',
        eng: 'latin jazz afro-cuban',
        desc: '쿠반 클라베 리듬과 재즈 화성이 결합된 뜨거운 스타일',
      },
      {
        name: '모달 재즈',
        eng: 'modal jazz',
        desc: '화성 대신 스케일 중심의 명상적이고 미니멀한 재즈',
      },
    ],
    vocals: [
      {
        name: '밝고 가벼운 여성 (소프라노)',
        eng: 'bright light soprano female jazz vocals',
        desc: '맑고 얇게 올라가는 밝은 여성 음색',
      },
      {
        name: '풍성한 소울 여성 (굵은)',
        eng: 'rich powerful soulful female jazz vocals',
        desc: '성량이 크고 굵게 휘감는 소울풀한 여성',
      },
      {
        name: '얇고 여린 소울 여성',
        eng: 'light airy soulful female jazz vocals',
        desc: '소울 감성에 공기가 섞여 얇고 여린 여성',
      },
      {
        name: '허스키 스모키 여성 (알토)',
        eng: 'smoky husky alto female jazz vocals',
        desc: '탁하고 매력적인 깊은 여성 저음',
      },
      {
        name: '속삭이는 공기 섞인 여성',
        eng: 'soft breathy intimate female jazz vocals',
        desc: '귓가에 속삭이듯 얇고 나긋한 여성',
      },
      {
        name: '굵고 깊은 여성 (콘트랄토)',
        eng: 'deep rich contralto female jazz vocals',
        desc: '남성처럼 낮고 굵게 깔리는 여성 저음',
      },
      {
        name: '감미로운 크루너 남성',
        eng: 'smooth velvety crooner male jazz vocals',
        desc: '시나트라풍의 부드럽고 감미로운 남성',
      },
      {
        name: '까슬한 소울풀 남성 (굵은)',
        eng: 'raspy soulful male jazz vocals',
        desc: '쉰 소리가 섞인 굵고 소울풀한 남성',
      },
      {
        name: '얇고 부드러운 남성 (테너)',
        eng: 'light smooth tenor male jazz vocals',
        desc: '가볍고 매끄럽게 흐르는 얇은 남성 중음',
      },
      {
        name: '굵고 깊은 남성 (베이스)',
        eng: 'deep resonant bass male jazz vocals',
        desc: '동굴처럼 묵직하고 굵게 울리는 극저음',
      },
      {
        name: '스캣 즉흥 보컬',
        eng: 'playful scat improvisation vocals',
        desc: '악기처럼 즉흥으로 부르는 스캣 창법',
      },
      { name: '남녀 듀엣', eng: 'jazz vocal duet', desc: '남녀 화음이 어우러진 재즈 듀엣' },
      { name: '연주곡 (Inst.)', eng: 'instrumental', desc: '보컬 없는 악기 연주 전용' },
    ],
    vocalTextures: [
      { name: '소울풀한', eng: 'soulful vocals', desc: '가슴 깊은 울림의 소울 스타일' },
      { name: '허스키한', eng: 'husky vocals', desc: '매력적인 탁성과 저음' },
      { name: '가벼운 가성', eng: 'airy falsetto vocals', desc: '공기가 섞인 부드러운 음색' },
      { name: '즉흥 스캣', eng: 'vocal scatting', desc: '악기처럼 즉흥 라인을 부르는 창법' },
      { name: '재즈 디바', eng: 'jazz diva style', desc: '화려하고 노련한 솔로 창법' },
      { name: '속삭이는', eng: 'whispered vocals', desc: '귓가에 대고 말하듯 조용한 창법' },
      {
        name: '레이드백 스윙',
        eng: 'laid-back swing vocals',
        desc: '박자 뒤에서 밀고 당기는 스윙 창법',
      },
      {
        name: '벨벳 바리톤',
        eng: 'velvet baritone vocals',
        desc: '감미롭고 깊은 저음 남성 재즈 창법',
      },
      {
        name: '짙은 비브라토',
        eng: 'rich slow vibrato',
        desc: '클래식하고 기품 있는 느린 비브라토',
      },
    ],
    tempos: [
      { name: '느린 템포 (70 BPM)', eng: '70 bpm', desc: '차분하고 아늑한 분위기' },
      { name: '미디엄 스윙 (95 BPM)', eng: '95 bpm', desc: '발을 까딱이게 만드는 적당한 템포' },
      { name: '빠른 비밥 (140 BPM)', eng: '140 bpm', desc: '속도감 있고 기교 넘치는 연주' },
    ],
    rhythmBeats: [
      {
        name: '스윙 리듬',
        eng: 'jazz swing triplet feel',
        desc: '재즈 특유의 3연음 바운스 그루브',
      },
      { name: '셔플 비트', eng: 'shuffled groove', desc: '밀고 당기는 그루브 비트' },
      {
        name: '드럼 브러쉬',
        eng: 'brushed drums sweep',
        desc: '솔로 쓸어내듯 연주하는 부드러운 드럼',
      },
      {
        name: '스트레이트 8비트',
        eng: 'straight jazz beat',
        desc: '락/팝 느낌이 섞인 직관적인 리듬',
      },
      { name: '싱코페이션', eng: 'syncopated drums', desc: '엇박자를 활용한 엇박 그루브' },
      {
        name: '라틴 클라베',
        eng: 'latin clave samba rhythm',
        desc: '쿠반 2-3 클라베 또는 삼바 패턴의 뜨거운 리듬',
      },
      {
        name: '보사노바 기타 리듬',
        eng: 'bossa nova guitar samba pattern',
        desc: '브라질 기타 특유의 부드럽고 반복적인 스트로크',
      },
    ],
    instruments: [
      {
        name: '테너 색소폰 솔로',
        eng: 'mellow tenor saxophone solo',
        desc: '깊고 따뜻하게 노래하는 테너 색소폰',
      },
      {
        name: '알토 색소폰',
        eng: 'bright alto saxophone',
        desc: '날카롭고 청명하게 쏘아 올리는 알토 색소폰',
      },
      { name: '재즈 피아노', eng: 'jazz piano voicings', desc: '텐션이 풍부한 재즈 화음 보이싱' },
      {
        name: '워킹 베이스',
        eng: 'upright bass walking lines',
        desc: '네 박자를 물 흐르듯 걷는 어쿠스틱 더블 베이스',
      },
      {
        name: '트럼펫',
        eng: 'muted trumpet melody',
        desc: '약음기로 따뜻하고 멀리서 들리는 듯한 트럼펫 솔로',
      },
      {
        name: '재즈 기타',
        eng: 'hollow body jazz guitar comping',
        desc: '코드를 부드럽게 받쳐주는 둥글둥글한 재즈 컴핑',
      },
      { name: '트롬본', eng: 'smooth trombone', desc: '따뜻하고 묵직한 중저음 슬라이드 트롬본' },
      {
        name: '비브라폰',
        eng: 'vibraphone with reverb',
        desc: '잔향이 은은하게 울리는 신비로운 철판 타악기',
      },
    ],
    moods: [
      { name: '아늑한', eng: 'cozy intimate', desc: '방 안에서 커피와 함께 듣기 좋은' },
      { name: '우울한', eng: 'melancholic blue', desc: '비 오는 날 어울리는 쓸쓸함' },
      { name: '낭만적인', eng: 'romantic and tender', desc: '달콤하고 부드러운 사랑 노래 분위기' },
      { name: '고급스러운', eng: 'elegant sophisticated', desc: '재즈바의 세련되고 기품있는 느낌' },
      { name: '빈티지', eng: 'smoky retro vintage', desc: 'LP판에서 나오는 듯한 먼지 낀 감성' },
      { name: '쓸쓸한 밤', eng: 'midnight moody darkness', desc: '어두운 밤거리에 어울리는 감성' },
      {
        name: '신비로운',
        eng: 'mysterious and introspective',
        desc: '눈을 감고 깊이 빠져드는 사색적인 분위기',
      },
      {
        name: '유쾌한 스윙',
        eng: 'playful swinging joyful',
        desc: '발걸음이 절로 가벼워지는 흥겨운 재즈바 분위기',
      },
      {
        name: '도시적 세련됨',
        eng: 'urban sophisticated late night',
        desc: '루프탑 바에서 야경을 바라보는 어른의 감성',
      },
    ],
    productionEra: [
      {
        name: '50년대 빈티지 모노',
        eng: 'vintage mono recording 1950s',
        desc: '50년대 올드 레코드의 따뜻하고 좁은 모노 음향',
      },
      {
        name: '따뜻한 테이프 믹스',
        eng: 'warm analog tape saturation',
        desc: '따뜻하고 부드러운 아날로그 테이프 질감',
      },
      {
        name: '재즈바 라이브',
        eng: 'live jazz club acoustics ambient',
        desc: '관객 소음과 공간 잔향이 섞인 현장감',
      },
      {
        name: '선명한 스튜디오',
        eng: 'crisp studio mix close mic',
        desc: '각 악기 소리가 또렷하고 깨끗한 믹스',
      },
      {
        name: '60년대 하드밥 스튜디오',
        eng: '1960s Blue Note hard bop studio',
        desc: '블루노트 레코즈 스타일의 선명하고 강렬한 스튜디오 사운드',
      },
    ],
  },
  ballad: {
    name: '발라드 (Ballad)',
    engTag: 'ballad',
    subgenres: [
      { name: '팝 발라드', eng: 'pop ballad', desc: '대중적이고 감수성이 넘치는 정통 발라드' },
      {
        name: '오케스트라 발라드',
        eng: 'orchestral ballad',
        desc: '웅장한 스트링 사운드가 폭발하는 스타일',
      },
      {
        name: '어쿠스틱 발라드',
        eng: 'acoustic ballad',
        desc: '피아노나 통기타 하나에 목소리를 얹은 미니멀 발라드',
      },
      {
        name: 'R&B 발라드',
        eng: 'rnb ballad',
        desc: '보컬의 화려한 기교와 그루브가 섞인 감성 음악',
      },
      {
        name: '락 발라드',
        eng: 'rock ballad',
        desc: '후반부에 일렉트릭 기타와 고음이 폭발하는 스타일',
      },
      {
        name: '클래식 발라드',
        eng: 'classical ballad',
        desc: '클래식 피아노 소품곡 느낌의 진중한 발라드',
      },
      {
        name: 'K-pop 발라드',
        eng: 'K-pop ballad',
        desc: '세련된 편곡과 폭발적인 보컬이 결합된 한국형 발라드',
      },
      {
        name: '재즈 발라드',
        eng: 'jazz ballad slow',
        desc: '피아노와 브러쉬 드럼이 중심인 느린 재즈 감성 발라드',
      },
    ],
    vocals: [
      {
        name: '청아한 여성 소프라노 (얇은)',
        eng: 'bright clear soprano female vocals',
        desc: '높고 맑게 울려 퍼지는 얇고 청아한 여성',
      },
      {
        name: '파워풀 벨터 여성 (굵은)',
        eng: 'raw natural belting female vocals, no autotune',
        desc: '오토튠 없이 날 것의 파워로 굵게 솟구치는 여성',
      },
      {
        name: '풍성한 소울 발라드 여성',
        eng: 'rich soulful gospel female ballad vocals',
        desc: '기교와 성량이 풍부한 굵은 소울 여성',
      },
      {
        name: '얇고 여린 소울 여성',
        eng: 'light airy soulful female ballad vocals',
        desc: '소울 감성에 공기가 섞인 얇고 여린 여성',
      },
      {
        name: '어둡고 깊은 여성 (콘트랄토)',
        eng: 'dark warm contralto female vocals',
        desc: '어둡고 굵게 깔리는 깊은 여성 저음',
      },
      {
        name: '공기 섞인 속삭이는 여성',
        eng: 'soft breathy delicate female vocals',
        desc: '숨소리가 반쯤 섞인 얇고 섬세한 여성',
      },
      {
        name: '따뜻한 남성 테너',
        eng: 'warm emotional tenor male vocals',
        desc: '감성적이고 포근하게 전달되는 남성 중음',
      },
      {
        name: '파워풀 굵은 남성',
        eng: 'powerful resonant baritone male vocals',
        desc: '굵고 우렁차게 감정을 터뜨리는 남성',
      },
      {
        name: '허스키 거친 남성',
        eng: 'husky raspy male ballad vocals',
        desc: '탁하고 거칠게 감정을 전달하는 남성',
      },
      {
        name: '얇고 섬세한 남성 가성',
        eng: 'delicate male falsetto vocals',
        desc: '아련하고 얇게 올라가는 남성 가성',
      },
      {
        name: '굵고 깊은 남성 (베이스)',
        eng: 'deep rich bass male vocals',
        desc: '낮고 굵게 가슴을 울리는 남성 극저음',
      },
      {
        name: '남녀 듀엣',
        eng: 'emotional vocal duet',
        desc: '남녀 목소리가 교차하며 이야기하는 듀엣',
      },
      { name: '연주곡 (Inst.)', eng: 'instrumental', desc: '보컬 없는 피아노/오케스트라 연주' },
    ],
    vocalTextures: [
      { name: '애절한', eng: 'emotional vocals', desc: '눈물 흘릴 듯 감정을 터뜨리는 목소리' },
      { name: '호소력 짙은', eng: 'passionate vocals', desc: '진하고 힘있게 감정을 전달하는 보컬' },
      { name: '맑은 미성', eng: 'clear high pitch', desc: '투명하고 정갈하며 깨끗한 음색' },
      {
        name: '절제된',
        eng: 'restrained singing style',
        desc: '담담하게 슬픔을 눌러 담는 듯한 표현',
      },
      { name: '숨소리 섞인', eng: 'airy breathy vocals', desc: '공기가 반 섞인 서정적인 소리' },
      {
        name: '진성과 가성을 오가는',
        eng: 'dynamic falsetto transitions',
        desc: '기교적으로 음색을 변화시키는 보컬',
      },
      {
        name: '격정적인 벨팅',
        eng: 'raw belting vocals, naturally strained, no autotune',
        desc: '날 것의 벨팅, 자연스러운 긴장감으로 솟구치는 창법',
      },
      {
        name: '애틋한 읊조림',
        eng: 'whispered sincere delivery',
        desc: '속삭이듯 진심 어린 딕션 전달',
      },
      { name: '서정적인 팔세토', eng: 'tender falsetto', desc: '아련하고 따뜻한 느낌의 미성 가성' },
    ],
    tempos: [
      { name: '매우 느림 (60 BPM)', eng: '60 bpm', desc: '가사와 멜로디 하나하나 집중하는 템포' },
      { name: '일반 발라드 (72 BPM)', eng: '72 bpm', desc: '가장 표준적이고 안정적인 발라드 템포' },
      { name: '미디엄 템포 (85 BPM)', eng: '85 bpm', desc: '약간의 리듬감이 가미된 슬픈 템포' },
    ],
    rhythmBeats: [
      {
        name: '슬로우 템포 드럼',
        eng: 'slow ballad drum kit',
        desc: '기승전결에 맞추어 완만하게 빌드업하는 드럼',
      },
      {
        name: '브러쉬 림샷',
        eng: 'soft rimshot snare brushed',
        desc: '스네어 가장자리를 톡톡 치는 조용한 리듬',
      },
      {
        name: '무반주 (루바토)',
        eng: 'no drums rubato tempo',
        desc: '드럼 없이 건반과 스트링 박자로만 진행',
      },
      {
        name: '서서히 빌드업',
        eng: 'gradual rhythmic build-up crescendo',
        desc: '1절 무반주에서 후반부 웅장하게 터지는 드럼',
      },
      {
        name: '6/8 왈츠 발라드',
        eng: '6/8 waltz ballad feel',
        desc: '세 박자 왈츠 그루브의 클래식하고 서정적인 발라드 리듬',
      },
    ],
    instruments: [
      {
        name: '그랜드 피아노',
        eng: 'grand piano emotional arpeggios',
        desc: '발라드의 감성을 이끄는 아르페지오 피아노',
      },
      {
        name: '스트링 섹션',
        eng: 'rich lush string orchestra',
        desc: '기쁨과 슬픔을 극대화하는 현악 오케스트라',
      },
      {
        name: '어쿠스틱 기타',
        eng: 'fingerpicked acoustic guitar',
        desc: '손가락으로 하나하나 뜯는 서정적인 통기타',
      },
      { name: '첼로', eng: 'mournful cello solo weeping', desc: '낮고 슬프게 우는 첼로 솔로 소리' },
      {
        name: '오보에',
        eng: 'haunting oboe solo',
        desc: '애달프고 아련한 분위기를 극대화하는 목관악기',
      },
      {
        name: '하프',
        eng: 'sparkling harp glissando',
        desc: '글리산도로 공간을 반짝이게 하는 악기',
      },
      {
        name: '플루트',
        eng: 'delicate flute melody',
        desc: '가볍고 투명하게 감정을 얹어주는 플루트 선율',
      },
    ],
    moods: [
      { name: '슬픈', eng: 'sad tearful', desc: '이별의 아픔이 가득 묻어나는' },
      { name: '절절한', eng: 'heartbreaking aching', desc: '절규하듯 터져 나오는 아픔' },
      { name: '따스한', eng: 'warm nostalgic', desc: '지나간 아름다운 날들을 추억하는' },
      {
        name: '웅장한',
        eng: 'cinematic emotional epic',
        desc: '영화의 한 장면처럼 벅차오르는 감동',
      },
      { name: '외로운', eng: 'lonely and isolated', desc: '겨울 바람처럼 쓸쓸한 느낌' },
      { name: '시린 겨울', eng: 'cold winter melancholy', desc: '시리고 차가운 눈꽃 같은 느낌' },
      {
        name: '달콤쌉쌀한',
        eng: 'bittersweet longing tender',
        desc: '행복했던 추억과 슬픔이 동시에 느껴지는 아련함',
      },
      {
        name: '간절한 그리움',
        eng: 'yearning desperate longing',
        desc: '보고 싶어 가슴이 먹먹해지는 절절한 그리움',
      },
      {
        name: '눈물 속 희망',
        eng: 'hopeful through tears',
        desc: '눈물을 흘리면서도 내일을 바라보는 감정',
      },
    ],
    productionEra: [
      {
        name: '잔향 가득한 믹스',
        eng: 'reverb-drenched lush vocal mix',
        desc: '공간감이 넓고 아련하게 울려 퍼지는 음향',
      },
      {
        name: '어쿠스틱 스튜디오',
        eng: 'intimate close acoustic space',
        desc: '바로 눈앞에서 불러주는 듯한 가깝고 조용한 믹스',
      },
      {
        name: '웅장한 마스터',
        eng: 'stadium grand scale cinematic mastering',
        desc: '웅장한 스트링과 공간이 폭발하는 영화 사운드트랙 스타일',
      },
      {
        name: 'K-pop 발라드 프로덕션',
        eng: 'K-pop ballad clean polished production',
        desc: '보컬이 선명하게 터지는 현대 한국형 발라드 믹스',
      },
      {
        name: '재즈 발라드 녹음',
        eng: 'intimate jazz ballad studio recording',
        desc: '피아노와 보컬이 가깝게 들리는 아늑한 재즈 발라드 음향',
      },
    ],
  },
  pop: {
    name: '팝 (Pop)',
    engTag: 'pop',
    subgenres: [
      { name: '댄스 팝', eng: 'dance-pop', desc: '리드미컬하고 춤추기 좋은 주류 팝' },
      { name: '신스팝', eng: 'synthpop', desc: '80년대 레트로 신디사이저 감성의 팝' },
      { name: '인디 팝', eng: 'indie pop', desc: '독특하고 빈티지하며 어쿠스틱 감성이 깃든 팝' },
      { name: '틴 팝', eng: 'teen pop', desc: '밝고 활기차며 에너지 넘치는 캐치한 음악' },
      { name: '시티 팝', eng: 'city pop', desc: '세련된 도시적 느낌과 청량한 레트로 그루브' },
      { name: '팝 펑크', eng: 'pop punk', desc: '기타 사운드가 더해진 하이틴 펑키 스타일' },
      { name: '디스코 팝', eng: 'disco pop', desc: '화려한 현악기와 신나는 4/4 댄스 그루브' },
      { name: 'K-pop', eng: 'K-pop', desc: '강렬한 훅, 완벽한 편곡, 세련된 현대 한국 팝' },
      {
        name: '하이퍼팝',
        eng: 'hyperpop',
        desc: '디지털 왜곡과 과장된 비트가 결합된 극단적인 인터넷 팝',
      },
      {
        name: '베드룸 팝',
        eng: 'bedroom pop lo-fi indie',
        desc: '홈스튜디오에서 만든 드림팝 감성의 따뜻한 인디 팝',
      },
      { name: '일렉트로팝', eng: 'electropop', desc: '차갑고 세련된 신스 텍스처의 현대적 팝' },
    ],
    vocals: [
      {
        name: '밝고 청량한 여성 (얇은)',
        eng: 'bright airy soprano female pop vocals',
        desc: '탄산수처럼 청량하고 얇게 뻗는 여성',
      },
      {
        name: '파워풀 벨터 여성 (굵은)',
        eng: 'raw belting female pop vocals, naturally strained',
        desc: '오토튠 없이 자연스러운 긴장감으로 고음을 터뜨리는 여성',
      },
      {
        name: '소울풀한 여성 (R&B 팝, 굵은)',
        eng: 'rich soulful R&B pop female vocals',
        desc: '꺾기와 그루브가 풍부한 굵은 소울 여성',
      },
      {
        name: '얇고 여린 소울 여성',
        eng: 'light airy soulful pop female vocals',
        desc: '소울 감성에 공기가 섞인 얇고 여린 여성',
      },
      {
        name: '깔끔한 클린 팝 여성',
        eng: 'clean bright western pop female vocals',
        desc: '기교를 줄인 맑고 깔끔한 서구 팝 톤',
      },
      {
        name: '허스키 & 다크한 여성',
        eng: 'husky dark female pop vocals',
        desc: '낮고 매력적인 허스키 여성 팝 보컬',
      },
      {
        name: '속삭이는 위스퍼 팝 여성',
        eng: 'soft breathy whisper pop female vocals',
        desc: '빌리 아일리시풍의 얇고 나긋한 여성',
      },
      {
        name: '밝고 가벼운 남성 (테너)',
        eng: 'bright light tenor male pop vocals',
        desc: '귀에 쏙 들어오는 경쾌하고 얇은 남성',
      },
      {
        name: '소울풀한 남성 (굵은)',
        eng: 'rich soulful R&B pop male vocals',
        desc: '그루브와 성량이 풍부한 굵은 소울 남성',
      },
      {
        name: '매끄러운 남성 가성 (얇은)',
        eng: 'smooth airy male falsetto pop vocals',
        desc: '얇고 부드럽게 올라가는 남성 가성',
      },
      {
        name: '깊고 굵은 남성',
        eng: 'deep warm baritone male pop vocals',
        desc: '낮고 굵게 포근히 감싸는 남성',
      },
      {
        name: '풋풋한 청소년 보컬',
        eng: 'youthful bright teen pop vocals',
        desc: '앳되고 발랄한 하이틴 팝 음색',
      },
      {
        name: '코러스 떼창',
        eng: 'harmonized background vocals',
        desc: '여러 목소리가 겹겹이 쌓이는 코러스 화음',
      },
    ],
    vocalTextures: [
      { name: '청량한', eng: 'bright clear vocals', desc: '귀를 사로잡는 선명하고 맑은 보컬' },
      {
        name: '오토튠 트렌디',
        eng: 'light autotune vocal',
        desc: '트렌디한 피치 보정을 얹은 음색',
      },
      { name: '중독적인 훅', eng: 'catchy vocal hooks', desc: '반복적인 캐치한 멜로디 훅' },
      {
        name: '위스퍼 팝 보컬',
        eng: 'breathy pop vocal style',
        desc: '빌리 아일리시 스타일의 가깝고 나긋한 음색',
      },
      {
        name: '하모니 가득한',
        eng: 'lush vocal harmonies',
        desc: '백코러스가 겹겹이 쌓여 조화를 이루는 소리',
      },
      {
        name: '리드미컬 딕션',
        eng: 'rhythmic vocal delivery',
        desc: '바운스를 살리는 감각적 창법',
      },
      {
        name: '벨팅 고음',
        eng: 'airy head voice pop vocals',
        desc: '공기 섯인 두성으로 올라가는 팝 창법',
      },
      {
        name: '트렌디 스타일',
        eng: 'trendy modern pop vocals',
        desc: '트렌디한 질감의 현대적 가창',
      },
    ],
    tempos: [
      { name: '미드 템포 (98 BPM)', eng: '98 bpm', desc: '적당히 가볍게 흔들 수 있는 템포' },
      { name: '경쾌한 댄스 (116 BPM)', eng: '116 bpm', desc: '신나고 대중적인 클럽/라디오 템포' },
      { name: '빠른 팝 (126 BPM)', eng: '126 bpm', desc: '달리거나 춤출 때 제격인 신나는 속도' },
    ],
    rhythmBeats: [
      {
        name: '일렉트로 비트',
        eng: 'punchy drum machine beat',
        desc: '쿵짝쿵짝 캐치한 비트의 주역',
      },
      {
        name: '포온더플로어 (4/4)',
        eng: 'four-on-the-floor beat',
        desc: '1박마다 드럼이 쿵쿵 들어오는 전형적 댄스 리듬',
      },
      {
        name: '싱코페이티드 그루브',
        eng: 'syncopated pop beat',
        desc: '어깨를 들썩이게 만드는 엇박 팝 비트',
      },
      {
        name: '트랩 팝 리듬',
        eng: 'trap-pop hi-hat beat',
        desc: '빠른 하이햇이 섞인 힙합 스타일 팝 리듬',
      },
      {
        name: '하프타임 팝',
        eng: 'half-time pop groove',
        desc: '박자를 반으로 늘려 묵직하고 여유로운 그루브',
      },
    ],
    instruments: [
      {
        name: '슈퍼쏘우 신스 리드',
        eng: 'icy supersaw synth lead',
        desc: '차갑고 웅장하게 쌓이는 팝 리드 신디사이저',
      },
      {
        name: '따뜻한 패드 신스',
        eng: 'warm Juno-style pad synth',
        desc: '공간을 부드럽게 채우는 빈티지 패드 신디사이저',
      },
      {
        name: '펑키 기타',
        eng: 'funky electric guitar chops',
        desc: '톡톡 튀는 컷팅 기타 스트로크',
      },
      {
        name: '808 킥 베이스',
        eng: 'punchy 808 kick bass',
        desc: '팝의 허리를 잡아주는 묵직한 808 킥',
      },
      { name: '핸드클랩', eng: 'handclaps snappy', desc: '신나는 박수를 유도하는 리듬 소스' },
      { name: '일렉트로 드럼', eng: 'electronic drum machine', desc: '드럼머신 기반 타악' },
      { name: '브라스 섹션', eng: 'bright punchy brass hits', desc: '밝고 활기찬 금관악기 연주' },
    ],
    moods: [
      { name: '활기찬', eng: 'energetic feel-good', desc: '에너지가 솟구치고 기분 좋은' },
      { name: '청량한', eng: 'bright summer vibe fresh', desc: '푸른 바다와 탄산수 같은 시원함' },
      {
        name: '달콤한',
        eng: 'sweet and cheerful upbeat',
        desc: '듣는 순간 미소가 번지는 사랑스러움',
      },
      { name: '세련된', eng: 'chic and modern polished', desc: '트렌디한 편집숍에 어울리는 감각' },
      {
        name: '레트로',
        eng: '80s nostalgic retro',
        desc: '오래된 라디오에서 흘러나오는 아날로그 감성',
      },
      {
        name: '청춘 성장',
        eng: 'coming-of-age youthful anthem',
        desc: '성장통과 설렘이 공존하는 하이틴 에너지',
      },
      {
        name: '네온 도시의 밤',
        eng: 'neon city night vibes',
        desc: '야경이 빛나는 도시에서의 설레는 밤',
      },
      {
        name: '해방감',
        eng: 'euphoric carefree freedom',
        desc: '모든 걸 놓아버리고 춤을 추고 싶은 해방감',
      },
    ],
    productionEra: [
      {
        name: '라디오용 선명한 믹스',
        eng: 'crisp radio-ready mix polished',
        desc: '유튜브나 음원 사이트 탑백 스타일의 귀에 꽂히는 믹싱',
      },
      {
        name: '80년대 복고풍',
        eng: '80s retro analog production',
        desc: '디스코 신스 질감이 느껴지는 아날로그 믹스',
      },
      {
        name: '공간감 넓은 신스 믹스',
        eng: 'spacious wide stereo synth production',
        desc: '입체감이 뛰어나고 사운드가 좌우로 넓게 퍼지는 믹스',
      },
      {
        name: 'K-pop 프로덕션',
        eng: 'K-pop clean polished production',
        desc: '보컬이 선명하게 터지는 현대 한국 팝 스타일 믹스',
      },
      {
        name: '하이퍼팝 믹스',
        eng: 'hyperpop distorted maximalist mix',
        desc: '소리가 폭발할 듯 과포화된 디지털 팝 프로덕션',
      },
      {
        name: '베드룸 테이프 로파이',
        eng: 'lo-fi bedroom cassette tape recording',
        desc: '카세트 테이프 질감의 따뜻하고 아늑한 홈레코딩',
      },
    ],
  },
  rock: {
    name: '락/메탈 (Rock/Metal)',
    engTag: 'rock',
    subgenres: [
      {
        name: '얼터너티브 락',
        eng: 'alternative rock',
        desc: '90년대 감성의 개성 있고 거친 밴드 사운드',
      },
      { name: '하드 락', eng: 'hard rock', desc: '강렬하고 묵직한 정통 밴드 록' },
      { name: '펑크 락', eng: 'punk rock', desc: '반항적이고 빠르며 스트레이트한 에너지' },
      { name: '헤비 메탈', eng: 'heavy metal', desc: '화려한 일렉기타 솔로와 초고속 드럼 비트' },
      { name: '모던 록', eng: 'modern rock', desc: '세련되고 서정적인 멜로디 위주의 인디 록' },
      { name: '글램 록', eng: 'glam rock', desc: '70년대 연극적이고 캐치한 리프 중심의 록' },
      {
        name: '포스트 록',
        eng: 'post-rock',
        desc: '가사 없이 기타 텍스처로 웅장하게 빌드업하는 록',
      },
      {
        name: '슈게이징',
        eng: 'shoegaze',
        desc: '기타 이펙트가 벽처럼 쌓여 몽환적인 노이즈의 바다를 만드는 록',
      },
      { name: '그런지', eng: 'grunge', desc: '90년대 시애틀의 더럽고 날것의 감성을 가진 거친 록' },
      {
        name: '이모 락',
        eng: 'emo rock',
        desc: '감성적인 가사와 멜로딕한 기타가 결합된 감정 과잉의 록',
      },
      {
        name: '매스 락',
        eng: 'math rock',
        desc: '변박자와 복잡한 기타 인터플레이가 특징인 지적인 실험 록',
      },
    ],
    vocals: [
      {
        name: '밝고 강렬한 여성 록 (소프라노)',
        eng: 'bright powerful soprano female rock vocals',
        desc: '높고 힘차게 폭발하는 여성 록 고음',
      },
      {
        name: '굵고 파워풀한 여성 록',
        eng: 'raw gritty belting female rock vocals',
        desc: '날 것의 그리티한 파워로 내지르는 여성 록',
      },
      {
        name: '허스키 거친 여성 록',
        eng: 'husky gritty female rock vocals',
        desc: '탁하고 강렬하게 긁어내는 여성 록',
      },
      {
        name: '얇고 서정적인 여성 록',
        eng: 'light airy melodic female rock vocals',
        desc: '과하지 않고 얇게 흐르는 모던 록 여성',
      },
      {
        name: '시원하게 뻗는 남성 테너 록',
        eng: 'bright raw tenor male rock vocals, live performance feel',
        desc: '라이브 현장감이 살아있는 자연스러운 남성 록 고음',
      },
      {
        name: '굵고 우렁찬 남성 록',
        eng: 'thick powerful baritone male rock vocals',
        desc: '굵고 묵직하게 공간을 채우는 남성 록',
      },
      {
        name: '까슬한 라스피 남성 록',
        eng: 'raspy gritty male rock vocals',
        desc: '쉰 소리가 섞인 까슬까슬한 남성 록',
      },
      {
        name: '얇고 미성인 남성 록',
        eng: 'light clean tenor male rock vocals',
        desc: '맑고 얇게 부르는 인디/모던 록 남성',
      },
      {
        name: '절규하는 스크리머',
        eng: 'aggressive screaming rock vocals',
        desc: '절규하듯 내지르는 격정적 스크리밍',
      },
      {
        name: '사이키델릭 몽환 보컬',
        eng: 'dreamy psychedelic rock vocals',
        desc: '에코가 깊고 환각적인 몽환 록 가창',
      },
      {
        name: '떼창 군중 보컬',
        eng: 'anthemic gang shout vocals',
        desc: '공연장을 채우는 웅장한 떼창 코러스',
      },
      { name: '연주곡 (Inst.)', eng: 'instrumental', desc: '보컬 없는 밴드 연주' },
    ],
    vocalTextures: [
      { name: '거친 락 보컬', eng: 'gritty rock vocals', desc: '스크래치가 섞인 와일드한 음색' },
      {
        name: '파워풀 고음 보컬',
        eng: 'raw gritty soaring vocals, natural strain',
        desc: '날 것의 자연스러운 긴장감이 담긴 고음 샤우팅',
      },
      {
        name: '스크리밍/그롤링',
        eng: 'screaming and growling',
        desc: '메탈 특유의 극도로 격정적인 소리',
      },
      { name: '서정적인 록 가창', eng: 'melodic indie vocals', desc: '과하지 않은 차분한 음색' },
      { name: '울부짖는 듯한', eng: 'howling vocal style', desc: '절규하듯 깊은 소리' },
      {
        name: '라즈 피치',
        eng: 'raspy raw rock vocals, naturally strained',
        desc: '자연스러운 긴장감의 까슬한 고음 락 보컬',
      },
      { name: '사이키델릭', eng: 'psychedelic vocal style', desc: '에코가 깊고 환각적인 록 가창' },
      {
        name: '스타디움 벨팅',
        eng: 'raw stadium rock vocals, live performance feel',
        desc: '라이브 현장감이 살아있는 아레나 록 창법',
      },
    ],
    tempos: [
      { name: '슬로우 락 (78 BPM)', eng: '78 bpm', desc: '묵직하고 웅장하게 깔리는 템포' },
      {
        name: '신나는 미디엄 (115 BPM)',
        eng: '115 bpm',
        desc: '뛰어놀기 좋은 신나는 헤드뱅잉 템포',
      },
      { name: '초고속 질주 (145 BPM)', eng: '145 bpm', desc: '심장을 터뜨릴 듯 스피디한 질주감' },
    ],
    rhythmBeats: [
      {
        name: '무거운 드럼 비트',
        eng: 'heavy driving rock drum beat',
        desc: '스케일이 크고 묵직한 베이직 록 드럼',
      },
      {
        name: '고속 더블 베이스',
        eng: 'double bass drum blast beats',
        desc: '메탈 특유의 발드럼 다다다 속사포 연주',
      },
      {
        name: '펑크 스트레이트',
        eng: 'punk rock straight beat fast',
        desc: '빠르고 직선적인 에너지 넘치는 펑크 비트',
      },
      {
        name: '헤비 하프타임',
        eng: 'heavy half-time groove',
        desc: '박자를 반으로 늘려 더욱 묵직하게 느껴지는 메탈/하드록 그루브',
      },
      {
        name: '셔플 락 비트',
        eng: 'shuffle rock groove',
        desc: '밀고 당기는 느낌의 블루지한 록 셔플',
      },
    ],
    instruments: [
      {
        name: '팜뮤트 파워코드',
        eng: 'crunchy palm-muted power chords',
        desc: '손바닥으로 막아 쿵쿵 짧게 터지는 록의 핵심 사운드',
      },
      {
        name: '클린 아르페지오 기타',
        eng: 'clean arpeggiated electric guitar',
        desc: '이펙트 없이 맑게 퉁기는 서정적인 록 기타',
      },
      {
        name: '노이즈 월 기타',
        eng: 'feedback-soaked wall of guitar',
        desc: '이펙트가 겹겹이 쌓여 안개처럼 퍼지는 슈게이징 기타 벽',
      },
      {
        name: '드럼 키트',
        eng: 'thunderous live drum kit',
        desc: '심장 박동을 자극하는 폭발적인 드럼 연주',
      },
      {
        name: '드라이빙 베이스',
        eng: 'driving distorted bass guitar',
        desc: '리듬을 무겁고 단단하게 받치는 베이스',
      },
      {
        name: '기타 솔로',
        eng: 'shredding lead guitar solo',
        desc: '하이라이트에서 번개처럼 폭발하는 솔로 연주',
      },
    ],
    moods: [
      { name: '강렬한', eng: 'intense and crushing heavy', desc: '엄청난 출력의 사운드로 가득한' },
      { name: '반항적인', eng: 'rebellious defiant energy', desc: '세상을 향해 소리치듯 시원한' },
      {
        name: '에너제틱',
        eng: 'high-energy stadium anthemic',
        desc: '공연장을 떼창으로 채울 것 같은 웅장함',
      },
      { name: '어두운', eng: 'dark brooding heavy', desc: '음침하면서도 차가운 질감의 사운드' },
      {
        name: '분노 가득한',
        eng: 'angry aggressive raw',
        desc: '스트레스를 완전히 날려줄 분노 가득한 비트',
      },
      {
        name: '애절한 서정',
        eng: 'melancholic yearning emotional',
        desc: '거칠지만 서정적인 감성의 얇은 경계',
      },
      {
        name: '몽환적 압도감',
        eng: 'dreamy overwhelming wall of sound',
        desc: '사운드의 벽에 온몸이 잠기는 슈게이징 카타르시스',
      },
      {
        name: '반항과 청춘',
        eng: 'youthful rebellion coming-of-age',
        desc: '학창 시절 지하 공연장에서 터지는 청춘 에너지',
      },
    ],
    productionEra: [
      {
        name: '스타디움 라이브',
        eng: 'stadium live recording arena sound',
        desc: '수만 명 관객의 함성과 거대한 울림이 느껴지는 홀 음향',
      },
      {
        name: '차갑고 날카로운 메탈 믹스',
        eng: 'cold sharp modern metal mix',
        desc: '꾸미지 않은 거칠고 날카로운 메탈 믹스',
      },
      {
        name: '따뜻한 70년대 아날로그',
        eng: 'vintage 70s warm tube amp rock',
        desc: '진공관 앰프의 따뜻함이 살아있는 복고 마스터',
      },
      {
        name: '90년대 그런지 로파이',
        eng: '90s grunge lo-fi raw production',
        desc: '더럽고 날것의 시애틀 그런지 스튜디오 질감',
      },
      {
        name: '슈게이징 노이즈 월',
        eng: 'shoegaze wall-of-sound reverb mix',
        desc: '기타가 안개처럼 겹겹이 쌓인 몽환적 믹스',
      },
      {
        name: '현대 시네마틱 록',
        eng: 'modern cinematic rock production',
        desc: '드럼이 웅장하게 울리는 선명하고 강력한 현대 록 믹스',
      },
    ],
  },
  rnb: {
    name: 'R&B/소울 (R&B/Soul)',
    engTag: 'rnb',
    subgenres: [
      { name: '컨템포러리 R&B', eng: 'contemporary rnb', desc: '현대적이고 감각적인 세련된 R&B' },
      {
        name: '네오 소울',
        eng: 'neo-soul',
        desc: '재즈와 소울이 섞여 극도로 그루비하고 아날로그한 음악',
      },
      { name: '90년대 R&B', eng: '90s rnb style', desc: '올드스쿨 감성의 감미롭고 낭만적인 R&B' },
      {
        name: 'PBR&B',
        eng: 'alternative rnb',
        desc: '몽환적이고 일렉트로닉 비트가 섞인 트렌디 장르',
      },
      { name: '가스펠 소울', eng: 'gospel soul', desc: '화려한 콰이어 코러스가 터지는 고전 소울' },
      {
        name: '콰이엇 스톰',
        eng: 'quiet storm R&B slow jam',
        desc: '부드럽고 성숙한 성인 취향의 슬로우 R&B',
      },
      {
        name: '펑크 소울',
        eng: 'funk soul',
        desc: '끈적한 그루브와 브라스가 폭발하는 왁왁 리듬의 소울',
      },
      {
        name: '뉴잭스윙',
        eng: 'new jack swing',
        desc: '90년대 초 힙합 비트와 소울이 결합된 댄서블 R&B',
      },
    ],
    vocals: [
      {
        name: '풍성한 소울 여성 (굵은)',
        eng: 'rich powerful soulful female R&B vocals',
        desc: '성량이 크고 굵게 휘감는 정통 소울 여성',
      },
      {
        name: '얇고 여린 소울 여성',
        eng: 'light airy soulful female R&B vocals',
        desc: '소울 감성에 공기가 섞인 얇고 여린 여성',
      },
      {
        name: '가스펠 콰이어 여성',
        eng: 'powerful gospel-trained female vocals',
        desc: '교회 콰이어풍의 굵고 폭발적인 여성',
      },
      {
        name: '몽환적인 여성 가성',
        eng: 'breathy airy soprano female R&B vocals',
        desc: '공기가 섞인 높고 몽환적인 여성 가성',
      },
      {
        name: '깊고 굵은 여성 (콘트랄토)',
        eng: 'deep rich contralto female R&B vocals',
        desc: '낮고 굵게 깔리는 여성 저음',
      },
      {
        name: '매끄러운 남성 테너',
        eng: 'smooth velvety tenor male R&B vocals',
        desc: '귀를 녹이는 매끄럽고 따뜻한 남성',
      },
      {
        name: '소울풀한 굵은 남성',
        eng: 'rich soulful gospel male R&B vocals',
        desc: '그루브와 성량이 풍부한 굵은 소울 남성',
      },
      {
        name: '달콤한 남성 가성 (얇은)',
        eng: 'sweet light male falsetto R&B vocals',
        desc: '얇고 달콤하게 올라가는 남성 가성',
      },
      {
        name: '허스키 섹시 남성',
        eng: 'husky dark baritone male R&B vocals',
        desc: '섹시하고 낮게 깔리는 남성 R&B 음색',
      },
      {
        name: '깊은 베이스 남성',
        eng: 'deep smooth bass male R&B vocals',
        desc: '낮고 굵게 부드러운 남성 극저음',
      },
      {
        name: '트렌디 오토튠 보컬',
        eng: 'trendy autotuned R&B vocals',
        desc: '오토튠을 얹은 현대적 트렌디 보컬',
      },
      {
        name: '하모니 듀엣',
        eng: 'R&B harmonized duet',
        desc: '남녀 목소리가 부드럽게 어우러지는 화음',
      },
    ],
    vocalTextures: [
      {
        name: '소울풀한',
        eng: 'soulful R&B vocals',
        desc: '풍성하고 성량이 뛰어난 정통 소울 창법',
      },
      {
        name: '부드러운 벨벳',
        eng: 'smooth velvety vocals',
        desc: '귀를 살살 녹이는 간지러운 목소리',
      },
      {
        name: '화려한 기교 (Riffs)',
        eng: 'runs and riffs vocal technique',
        desc: '현란하게 음을 꺾는 꺾기 기교 중심',
      },
      {
        name: '몽환적 가성',
        eng: 'airy falsetto vocals',
        desc: '몽환적인 매력을 주는 부드러운 가성',
      },
      { name: '감각적인 속삭임', eng: 'sensual whispers', desc: '섹시하고 차분한 창법' },
      {
        name: '가성 애드리브',
        eng: 'sweet falsetto ad-libs',
        desc: '곡 중간을 채우는 달콤한 애드리브',
      },
      {
        name: '네오소울 그루브',
        eng: 'neosoul lazy flow',
        desc: '박자를 쪼개 부르는 감각적인 알앤비 플로우',
      },
      { name: '풍성한 화음', eng: 'layered vocal stacks', desc: '백코러스가 겹겹이 들어간 믹스' },
    ],
    tempos: [
      { name: '슬로우 그루브 (75 BPM)', eng: '75 bpm', desc: '몸을 느릿하게 움직이게 하는 그루브' },
      {
        name: '미디엄 알앤비 (92 BPM)',
        eng: '92 bpm',
        desc: '적절히 고개를 끄덕이게 만드는 트렌디 비트',
      },
      {
        name: '업템포 뉴잭스윙 (110 BPM)',
        eng: '110 bpm',
        desc: '신나고 리드미컬한 90년대 복고풍 댄스',
      },
    ],
    rhythmBeats: [
      {
        name: '808 로우 비트',
        eng: 'sub-heavy 808 drum beat',
        desc: '묵직한 808 킥 비트에 핑거스냅이 조합된 그루브',
      },
      {
        name: '레이드백 스윙 비트',
        eng: 'laidback swinging neo-soul beat',
        desc: '박자보다 아주 살짝 밀리게 기분 좋게 타는 스윙',
      },
      {
        name: '트렌디 트랩 알앤비',
        eng: 'trap rnb hybrid rhythm',
        desc: '트랩 스타일 하이햇이 들어간 트렌디 리듬',
      },
    ],
    instruments: [
      {
        name: '로즈 피아노',
        eng: 'warm Rhodes electric piano',
        desc: 'R&B 특유의 몽글몽글하고 따뜻한 일렉트릭 피아노',
      },
      {
        name: '808 드럼',
        eng: '808 drum machine beat',
        desc: '심장을 울리는 둔탁하고 낮은 808 킥 비트',
      },
      {
        name: '신스 패드',
        eng: 'dreamy lush synth pads',
        desc: '공간 전체를 안개처럼 채워주는 사운드',
      },
      {
        name: '그루비 베이스라인',
        eng: 'smooth groovy slap bassline',
        desc: '물결치듯 매끄러운 베이스라인 연주',
      },
      {
        name: '핑거스냅',
        eng: 'finger snaps tight',
        desc: '손가락 튕기는 소리로 비트를 더해주는 소스',
      },
      { name: '클라비넷', eng: 'clavinet funk hits', desc: '펑키하고 찰랑거리는 전자 건반 연주' },
      {
        name: '왁왁 기타',
        eng: 'wah-wah funk guitar',
        desc: '페달을 밟아 왁왁 소리를 내는 끈적한 펑키 기타',
      },
      {
        name: '브라스 혼 섹션',
        eng: 'punchy brass horn stabs',
        desc: '짧게 터지는 트럼펫+색소폰 브라스 스탭',
      },
    ],
    moods: [
      {
        name: '끈적한',
        eng: 'sensual and smooth sultry',
        desc: '달콤하고 어른스러운 로맨틱한 무드',
      },
      {
        name: '몽환적인',
        eng: 'dreamy hazy atmospheric',
        desc: '밤하늘을 날아다니는 듯 아늑하고 보라색 감성',
      },
      {
        name: '그루비한',
        eng: 'groovy and chill laid-back',
        desc: '리듬을 타며 시원하게 듣는 트렌디한 느낌',
      },
      {
        name: '낭만적인',
        eng: 'romantic intimate candlelight',
        desc: '연인과 촛불을 켜두고 나누는 대화 같은 무드',
      },
      {
        name: '자신감 넘치는',
        eng: 'confident empowered bold',
        desc: '내가 제일이라는 당당하고 매력적인 무드',
      },
      {
        name: '달콤한 그리움',
        eng: 'nostalgic sweet longing',
        desc: '옛 연인의 향기가 떠오르는 달콤하고 씁쓸한 기억',
      },
      {
        name: '새벽 감성',
        eng: 'late night introspective solitude',
        desc: '새벽 3시 창가에서 혼자 듣는 사색적인 무드',
      },
    ],
    productionEra: [
      {
        name: '90년대 레트로',
        eng: '90s vintage tape mastering',
        desc: '따뜻한 테이프 새츄레이션이 섞인 복고 음향',
      },
      {
        name: '몽환적인 밤 풍경',
        eng: 'reverb-soaked bedroom production',
        desc: '에코가 많고 공간이 아스라하게 깔린 음향',
      },
      {
        name: '현대적인 초저음 믹스',
        eng: 'deep bass modern studio master',
        desc: '이어폰으로 들을 때 베이스가 가슴을 울리는 현대적 믹스',
      },
      {
        name: '모타운 빈티지',
        eng: 'Motown vintage analog warmth',
        desc: '60-70년대 디트로이트의 따뜻하고 웅장한 아날로그 사운드',
      },
      {
        name: '네오소울 아날로그',
        eng: 'neo-soul warm analog band recording',
        desc: '아날로그 테이프의 포근한 질감이 살아있는 밴드 사운드',
      },
    ],
  },
  hiphop: {
    name: '힙합 (Hip-Hop)',
    engTag: 'hiphop',
    subgenres: [
      { name: '트랩', eng: 'trap music', desc: '빠른 하이햇과 묵직한 808 베이스 중심의 현대 힙합' },
      { name: '붐뱁', eng: 'boom bap', desc: '90년대 정통 아날로그 드럼 비트 중심' },
      {
        name: '로파이 힙합',
        eng: 'lofi hip hop',
        desc: '재즈 샘플링과 먼지 낀 질감의 공부/휴식용 비트',
      },
      {
        name: '재즈 랩',
        eng: 'jazz rap',
        desc: '우아한 재즈 피아노와 베이스라인에 랩을 얹은 스타일',
      },
      {
        name: '레이지 / 멜로딕 랩',
        eng: 'rage trap melodic',
        desc: '클럽을 터뜨릴 듯한 미래적인 신디사이저 랩',
      },
      {
        name: '지펑크',
        eng: 'west coast g-funk',
        desc: 'LA 감성의 째지는 신스 리드와 묵직한 베이스 라인',
      },
      {
        name: 'UK 드릴',
        eng: 'UK drill',
        desc: '어둡고 차가운 런던식 미끄러지는 하이햇 드릴 비트',
      },
      {
        name: '멤피스 펑크',
        eng: 'Memphis phonk dark',
        desc: '샘플링과 808이 결합된 다크하고 묵직한 멤피스 사운드',
      },
      {
        name: '클라우드 랩',
        eng: 'cloud rap hazy',
        desc: '리버브와 딜레이로 안개처럼 흐릿하고 몽환적인 드림 랩',
      },
      {
        name: '컨셔스 랩',
        eng: 'conscious rap',
        desc: '메시지와 시적인 가사 중심의 성숙하고 깊이 있는 힙합',
      },
    ],
    vocals: [
      {
        name: '딥하고 굵은 남성 랩',
        eng: 'deep thick baritone male rap',
        desc: '동굴처럼 낮고 묵직하게 울리는 남성 랩',
      },
      {
        name: '밝고 에너제틱 남성 랩',
        eng: 'bright energetic tenor male rap',
        desc: '또렷하고 경쾌하게 튀어 오르는 남성 랩',
      },
      {
        name: '허스키 거친 남성 랩',
        eng: 'husky raspy gritty male rap',
        desc: '탁하고 터프하게 뱉는 남성 랩',
      },
      {
        name: '얇고 날렵한 남성 랩',
        eng: 'light nimble high-pitched male rap',
        desc: '얇고 빠르게 쏘아붙이는 남성 랩',
      },
      {
        name: '소울풀 멜로딕 남성 랩',
        eng: 'soulful melodic male rap',
        desc: '소울 감성이 묻어나는 멜로딕한 남성 랩',
      },
      {
        name: '날카로운 여성 랩',
        eng: 'sharp assertive female rap',
        desc: '또렷하고 카리스마 있는 여성 랩',
      },
      {
        name: '굵고 파워풀 여성 랩',
        eng: 'bold powerful female rap',
        desc: '굵고 당당하게 밀어붙이는 여성 랩',
      },
      {
        name: '얇고 스위트 여성 싱잉랩',
        eng: 'light sweet female singing rap',
        desc: '얇고 달콤하게 멜로디를 타는 여성 싱잉랩',
      },
      {
        name: '트랩 오토튠 보컬',
        eng: 'autotuned trap vocals',
        desc: '오토튠을 가미한 힙한 트랩 보이스',
      },
      {
        name: '몽환적 멈블 클라우드 랩',
        eng: 'hazy mumble cloud rap vocals',
        desc: '안개처럼 흐릿하게 흐르는 클라우드 랩',
      },
      {
        name: '떼창 후렴 보컬',
        eng: 'anthemic chant hook vocals',
        desc: '다 같이 외치는 중독적인 후렴 훅',
      },
    ],
    vocalTextures: [
      {
        name: '싱잉 랩',
        eng: 'melodic singing rap',
        desc: '멜로디와 랩을 절묘하게 오가는 중독성 보컬',
      },
      {
        name: '타이트한 속사포',
        eng: 'fast aggressive rapping flow',
        desc: '숨 쉴 틈 없이 쏟아내는 기교 중심 랩',
      },
      {
        name: '레이드백 래핑',
        eng: 'laid-back relaxed rap',
        desc: '박자 뒤에서 느긋하게 말하듯 뱉는 랩',
      },
      {
        name: '딥 보이스',
        eng: 'deep vocal rap style',
        desc: '동굴처럼 낮고 단단하게 울려 퍼지는 중저음 랩',
      },
      {
        name: '허스키 랩',
        eng: 'husky raspy rap voice',
        desc: '쉰 소리가 약간 가미된 터프한 가창',
      },
      {
        name: '싱코페이션 플로우',
        eng: 'syncopated off-beat flow',
        desc: '엇박자를 정교하게 타는 랩',
      },
      {
        name: '트랩 오토튠',
        eng: 'autotuned trap vocal style',
        desc: '오토튠을 가미한 힙한 트랩 보이스',
      },
      { name: '붐뱁 래핑', eng: 'gritty boombap rap', desc: '묵직한 드럼에 뱉는 붐뱁 스타일 랩' },
    ],
    tempos: [
      {
        name: '느린 붐뱁 (88 BPM)',
        eng: '88 bpm',
        desc: '머리를 까딱이며 그루브 타기 최고인 비트',
      },
      {
        name: '트랩 템포 (140 BPM)',
        eng: '140 bpm',
        desc: '하프 타임 드럼과 빠른 하이햇이 어우러지는 속도',
      },
      {
        name: '스피디 힙합 (105 BPM)',
        eng: '105 bpm',
        desc: '신나고 타이트하게 라임을 뱉는 경쾌한 비트',
      },
    ],
    rhythmBeats: [
      {
        name: '붐뱁 브레이크 비트',
        eng: 'classic boom-bap breakbeat',
        desc: '둔탁한 드럼 스네어 쿵 빡 리듬',
      },
      {
        name: '빠른 트랩 하이햇',
        eng: 'rapid rolling trap hi-hats',
        desc: '하이햇을 잘게 쪼개는 트랩 비트',
      },
      {
        name: '오프비트 그루브',
        eng: 'swingy offbeat hip-hop groove',
        desc: '살짝 엇나가는 변칙 그루브',
      },
      {
        name: '드릴 슬라이딩 하이햇',
        eng: 'sliding drill hi-hat pattern',
        desc: '미끄러지듯 움직이는 UK 드릴 특유의 하이햇 패턴',
      },
    ],
    instruments: [
      {
        name: '808 서브 베이스',
        eng: 'sub-heavy 808 bass drop',
        desc: '이어폰과 스피커를 찢을 듯한 초저음 킥',
      },
      {
        name: '재즈 피아노 루프',
        eng: 'jazz piano sample loop',
        desc: '재즈 LP판에서 따온 듯한 고급스러운 멜로디 루프',
      },
      {
        name: '소울 샘플 플립',
        eng: 'soul sample flip loop',
        desc: '올드스쿨 R&B 레코드를 재해석한 감성적인 멜로디 루프',
      },
      {
        name: 'LP 노이즈',
        eng: 'vinyl crackle lofi noise',
        desc: '지직거리는 따스한 아날로그 LP 소리',
      },
      {
        name: '오케스트라 히트',
        eng: 'orchestral string hit stabs',
        desc: '펑 펑 터지는 현악 오케스트라 타격 소스',
      },
      {
        name: '지펑크 휘슬 신스',
        eng: 'high-pitched g-funk synth lead',
        desc: '미 서부 힙합 특유의 째지듯 높게 우는 신디사이저',
      },
      {
        name: '브라스 혼 스탭',
        eng: 'brass horn stab hits',
        desc: '힙합 비트에 짧게 터지는 금관악기 히트',
      },
    ],
    moods: [
      {
        name: '스웨그',
        eng: 'confident swagger bold',
        desc: '내가 최고라는 힙한 에너지를 채워주는',
      },
      {
        name: '어둡고 다크한',
        eng: 'dark gloomy menacing',
        desc: '콘크리트 회색빛 도시의 뒷골목 같은 차가움',
      },
      {
        name: '칠(Chill)한',
        eng: 'chill relaxing laid-back',
        desc: '편안한 소파에 누워 멍때리기 좋은 분위기',
      },
      {
        name: '신명나는 / 파티',
        eng: 'hype energetic party anthem',
        desc: '축제나 클럽 분위기를 고조시키는 열광적인 무드',
      },
      {
        name: '몽환적인 드림',
        eng: 'hazy dreamy surreal',
        desc: '안개 속을 걷는 듯 흐릿하고 몽환적인 클라우드 랩 감성',
      },
      {
        name: '분노와 냉혹함',
        eng: 'cold aggressive drill energy',
        desc: '런던 거리의 차갑고 냉혹한 드릴 에너지',
      },
    ],
    productionEra: [
      {
        name: '먼지 낀 로파이 믹스',
        eng: 'dusty lofi vinyl texture',
        desc: '먼지가 낀 듯 빈티지하게 깎아낸 로파이 믹싱',
      },
      {
        name: '클럽 하이파이',
        eng: 'booming club audio master',
        desc: '킥과 베이스의 출력이 극도로 높게 뽑힌 현대 클럽 마스터',
      },
      {
        name: '붐뱁 바이닐 질감',
        eng: 'warm boom bap vinyl mix',
        desc: 'LP 바이닐의 따뜻한 먼지 질감이 살아있는 클래식 힙합 믹스',
      },
      {
        name: '펑크 다크 에스테틱',
        eng: 'dark phonk tape saturation aesthetic',
        desc: '카세트 테이프 왜곡에 808이 짓누르는 멤피스 사운드',
      },
      {
        name: '드릴 냉혹한 믹스',
        eng: 'cold dark drill digital mix',
        desc: '차갑고 냉혹한 드릴 특유의 디지털 음향',
      },
      {
        name: '클라우드랩 몽환 믹스',
        eng: 'hazy cloud rap reverb production',
        desc: '리버브와 딜레이로 안개처럼 흐릿한 드림 래핑',
      },
    ],
  },
  electronic: {
    name: '일렉트로닉 (EDM)',
    engTag: 'electronic',
    subgenres: [
      {
        name: '퓨처 베이스',
        eng: 'future bass',
        desc: '웅장한 신스 화음과 감각적인 멜로디가 터지는 EDM',
      },
      {
        name: '하우스 / 딥하우스',
        eng: 'deep house',
        desc: '포 온 더 플로어(4/4 박자) 비트의 세련된 춤곡',
      },
      {
        name: '신스웨이브',
        eng: 'synthwave cyberpunk',
        desc: '80년대 복고 미래지향 SF 영화 감성의 사운드',
      },
      {
        name: '테크노',
        eng: 'techno electro',
        desc: '단조롭고 중독적이며 심장이 뛰는 미니멀한 비트',
      },
      {
        name: '엠비언트',
        eng: 'ambient chillout',
        desc: '우주를 유영하듯 평화롭고 조용한 전자 공간음악',
      },
      {
        name: '드럼앤베이스 (DnB)',
        eng: 'drum and bass',
        desc: '극도로 빠른 정글 브레이크 비트와 저음 베이스 조합',
      },
      {
        name: '트랜스',
        eng: 'trance uplifting',
        desc: '반복적인 멜로디와 빌드업-드롭이 황홀경을 만드는 장르',
      },
      {
        name: '프로그레시브 하우스',
        eng: 'progressive house',
        desc: '서서히 전개되며 점점 고조되는 세련된 클럽 하우스',
      },
      {
        name: '칠웨이브',
        eng: 'chillwave lo-fi synth',
        desc: '80년대 신스를 카세트 테이프로 녹음한 듯한 나른한 감성',
      },
      {
        name: '다크 테크노',
        eng: 'dark techno industrial',
        desc: '베를린 지하 클럽의 차갑고 공격적인 미니멀 테크노',
      },
    ],
    vocals: [
      {
        name: '몽환적인 여성 소프라노 (얇은)',
        eng: 'ethereal breathy soprano female vocals',
        desc: '우주를 유영하듯 높고 얇은 몽환 여성',
      },
      {
        name: '파워풀 디바 여성 (굵은)',
        eng: 'powerful diva female dance vocals',
        desc: '클럽을 터뜨리는 굵고 화려한 디바 여성',
      },
      {
        name: '소울풀한 하우스 여성',
        eng: 'soulful house female vocals',
        desc: '딥하우스 특유의 그루비한 소울 여성',
      },
      {
        name: '얇고 여린 인디 여성',
        eng: 'light airy indie electronic female vocals',
        desc: '공기가 섞인 얇고 나른한 인디 일렉 여성',
      },
      {
        name: '어둡고 낮은 여성 알토',
        eng: 'dark low alto female electronic vocals',
        desc: '어둡고 신비롭게 깔리는 여성 저음',
      },
      {
        name: '매끄러운 남성 가성 (얇은)',
        eng: 'smooth male falsetto electronic vocals',
        desc: '얇고 부드럽게 떠오르는 남성 가성',
      },
      {
        name: '굵고 깊은 남성 보컬',
        eng: 'deep resonant male electronic vocals',
        desc: '낮고 굵게 울리는 남성 일렉 보컬',
      },
      {
        name: '로봇 보코더 보컬',
        eng: 'robotic vocoder vocals',
        desc: '기계 필터를 씌운 다프트 펑크풍 보컬',
      },
      { name: '보컬 샘플링/촙', eng: 'vocal chops', desc: '목소리를 악기처럼 쪼개어 사용' },
      { name: '연주곡 (Inst.)', eng: 'instrumental', desc: '보컬 없는 전자음악 연주' },
    ],
    vocalTextures: [
      {
        name: '에테리얼',
        eng: 'ethereal floating voice',
        desc: '우주 속에 떠다니듯 몽환적이고 아련한 음색',
      },
      {
        name: '보코더/기계음',
        eng: 'vocoder robot vocals',
        desc: '기계 필터를 씌운 다프트 펑크 스타일 보컬',
      },
      {
        name: '글리치 보컬',
        eng: 'glitched staccato vocal cuts',
        desc: '소리가 뚝뚝 끊기며 반복되는 기계적 보컬',
      },
      {
        name: '리버브 가득한',
        eng: 'reverberant distant vocal style',
        desc: '멀리 동굴 속에서 퍼지는 듯 공간감 넓은 보컬',
      },
      {
        name: '피치시프트 촙',
        eng: 'high pitched vocal chops',
        desc: '칩멍크 효과를 준 트렌디 보컬 촙',
      },
      { name: '사이버네틱', eng: 'cybernetic vocals', desc: '정밀하고 기계적인 보컬 톤' },
      {
        name: '디스토션 보이스',
        eng: 'distorted vocal processing',
        desc: '노이즈 왜곡을 가미한 강렬한 보컬',
      },
    ],
    tempos: [
      {
        name: '미드 그루브 (110 BPM)',
        eng: '110 bpm',
        desc: '신스웨이브나 퓨처 팝에 딱 맞는 속도',
      },
      {
        name: '하우스 템포 (126 BPM)',
        eng: '126 bpm',
        desc: '몸을 들썩이며 춤추기 최적화된 하우스 속도',
      },
      { name: '빠른 템포 (174 BPM)', eng: '174 bpm', desc: '드럼앤베이스 등 극도의 속도감' },
    ],
    rhythmBeats: [
      {
        name: '포 온 더 플로어',
        eng: 'four-on-the-floor kick beat',
        desc: '정박으로 쿵쿵 울려주는 댄스 비트',
      },
      {
        name: '싱코페이티드 브레이크',
        eng: 'syncopated breaks rhythm',
        desc: '브레이크 댄스풍 엇박 드럼 비트',
      },
      {
        name: 'DnB 브레이크',
        eng: 'fast complex breakbeat drum',
        desc: '초고속으로 잘게 부순 엇박 드럼',
      },
    ],
    instruments: [
      {
        name: '슈퍼쏘우 리드',
        eng: 'supersaw lead synth wall',
        desc: '트랜스/EDM의 두껍고 웅장한 슈퍼쏘우 리드 신디사이저',
      },
      {
        name: '아르페지에이터',
        eng: 'arpeggiated synth pluck sequence',
        desc: '도레미파가 계단처럼 끊임없이 반복 연주되는 소리',
      },
      {
        name: '사이드체인 펌핑 패드',
        eng: 'sidechain pumping pad synth',
        desc: '킥 드럼에 맞춰 숨쉬듯 커졌다 작아지는 EDM 특유의 패드',
      },
      {
        name: '서브 베이스',
        eng: 'sub-bass wobble deep',
        desc: '가슴 뼈를 흔드는 웅장한 극저음 진동',
      },
      {
        name: '신스 패드',
        eng: 'ambient lush synth pad',
        desc: '은하수처럼 신비롭게 곡을 감싸는 패드 건반',
      },
      {
        name: '글리치 이펙트',
        eng: 'white noise sweeps glitch fx',
        desc: '전자 잡음 및 위로 치솟는 노이즈 이펙트',
      },
      {
        name: '아날로그 베이스 신스',
        eng: 'analog bass synth growl',
        desc: '두껍고 포근하게 울리는 아날로그 베이스 신디사이저',
      },
    ],
    moods: [
      {
        name: '미래지향적',
        eng: 'futuristic sci-fi neon',
        desc: '2099년 네오 서울 빌딩 숲을 내려다보는 무드',
      },
      {
        name: '최면을 거는 듯한',
        eng: 'hypnotic spacey trance',
        desc: '반복적인 비트에 서서히 빠져드는',
      },
      {
        name: '황홀한 절정',
        eng: 'euphoric festival peak uplifting',
        desc: '페스티벌 드롭 순간 모든 것이 폭발하는 해방감',
      },
      {
        name: '칠(Chill)한',
        eng: 'chillout relaxing dreamy',
        desc: '차분하고 조용히 우주선 안에서 휴식하는 분위기',
      },
      {
        name: '차갑고 냉혹한',
        eng: 'cold industrial dark techno',
        desc: '베를린 지하 창고의 냉기 같은 차가운 테크노 분위기',
      },
      {
        name: '나른한 향수',
        eng: 'nostalgic hazy lo-fi warmth',
        desc: '카세트 테이프 속 과거로 돌아가는 듯한 몽환적 감성',
      },
    ],
    productionEra: [
      {
        name: '사이버펑크 믹스',
        eng: 'neon cyberpunk metallic production',
        desc: '디스토피아 SF 느낌의 금속성 짙은 전자 믹스',
      },
      {
        name: '페스티벌 클럽 마스터',
        eng: 'pumping sidechained club master',
        desc: '박자에 맞춰 음량이 커졌다 작아지는 클럽용 마스터',
      },
      {
        name: '트랜스 유포릭 마스터',
        eng: 'uplifting trance euphoric mastering',
        desc: '클라이맥스가 터지는 트랜스 전용 고에너지 믹스',
      },
      {
        name: '다크 테크노 인더스트리얼',
        eng: 'dark techno industrial Berlin mix',
        desc: '차갑고 금속성 짙은 베를린식 테크노 믹스',
      },
      {
        name: '칠웨이브 카세트 테이프',
        eng: 'lo-fi chillwave cassette tape texture',
        desc: '카세트 노이즈가 섞인 나른하고 빈티지한 일렉트로닉',
      },
    ],
  },
  acoustic: {
    name: '어쿠스틱/포크 (Acoustic)',
    engTag: 'acoustic',
    subgenres: [
      { name: '인디 포크', eng: 'indie folk', desc: '따뜻하고 담백한 홍대 인디 밴드 스타일' },
      {
        name: '싱어송라이터',
        eng: 'singer-songwriter',
        desc: '통기타 하나와 목소리가 주는 잔잔한 독백',
      },
      {
        name: '캠프파이어 포크',
        eng: 'folksy campfire',
        desc: '모닥불 가에 둘러앉아 부르는 따뜻한 떼창 음악',
      },
      { name: '어쿠스틱 팝', eng: 'acoustic pop', desc: '통기타 비트에 캐치하고 러블리한 멜로디' },
      {
        name: '블루그래스',
        eng: 'bluegrass country',
        desc: '컨트리풍 벤조와 활기찬 바이올린 앙상블',
      },
      {
        name: '켈틱 포크',
        eng: 'celtic folk',
        desc: '아일랜드/스코틀랜드의 생동감 넘치는 피들과 만돌린 사운드',
      },
      {
        name: '아메리카나',
        eng: 'americana country folk',
        desc: '미국 남부의 탁 트인 초원 같은 컨트리 포크',
      },
      { name: '다크 포크', eng: 'dark neo-folk', desc: '어둡고 신비로운 감성의 현대적 포크' },
    ],
    vocals: [
      {
        name: '맑고 청아한 여성 (얇은)',
        eng: 'bright clear soprano female vocals',
        desc: '산들바람처럼 맑고 얇은 여성 음색',
      },
      {
        name: '따뜻하고 허스키한 여성',
        eng: 'warm husky alto female vocals',
        desc: '나무의 온기처럼 따뜻하고 약간 탁한 여성',
      },
      {
        name: '얇고 여린 속삭임 여성',
        eng: 'light airy whisper female vocals',
        desc: '귓가에 속삭이듯 연약하고 얇은 여성',
      },
      {
        name: '소울풀한 포크 여성',
        eng: 'soulful warm female folk vocals',
        desc: '소울 감성이 묻어나는 따뜻한 포크 여성',
      },
      {
        name: '굵고 깊은 여성 (콘트랄토)',
        eng: 'deep rich contralto female vocals',
        desc: '낮고 굵게 깔리는 여성 저음',
      },
      {
        name: '밝고 가벼운 남성 (테너)',
        eng: 'bright light tenor male vocals',
        desc: '햇살처럼 가볍고 얇은 남성 음색',
      },
      {
        name: '따뜻하고 굵은 남성',
        eng: 'warm rich baritone male vocals',
        desc: '깊고 굵게 진실되게 전달하는 남성',
      },
      {
        name: '까슬한 거친 남성',
        eng: 'raspy weathered male folk vocals',
        desc: '세월이 묻어나는 까슬하고 거친 남성',
      },
      {
        name: '트왱 컨트리 여성',
        eng: 'bright twangy country female vocals',
        desc: '콧소리가 살짝 섞인 밝은 컨트리 여성',
      },
      {
        name: '깊은 베이스 남성',
        eng: 'deep warm bass male vocals',
        desc: '낮고 굵게 포근히 깔리는 남성 극저음',
      },
      {
        name: '남녀 듀엣 하모니',
        eng: 'warm acoustic vocal duet harmony',
        desc: '포크 스타일의 따뜻한 남녀 화음',
      },
    ],
    vocalTextures: [
      {
        name: '속삭이는',
        eng: 'whispering cozy vocals',
        desc: '귀가에 속삭이듯 나긋나긋한 연약한 음색',
      },
      {
        name: '따스한 보컬',
        eng: 'warm sincere vocals',
        desc: '진정성이 느껴지는 담백하고 솔직한 목소리',
      },
      {
        name: '어쿠스틱 미성',
        eng: 'sweet clear tenor',
        desc: '편안한 소년 감성을 가진 맑은 남성 보컬',
      },
      {
        name: '날것의 보이스',
        eng: 'raw unpolished vocal style',
        desc: '기교나 효과를 줄여 자연스럽고 정감 있는 가창',
      },
      {
        name: '공기반 소리반',
        eng: 'breathy acoustic singing',
        desc: '따뜻하게 공기가 섞인 담백한 창법',
      },
      { name: '담담한 읊조림', eng: 'spoken delivery', desc: '말하듯 가사를 읊조리는 연출' },
      { name: '잔잔한 바이브', eng: 'gentle vibrato', desc: '소담스럽고 맑은 어쿠스틱 비브라토' },
    ],
    tempos: [
      {
        name: '차분하고 느린 (75 BPM)',
        eng: '75 bpm',
        desc: '일요일 아침에 햇살을 받으며 들을 속도',
      },
      { name: '경쾌한 셔플 (95 BPM)', eng: '95 bpm', desc: '룰루랄라 발걸음이 가벼워지는 리듬' },
      {
        name: '속도감 있는 포크 (115 BPM)',
        eng: '115 bpm',
        desc: '여행 길에 차 안에서 기분 좋게 들을 템포',
      },
    ],
    rhythmBeats: [
      {
        name: '손타악 셰이커',
        eng: 'hand shaker tambourine rhythm',
        desc: '드럼 대신 살그락거리는 모래 타악 리듬',
      },
      {
        name: '발구름 포크 리듬',
        eng: 'stomp and clap folk beat',
        desc: '발구름과 손뼉으로 구성한 소박한 쿵쿵 리듬',
      },
      {
        name: '드럼 없음',
        eng: 'no percussion acoustic only',
        desc: '기타 스트로크와 핑거 스타일 박자만 사용',
      },
      {
        name: '켈틱 지그 리듬',
        eng: 'celtic jig 6/8 rhythm',
        desc: '아일랜드 전통 지그의 경쾌하고 춤추는 6/8 박자',
      },
    ],
    instruments: [
      {
        name: '스틸스트링 기타',
        eng: 'acoustic steel-string guitar strumming',
        desc: '청량하고 맑게 울리는 통기타 스트럼',
      },
      {
        name: '나일론 클래식 기타',
        eng: 'warm nylon-string classical guitar',
        desc: '부드럽고 소박한 나일론 기타 사운드',
      },
      {
        name: '포크 바이올린 (피들)',
        eng: 'fiddle violin folk solo',
        desc: '포크 감성을 풍성하게 돕는 현악 선율',
      },
      {
        name: '하모니카',
        eng: 'melancholic harmonica bend',
        desc: '골목길 아스라한 향수를 부르는 아날로그 악기',
      },
      {
        name: '만돌린',
        eng: 'bright acoustic mandolin chop',
        desc: '동글동글하고 쪼개는 듯한 소리가 이국적인 악기',
      },
      {
        name: '업라이트 피아노',
        eng: 'upright piano warm chords',
        desc: '가정용 피아노 느낌의 빈티지 건반',
      },
      {
        name: '밴조',
        eng: 'banjo fingerpicking',
        desc: '통통 튀는 미국 민속 악기의 경쾌한 핑거피킹',
      },
      { name: '우쿨렐레', eng: 'warm ukulele strumming', desc: '따뜻하고 발랄한 소형 현악기' },
      {
        name: '랩 스틸 기타',
        eng: 'lap steel slide guitar',
        desc: '미끄러지듯 감성적으로 우는 컨트리/블루스 기타',
      },
    ],
    moods: [
      {
        name: '따뜻한',
        eng: 'warm cozy friendly',
        desc: '벽난로를 쬐는 듯 마음에 온기가 전해지는',
      },
      {
        name: '그리운',
        eng: 'nostalgic emotional memory',
        desc: '어린 시절이나 옛 사랑에 대한 기억을 불러오는',
      },
      {
        name: '소박한',
        eng: 'rustic homemade simple',
        desc: '꾸미지 않은 홈메이드 다락방 같은 느낌',
      },
      {
        name: '평화로운',
        eng: 'peaceful tranquil serene',
        desc: '숲속 길을 걸으며 새소리를 듣는 듯한 고요함',
      },
      {
        name: '달콤쌉쌀한',
        eng: 'bittersweet tender emotional',
        desc: '기쁨과 슬픔이 뒤섞인 복잡하고 아련한 감정',
      },
      {
        name: '쓸쓸하고 아련한',
        eng: 'lonely longing melancholic',
        desc: '텅 빈 거리에서 혼자 걷는 쓸쓸한 감성',
      },
      {
        name: '자유로운 여행',
        eng: 'open road adventure freedom',
        desc: '차창 너머 넓은 세상을 향한 설레는 자유',
      },
    ],
    productionEra: [
      {
        name: '홈레코딩 질감',
        eng: 'intimate bedroom home recording natural',
        desc: '다락방에서 통기타 치며 바로 녹음한 듯한 네추럴 음향',
      },
      {
        name: '풍성한 스튜디오 스케일',
        eng: 'clean acoustic studio production full',
        desc: '소리가 꽉 차고 맑게 뽑힌 밴드 포크 믹스',
      },
      {
        name: '앞마루 라이브',
        eng: 'front-porch live outdoor recording',
        desc: '시골 집 마루에서 친구들과 즉흥 연주하는 날것의 현장감',
      },
      {
        name: '시네마틱 포크 오케스트라',
        eng: 'cinematic folk orchestra production',
        desc: '현악 오케스트라가 보강된 영화 OST 스타일 포크',
      },
    ],
  },
  trot: {
    name: 'Trot/Traditional (트로트/국악)',
    engTag: 'traditional',
    subgenres: [
      {
        name: '세미 트로트',
        eng: 'semi-trot',
        desc: '현대적인 댄스 비트와 트로트의 꺾기가 결합된 곡',
      },
      {
        name: '전통 트로트',
        eng: 'authentic trot',
        desc: '애달프고 정통 색소폰 반주가 가미된 뽕짝 스타일',
      },
      {
        name: '국악 퓨전',
        eng: 'korean traditional gugak fusion',
        desc: '국악기와 현대 드럼/베이스가 결합된 크로스오버',
      },
      {
        name: '오리엔탈 엠비언트',
        eng: 'east asian ambient',
        desc: '대나무 숲, 동양의 신비로운 정적인 미학',
      },
      {
        name: '디스코 뽕짝',
        eng: 'disco trot rhythm',
        desc: '고속도로 메들리 특유의 극강 흥 발산 장르',
      },
      {
        name: '신민요',
        eng: 'Korean new folk song shinminyo',
        desc: '전통 민요 선율을 현대적으로 재해석한 밝고 흥겨운 스타일',
      },
      {
        name: '퓨전 국악 팝',
        eng: 'K-trot fusion pop modern',
        desc: '국악기와 현대 팝 프로덕션을 세련되게 결합한 장르',
      },
    ],
    vocals: [
      {
        name: '밝고 명랑한 여성 트로트',
        eng: 'bright cheerful female trot vocals',
        desc: '경쾌하고 발랄하게 튀어오르는 여성 트로트',
      },
      {
        name: '애절하고 굵은 여성 트로트',
        eng: 'rich emotional mezzo female trot vocals',
        desc: '슬프고 굵게 깔리는 여성 트로트 저음',
      },
      {
        name: '얇고 간드러진 여성 트로트',
        eng: 'light delicate female trot vocals',
        desc: '얇고 간드러지게 꺾는 여성 트로트',
      },
      {
        name: '파워풀 디바 여성 트로트',
        eng: 'raw natural belting female trot vocals',
        desc: '오토튠 없이 날 것의 파워로 내지르는 여성 트로트',
      },
      {
        name: '따뜻한 남성 테너 트로트',
        eng: 'warm tenor male trot vocals',
        desc: '구성지고 감미로운 남성 트로트 음색',
      },
      {
        name: '굵고 중후한 남성 트로트',
        eng: 'deep rich baritone male trot vocals',
        desc: '낮고 굵게 중후한 남성 트로트',
      },
      {
        name: '허스키 구성진 남성 트로트',
        eng: 'husky raspy male trot vocals',
        desc: '탁하고 진하게 감정을 전달하는 남성 트로트',
      },
      {
        name: '얇고 미성인 남성 트로트',
        eng: 'light clear tenor male trot vocals',
        desc: '맑고 얇게 부르는 세미 트로트 남성',
      },
      {
        name: '국악 소리꾼',
        eng: 'traditional pansori vocals',
        desc: '전통 창 발성, 깊고 힘찬 국악 창법',
      },
      {
        name: '남녀 듀엣 트로트',
        eng: 'trot vocal duet',
        desc: '남녀가 주고받는 흥겨운 트로트 듀엣',
      },
    ],
    vocalTextures: [
      {
        name: '정통 꺾기',
        eng: 'heavy vibrato vocal technique',
        desc: '간드러지게 꺾어대며 흥을 돋우는 창법',
      },
      {
        name: '에너제틱 트로트',
        eng: 'high-energy trot vocal style',
        desc: '어깨를 들썩이게 유도하는 파티형 보컬',
      },
      {
        name: '국악 꺾기/샤우팅',
        eng: 'gugak style dynamic chanting',
        desc: '가슴 깊은 곳에서 뿜어 올린 웅장한 창의 발성',
      },
      {
        name: '구슬픈 창법',
        eng: 'mournful dynamic voice style',
        desc: '한(恨)이 맺힌 듯 가슴을 저미는 한국적 창법',
      },
      {
        name: '간드러진 바이브',
        eng: 'vibrant trot tremolo',
        desc: '떨림을 섬세하게 타는 간드러진 가창',
      },
      {
        name: '세미 트롯',
        eng: 'modern semi-trot vocals',
        desc: '팝 감성이 섞인 깔끔한 트로트 창법',
      },
      {
        name: '넋타령 가창',
        eng: 'lamenting traditional singing',
        desc: '가슴 깊은 한을 자아내는 슬픈 발성',
      },
    ],
    tempos: [
      { name: '슬로우 신파 (80 BPM)', eng: '80 bpm', desc: '애절한 눈물을 자아내는 느릿한 트롯' },
      {
        name: '디스코 트롯 (122 BPM)',
        eng: '122 bpm',
        desc: '고속도로 휴게소의 오리지널 신바람 흥 리듬',
      },
      {
        name: '신명나는 국악 (138 BPM)',
        eng: '138 bpm',
        desc: '사물놀이처럼 덩실덩실 춤을 추는 빠른 템포',
      },
    ],
    rhythmBeats: [
      { name: '쿵짝 4비트', eng: 'bouncy kung-jjak rhythm', desc: '트로트 특유의 쿵짝 쿵짝 리듬' },
      { name: '디스코 뽕짝 비트', eng: 'fast disco dance beat', desc: '신나는 일렉 드럼 비트' },
      {
        name: '국악 굿거리 장단',
        eng: 'traditional korean kut-kori 12-beat',
        desc: '덩 덕 쿵덕 쿵 더 러러 한국 전통 리듬',
      },
    ],
    instruments: [
      {
        name: '해금',
        eng: 'haegeum korean fiddle weeping',
        desc: '슬픈 감정을 애달프게 켜내는 전통 현악기',
      },
      {
        name: '가야금',
        eng: 'gayageum korean zither pluck',
        desc: '맑고 또렷하게 뜯는 소리가 아름다운 전통 악기',
      },
      {
        name: '아코디언',
        eng: 'accordion melodic',
        desc: '트로트 멜로디의 감칠맛을 내는 필수 건반',
      },
      {
        name: '전통 장구',
        eng: 'janggu traditional korean drum',
        desc: '쿵떡 쿵떡 한국적 심장 소리를 내는 타악기',
      },
      {
        name: '화려한 브라스',
        eng: 'bright punchy brass horn section',
        desc: '트로트 반주의 꽃, 빵빵 울리는 금관악기',
      },
      {
        name: '태평소',
        eng: 'taepyeongso korean wind instrument',
        desc: '가슴이 뻥 뚫리게 날카롭고 웅장하게 불어젖히는 전통 나발',
      },
      {
        name: '대금',
        eng: 'daegeum korean bamboo flute',
        desc: '대나무 숲의 바람처럼 청아하고 신비로운 전통 피리',
      },
      {
        name: '정통 색소폰',
        eng: 'melodic trot saxophone lead',
        desc: '트로트의 흥을 이끄는 감미롭고 구성진 색소폰 멜로디',
      },
    ],
    moods: [
      {
        name: '신명나는',
        eng: 'joyful festive excitement lively',
        desc: '한바탕 춤을 추며 근심 걱정을 모두 털어버릴',
      },
      {
        name: '애끓는 / 한(恨)',
        eng: 'sorrowful emotional Han Korean',
        desc: '가슴속 깊이 응어리진 슬픔과 한을 노래하는',
      },
      {
        name: '익살스러운',
        eng: 'humorous playful witty',
        desc: '해학적이고 재치 넘치는 경쾌한 느낌',
      },
      {
        name: '신비로운 동양미',
        eng: 'mystical oriental beauty ethereal',
        desc: '무릉도원을 걷는 듯 신비하고 아득한 공간감',
      },
      {
        name: '그리운 고향',
        eng: 'nostalgic hometown longing',
        desc: '고향과 어머니를 그리워하는 따뜻하고 애틋한 감성',
      },
      {
        name: '흥겨운 잔치',
        eng: 'festive celebratory Korean party',
        desc: '어깨춤이 절로 나오는 명절 잔치 분위기',
      },
    ],
    productionEra: [
      {
        name: '카바레 리버브 믹스',
        eng: 'retro echo cabaret hall mix',
        desc: '보컬에 메아리 에코 잔향이 잔뜩 가미된 올드스쿨 믹스',
      },
      {
        name: '선명한 방송국 마스터',
        eng: 'crisp TV broadcast mastering',
        desc: 'TV 예능 가요 프로그램 반주처럼 악기들이 힘차게 잘 뭉친 믹스',
      },
      {
        name: '현대 K-트롯 마스터',
        eng: 'modern K-trot polished clean mix',
        desc: '임영웅·영탁 스타일의 현대적이고 선명한 트로트 프로덕션',
      },
      {
        name: '국악 오케스트라 스케일',
        eng: 'gugak orchestra grand cinematic production',
        desc: '전통 국악기와 서양 오케스트라가 어우러진 웅장한 사운드',
      },
    ],
  },

  kpop: {
    name: '케이팝 (K-Pop)',
    engTag: 'k-pop',
    subgenres: [
      { name: '댄스 팝', eng: 'k-pop dance pop', desc: '강렬한 훅과 군무용 비트의 메인스트림 K-pop' },
      { name: '걸크러시', eng: 'girl crush k-pop', desc: '카리스마 넘치고 강렬한 여성 그룹 콘셉트' },
      { name: '보이그룹 EDM', eng: 'boy group edm k-pop', desc: '웅장한 드랍과 시원한 보컬의 보이그룹 사운드' },
      { name: '시티팝 K-pop', eng: 'k-pop city pop', desc: '80년대 레트로 신스와 세련된 그루브' },
      { name: 'K-발라드', eng: 'k-pop ballad', desc: '드라마틱하게 고조되는 감성 발라드' },
      { name: 'K-R&B', eng: 'korean r&b', desc: '몽환적이고 그루비한 한국식 알앤비' },
      { name: '힙합 아이돌', eng: 'hip hop idol k-pop', desc: '랩 파트가 강조된 트랩 기반 아이돌' },
      { name: '뉴트로 레트로', eng: 'newtro retro k-pop', desc: '복고풍 신스와 현대적 믹스의 뉴트로' },
    ],
    vocals: [
      { name: '청량한 여성 그룹', eng: 'bright refreshing female group vocals', desc: '맑고 시원하게 뻗는 여성 그룹 보컬' },
      { name: '파워풀 여성 (벨팅)', eng: 'powerful belting female k-pop vocals', desc: '시원하게 내지르는 고음 메인보컬' },
      { name: '걸크러시 카리스마', eng: 'fierce charismatic female vocals', desc: '도도하고 강렬한 여성 카리스마 보컬' },
      { name: '시원한 남성 보이그룹', eng: 'clean powerful male group vocals', desc: '청량하고 힘있는 보이그룹 보컬' },
      { name: '달콤한 남성 솔로', eng: 'sweet smooth male solo vocals', desc: '부드럽고 달콤한 남성 솔로 음색' },
      { name: '래퍼 포함 그룹', eng: 'k-pop group vocals with rap', desc: '보컬과 랩 파트가 교차하는 그룹 구성' },
      { name: '남녀 혼성', eng: 'mixed gender k-pop vocals', desc: '남녀 보컬이 어우러진 혼성 구성' },
      { name: '연주곡 (Inst.)', eng: 'instrumental', desc: '보컬 없는 연주 전용' },
    ],
    vocalTextures: [
      { name: '청량한', eng: 'bright airy vocals', desc: '맑고 시원하게 트인 음색' },
      { name: '파워 벨팅', eng: 'powerful belting', desc: '힘차게 내지르는 고음 창법' },
      { name: '애드립 풍부', eng: 'rich adlibs runs', desc: '화려한 애드립과 멜리스마' },
      { name: '랩 플로우', eng: 'rap flow', desc: '리드미컬한 랩 전달' },
      { name: '달콤한 가성', eng: 'sweet falsetto', desc: '달콤하게 올라가는 부드러운 가성' },
      { name: '카리스마 저음', eng: 'charismatic low register', desc: '도도하고 묵직한 저음' },
    ],
    tempos: [
      { name: '미디엄 (90 BPM)', eng: '90 bpm', desc: '그루비한 미디엄 템포' },
      { name: '댄스 (120 BPM)', eng: '120 bpm', desc: '댄스곡 표준 템포' },
      { name: '업템포 (128 BPM)', eng: '128 bpm', desc: '시원하고 빠른 댄스 비트' },
      { name: '에너제틱 (140 BPM)', eng: '140 bpm', desc: '강렬하고 폭발적인 고속 템포' },
    ],
    rhythmBeats: [
      { name: '4온더플로어 댄스', eng: 'four on the floor dance beat', desc: '쿵쿵 박히는 정박 댄스 비트' },
      { name: '트랩 아이돌 비트', eng: 'trap-influenced idol beat', desc: '하이햇 롤이 들어간 트랩 기반 비트' },
      { name: '퓨처 베이스 드랍', eng: 'future bass drop', desc: '화려하게 터지는 퓨처 베이스 후렴' },
      { name: '하프타임 힙합', eng: 'half-time hip hop groove', desc: '느긋하게 끄는 하프타임 그루브' },
      { name: '시티팝 그루브', eng: 'city pop groove', desc: '통통 튀는 레트로 펑크 그루브' },
    ],
    instruments: [
      { name: '신스 리드', eng: 'bright synth lead', desc: '쏘아 올리는 화려한 신스 리드' },
      { name: '슬랩 베이스', eng: 'funky slap bass', desc: '통통 튀는 펑키 슬랩 베이스' },
      { name: '브라스 스탭', eng: 'punchy brass stabs', desc: '강렬하게 찍는 브라스 히트' },
      { name: '펑크 일렉기타', eng: 'funky electric guitar', desc: '커팅감 있는 펑크 기타' },
      { name: '러시 신스 패드', eng: 'lush synth pads', desc: '풍성하게 깔리는 신스 패드' },
      { name: '808 베이스', eng: '808 bass', desc: '묵직하게 울리는 808 서브 베이스' },
      { name: '플럭 신스', eng: 'plucky synth arp', desc: '경쾌하게 튀는 신스 아르페지오' },
    ],
    moods: [
      { name: '에너제틱', eng: 'energetic upbeat', desc: '활기차고 신나는 분위기' },
      { name: '몽환적인', eng: 'dreamy ethereal', desc: '몽환적이고 공기감 있는' },
      { name: '걸크러시', eng: 'fierce confident', desc: '당당하고 강렬한 카리스마' },
      { name: '청량한 여름', eng: 'refreshing summer vibe', desc: '시원하고 청량한 여름 감성' },
      { name: '감성적인', eng: 'emotional heartfelt', desc: '가슴을 울리는 감성적인 분위기' },
      { name: '레트로 네온', eng: 'retro neon nostalgic', desc: '80년대 네온빛 복고 감성' },
    ],
    productionEra: [
      { name: '현대 K-pop 마스터', eng: 'modern k-pop polished production', desc: '선명하고 임팩트 강한 현대 K-pop 믹스' },
      { name: '맥시멀 하이브리드', eng: 'maximalist hybrid production', desc: '여러 장르가 폭발적으로 결합된 화려한 구성' },
      { name: '시티팝 레트로 80s', eng: 'city pop retro 80s production', desc: '따뜻한 아날로그 80년대 시티팝 톤' },
      { name: '클린 라디오 마스터', eng: 'clean radio-ready master', desc: '깔끔하고 균형 잡힌 방송용 마스터링' },
    ],
  },

  classical: {
    name: '클래식/오케스트랄 (Classical)',
    engTag: 'orchestral',
    subgenres: [
      { name: '영화음악 오케스트라', eng: 'cinematic orchestral score', desc: '웅장하고 드라마틱한 영화 사운드트랙' },
      { name: '실내악', eng: 'chamber music', desc: '소규모 현악·관악 앙상블의 친밀한 사운드' },
      { name: '피아노 솔로', eng: 'solo piano classical', desc: '서정적이고 명상적인 독주 피아노' },
      { name: '바로크', eng: 'baroque', desc: '대위법과 하프시코드의 정교한 바로크' },
      { name: '로맨틱 심포니', eng: 'romantic symphony', desc: '감정이 풍부하게 휘몰아치는 낭만주의 교향곡' },
      { name: '미니멀리즘', eng: 'minimalist classical', desc: '반복되는 패턴의 명상적 현대 클래식' },
      { name: '합창/성가', eng: 'choral sacred', desc: '성당의 울림 같은 신성한 합창' },
      { name: '네오클래식 크로스오버', eng: 'neoclassical crossover', desc: '현대적 감성을 더한 뉴에이지 클래식' },
    ],
    vocals: [
      { name: '소프라노 오페라', eng: 'operatic soprano vocals', desc: '화려하게 비상하는 여성 오페라 고음' },
      { name: '메조소프라노', eng: 'mezzo-soprano vocals', desc: '풍부하고 따뜻한 여성 중음역' },
      { name: '테너 오페라', eng: 'operatic tenor vocals', desc: '극적으로 뻗어 나가는 남성 오페라 고음' },
      { name: '합창단', eng: 'full choir vocals', desc: '여러 성부가 어우러진 웅장한 합창' },
      { name: '보이 소프라노', eng: 'boy soprano vocals', desc: '맑고 순수한 소년 합창 음색' },
      { name: '연주곡 (Inst.)', eng: 'instrumental', desc: '보컬 없는 순수 기악곡' },
    ],
    vocalTextures: [
      { name: '오페라 비브라토', eng: 'operatic vibrato', desc: '깊고 풍부한 클래식 비브라토' },
      { name: '합창 하모니', eng: 'layered choral harmony', desc: '겹겹이 쌓인 합창 화성' },
      { name: '순수한 음색', eng: 'pure angelic tone', desc: '천상의 느낌을 주는 맑은 음색' },
      { name: '라틴 성가', eng: 'latin chant', desc: '신비로운 그레고리오풍 성가' },
    ],
    tempos: [
      { name: '아다지오 (60 BPM)', eng: '60 bpm adagio', desc: '느리고 장엄한 템포' },
      { name: '안단테 (90 BPM)', eng: '90 bpm andante', desc: '걷는 듯 편안한 중간 템포' },
      { name: '알레그로 (120 BPM)', eng: '120 bpm allegro', desc: '빠르고 생기 있는 템포' },
    ],
    rhythmBeats: [
      { name: '팀파니 스웰', eng: 'orchestral timpani swells', desc: '점점 차오르는 팀파니의 긴장감' },
      { name: '왈츠 3박', eng: 'waltz 3/4 time', desc: '우아하게 도는 3박자 왈츠' },
      { name: '행진곡풍', eng: 'marching cadence', desc: '당당하고 규칙적인 행진 리듬' },
      { name: '루바토(자유 박)', eng: 'rubato free tempo', desc: '박자에 얽매이지 않는 자유로운 흐름' },
    ],
    instruments: [
      { name: '풀 스트링 섹션', eng: 'full string section', desc: '풍성하게 감싸는 현악 합주' },
      { name: '그랜드 피아노', eng: 'grand piano', desc: '울림이 깊은 콘서트 그랜드 피아노' },
      { name: '목관악기', eng: 'woodwinds flute oboe clarinet', desc: '플루트·오보에·클라리넷의 섬세한 음색' },
      { name: '프렌치 호른', eng: 'french horn section', desc: '따뜻하고 웅장한 호른 합주' },
      { name: '하프', eng: 'harp glissando', desc: '물 흐르듯 반짝이는 하프 글리산도' },
      { name: '팀파니/타악', eng: 'timpani orchestral percussion', desc: '극적인 긴장을 더하는 오케스트라 타악' },
      { name: '파이프 오르간', eng: 'pipe organ', desc: '성당을 채우는 장엄한 파이프 오르간' },
      { name: '솔로 바이올린', eng: 'solo violin', desc: '애절하게 노래하는 독주 바이올린' },
    ],
    moods: [
      { name: '장엄한 영화적', eng: 'epic cinematic', desc: '가슴이 웅장해지는 영화적 스케일' },
      { name: '평온한', eng: 'serene peaceful', desc: '고요하고 평화로운 분위기' },
      { name: '우울한', eng: 'melancholic sorrowful', desc: '깊은 슬픔이 어린 분위기' },
      { name: '승리의', eng: 'triumphant heroic', desc: '벅차오르는 승리와 영웅의 감정' },
      { name: '긴장감', eng: 'tense suspenseful', desc: '조마조마한 긴장과 서스펜스' },
      { name: '낭만적인', eng: 'romantic tender', desc: '부드럽고 낭만적인 정서' },
    ],
    productionEra: [
      { name: '콘서트홀 잔향', eng: 'concert hall reverb', desc: '넓은 홀의 자연스러운 울림' },
      { name: '할리우드 필름 스코어', eng: 'hollywood film score production', desc: '대규모 영화 음악의 압도적 사운드' },
      { name: '친밀한 실내악 녹음', eng: 'intimate chamber recording', desc: '가까이서 듣는 듯한 실내악 녹음' },
      { name: '현대 하이브리드 오케스트라', eng: 'modern hybrid orchestral production', desc: '전자음과 결합된 현대적 오케스트라' },
    ],
  },

  ambient: {
    name: '앰비언트/로파이 (Ambient/Lo-fi)',
    engTag: 'ambient lo-fi',
    subgenres: [
      { name: '로파이 힙합', eng: 'lo-fi hip hop', desc: '먼지 낀 듯 아늑한 공부용 비트' },
      { name: '칠합 (Chillhop)', eng: 'chillhop', desc: '재즈 샘플 기반의 느긋한 힙합' },
      { name: '앰비언트 드론', eng: 'ambient drone', desc: '길게 깔리는 명상적 음향 텍스처' },
      { name: '다운템포', eng: 'downtempo', desc: '느릿하고 몽환적인 일렉트로닉' },
      { name: '로파이 재즈 비트', eng: 'lo-fi jazz beats', desc: '재즈 화음과 빈티지 질감의 비트' },
      { name: '스페이스 앰비언트', eng: 'space ambient', desc: '우주를 부유하는 듯한 광활한 음향' },
      { name: '스터디 비트', eng: 'study beats', desc: '집중을 돕는 잔잔한 반복 비트' },
      { name: '이더리얼 앰비언트', eng: 'ethereal ambient', desc: '천상의 느낌을 주는 몽환적 패드' },
    ],
    vocals: [
      { name: '연주곡 (무보컬)', eng: 'instrumental', desc: '보컬 없이 분위기에 집중하는 구성' },
      { name: '속삭이는 여성', eng: 'soft whispered female vocals', desc: '귓가에 속삭이듯 나긋한 여성 보컬' },
      { name: '몽환적 여성 가성', eng: 'dreamy airy female falsetto', desc: '공기처럼 떠다니는 몽환적 여성 가성' },
      { name: '여성 보컬 칩', eng: 'chopped female vocal samples', desc: '잘게 잘라 반복되는 여성 보컬 샘플' },
      { name: '여성 리버브 보이스', eng: 'reverb-drenched female vocals', desc: '잔향에 잠긴 아득한 여성 목소리' },
      { name: '부드러운 남성', eng: 'soft warm male vocals', desc: '편안하고 포근한 남성 보컬' },
      { name: '몽환적 남성 가성', eng: 'dreamy male falsetto', desc: '공기 섞인 몽환적 남성 음성' },
      { name: '속삭이는 남성', eng: 'whispered male vocals', desc: '나직하고 친근한 남성 속삭임' },
    ],
    vocalTextures: [
      { name: '에어리 속삭임', eng: 'airy whisper', desc: '공기 섞인 속삭이는 음색' },
      { name: '리버브 가득', eng: 'reverb-drenched', desc: '잔향이 깊게 번지는 텍스처' },
      { name: '보컬 찹', eng: 'vocal chops', desc: '조각낸 보컬을 악기처럼 사용' },
      { name: '몽환적인', eng: 'dreamy hazy', desc: '안개처럼 흐릿하고 몽환적인' },
    ],
    tempos: [
      { name: '아주 느린 (60 BPM)', eng: '60 bpm', desc: '명상적이고 아주 느긋한 템포' },
      { name: '로파이 (70 BPM)', eng: '70 bpm', desc: '로파이 비트의 전형적인 템포' },
      { name: '칠 (85 BPM)', eng: '85 bpm', desc: '편안하게 고개를 끄덕이는 템포' },
    ],
    rhythmBeats: [
      { name: '로파이 붐뱁', eng: 'laid-back lo-fi boombap', desc: '느긋하게 끄는 빈티지 붐뱁' },
      { name: '먼지 낀 스윙 비트', eng: 'dusty swing beat', desc: '살짝 흔들리는 더스티 스윙 그루브' },
      { name: '드럼 없는 앰비언트', eng: 'no drums ambient texture', desc: '리듬 없이 흐르는 순수 음향' },
      { name: '부드러운 브러쉬 비트', eng: 'soft brushed beat', desc: '브러쉬로 쓸어내는 잔잔한 드럼' },
    ],
    instruments: [
      { name: '빈티지 바이닐 노이즈', eng: 'warm vinyl crackle', desc: 'LP판 특유의 따뜻한 잡음' },
      { name: '멜로우 로즈', eng: 'mellow rhodes piano', desc: '몽글몽글 따뜻한 로즈 일렉피아노' },
      { name: '부드러운 피아노', eng: 'soft mellow piano', desc: '여리고 포근한 피아노' },
      { name: '아날로그 신스 패드', eng: 'analog synth pad', desc: '은은하게 깔리는 아날로그 패드' },
      { name: '뮤트 기타', eng: 'muted electric guitar', desc: '음을 죽인 잔잔한 일렉기타' },
      { name: '빗소리 필드레코딩', eng: 'rain field recording', desc: '빗소리·환경음의 현장 녹음' },
      { name: '서브 베이스', eng: 'warm sub bass', desc: '낮게 깔리는 따뜻한 저음' },
    ],
    moods: [
      { name: '아늑한', eng: 'cozy warm', desc: '담요를 두른 듯 포근한 분위기' },
      { name: '노스탤지어', eng: 'nostalgic wistful', desc: '아련하게 옛 추억을 떠올리는' },
      { name: '몽환적인', eng: 'dreamy hazy', desc: '안개처럼 흐릿하고 몽환적인' },
      { name: '차분한 집중', eng: 'calm focus', desc: '마음이 가라앉는 집중의 분위기' },
      { name: '쓸쓸한', eng: 'melancholic lonely', desc: '조용히 스며드는 쓸쓸함' },
      { name: '늦은 밤', eng: 'late night chill', desc: '고요한 새벽의 나른한 감성' },
    ],
    productionEra: [
      { name: '로파이 테이프 새츄레이션', eng: 'lo-fi tape saturation', desc: '카세트 테이프의 따뜻하게 뭉개진 질감' },
      { name: '바이닐 크래클 따뜻함', eng: 'vinyl crackle warmth', desc: 'LP 잡음이 더해진 빈티지 온기' },
      { name: '베드룸 프로덕션', eng: 'bedroom lo-fi production', desc: '방 안에서 만든 듯한 친밀한 사운드' },
      { name: '광활한 앰비언트 리버브', eng: 'spacious ambient reverb', desc: '끝없이 번지는 광활한 잔향' },
    ],
  },
  ambient_clean: {
    name: '클린 앰비언트 (Clean Ambient)',
    engTag: 'clean ambient',
    subgenres: [
      { name: '신스 패드', eng: 'synth pad ambient', desc: '깨끗한 신스 패드의 명상적 사운드' },
      { name: '앰비언트 드론', eng: 'ambient drone', desc: '길게 깔리는 명상적 음향 텍스처' },
      { name: '미니멀 앰비언트', eng: 'minimalist ambient', desc: '단순하고 미니멀한 음향의 순수 앰비언트' },
      { name: '우주 앰비언트', eng: 'cosmic space ambient', desc: '우주 같은 광활하고 신비로운 사운드' },
      { name: '어쿠스틱 앰비언트', eng: 'acoustic ambient', desc: '어쿠스틱 악기 위주의 따뜻한 앰비언트' },
      { name: '자연음 앰비언트', eng: 'nature ambient', desc: '자연음과 환경음의 조합' },
      { name: '디지털 앰비언트', eng: 'digital ambient', desc: '깨끗한 디지털 신스의 현대적 앰비언트' },
    ],
    vocals: [
      { name: '연주곡 (무보컬)', eng: 'instrumental', desc: '보컬 없이 분위기에 집중하는 구성' },
      { name: '속삭이는 여성', eng: 'soft whispered female vocals', desc: '귓가에 속삭이듯 나긋한 여성 보컬' },
      { name: '몽환적 여성 가성', eng: 'dreamy airy female falsetto', desc: '공기처럼 떠다니는 몽환적 여성 가성' },
      { name: '깨끗한 여성 보컬', eng: 'clean pristine female vocals', desc: '음질 좋은 깨끗한 여성 보컬' },
      { name: '여성 배경 화음', eng: 'female ambient vocals', desc: '배경으로 깔리는 여성 화음' },
      { name: '깨끗한 남성 보컬', eng: 'clean pristine male vocals', desc: '음질 좋은 깨끗한 남성 보컬' },
      { name: '몽환적 남성 가성', eng: 'dreamy male falsetto', desc: '공기 섞인 몽환적 남성 음성' },
      { name: '속삭이는 남성', eng: 'whispered male vocals', desc: '나직하고 친근한 남성 속삭임' },
    ],
    vocalTextures: [
      { name: '에어리 속삭임', eng: 'airy whisper', desc: '공기 섞인 속삭이는 음색' },
      { name: '크리스탈 클리어', eng: 'crystal clear', desc: '투명하고 깨끗한 음질' },
      { name: '부드러운 층양', eng: 'soft layered', desc: '여러 겹으로 쌓인 부드러운 음색' },
      { name: '몽환적인', eng: 'dreamy hazy', desc: '안개처럼 흐릿하고 몽환적인' },
    ],
    tempos: [
      { name: '아주 느린 (55 BPM)', eng: '55 bpm', desc: '명상적이고 아주 느긋한 템포' },
      { name: '느린 (70 BPM)', eng: '70 bpm', desc: '차분하고 고요한 템포' },
      { name: '미디엄 (90 BPM)', eng: '90 bpm', desc: '편안하게 흐르는 템포' },
    ],
    rhythmBeats: [
      { name: '드럼 없는 앰비언트', eng: 'no drums ambient texture', desc: '리듬 없이 흐르는 순수 음향' },
      { name: '최소한 비트', eng: 'minimalist beat', desc: '가장 기본적인 박자만 있는 비트' },
      { name: '부드러운 신스 비트', eng: 'soft synth rhythm', desc: '신스로 만든 거의 감지 안 되는 리듬' },
      { name: '자연스러운 흐름', eng: 'organic flow', desc: '악기의 자연스러운 호흡 리듬' },
    ],
    instruments: [
      { name: '현대 신스 패드', eng: 'modern clean synth pad', desc: '깨끗한 현대적 신스 패드' },
      { name: '그랜드 피아노', eng: 'grand piano', desc: '맑고 깨끗한 그랜드 피아노' },
      { name: '스트링 신스', eng: 'string synth', desc: '바이올린을 흉내낸 부드러운 신스' },
      { name: '클린 기타', eng: 'clean electric guitar', desc: '음을 살린 깨끗한 일렉기타' },
      { name: '첼로', eng: 'cello', desc: '따뜻하고 깊은 첼로 음색' },
      { name: '플루트', eng: 'flute', desc: '밝고 맑은 플루트' },
      { name: '클린 베이스', eng: 'clean bass', desc: '음질 좋은 깨끗한 베이스' },
    ],
    moods: [
      { name: '신비로운', eng: 'mysterious', desc: '신비로운 분위기' },
      { name: '평온한', eng: 'peaceful serene', desc: '마음이 평온해지는 고요함' },
      { name: '영감적인', eng: 'inspiring uplifting', desc: '마음을 자극하는 영감적 분위기' },
      { name: '집중', eng: 'focus', desc: '집중력을 높이는 분위기' },
      { name: '명상적인', eng: 'meditative contemplative', desc: '깊은 사유의 분위기' },
      { name: '확장적인', eng: 'expansive vast', desc: '넓고 광활한 느낌' },
    ],
    productionEra: [
      { name: '현대 클린 프로덕션', eng: 'modern clean production', desc: '최신 기술의 깨끗한 음질' },
      { name: '미니멀 마스터링', eng: 'minimalist mastering', desc: '음질을 최대한 보존한 마스터링' },
      { name: '하이파이 스튜디오', eng: 'high-fidelity studio', desc: '스튜디오의 깨끗한 고음질' },
      { name: '공간감 리버브', eng: 'spacious clean reverb', desc: '공간감 있지만 깨끗한 리버브' },
    ],
  },
  cinematic: {
    name: '영화음악 (Cinematic Score)',
    engTag: 'cinematic film score',
    subgenres: [
      { name: '에픽 트레일러', eng: 'epic trailer music', desc: '예고편처럼 점점 차오르는 압도적 사운드' },
      { name: '드라마틱 언더스코어', eng: 'dramatic emotional underscore', desc: '감정의 흐름을 따라가는 섬세한 배경 음악' },
      { name: '액션 하이브리드', eng: 'hybrid action score', desc: '오케스트라와 전자음이 결합된 강렬한 액션' },
      { name: '로맨스 스코어', eng: 'romantic film score', desc: '애틋하고 서정적인 사랑의 테마' },
      { name: '호러/서스펜스', eng: 'horror suspense score', desc: '불안과 긴장을 자아내는 스릴러 사운드' },
      { name: 'SF 우주', eng: 'sci-fi space score', desc: '광활한 우주를 그리는 신스 오케스트라' },
      { name: '느와르', eng: 'noir jazz score', desc: '어둡고 세련된 누아르 재즈 사운드' },
      { name: '웨스턴', eng: 'epic western score', desc: '광활한 황야를 그리는 서부극 음악' },
    ],
    vocals: [
      { name: '연주곡 (Inst.)', eng: 'instrumental', desc: '보컬 없는 순수 영화 음악' },
      { name: '웅장한 합창단', eng: 'epic cinematic choir', desc: '거대한 스케일의 영화적 합창' },
      { name: '신비로운 여성 보컬리즈', eng: 'ethereal wordless female vocalise', desc: '가사 없이 떠다니는 몽환적 여성 음성' },
      { name: '라틴 합창', eng: 'epic latin choir', desc: '극적인 긴장을 더하는 라틴어 합창' },
      { name: '민족풍 여성 보컬', eng: 'ethnic female solo vocal', desc: '이국적 정서의 솔로 여성 보컬' },
      { name: '보이 소프라노', eng: 'boy soprano vocals', desc: '맑고 순수한 소년 합창 음색' },
    ],
    vocalTextures: [
      { name: '아련한 보컬리즈', eng: 'haunting vocalise', desc: '가사 없이 아련하게 흐르는 음색' },
      { name: '웅장한 합창 레이어', eng: 'massive layered choir', desc: '겹겹이 쌓인 거대한 합창' },
      { name: '속삭이는 코러스', eng: 'whispered choir texture', desc: '불안감을 자아내는 속삭임 합창' },
      { name: '천상의 음색', eng: 'angelic celestial tone', desc: '천상의 느낌을 주는 신성한 음색' },
    ],
    tempos: [
      { name: '느리게 고조 (70 BPM)', eng: '70 bpm slow build', desc: '서서히 차오르는 긴장의 템포' },
      { name: '드라이빙 (110 BPM)', eng: '110 bpm driving', desc: '추진력 있게 몰아가는 템포' },
      { name: '빠른 액션 (150 BPM)', eng: '150 bpm intense action', desc: '숨막히는 추격과 전투의 템포' },
    ],
    rhythmBeats: [
      { name: '오스티나토 현악', eng: 'pulsing string ostinato', desc: '반복되며 긴장을 쌓는 현악 패턴' },
      { name: '타이코 임팩트', eng: 'epic taiko drum hits', desc: '거대하게 내리꽂는 타이코 타격' },
      { name: '브람스 임팩트', eng: 'cinematic braams and hits', desc: '트레일러 특유의 묵직한 임팩트 사운드' },
      { name: '퍼커션 빌드업', eng: 'percussion build-up risers', desc: '폭발 직전까지 쌓아 올리는 타악 빌드업' },
      { name: '심장박동 펄스', eng: 'sub-bass heartbeat pulse', desc: '불안하게 두근거리는 저음 맥박' },
    ],
    instruments: [
      { name: '풀 오케스트라', eng: 'full epic orchestra', desc: '압도적 스케일의 대편성 오케스트라' },
      { name: '브라스 섹션', eng: 'powerful brass section', desc: '장엄하게 포효하는 금관 합주' },
      { name: '저음 현악', eng: 'aggressive low strings', desc: '으르렁대는 첼로·콘트라베이스' },
      { name: '하이브리드 신스', eng: 'hybrid cinematic synths', desc: '전자음과 결합된 현대적 질감' },
      { name: '솔로 첼로', eng: 'emotional solo cello', desc: '가슴을 울리는 독주 첼로' },
      { name: '민족 플루트', eng: 'ethnic duduk flute', desc: '애절한 두둑·민속 관악기' },
      { name: '피아노 모티프', eng: 'haunting piano motif', desc: '반복되는 인상적인 피아노 주제' },
      { name: '거대한 타악', eng: 'epic cinematic percussion', desc: '천둥 같은 영화적 대형 타악' },
    ],
    moods: [
      { name: '장엄한 에픽', eng: 'epic grand', desc: '가슴이 벅차오르는 거대한 스케일' },
      { name: '감동적인', eng: 'emotional moving', desc: '눈물이 차오르는 감동의 정서' },
      { name: '긴장/서스펜스', eng: 'tense suspenseful', desc: '손에 땀을 쥐게 하는 긴장감' },
      { name: '영웅적인', eng: 'heroic triumphant', desc: '승리를 향해 나아가는 영웅의 기개' },
      { name: '어둡고 불길한', eng: 'dark ominous', desc: '불안과 공포가 깔린 어둠' },
      { name: '희망적인', eng: 'hopeful uplifting', desc: '절망 끝에 떠오르는 희망' },
    ],
    productionEra: [
      { name: '묵직한 하이브리드', eng: 'powerful hybrid orchestral production with deep sub-bass', desc: '묵직한 저음과 하이브리드 사운드' },
      { name: '할리우드 블록버스터', eng: 'hollywood blockbuster mix', desc: '극장을 가득 채우는 대형 믹스' },
      { name: '트레일러 프로덕션', eng: 'epic trailer production', desc: '예고편 특유의 강렬한 다이내믹' },
      { name: '광활한 홀 잔향', eng: 'vast scoring stage reverb', desc: '대형 녹음 스테이지의 웅장한 울림' },
    ],
  },
  ghibli: {
    name: '지브리/애니 (Ghibli Anime)',
    engTag: 'whimsical japanese anime film orchestral soundtrack',
    subgenres: [
      { name: '향수의 피아노', eng: 'nostalgic piano theme', desc: '히사이시 풍의 아련한 피아노 선율' },
      { name: '동화적 왈츠', eng: 'whimsical orchestral waltz', desc: '장난스럽게 도는 동화 같은 왈츠' },
      { name: '목가적 오케스트라', eng: 'pastoral orchestral', desc: '푸른 들판이 펼쳐지는 목가적 사운드' },
      { name: '모험의 테마', eng: 'adventurous main theme', desc: '하늘을 나는 듯한 모험의 주제곡' },
      { name: '포근한 자장가', eng: 'tender lullaby', desc: '아이를 재우듯 따뜻한 자장가' },
      { name: '마법의 판타지', eng: 'magical fantasy theme', desc: '신비로운 마법 세계의 멜로디' },
      { name: '향수의 여름', eng: 'nostalgic summer slice-of-life', desc: '어린 시절 여름날의 잔잔한 일상' },
    ],
    vocals: [
      { name: '연주곡 (Inst.)', eng: 'instrumental', desc: '보컬 없는 순수 기악 테마' },
      { name: '맑은 여성 보컬', eng: 'pure clear female vocals', desc: '투명하고 순수한 여성 음색' },
      { name: '어린이 합창', eng: 'innocent children choir', desc: '순수한 아이들의 합창' },
      { name: '허밍 보컬리즈', eng: 'gentle humming vocalise', desc: '가사 없이 흥얼거리는 포근한 허밍' },
      { name: '향수의 솔로', eng: 'nostalgic wistful female solo', desc: '아련한 그리움이 묻어나는 솔로' },
    ],
    vocalTextures: [
      { name: '순수한 음색', eng: 'pure innocent tone', desc: '맑고 꾸밈없는 순수한 음색' },
      { name: '따뜻한 허밍', eng: 'warm humming', desc: '포근하게 감싸는 허밍 질감' },
      { name: '아련한', eng: 'wistful nostalgic', desc: '그리움이 스며드는 아련함' },
      { name: '천진한', eng: 'childlike whimsical', desc: '동심을 자극하는 천진한 음색' },
    ],
    tempos: [
      { name: '잔잔하게 (65 BPM)', eng: '65 bpm gentle', desc: '마음이 편안해지는 느린 템포' },
      { name: '걷는 듯 (95 BPM)', eng: '95 bpm walking', desc: '산책하듯 편안한 중간 템포' },
      { name: '경쾌하게 (130 BPM)', eng: '130 bpm lively', desc: '깡총거리듯 생기 넘치는 템포' },
    ],
    rhythmBeats: [
      { name: '흐르는 3박 왈츠', eng: 'flowing 3/4 waltz', desc: '우아하게 도는 왈츠 리듬' },
      { name: '잔잔한 아르페지오', eng: 'gentle arpeggiated flow', desc: '물 흐르듯 잔잔한 분산화음' },
      { name: '경쾌한 행진', eng: 'playful light march', desc: '발랄하게 걷는 가벼운 행진' },
      { name: '드럼 없는 서정', eng: 'no drums lyrical flow', desc: '리듬 없이 멜로디로 흐르는 서정' },
    ],
    instruments: [
      { name: '서정 피아노', eng: 'lyrical expressive piano', desc: '히사이시 풍의 노래하는 피아노' },
      { name: '따뜻한 현악', eng: 'warm lush strings', desc: '포근하게 감싸는 현악 합주' },
      { name: '오보에/플루트', eng: 'oboe and flute melody', desc: '맑고 목가적인 목관 선율' },
      { name: '오르골/뮤직박스', eng: 'delicate music box', desc: '동화 같은 오르골의 영롱한 음색' },
      { name: '첼레스타', eng: 'sparkling celesta', desc: '반짝이는 마법 같은 첼레스타' },
      { name: '아코디언', eng: 'nostalgic accordion', desc: '유럽풍의 정겨운 아코디언' },
      { name: '하프', eng: 'gentle harp', desc: '꿈결 같은 부드러운 하프' },
      { name: '클라리넷', eng: 'warm clarinet', desc: '따뜻하고 둥근 클라리넷 음색' },
    ],
    moods: [
      { name: '향수 어린', eng: 'nostalgic wistful', desc: '어린 시절을 떠올리는 그리움' },
      { name: '동화적인', eng: 'whimsical magical', desc: '동화책 속으로 들어간 듯한' },
      { name: '따뜻한', eng: 'warm heartfelt', desc: '마음이 포근해지는 온기' },
      { name: '모험적인', eng: 'adventurous soaring', desc: '하늘로 날아오르는 모험심' },
      { name: '애틋한', eng: 'bittersweet tender', desc: '달콤씁쓸한 애틋함' },
      { name: '평화로운', eng: 'peaceful pastoral', desc: '푸른 들판처럼 평화로운' },
    ],
    productionEra: [
      { name: '따뜻한 어쿠스틱 녹음', eng: 'warm acoustic orchestral recording', desc: '자연스럽고 따뜻한 어쿠스틱 질감' },
      { name: '애니 영화 스타일', eng: 'whimsical animated film score style', desc: '동화적 애니메이션 영화 음악 특유의 정서' },
      { name: '친밀한 실내 녹음', eng: 'intimate chamber recording', desc: '가까이서 듣는 듯한 따뜻한 녹음' },
      { name: '빈티지 필름 온기', eng: 'vintage film warmth', desc: '옛 필름의 정겨운 색감' },
    ],
  },
  contemporary_classical: {
    name: '현대 클래식 (Neoclassical)',
    engTag: 'contemporary neoclassical',
    subgenres: [
      { name: '미니멀 피아노', eng: 'minimalist solo piano', desc: '에이나우디 풍의 반복적이고 서정적인 피아노' },
      { name: '포스트 미니멀', eng: 'post-minimalist strings', desc: '맥스 리히터 풍의 현악과 피아노' },
      { name: '앰비언트 클래식', eng: 'ambient classical', desc: '경계가 흐려진 명상적 현대 클래식' },
      { name: '네오클래식', eng: 'neoclassical piano and strings', desc: '현대적 감성의 피아노·현악 크로스오버' },
      { name: '모던 실내악', eng: 'modern chamber ensemble', desc: '현대적 화성의 소편성 실내악' },
      { name: '실험적 전위', eng: 'experimental avant-garde', desc: '확장된 기법의 전위적 현대 음악' },
      { name: '최면적 반복음악', eng: 'hypnotic repetitive minimalism', desc: '최면적으로 반복되는 미니멀 음악' },
    ],
    vocals: [
      { name: '연주곡 (Inst.)', eng: 'instrumental', desc: '보컬 없는 순수 현대 클래식' },
      { name: '보컬리즈', eng: 'wordless soprano vocalise', desc: '가사 없이 떠다니는 소프라노' },
      { name: '나직한 내레이션', eng: 'soft spoken word', desc: '음악 위에 흐르는 나직한 낭송' },
      { name: '겹쳐진 보컬 텍스처', eng: 'layered choral texture', desc: '안개처럼 쌓인 합창 텍스처' },
    ],
    vocalTextures: [
      { name: '에어리 보컬리즈', eng: 'airy wordless vocalise', desc: '공기처럼 떠다니는 무가사 음색' },
      { name: '먼 잔향의 합창', eng: 'distant reverberant choir', desc: '멀리서 울리는 아득한 합창' },
      { name: '미니멀 솔로', eng: 'minimalist solo voice', desc: '꾸밈없는 미니멀한 솔로 음성' },
      { name: '명상적인', eng: 'meditative ethereal', desc: '명상으로 이끄는 초월적 음색' },
    ],
    tempos: [
      { name: '명상적 (55 BPM)', eng: '55 bpm meditative', desc: '시간이 멈춘 듯 느린 템포' },
      { name: '차분한 흐름 (80 BPM)', eng: '80 bpm flowing', desc: '잔잔하게 흐르는 중간 템포' },
      { name: '맥동하는 (108 BPM)', eng: '108 bpm pulsing', desc: '미니멀하게 맥동하는 템포' },
    ],
    rhythmBeats: [
      { name: '아르페지오 피아노', eng: 'arpeggiated piano figures', desc: '끊임없이 흐르는 피아노 분산화음' },
      { name: '맥동하는 현악', eng: 'pulsing string patterns', desc: '심장처럼 반복되는 현악 패턴' },
      { name: '드럼 없는 텍스처', eng: 'no drums textural', desc: '리듬 없이 음향으로 흐르는 질감' },
      { name: '미니멀 반복', eng: 'hypnotic minimalist loop', desc: '최면적으로 반복되는 미니멀 패턴' },
    ],
    instruments: [
      { name: '펠트 피아노', eng: 'intimate felt piano', desc: '펠트를 댄 부드럽고 친밀한 피아노' },
      { name: '현악 4중주', eng: 'string quartet', desc: '섬세하게 대화하는 현악 4중주' },
      { name: '솔로 첼로', eng: 'expressive solo cello', desc: '깊은 울림의 독주 첼로' },
      { name: '앰비언트 패드', eng: 'subtle ambient pad', desc: '은은하게 깔리는 앰비언트 신스' },
      { name: '프리페어드 피아노', eng: 'prepared piano', desc: '현을 변형한 독특한 음색의 피아노' },
      { name: '글래스 하모니카', eng: 'glass harmonica', desc: '유리잔처럼 영롱하고 신비로운 음색' },
      { name: '비올라/바이올린', eng: 'solo viola and violin', desc: '노래하는 듯한 독주 현악' },
      { name: '빈티지 테이프 노이즈', eng: 'subtle tape texture', desc: '아날로그 테이프의 미세한 질감' },
    ],
    moods: [
      { name: '내성적인', eng: 'introspective reflective', desc: '내면을 들여다보는 사색적인' },
      { name: '우수에 찬', eng: 'melancholic poignant', desc: '깊고 아련한 우수' },
      { name: '평온한', eng: 'serene calm', desc: '고요하게 가라앉는 평온함' },
      { name: '감정적인', eng: 'deeply emotional', desc: '가슴을 울리는 깊은 정서' },
      { name: '영화적인', eng: 'subtly cinematic', desc: '은은하게 영화적인 서정' },
      { name: '초월적인', eng: 'transcendent ethereal', desc: '현실을 벗어난 초월적 분위기' },
    ],
    productionEra: [
      { name: '친밀한 클로즈 마이킹', eng: 'intimate close-mic piano', desc: '건반 소리까지 들리는 가까운 녹음' },
      { name: '현대 하이브리드', eng: 'modern hybrid production', desc: '어쿠스틱과 전자음의 현대적 결합' },
      { name: '아날로그 테이프 질감', eng: 'analog tape texture', desc: '따뜻한 아날로그 테이프 색감' },
      { name: '광활한 공간감', eng: 'spacious ambient reverb', desc: '끝없이 번지는 광활한 잔향' },
    ],
  },
  fantasy_epic: {
    name: '판타지/게임 (Fantasy Epic)',
    engTag: 'epic fantasy game soundtrack',
    subgenres: [
      { name: '영웅 판타지', eng: 'heroic fantasy orchestral', desc: '용사의 여정을 그리는 웅장한 테마' },
      { name: '켈틱 판타지', eng: 'celtic fantasy', desc: '아일랜드 민속 색채의 신비로운 판타지' },
      { name: '다크 판타지', eng: 'dark fantasy', desc: '어둡고 불길한 마계의 사운드' },
      { name: 'RPG 전투', eng: 'epic rpg battle theme', desc: '심장을 뛰게 하는 보스 전투 음악' },
      { name: '중세 선술집', eng: 'medieval tavern folk', desc: '흥겨운 류트와 백파이프의 선술집 음악' },
      { name: '마법의 탐험', eng: 'magical exploration theme', desc: '미지의 세계를 누비는 탐험 음악' },
      { name: '동양 판타지', eng: 'oriental fantasy wuxia', desc: '무협·동양 신화의 이국적 판타지' },
    ],
    vocals: [
      { name: '연주곡 (Inst.)', eng: 'instrumental', desc: '보컬 없는 순수 판타지 음악' },
      { name: '에픽 라틴 합창', eng: 'epic latin battle choir', desc: '전장을 울리는 라틴어 대합창' },
      { name: '천상의 여성 보컬', eng: 'ethereal angelic female vocals', desc: '천상에서 내려온 듯한 여성 음성' },
      { name: '남성 전투 함성', eng: 'powerful male war chant', desc: '용맹하게 외치는 전사들의 함성' },
      { name: '켈틱 여성 솔로', eng: 'celtic female solo vocal', desc: '신비로운 게일어풍 솔로 보컬' },
    ],
    vocalTextures: [
      { name: '웅장한 합창', eng: 'massive epic choir', desc: '하늘을 뒤덮는 거대한 합창' },
      { name: '신비로운 보컬리즈', eng: 'mystical wordless vocalise', desc: '주문 같은 무가사 음색' },
      { name: '거친 함성', eng: 'raw battle shouts', desc: '투지가 넘치는 거친 함성' },
      { name: '천상의 음색', eng: 'angelic celestial tone', desc: '성스럽고 맑은 천상의 음색' },
    ],
    tempos: [
      { name: '장엄하게 (75 BPM)', eng: '75 bpm majestic', desc: '위풍당당하게 펼쳐지는 템포' },
      { name: '모험의 행진 (115 BPM)', eng: '115 bpm adventurous', desc: '길을 나서는 모험의 템포' },
      { name: '격렬한 전투 (160 BPM)', eng: '160 bpm intense battle', desc: '숨막히는 전투의 빠른 템포' },
    ],
    rhythmBeats: [
      { name: '전투 타이코', eng: 'thunderous war taiko drums', desc: '천둥처럼 울리는 전쟁 북' },
      { name: '질주하는 현악', eng: 'galloping string ostinato', desc: '말을 달리듯 질주하는 현악' },
      { name: '대장간 모루 타격', eng: 'anvil and metal hits', desc: '쇠를 두드리는 묵직한 타격' },
      { name: '켈틱 보드란', eng: 'celtic bodhran rhythm', desc: '아일랜드 손북의 정겨운 리듬' },
      { name: '웅장한 행진', eng: 'epic marching cadence', desc: '진격하는 군대의 행진 리듬' },
    ],
    instruments: [
      { name: '풀 판타지 오케스트라', eng: 'full epic fantasy orchestra', desc: '거대한 판타지 대오케스트라' },
      { name: '켈틱 하프', eng: 'celtic harp', desc: '신비롭게 반짝이는 켈틱 하프' },
      { name: '틴 휘슬/백파이프', eng: 'tin whistle and bagpipes', desc: '아일랜드 민속 관악기' },
      { name: '전쟁 북', eng: 'epic war drums', desc: '대지를 흔드는 전쟁의 북' },
      { name: '덜시머/류트', eng: 'dulcimer and lute', desc: '중세풍의 현악기 음색' },
      { name: '호른 부름', eng: 'heroic horn calls', desc: '영웅의 등장을 알리는 호른' },
      { name: '얼후/동양 현악', eng: 'erhu oriental strings', desc: '무협 정서의 얼후·동양 현악' },
      { name: '신비로운 종소리', eng: 'magical bells and chimes', desc: '마법을 자아내는 영롱한 종' },
    ],
    moods: [
      { name: '영웅적인', eng: 'heroic triumphant', desc: '승리를 향한 영웅의 기개' },
      { name: '마법적인', eng: 'magical enchanting', desc: '신비로운 마법이 깃든' },
      { name: '어둡고 불길한', eng: 'dark ominous menacing', desc: '마왕이 깨어나는 듯한 불길함' },
      { name: '모험적인', eng: 'adventurous soaring', desc: '미지를 향해 떠나는 모험심' },
      { name: '신비로운', eng: 'mystical mysterious', desc: '안개 속 비밀 같은 신비로움' },
      { name: '비장한', eng: 'epic solemn', desc: '최후의 결전을 앞둔 비장함' },
    ],
    productionEra: [
      { name: '에픽 게임 스코어', eng: 'epic video game score production', desc: 'AAA 게임 사운드트랙의 웅장함' },
      { name: '오케스트라 하이브리드', eng: 'orchestral hybrid production', desc: '오케스트라와 신스의 결합' },
      { name: '광활한 영화적 믹스', eng: 'vast cinematic mix', desc: '극장을 채우는 광활한 사운드' },
      { name: '판타지 홀 잔향', eng: 'grand fantasy hall reverb', desc: '거대한 성전 같은 웅장한 울림' },
    ],
  },
};

