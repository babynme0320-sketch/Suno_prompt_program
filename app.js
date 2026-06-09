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
};

// --- 1-b. Artist "Feel" Presets ---
// Suno blocks artist names, so each preset reproduces an artist's signature
// FEEL through Suno-safe descriptor tags (genre, vocal timbre, instruments,
// tempo, mood, production). Each `tags` value must match an `eng` entry in the
// target genre's arrays so it auto-selects in the UI; the compiled prompt then
// becomes a ready-to-paste, on-vibe Suno style string.
const ARTIST_PRESETS = [
  {
    id: 'michael_bolton',
    name: 'Michael Bolton 느낌',
    emoji: '🎤',
    desc: '굵고 애절한 소울 파워발라드',
    genre: 'ballad',
    tags: {
      subgenre: 'rnb ballad',
      vocals: 'husky raspy male ballad vocals',
      vocaltexture: ['passionate vocals', 'raw controlled belting vocals, no autotune'],
      tempo: '72 bpm',
      rhythmbeats: 'gradual rhythmic build-up crescendo',
      instruments: ['grand piano emotional arpeggios', 'rich lush string orchestra'],
      mood: ['cinematic emotional epic', 'yearning desperate longing'],
      productionera: 'stadium grand scale cinematic mastering',
    },
  },
  {
    id: 'adele',
    name: 'Adele 느낌',
    emoji: '🎹',
    desc: '풍부한 소울 컨트랄토 발라드',
    genre: 'ballad',
    tags: {
      subgenre: 'pop ballad',
      vocals: 'rich soulful gospel female ballad vocals',
      vocaltexture: ['passionate vocals', 'raw controlled belting vocals, no autotune'],
      tempo: '72 bpm',
      rhythmbeats: 'slow ballad drum kit',
      instruments: ['grand piano emotional arpeggios', 'rich lush string orchestra'],
      mood: ['heartbreaking aching', 'bittersweet longing tender'],
      productionera: 'reverb-drenched lush vocal mix',
    },
  },
  {
    id: 'bruno_mars',
    name: 'Bruno Mars 느낌',
    emoji: '✨',
    desc: '펑키한 레트로 디스코 팝',
    genre: 'pop',
    tags: {
      subgenre: 'disco pop',
      vocals: 'rich soulful R&B pop male vocals',
      vocaltexture: ['rhythmic vocal delivery', 'airy head voice pop vocals'],
      tempo: '116 bpm',
      rhythmbeats: 'four-on-the-floor beat',
      instruments: [
        'funky electric guitar chops',
        'bright punchy brass hits',
        'punchy 808 kick bass',
      ],
      mood: ['energetic feel-good', 'sweet and cheerful upbeat'],
      productionera: '80s retro analog production',
    },
  },
  {
    id: 'the_weeknd',
    name: 'The Weeknd 느낌',
    emoji: '🌃',
    desc: '어둡고 몽환적인 신스 R&B',
    genre: 'rnb',
    tags: {
      subgenre: 'alternative rnb',
      vocals: 'smooth velvety tenor male R&B vocals',
      vocaltexture: ['airy falsetto vocals', 'sweet falsetto ad-libs'],
      tempo: '92 bpm',
      rhythmbeats: 'sub-heavy 808 drum beat',
      instruments: ['dreamy lush synth pads', '808 drum machine beat'],
      mood: ['dreamy hazy atmospheric', 'late night introspective solitude'],
      productionera: 'reverb-soaked bedroom production',
    },
  },
  {
    id: 'coldplay',
    name: 'Coldplay 느낌',
    emoji: '🎸',
    desc: '웅장하고 서정적인 모던 록',
    genre: 'rock',
    tags: {
      subgenre: 'modern rock',
      vocals: 'bright raw tenor male rock vocals, live performance feel',
      vocaltexture: ['melodic indie vocals', 'raw stadium vocals, live performance feel'],
      tempo: '115 bpm',
      rhythmbeats: 'heavy driving rock drum beat',
      instruments: ['clean arpeggiated electric guitar', 'thunderous live drum kit'],
      mood: ['high-energy stadium anthemic', 'melancholic yearning emotional'],
      productionera: 'modern cinematic rock production',
    },
  },
  {
    id: 'billie_eilish',
    name: 'Billie Eilish 느낌',
    emoji: '🌙',
    desc: '속삭이는 다크 베드룸 팝',
    genre: 'pop',
    tags: {
      subgenre: 'bedroom pop lo-fi indie',
      vocals: 'soft breathy whisper pop female vocals',
      vocaltexture: ['breathy pop vocal style', 'light autotune vocal'],
      tempo: '98 bpm',
      rhythmbeats: 'trap-pop hi-hat beat',
      instruments: ['warm Juno-style pad synth', 'punchy 808 kick bass'],
      mood: ['neon city night vibes'],
      productionera: 'lo-fi bedroom cassette tape recording',
    },
  },
  {
    id: 'ed_sheeran',
    name: 'Ed Sheeran 느낌',
    emoji: '🎶',
    desc: '따뜻한 어쿠스틱 팝',
    genre: 'acoustic',
    tags: {
      subgenre: 'acoustic pop',
      vocals: 'bright light tenor male vocals',
      vocaltexture: ['warm sincere vocals', 'breathy acoustic singing'],
      tempo: '95 bpm',
      rhythmbeats: 'stomp and clap folk beat',
      instruments: ['acoustic steel-string guitar strumming'],
      mood: ['warm cozy friendly', 'bittersweet tender emotional'],
      productionera: 'clean acoustic studio production full',
    },
  },
  {
    id: 'norah_jones',
    name: 'Norah Jones 느낌',
    emoji: '🎷',
    desc: '나른한 재즈 어쿠스틱',
    genre: 'jazz',
    tags: {
      subgenre: 'vocal jazz',
      vocals: 'soft breathy intimate female jazz vocals',
      vocaltexture: ['soulful vocals', 'laid-back swing vocals'],
      tempo: '70 bpm',
      rhythmbeats: 'brushed drums sweep',
      instruments: ['jazz piano voicings', 'upright bass walking lines'],
      mood: ['cozy intimate', 'romantic and tender'],
      productionera: 'warm analog tape saturation',
    },
  },
];

// --- 2. Lyrics Wizard Database (대분류 -> 중분류 -> 소분류) ---
const LYRICS_DATABASE = {
  love: {
    name: '사랑 & 이별 (Love)',
    subcategories: {
      first_love: {
        name: '첫사랑의 풋풋함 (First Love)',
        templates: [
          'A sweet acoustic track about the innocence of first love. Sharing a warm [KEYWORD] in school, whispering shy feelings under the [AMBIENT].',
          'Shy glances and blushing cheeks under the sunshine. Walking past the [KEYWORD_2] while holding a hidden [KEYWORD] tightly.',
          'A [ADJECTIVE] song of a youthful heart. Drawing hearts on a [KEYWORD] during class under the quiet [AMBIENT].',
          'First love blooming like a fresh flower. Finding a sweet note inside a [KEYWORD], smiling while stepping along the [KEYWORD_2].',
          'The gentle flutter of a first confession. Handing you a pretty [KEYWORD] under the [AMBIENT] with a beating heart.',
        ],
        keywords: [
          { name: '학교 운동장', eng: 'school playground' },
          { name: '분필 글씨', eng: 'chalkboard' },
          { name: '자전거 바구니', eng: 'bicycle basket' },
          { name: '수줍은 미소', eng: 'shy smile' },
          { name: '하얀 운동화', eng: 'white sneakers' },
          { name: '교복 단추', eng: 'school uniform' },
          { name: '비밀 편지', eng: 'first letter' },
          { name: '교실 창가', eng: 'classroom window' },
        ],
      },
      flutter: {
        name: '시작되는 설렘 (Flutter)',
        templates: [
          'A bright pop song about a heart fluttering confession. Eyes locked under the [AMBIENT], holding a warm [KEYWORD] as snow starts to melt.',
          'Walking down a street filled with cherry blossoms. Sharing a secret [KEYWORD] at the [KEYWORD_2] with a [ADJECTIVE] smile.',
          'A sweet message written on a pretty [KEYWORD]. Bright feelings of falling in love under the colorful [AMBIENT].',
          'Every little thing reminds me of you. Staring at a sparkling [KEYWORD] inside my drawer, walking down the sunny [KEYWORD_2].',
          'A playful and [ADJECTIVE] love song. Tripping over my feet while trying to give you a [KEYWORD] under the starry [AMBIENT].',
        ],
        keywords: [
          { name: '달콤한 문자', eng: 'sweet message' },
          { name: '심장 박동', eng: 'heart beat' },
          { name: '예쁜 양말', eng: 'cute socks' },
          { name: '카페 유리창', eng: 'coffee shop' },
          { name: '공원 벤치', eng: 'park bench' },
          { name: '아이스크림', eng: 'ice cream' },
          { name: '포근한 목도리', eng: 'soft scarf' },
          { name: '버블티', eng: 'bubble tea' },
        ],
      },
      deep_love: {
        name: '깊어가는 사랑 (Deep Love)',
        templates: [
          'A warm R&B ballad about a deep and eternal love. Whispering promises while holding a shiny [KEYWORD] under the [AMBIENT].',
          "No matter what happens, I'm by your side. Looking at a pair of [KEYWORD] on the table at the cozy [KEYWORD_2], feeling incredibly happy.",
          'A story of two souls becoming one. Keeping a precious [KEYWORD] close to my chest under the glowing [AMBIENT].',
          'Deep trust and warmth in your embrace. Finding a silver [KEYWORD] that opens your heart, walking hand in hand along the [KEYWORD_2].',
          'An emotional [ADJECTIVE] song of devotion. Lighting a candle to look at our names written on a [KEYWORD] under the quiet [AMBIENT].',
        ],
        keywords: [
          { name: '실버 커플링', eng: 'silver rings' },
          { name: '따뜻한 포옹', eng: 'warm embrace' },
          { name: '황금 열쇠', eng: 'gold key' },
          { name: '촛불 실루엣', eng: 'candlelight' },
          { name: '변치 않는 약속', eng: 'promise' },
          { name: '영원함', eng: 'eternity' },
          { name: '맞잡은 두 손', eng: 'intertwined hands' },
          { name: '찻잔의 온기', eng: 'cozy teacup' },
        ],
      },
      heartbreak: {
        name: '가슴 아픈 이별 (Heartbreak)',
        templates: [
          'A sorrowful song about a sudden painful breakup. Leaving a broken [KEYWORD] on the table under the cold pouring [AMBIENT].',
          'Tears falling in silence as you walk away. Staring at the empty seat at the [KEYWORD_2], clutching a useless [KEYWORD] in my hand.',
          'The painful end of a long relationship. Throwing a faded [KEYWORD] into the ocean under the dark and stormy [AMBIENT].',
          'A melancholic voice singing about the day you left. Watching a [ADJECTIVE] rain wash away our names on a damp [KEYWORD].',
          'Stumbling alone down the empty streets. Holding a torn [KEYWORD] that we once shared under the gloomy [AMBIENT].',
        ],
        keywords: [
          { name: '부서진 시계', eng: 'broken clock' },
          { name: '텅 빈 옆자리', eng: 'empty seat' },
          { name: '차가운 빗방울', eng: 'cold rain' },
          { name: '찢어진 사진', eng: 'torn photo' },
          { name: '버려진 열쇠', eng: 'throwing key' },
          { name: '마른 눈물자국', eng: 'dry tears' },
          { name: '무거운 트렁크', eng: 'luggage' },
          { name: '회색빛 하늘', eng: 'grey sky' },
        ],
      },
      regret: {
        name: '애절한 후회 (Regret)',
        templates: [
          'A song about a painful breakup, holding a [KEYWORD] with tears falling under the [AMBIENT]. Whispered feelings of regret, looking back at our last goodbye.',
          'Walking alone along the [KEYWORD_2] with cold wind blowing. A bittersweet memories of holding hands, but now only a forgotten [KEYWORD] remains in my hands.',
          'Under the [AMBIENT], staring at a [KEYWORD] that you left behind. A story of a [ADJECTIVE] regret and words I could never say.',
          'I should have held you tighter. Looking back at our last photo on a dusty [KEYWORD], crying alone at the [KEYWORD_2].',
          'A haunting piano melody about late regrets. Singing a [ADJECTIVE] apology into a cold [KEYWORD] under the silent night [AMBIENT].',
        ],
        keywords: [
          { name: '보내지 못한 편지', eng: 'unsent letter' },
          { name: '바랜 사진첩', eng: 'forgotten photo' },
          { name: '식어버린 커피', eng: 'cold coffee' },
          { name: '흐려진 기억', eng: 'faded memory' },
          { name: '되돌아본 발자국', eng: 'footprints' },
          { name: '늦은 밤의 통화', eng: 'late night call' },
          { name: '낡은 타자기', eng: 'typewriter' },
          { name: '말라버린 장미', eng: 'dry rose' },
        ],
      },
      longing: {
        name: '쓸쓸한 그리움 (Longing)',
        templates: [
          'Staring at a fading [KEYWORD] on a quiet night. Deep longing for a past love, whispers of a name disappearing into the [AMBIENT].',
          'Sitting alone at the [KEYWORD_2] watching trains pass. Thinking of your smile while holding a dusty [KEYWORD], feeling [ADJECTIVE] and empty.',
          'A letter to my lost love, written on a torn [KEYWORD]. Melancholic memories floating under the [AMBIENT], wishing you were here.',
          'Your shadow still lingers in my room. Staring at a forgotten [KEYWORD] near the window, listening to the wind blow along the [KEYWORD_2].',
          'A slow [ADJECTIVE] acoustic tune. Hum of a song that you loved, looking at a silver [KEYWORD] under the fading starlight.',
        ],
        keywords: [
          { name: '한적한 기차역', eng: 'train station' },
          { name: '종이학 한 마리', eng: 'paper crane' },
          { name: '오래된 일기장', eng: 'old diary' },
          { name: '흐릿한 별빛', eng: 'starlight' },
          { name: '짧은 한숨', eng: 'soft sigh' },
          { name: '창틀의 먼지', eng: 'window frame' },
          { name: '말린 꽃잎', eng: 'dried flower' },
          { name: '은색 목걸이', eng: 'silver necklace' },
        ],
      },
      movingon: {
        name: '극복 & 새로운 시작 (Moving On)',
        templates: [
          'Throwing away an old [KEYWORD] into the trash, finally moving on. A story of healing, walking into the bright [AMBIENT] with a confident smile.',
          'Stepping out of the shadow at the [KEYWORD_2]. Leaving the broken [KEYWORD] behind, embracing a brand new starting line under the sunshine.',
          'A [ADJECTIVE] declaration of freedom. Burning old letters and a silver [KEYWORD] in a campfire, looking forward to tomorrow.',
          'Healing a broken heart one step at a time. Putting away a dusty [KEYWORD], stepping outside into the fresh [AMBIENT].',
          'No more tears for the past. Walking confidently past the [KEYWORD_2], wearing a new jacket and holding a shiny new [KEYWORD].',
        ],
        keywords: [
          { name: '모닥불', eng: 'campfire' },
          { name: '불타는 편지', eng: 'burning letter' },
          { name: '비워진 서랍', eng: 'empty drawer' },
          { name: '새 러닝화', eng: 'running shoes' },
          { name: '활짝 열린 창문', eng: 'open window' },
          { name: '파란 하늘', eng: 'clear sky' },
          { name: '가벼운 열쇠고리', eng: 'key ring' },
          { name: '편도 기차표', eng: 'train ticket' },
        ],
      },
      obsession: {
        name: '집착 & 갈등 (Obsession)',
        templates: [
          'A dark, intense synth track about an obsessive love. Locked inside a room with a ticking [KEYWORD], unable to let go under the [AMBIENT].',
          'Chasing your footsteps in the dark. Holding a sharp [KEYWORD] at the [KEYWORD_2], feeling a [ADJECTIVE] madness inside my chest.',
          'An unhealthy desire that burns like fire. Staring at your photo inside a locked [KEYWORD] under the dim flickering [AMBIENT].',
          'You are mine, you can never leave. Clinging to a broken [KEYWORD] that holds your scent, standing outside your door in the [AMBIENT].',
          'A heavy, [ADJECTIVE] rock ballad about love turned toxic. Tearing up a precious [KEYWORD] while screaming your name under the storm.',
        ],
        keywords: [
          { name: '굳게 닫힌 문', eng: 'locked door' },
          { name: '날카로운 열쇠', eng: 'sharp key' },
          { name: '째깍이는 시계초침', eng: 'ticking clock' },
          { name: '어두운 복도', eng: 'dark corridor' },
          { name: '미행의 발자국', eng: 'tracking footsteps' },
          { name: '안개 속의 실루엣', eng: 'shadow in fog' },
          { name: '켜진 핸드폰 화면', eng: 'phone screen' },
          { name: '쇠사슬', eng: 'tight chain' },
        ],
      },
      unrequited: {
        name: '애달픈 짝사랑 (Unrequited Love)',
        templates: [
          'A melancholic indie song about a lonely unrequited love. Watching you smile at someone else while holding a secret [KEYWORD] under the [AMBIENT].',
          'My feelings will never reach you. Standing alone at the [KEYWORD_2] with a warm [KEYWORD], watching you walk past with a happy face.',
          'A secret diary filled with your name. Writing down [ADJECTIVE] wishes on a torn [KEYWORD] under the dim starlight.',
          'Loving you from a safe distance. Staring at your back while clutching a small [KEYWORD] in my pocket, feeling [ADJECTIVE] and invisible.',
          'A gentle acoustic song about a silent protector. Leaving a sweet [KEYWORD] on your desk under the quiet afternoon [AMBIENT].',
        ],
        keywords: [
          { name: '비밀 일기장', eng: 'secret diary' },
          { name: '회중시계', eng: 'pocket watch' },
          { name: '사물함의 편지', eng: 'school locker' },
          { name: '숨겨둔 노트', eng: 'hidden note' },
          { name: '훔쳐보는 눈빛', eng: 'shy glance' },
          { name: '네 뒤의 그림자', eng: 'shadow' },
          { name: '작은 동전', eng: 'small coin' },
          { name: '민들레 홀씨', eng: 'dandelion seed' },
        ],
      },
      bittersweet: {
        name: '달콤쓸쓸한 추억 (Bittersweet)',
        templates: [
          'A nostalgic track about meeting an old flame by chance. Sharing a bitter [KEYWORD] at a cafe, smiling at the memories under the [AMBIENT].',
          'Walking down our favorite street years later. Finding a dusty [KEYWORD] in my coat, feeling a [ADJECTIVE] mix of joy and sadness.',
          'Looking back at the photos we took. A story of a beautiful love that ended, holding a faded [KEYWORD] under the warm sunset.',
          'Time heals all wounds, but leaves a scar. Touching a silver [KEYWORD] that once meant everything, standing at the quiet [KEYWORD_2].',
          'A warm yet sad melody. Staring at the rain through the window while holding a [KEYWORD] you bought me under the [AMBIENT].',
        ],
        keywords: [
          { name: '따뜻한 보리차', eng: 'warm tea' },
          { name: '오래된 다방', eng: 'old cafe' },
          { name: '폴라로이드 사진', eng: 'Polaroid photo' },
          { name: '엘피 레코드', eng: 'vintage record' },
          { name: '주황빛 노을', eng: 'sunset glow' },
          { name: '반지 자국', eng: 'ring mark' },
          { name: '먼지 쌓인 책장', eng: 'dusty bookshelf' },
          { name: '털장갑', eng: 'woolen gloves' },
        ],
      },
    },
  },
  life: {
    name: '일상 & 위로 (Daily Life)',
    subcategories: {
      morning_coffee: {
        name: '상쾌한 아침 (Morning Coffee)',
        templates: [
          "A breezy acoustic song about waking up early. Brewing a hot drink, writing today's list in a clean [KEYWORD] under the [AMBIENT].",
          'Riding a yellow [KEYWORD_2] through the quiet morning streets. Feeling the cool air on my face, carrying a fresh [KEYWORD] in my basket.',
          'Sunlight shining on a green [KEYWORD] on the window sill. Putting on comfortable clothes and starting the day with a [ADJECTIVE] smile.',
          'A happy morning tune. Stretching out in a cozy room, listening to the gentle crackle of an old [KEYWORD] under the soft sunshine.',
          'Waking up to the smell of toast. Packing a light [KEYWORD] for the day, stepping outside into the fresh morning [AMBIENT].',
        ],
        keywords: [
          { name: '토스터기', eng: 'toaster' },
          { name: '노란 자전거', eng: 'yellow bicycle' },
          { name: '초록 화분', eng: 'green flowerpot' },
          { name: '새 공책', eng: 'clean notebook' },
          { name: '유리 머그잔', eng: 'glass mug' },
          { name: '알람 시계', eng: 'alarm clock' },
          { name: '피어오르는 김', eng: 'steam' },
          { name: '아침 이슬', eng: 'morning dew' },
        ],
      },
      commute: {
        name: '지친 출퇴근길 (Commute)',
        templates: [
          'A song about a tired soul riding the subway home, listening to music through [KEYWORD]. Neon lights reflecting on the window, feeling [ADJECTIVE].',
          'Walking past a dim [KEYWORD_2] on the way home. Holding a hot [KEYWORD] in hand, staring at my long shadow under the [AMBIENT].',
          'The sound of city noise fading away. Heavy footsteps carrying a [KEYWORD] filled with daily struggles, looking forward to home.',
          'Staring at the concrete street below my tired feet. Wearing worn [KEYWORD], wishing for a warm embrace under the cold [AMBIENT].',
          'A quiet lo-fi track. Resting my head against the train window, holding a heavy [KEYWORD] while city lights rush past.',
        ],
        keywords: [
          { name: '유선 이어폰', eng: 'earphones' },
          { name: '빌딩의 네온사인', eng: 'neon lights' },
          { name: '지하철 카드', eng: 'subway pass' },
          { name: '버스 정류장', eng: 'bus stop' },
          { name: '젖은 우산', eng: 'wet umbrella' },
          { name: '피로한 눈빛', eng: 'tired eyes' },
          { name: '무거운 배낭', eng: 'heavy backpack' },
          { name: '콘크리트 바닥', eng: 'concrete pavement' },
        ],
      },
      afternoon_break: {
        name: '나른한 오후의 휴식 (Afternoon Break)',
        templates: [
          'A cozy acoustic tune about a lazy afternoon break. Reading a [KEYWORD] inside a sunlit room, watching dust float under the [AMBIENT].',
          'Sitting on a park bench under the warm sun. Strumming a guitar while looking at a green [KEYWORD_2], sipping tea from a cute [KEYWORD].',
          'A slow-tempo melody. Stretching legs on a grass lawn, wearing comfortable [KEYWORD] and looking up at the drifting clouds.',
          'Taking a break from a busy workday. Water flowing over a tiny [KEYWORD], feeling [ADJECTIVE] peace under the quiet afternoon sun.',
          'A relaxing jazzy track. Flipping pages of a [KEYWORD] while lying down, listening to a sweet tune under the [AMBIENT].',
        ],
        keywords: [
          { name: '페이퍼백 책', eng: 'paperback book' },
          { name: '공원 벤치', eng: 'park bench' },
          { name: '잔디밭', eng: 'green grass' },
          { name: '아이스티', eng: 'iced tea' },
          { name: '유리 풍경', eng: 'glass wind chime' },
          { name: '고양이 수염', eng: 'cat whiskers' },
          { name: '나무 그늘', eng: 'shade of tree' },
          { name: '레몬 한 조각', eng: 'slice of lemon' },
        ],
      },
      weekend: {
        name: '주말의 여유 (Weekend)',
        templates: [
          'A warm acoustic track about drinking a hot [KEYWORD] on a lazy Sunday morning. Sunshine leaking through blinds, reading a [KEYWORD_2] with a calm mind.',
          'Stretching out in bed, watching clouds float outside. A cozy day spent doing nothing, listening to [KEYWORD] under the [AMBIENT].',
          'Strolling in a park on a [ADJECTIVE] Saturday afternoon, holding a sweet [KEYWORD]. Feeling peaceful with a gentle breeze.',
          'Sleeping in without an alarm. Waking up in a warm [KEYWORD] to the sound of birds, planning a lazy day ahead.',
          'Riding a shiny [KEYWORD] along the river. Wind blowing through my hair, stopping to eat snacks under the sunny [AMBIENT].',
        ],
        keywords: [
          { name: '포근한 파자마', eng: 'pajamas' },
          { name: '커피 그라인더', eng: 'coffee grinder' },
          { name: 'LP 레코드', eng: 'vinyl record' },
          { name: '깨끗한 침대보', eng: 'clean bed sheets' },
          { name: '복슬강아지', eng: 'fluffy dog' },
          { name: '스케치북', eng: 'sketch book' },
          { name: '양지바른 베란다', eng: 'sunny balcony' },
          { name: '와플', eng: 'waffle' },
        ],
      },
      comfort: {
        name: '따뜻한 위로 (Comfort)',
        templates: [
          "A gentle song of comfort for those who had a rough day. Lighting a [KEYWORD] to warm the cold room, whispering 'you did well' under the [AMBIENT].",
          'When the world feels too heavy, look up at the starry [AMBIENT]. A warm embrace in the form of a song, writing down dreams in a [KEYWORD].',
          'Sitting beside a warm [KEYWORD] on a cold night. Sincere words of hope, fading shadows under the soft [AMBIENT].',
          'A comforting acoustic ballad. Offering a hand to those in pain, sharing a cup of hot tea and a dry [KEYWORD] under the starlight.',
          'You are stronger than you think. Wiping away tears with a soft sleeve, looking at a small green [KEYWORD] that brings hope.',
        ],
        keywords: [
          { name: '향초', eng: 'scented candle' },
          { name: '따뜻한 스프', eng: 'warm soup' },
          { name: '담요', eng: 'woolen blanket' },
          { name: '다정한 손길', eng: 'gentle hand' },
          { name: '새싹', eng: 'green sprout' },
          { name: '별이 빛나는 밤', eng: 'starry night' },
          { name: '핫초코', eng: 'hot chocolate' },
          { name: '부드러운 슬리퍼', eng: 'soft slippers' },
        ],
      },
      travel: {
        name: '낯선 곳으로의 여행 (Travel)',
        templates: [
          'Packing a bag with just a [KEYWORD], running away from the busy city. Driving down an open road toward the beautiful [AMBIENT].',
          'An upbeat track about catching a plane to a warm island. Sitting by the [KEYWORD_2], drinking a cool juice, watching [KEYWORD] in the sky.',
          'A [ADJECTIVE] escape to the wilderness. Sleeping under a million stars, keeping warm around a crackling [KEYWORD].',
          'Boarding a train with no destination. Holding a paper map and a small [KEYWORD], excited for the unknown journey ahead.',
          'Walking down ancient streets in a foreign land. Taking photos of a historic [KEYWORD_2], carrying a heavy [KEYWORD] full of memories.',
        ],
        keywords: [
          { name: '여행 배낭', eng: 'backpack' },
          { name: '종이 지도', eng: 'paper map' },
          { name: '비행기 표', eng: 'plane ticket' },
          { name: '여권', eng: 'passport' },
          { name: '여행 다이어리', eng: 'travel diary' },
          { name: '선글라스', eng: 'sunglasses' },
          { name: '카메라 렌즈', eng: 'camera lens' },
          { name: '나침반', eng: 'compass' },
        ],
      },
      family: {
        name: '소중한 가족과 고향 (Family)',
        templates: [
          'A nostalgic song about returning to my childhood home. The smell of home-cooked food, looking at an old [KEYWORD] full of family photos.',
          'Sitting around the dinner table with loved ones. Sharing stories under a warm [KEYWORD_2], feeling a [ADJECTIVE] sense of belonging.',
          'A warm acoustic tune. Walking past my old school with my father, wearing a comfortable [KEYWORD] under the sunset.',
          "My mother's gentle voice singing a lullaby. Tucking me into a cozy [KEYWORD] on a cold winter night, wishing me sweet dreams.",
          'A heartwarming track about family bonds. Gathering around a warm [KEYWORD] in the living room, sharing laughter that heals old wounds.',
        ],
        keywords: [
          { name: '오래된 집', eng: 'old house' },
          { name: '저녁 식탁', eng: 'dinner table' },
          { name: '액자 속 사진', eng: 'photo frame' },
          { name: '엄마의 레시피', eng: "mom's recipe" },
          { name: '뒷마당 정원', eng: 'backyard garden' },
          { name: '늙은 나무', eng: 'old tree' },
          { name: '따뜻한 이불', eng: 'warm blanket' },
          { name: '가족사진', eng: 'family photo' },
        ],
      },
      friendship: {
        name: '친구들과의 추억 (Friendship)',
        templates: [
          'A bright sing-along track about a road trip with friends. Singing loudly under the sun, wearing matching [KEYWORD] jackets.',
          'Running together down a rain-slicked street. Laughing under a shared [KEYWORD_2], holding a polaroid camera to capture the moment.',
          'A nostalgic acoustic song about school friends. Writing our secret wishes in a shared [KEYWORD] under the sunset.',
          'Sitting around a warm [KEYWORD] in the backyard. Sharing dreams of the future, drinking soda under the starry [AMBIENT].',
          'No matter the distance, we remain the same. Looking at a funny drawing in a [KEYWORD], smiling at the [ADJECTIVE] memories.',
        ],
        keywords: [
          { name: '폴라로이드 카메라', eng: 'Polaroid camera' },
          { name: '단체 티셔츠', eng: 'matching shirts' },
          { name: '탄산음료 캔', eng: 'soda can' },
          { name: '기타 케이스', eng: 'guitar case' },
          { name: '비밀 교환일기', eng: 'secret notebook' },
          { name: '바닷가 모닥불', eng: 'beach bonfire' },
          { name: '스케이트보드', eng: 'skateboard' },
          { name: '낙서', eng: 'funny drawing' },
        ],
      },
      cozy_night: {
        name: '나만의 밤 시간 (Cozy Night)',
        templates: [
          'A soft bedroom pop track. Lighting a scented candle, listening to a classic [KEYWORD] inside a quiet room under the [AMBIENT].',
          'Lying down on a warm [KEYWORD_2] with a pet. Reading a cozy [KEYWORD] while the city sleeps outside the window.',
          'A peaceful midnight tune. Drinking warm milk, writing down random thoughts in a [KEYWORD] under a dim desk lamp.',
          'Disconnecting from the digital world. Enjoying the silent room, staring at a small green [KEYWORD] on the shelf.',
          'Wrapped inside a thick duvet, feeling safe. A gentle lullaby humming under the soft [AMBIENT], keeping worries away.',
        ],
        keywords: [
          { name: '침대 옆 스탠드', eng: 'bedside lamp' },
          { name: '따뜻한 우유', eng: 'warm milk' },
          { name: '벨벳 잠옷', eng: 'velvet pajamas' },
          { name: '수면 양말', eng: 'fuzzy socks' },
          { name: '낡은 다이어리', eng: 'vintage diary' },
          { name: '카세트 테이프', eng: 'audio tape' },
          { name: '가습기', eng: 'humidifier' },
          { name: '달 그림자', eng: 'moon shadow' },
        ],
      },
      rainy_cafe: {
        name: '비 내리는 카페 (Rainy Cafe)',
        templates: [
          'A jazzy piano track about sitting in a quiet cafe on a rainy day. Staring at rain sliding down the glass, holding a hot [KEYWORD].',
          'The aroma of roasted coffee beans. Flipping pages of an old [KEYWORD_2], listening to the soft acoustic [KEYWORD] inside the cafe.',
          'Watching people rush past under colorful umbrellas. Writing a letter on a paper [KEYWORD] under the dim [AMBIENT].',
          'A cozy retreat from the cold rain outside. Placing a wet umbrella by a green [KEYWORD], enjoying a [ADJECTIVE] slice of cake.',
          'A warm lo-fi beat. Soft whispers of conversations, watching steam rise from a ceramic [KEYWORD] under the gray sky.',
        ],
        keywords: [
          { name: '유리창', eng: 'glass window' },
          { name: '볶은 커피원두', eng: 'coffee beans' },
          { name: '우산꽂이', eng: 'umbrella rack' },
          { name: '재즈 음반', eng: 'jazz record' },
          { name: '젖은 노트', eng: 'wet notebook' },
          { name: '초콜릿 케이크', eng: 'chocolate cake' },
          { name: '세라믹 머그', eng: 'ceramic mug' },
          { name: '장화', eng: 'rain boots' },
        ],
      },
    },
  },
  passion: {
    name: '열정 & 청춘 (Passion)',
    subcategories: {
      dreams: {
        name: '꿈을 향한 도전 (Dreams)',
        templates: [
          'An energetic anthemic song about chasing a [KEYWORD] in a sky full of storms. Footprints on the [KEYWORD_2], never giving up, fighting for tomorrow.',
          'Sparks flying in our eyes, running toward a shining [KEYWORD]. A story of youth, determination, and loud [KEYWORD_2] echoing in our chest.',
          'Under the burning [AMBIENT], holding a [KEYWORD] high. A story of a [ADJECTIVE] journey to catch our wild dreams.',
          'Working hard late into the night. Staring at a paper [KEYWORD] on the wall, wiping sweat while holding a wooden [KEYWORD_2].',
          'An uplifting rock anthem about chasing goals. Looking through a golden [KEYWORD], taking a brave step under the clear blue [AMBIENT].',
        ],
        keywords: [
          { name: '목표 리스트', eng: 'goal list' },
          { name: '나무 드럼스틱', eng: 'wooden drumsticks' },
          { name: '러닝화', eng: 'running shoes' },
          { name: '세계 지도', eng: 'world map' },
          { name: '벽걸이 시계', eng: 'clock watch' },
          { name: '이마의 땀방울', eng: 'sweat drops' },
          { name: '금빛 트로피', eng: 'trophy' },
          { name: '핀 조명', eng: 'spotlight' },
        ],
      },
      rebel: {
        name: '세상에 대한 반항 (Rebel)',
        templates: [
          'Breaking down walls, running fast with a screaming [KEYWORD]. Rebellious youth shouting at the dark [AMBIENT] with high energy.',
          'No rules, no limits. Spraying colorful graffiti on the [KEYWORD_2], holding a broken [KEYWORD], feeling completely alive.',
          'A [ADJECTIVE] rock anthem about leaving the old system behind. Guitar riffs roaring under the stormy [AMBIENT] with a fiery [KEYWORD].',
          'Screaming our anger into a loud [KEYWORD]. Running down empty highways in a speeding [KEYWORD_2], breaking all the rules.',
          "We don't care about their expectations. Wearing a dirty [KEYWORD], lighting a fire under the dark city [AMBIENT].",
        ],
        keywords: [
          { name: '스프레이 페인트', eng: 'graffiti spray' },
          { name: '가죽 재킷', eng: 'leather jacket' },
          { name: '끊어진 쇠사슬', eng: 'broken chain' },
          { name: '기타 앰프', eng: 'guitar amplifier' },
          { name: '메가폰', eng: 'megaphone' },
          { name: '마이크', eng: 'microphone' },
          { name: '찢어진 포스터', eng: 'torn poster' },
          { name: '야간 도로', eng: 'night road' },
        ],
      },
      youth_energy: {
        name: '활기찬 청춘 (Youth Energy)',
        templates: [
          'A bright summer festival anthem. Running on the hot sand toward the [KEYWORD_2], holding a [KEYWORD], laughing under the sun.',
          'Dancing in the streets like there is no tomorrow. High-fives, catching a falling [KEYWORD], hearts racing with pure [ADJECTIVE] energy.',
          'Guitar strums under the sunset. Singalong songs around a warm [KEYWORD] with friends, creating unforgettable youth memories.',
          'Running together on a skateboard track. Performing tricks while wearing clean [KEYWORD], shouting under the bright [AMBIENT].',
          'A vibrant pop-punk track. Watching grand fireworks in the sky, holding a cold [KEYWORD] and laughing with friends.',
        ],
        keywords: [
          { name: '페스티벌 티켓', eng: 'festival ticket' },
          { name: '선글라스', eng: 'sunglasses' },
          { name: '시원한 콜라', eng: 'cold soda' },
          { name: '스케이트보드', eng: 'skateboard' },
          { name: '푸른 하늘', eng: 'blue sky' },
          { name: '해변의 모닥불', eng: 'bonfire' },
          { name: '불꽃놀이', eng: 'fireworks' },
          { name: '하이파이브', eng: 'high five' },
        ],
      },
      failure_rise: {
        name: '실패와 다시 일어서기 (Rise Up)',
        templates: [
          'A powerful ballad about falling down but standing up again. Looking at a broken [KEYWORD] on the floor, wiping tears under the [AMBIENT].',
          'Bruised knees and a tired heart. Standing up on the dusty [KEYWORD_2], tightening the laces of my worn [KEYWORD].',
          'An emotional rock song of resilience. Staring at the rain with a wet [KEYWORD], finding a tiny spark of hope inside my chest.',
          "The game isn't over yet. Holding a scratched [KEYWORD] with a determined look, ready to fight again under the hot sun.",
          'A [ADJECTIVE] song of triumph after struggles. Showing my scars like a golden [KEYWORD_2], looking forward to a bright tomorrow.',
        ],
        keywords: [
          { name: '까진 무릎', eng: 'scraped knees' },
          { name: '대역 밴드', eng: 'band-aid' },
          { name: '낡은 운동화', eng: 'worn sneakers' },
          { name: '흠집 난 기타', eng: 'scratched guitar' },
          { name: '새벽별', eng: 'morning star' },
          { name: '따뜻한 차', eng: 'warm tea' },
          { name: '꽉 쥔 주먹', eng: 'fist' },
          { name: '달리기 트랙', eng: 'running track' },
        ],
      },
      runaway: {
        name: '일탈과 자유 (Escape)',
        templates: [
          'Packing a light bag and leaving tonight. Driving a speeding [KEYWORD] toward the open highway under the star-studded [AMBIENT].',
          'No destination, just running away. Tearing up the old [KEYWORD_2], holding a compass to find our own [KEYWORD].',
          'A fast-paced synth track about freedom. Escaping the boring city on a skateboard, feeling the [ADJECTIVE] wind on our face.',
          'Running past boundaries into the wild woods. Holding a secret [KEYWORD] in my coat, breathing in the fresh mountain air.',
          'Leaving the past behind. Throwing a heavy suitcase into a [KEYWORD_2], stepping onto a plane with a blank [KEYWORD].',
        ],
        keywords: [
          { name: '고속도로', eng: 'highway road' },
          { name: '모터사이클', eng: 'motor bike' },
          { name: '나침반', eng: 'compass' },
          { name: '기차 시간표', eng: 'train schedule' },
          { name: '더플 백', eng: 'duffel bag' },
          { name: '지도', eng: 'map' },
          { name: '비행기 창밖', eng: 'plane window' },
          { name: '트인 바다', eng: 'open sea' },
        ],
      },
      stage_light: {
        name: '무대 위의 열정 (Stage Lights)',
        templates: [
          'A high-octane rock song about performing on stage. Screaming into a silver [KEYWORD], guitar chords echoing under the bright lights.',
          'The roar of the crowd, the heat of the stage. Wiping sweat from my forehead, holding an electric [KEYWORD] under the [AMBIENT].',
          "A story of a musician's dream come true. Standing in the spotlight, singing a passionate [ADJECTIVE] song with a [KEYWORD].",
          'Hearts beating in sync with the heavy drums. Holding a glowing [KEYWORD_2], jumping high in worn [KEYWORD] sneakers.',
          'The stage is our home. Rocking the crowd with a fierce guitar solo, lights flashing like sparkling [KEYWORD] in the dark.',
        ],
        keywords: [
          { name: '일렉트릭 기타', eng: 'electric guitar' },
          { name: '마이크 스탠드', eng: 'microphone stand' },
          { name: '관객의 함성', eng: 'roaring crowd' },
          { name: '무대 조명', eng: 'stage spotlight' },
          { name: '드럼 세트', eng: 'drum kit' },
          { name: '가죽 부츠', eng: 'leather boots' },
          { name: '피드백 노이즈', eng: 'feedback noise' },
          { name: '콘서트 티켓', eng: 'concert ticket' },
        ],
      },
      friendship_trip: {
        name: '무작정 떠나는 여행 (Friendship Trip)',
        templates: [
          'An upbeat acoustic track about a road trip with best friends. Driving a rusty [KEYWORD] down the coast under the bright [AMBIENT].',
          'Following a hand-drawn map to a hidden beach. Walking on the sand in matching [KEYWORD], sharing a cold drink.',
          'A nostalgic yet joyful song. Singing around a campfire with a acoustic [KEYWORD], looking up at shooting stars in the night.',
          "Taking a sudden train to a city we've never been to. Holding our passports and a small [KEYWORD] camera, laughing out loud.",
          'A [ADJECTIVE] story of youth adventure. Standing on a mountain top, holding a flags made of a ripped [KEYWORD].',
        ],
        keywords: [
          { name: '오래된 캠핑카', eng: 'old van' },
          { name: '즉석카메라', eng: 'instant camera' },
          { name: '종이 지도', eng: 'paper map' },
          { name: '기타 줄', eng: 'guitar string' },
          { name: '캠핑 텐트', eng: 'camping tent' },
          { name: '침낭', eng: 'sleeping bag' },
          { name: '탄산수 병', eng: 'soda bottle' },
          { name: '포터블 스피커', eng: 'dynamic speaker' },
        ],
      },
      first_step: {
        name: '두려움 없는 첫걸음 (First Step)',
        templates: [
          'A hopeful indie pop track about starting a new journey. Putting on new [KEYWORD], walking into the unknown [AMBIENT].',
          'Facing my fears with a smile. Holding a shiny [KEYWORD] that opens the future, stepping onto the fresh [KEYWORD_2].',
          'A [ADJECTIVE] song about a fresh start. Leaving home with a backpack and a [KEYWORD], feeling excited and brave.',
          'The first page of a new chapter. Writing my goals down on a paper [KEYWORD], stepping forward under the bright morning sun.',
          'No more hesitation. Chasing my own path with a compass, walking past the crowded [KEYWORD_2] with confidence.',
        ],
        keywords: [
          { name: '새 운동화', eng: 'brand new shoes' },
          { name: '집 열쇠', eng: 'key of house' },
          { name: '가죽 다이어리', eng: 'leather diary' },
          { name: '종이 나침반', eng: 'paper compass' },
          { name: '새벽바람', eng: 'morning breeze' },
          { name: '매표소', eng: 'ticket box' },
          { name: '깨끗한 책상', eng: 'clean desk' },
          { name: '초록 잎사귀', eng: 'green leaf' },
        ],
      },
      broken_walls: {
        name: '한계를 깨부수기 (Break Limits)',
        templates: [
          'A heavy metal anthem about breaking limits. smashing a heavy [KEYWORD] against the concrete wall under the stormy [AMBIENT].',
          'Tearing down the old rules that held us back. Standing on the rubble of the [KEYWORD_2], holding a fiery [KEYWORD].',
          'A [ADJECTIVE] protest song. Shouting truths through a megaphone, marching forward with heavy footsteps in worn [KEYWORD].',
          'We will not be silenced. Guitar solos roaring like a tiger, breaking a wooden [KEYWORD_2] in half on the stage.',
          'Overcoming the impossible. Staring at the highest wall, taking a leap of faith while clutching a silver [KEYWORD] key.',
        ],
        keywords: [
          { name: '해머', eng: 'heavy hammer' },
          { name: '쇠사슬', eng: 'iron chains' },
          { name: '메가폰', eng: 'megaphone' },
          { name: '스파이크 슈즈', eng: 'running spikes' },
          { name: '권투 글러브', eng: 'boxing gloves' },
          { name: '균열이 간 벽', eng: 'cracked wall' },
          { name: '피니시 라인', eng: 'finish line' },
          { name: '웅장한 드럼', eng: 'roaring drum' },
        ],
      },
      victory: {
        name: '달콤한 승리와 결실 (Victory)',
        templates: [
          'An anthemic orchestral pop song about winning the final battle. Holding a golden [KEYWORD] high under the sparkling [AMBIENT].',
          'Wiping sweat and tears after a long race. Standing on the podium, looking at the cheering crowd with a [KEYWORD_2].',
          'A song of triumph and pride. Celebrating our hard work with grand [KEYWORD], smiling in the warm golden light.',
          'We made it to the top. Raising a glass of sweet juice, looking down at the city we conquered with a [ADJECTIVE] heart.',
          'A victorious march. Walking through the gate of honor, wearing a laurel wreath and holding a shiny [KEYWORD].',
        ],
        keywords: [
          { name: '금메달', eng: 'golden medal' },
          { name: '챔피언 트로피', eng: 'champion trophy' },
          { name: '샴페인 건배', eng: 'champagne toast' },
          { name: '월계관', eng: 'laurel wreath' },
          { name: '꽃가루', eng: 'flower shower' },
          { name: '위너 포디움', eng: 'winner podium' },
          { name: '관중의 환호', eng: 'cheering fans' },
          { name: '금빛 왕관', eng: 'golden crown' },
        ],
      },
    },
  },
  solitude: {
    name: '고독 & 새벽 (Solitude)',
    subcategories: {
      midnight_walk: {
        name: '한밤중의 산책 (Midnight Walk)',
        templates: [
          'A quiet lo-fi track about walking alone at midnight. Staring at a dim [KEYWORD] in the dark alleyway under the cold [AMBIENT].',
          'Silent streets, cool breeze. Wrapping a warm [KEYWORD] around my neck, listening to my own footsteps on the [KEYWORD_2].',
          'A [ADJECTIVE] night stroll. Watching my shadow stretch past a flickering [KEYWORD] under the dark sky.',
          'The city sleeps but I am awake. Walking along the empty river, staring at the reflection of starlight on a [KEYWORD_2].',
          'Walking past closed shops, keeping hands in pockets. Whispering a quiet song into the cold [AMBIENT] with a [KEYWORD].',
        ],
        keywords: [
          { name: '희미한 가로등', eng: 'dim streetlamp' },
          { name: '털 목도리', eng: 'wool muffler' },
          { name: '캄캄한 강물', eng: 'dark river' },
          { name: '그림자의 윤곽', eng: 'shadow outline' },
          { name: '찬 바람', eng: 'cold breeze' },
          { name: '문 닫은 가게', eng: 'closed shops' },
          { name: '헤드폰', eng: 'headphones' },
          { name: '초승달', eng: 'crescent moon' },
        ],
      },
      rainy_melancholy: {
        name: '비 내리는 밤 (Rainy Melancholy)',
        templates: [
          'A melancholic song about walking down a narrow [KEYWORD_2] under the pouring rain. Staring at [KEYWORD] sliding down the window pane.',
          'Pitter-patter of raindrops on a foggy glass. Holding a warm tea inside a room full of [KEYWORD], feeling a [ADJECTIVE] solitude.',
          'Stumbling upon a forgotten umbrella by the [KEYWORD_2]. Whispers of rain blending with a soft [KEYWORD] melody.',
          'A slow piano ballad about rain. Staring at puddles reflecting streetlamps, holding a wet [KEYWORD] under the gray [AMBIENT].',
          'The scent of rain on dry leaves. Watching the drops wash away dust on a [KEYWORD_2], feeling [ADJECTIVE] and peaceful.',
        ],
        keywords: [
          { name: '젖은 아스팔트', eng: 'wet pavement' },
          { name: '창문 유리', eng: 'window pane' },
          { name: '따뜻한 차', eng: 'warm tea' },
          { name: '우산 끝', eng: 'umbrella tip' },
          { name: '빗물 웅덩이', eng: 'rain puddle' },
          { name: '김이 서린 유리창', eng: 'fogged glass' },
          { name: '어두운 카페', eng: 'dim cafe' },
          { name: '회색 코트', eng: 'grey coat' },
        ],
      },
      insomnia: {
        name: '잠 못 드는 새벽 (Insomnia)',
        templates: [
          'A quiet piano track about being awake at 3 AM. Shadows dancing on the wall, staring at a ticking [KEYWORD] under a dim [KEYWORD_2].',
          'Silent streets, empty coffee shops. Watching the starlight through the window, thoughts floating like [KEYWORD] in the dark.',
          'A [ADJECTIVE] confession to the night sky. Whispering secret wishes to a cold [KEYWORD] under a moonlit room.',
          'Staring at the ceiling as hours pass. Listening to the quiet hum of a heater, looking at a dim [KEYWORD] in the corner.',
          'Insomnia keeping my mind running. Writing unsent letters on a paper [KEYWORD], watching the clock turn under the quiet [AMBIENT].',
        ],
        keywords: [
          { name: '벽면의 그림자', eng: 'wall shadow' },
          { name: '침대 옆 시계', eng: 'bedside clock' },
          { name: '물 한 잔', eng: 'cup of water' },
          { name: '스탠드 불빛', eng: 'desk lamp' },
          { name: '쓰다 만 일기', eng: 'half-written diary' },
          { name: '카세트테이프', eng: 'audio cassette' },
          { name: '천장의 무늬', eng: 'ceiling pattern' },
          { name: '빈 머그잔', eng: 'empty mug' },
        ],
      },
      shadows: {
        name: '방 안의 어둠 (Shadows)',
        templates: [
          'Looking at the long [KEYWORD] stretching across the empty floor. Silence filling the room, listening to a ticking [KEYWORD_2].',
          'An empty chair, a cold cup of tea, and floating [KEYWORD] in the air. A story of a [ADJECTIVE] loneliness that feels comfortable.',
          'Watching a candle flame flicker in the dark. Staring at the [KEYWORD] on the wall, wishing the night would last forever.',
          'Shadows playing tricks in the corner. Clutching a worn [KEYWORD] for comfort, staring at the dark [KEYWORD_2] in silence.',
          'A slow, melancholic guitar track. Watching the flame of a single [KEYWORD] melt away under the dim [AMBIENT].',
        ],
        keywords: [
          { name: '넘실거리는 촛불', eng: 'flickering candle' },
          { name: '빈 의자', eng: 'empty chair' },
          { name: '떠다니는 먼지', eng: 'dust motes' },
          { name: '시계초침 소리', eng: 'clock ticks' },
          { name: '빛바랜 책', eng: 'worn book' },
          { name: '닫힌 옷장', eng: 'closed closet' },
          { name: '어두운 구석', eng: 'dark corner' },
          { name: '식어버린 찻잔', eng: 'cold teacup' },
        ],
      },
      nostalgia: {
        name: '지나간 날의 추억 (Nostalgia)',
        templates: [
          'A nostalgic track about looking through old photos. Finding a dusty [KEYWORD] in an attic, remembering a [ADJECTIVE] smile.',
          'Staring at the fireplace as memories return. Holding a faded [KEYWORD_2], whispering your name under the quiet [AMBIENT].',
          'The sweet scent of the past. Stumbling upon a forgotten [KEYWORD] in a book, feeling a sudden wave of longing.',
          'A gentle acoustic ballad. Remembering a summer day while walking on the cold winter [KEYWORD_2], holding a old [KEYWORD].',
          'Time has passed but the feelings remain. Looking at a silver [KEYWORD] that once meant everything, standing in the dim [AMBIENT].',
        ],
        keywords: [
          { name: '오래된 사진', eng: 'old photograph' },
          { name: '벽난로 불빛', eng: 'fireplace glow' },
          { name: '잊혀진 장난감', eng: 'forgotten toy' },
          { name: '나무 상자', eng: 'wooden box' },
          { name: '괘종시계', eng: 'grandfather clock' },
          { name: '편지지의 향기', eng: 'letter scent' },
          { name: '말린 꽃송이', eng: 'dried flower' },
          { name: '황동 열쇠', eng: 'brass key' },
        ],
      },
      empty_streets: {
        name: '텅 빈 거리 (Empty Streets)',
        templates: [
          'Walking through the quiet streets after midnight. Only the sound of wind and a dim [KEYWORD] keeping me company.',
          'An empty bus stop, a cold bench. Staring at a distant neon sign through a foggy [KEYWORD_2] under the damp [AMBIENT].',
          'A [ADJECTIVE] song of an urban wanderer. Walking past locked doors, clutching a paper [KEYWORD] in my hand.',
          'No cars, no people, just silence. Stepping on dry leaves on the pavement, looking up at the cold [KEYWORD_2].',
          'A slow-tempo indie tune. Watching traffic lights change color in an empty intersection, wearing a worn [KEYWORD] coat.',
        ],
        keywords: [
          { name: '정류장 벤치', eng: 'bus stop bench' },
          { name: '네온사인', eng: 'neon sign' },
          { name: '젖은 콘크리트', eng: 'wet concrete' },
          { name: '종이컵', eng: 'paper cup' },
          { name: '낙엽 한 장', eng: 'autumn leaf' },
          { name: '시린 손 끝', eng: 'cold hands' },
          { name: '신호등', eng: 'traffic light' },
          { name: '어두운 골목', eng: 'dark alley' },
        ],
      },
      loneliness: {
        name: '나 혼자만의 침묵 (Loneliness)',
        templates: [
          'A quiet acoustic track about embracing loneliness. Sitting alone in a room, watching the sunset paint the [KEYWORD] orange.',
          'No phone calls, no letters. Listening to the silence in the house, staring at a blank [KEYWORD_2] under the dim room light.',
          'A [ADJECTIVE] melody of a solitary heart. Drinking coffee from a chipped mug, looking at an empty [KEYWORD] on the table.',
          'Feeling invisible in a crowded world. Retreating to a quiet corner, holding a worn [KEYWORD] book for company.',
          'A gentle piano ballad. Staring at a single candle melting down, feeling a peaceful yet [ADJECTIVE] solitude under the sky.',
        ],
        keywords: [
          { name: '커피 머그', eng: 'coffee mug' },
          { name: '빈 화면', eng: 'blank screen' },
          { name: '텅 빈 책', eng: 'empty book' },
          { name: '고요한 방', eng: 'silent room' },
          { name: '촛불 한 자루', eng: 'single candle' },
          { name: '돋보기안경', eng: 'reading glasses' },
          { name: '털양말', eng: 'woolen socks' },
          { name: '창밖 풍경', eng: 'window view' },
        ],
      },
      fading_lights: {
        name: '도시의 꺼지는 불빛 (Fading Lights)',
        templates: [
          'Watching the city lights turn off one by one. Standing on a rooftop, looking at the dark sky through a [KEYWORD] under the [AMBIENT].',
          'The last train leaving the station. Staring at the fading red taillights from the [KEYWORD_2], holding a cold [KEYWORD].',
          'A bittersweet song about the end of the night. Watching the stars disappear behind clouds, clutching a wet [KEYWORD].',
          'Daylight slowly breaking the dark. Staring at a dim [KEYWORD_2] flickering on the street, feeling a [ADJECTIVE] emptiness.',
          'A lo-fi guitar melody. Watching fog cover the distant bridge, sitting on a cold stone steps with a [KEYWORD].',
        ],
        keywords: [
          { name: '막차 열차', eng: 'last train' },
          { name: '옥상 전망', eng: 'rooftop view' },
          { name: '희미한 성단', eng: 'star cluster' },
          { name: '대교 불빛', eng: 'bridge lights' },
          { name: '젖은 보도블록', eng: 'wet sidewalk' },
          { name: '차가운 벤치', eng: 'cold bench' },
          { name: '심야버스', eng: 'night bus' },
          { name: '꺼져가는 네온사인', eng: 'fading neon' },
        ],
      },
      whispers: {
        name: '바람 속의 속삭임 (Whispers)',
        templates: [
          'A ghostly indie track about hearing whispers in the wind. Walking through a misty forest, holding a cold [KEYWORD] key.',
          'A voice calling from the dark. Following a faint sound to the edge of the [KEYWORD_2], feeling a [ADJECTIVE] shiver.',
          'Whispered secrets carried by the breeze. Staring at dry leaves swirling around an empty [KEYWORD] under the moonlight.',
          'An echo of a promise long forgotten. Listening to the wind rattle the [KEYWORD_2], holding a faded photo close.',
          'A slow-tempo melancholic tune. Wind blowing through the gaps of the window, carrying a scent of a old [KEYWORD].',
        ],
        keywords: [
          { name: '안개 낀 숲', eng: 'misty woods' },
          { name: '메아리', eng: 'echo' },
          { name: '흩날리는 나뭇잎', eng: 'swirling leaf' },
          { name: '종이연', eng: 'paper kite' },
          { name: '부드러운 바람', eng: 'soft wind' },
          { name: '늙은 소나무', eng: 'old pine' },
          { name: '빈티지 라디오', eng: 'vintage radio' },
          { name: '풍경 소리', eng: 'wind chime' },
        ],
      },
      melancholy_sea: {
        name: '쓸쓸한 밤바다 (Melancholy Sea)',
        templates: [
          'A dark acoustic ballad about standing by the cold night sea. Listening to waves crash, throwing a dry [KEYWORD] into the dark water.',
          'Cold sea breeze blowing through my hair. Walking on the wet sand, staring at a distant lighthouse through the [KEYWORD_2].',
          'A story of a broken heart by the shore. Staring at the black waves under the starry [AMBIENT], holding a wet [KEYWORD].',
          'Footprints in the sand disappearing with the tide. Looking at a forgotten seashell inside a [KEYWORD_2], feeling [ADJECTIVE].',
          'A melancholic guitar tune. Watching the moon reflect on the dark water, clutching a warm [KEYWORD] in my coat pocket.',
        ],
        keywords: [
          { name: '검은 파도', eng: 'black waves' },
          { name: '등대 불빛', eng: 'lighthouse beam' },
          { name: '젖은 모래사장', eng: 'wet sand' },
          { name: '조개껍데기', eng: 'seashell shell' },
          { name: '밤바람', eng: 'night breeze' },
          { name: '차가운 바닷물', eng: 'cold water' },
          { name: '표류목', eng: 'drift wood' },
          { name: '유리병', eng: 'glass bottle' },
        ],
      },
    },
  },
  fantasy: {
    name: '판타지 & 우주 (Fantasy)',
    subcategories: {
      cyberpunk: {
        name: '네온 도시 (Cyberpunk)',
        templates: [
          'A cyberpunk synth track about walking through neon-drenched streets under the rain. Holograms displaying a [KEYWORD] on building walls.',
          'Drowning in a high-tech city. Wearing a chrome coat, looking at a digital [KEYWORD] projected on a neon billboard under the [AMBIENT].',
          'A [ADJECTIVE] hacker in a digital matrix. Virtual dreams of a forgotten [KEYWORD] floating through cyber space.',
          'Neon lights reflecting on wet concrete. Walking past a cybernetic [KEYWORD_2], holding a glowing data [KEYWORD] key.',
          'A futuristic rock song. Flying cars zooming past high-rises, a digital voice whispering through a neural [KEYWORD] under the neon sky.',
        ],
        keywords: [
          { name: '네온사인', eng: 'neon lights' },
          { name: '홀로그램', eng: 'holograms' },
          { name: '사이버 임플란트', eng: 'cyber implants' },
          { name: '금속 바이저', eng: 'metallic visor' },
          { name: '크롬 코트', eng: 'chrome coat' },
          { name: '신경 커넥터', eng: 'neural connector' },
          { name: '전선 더미', eng: 'electric cable' },
          { name: '데이터 드라이브', eng: 'data drive' },
        ],
      },
      deep_space: {
        name: '깊은 우주로 (Deep Space)',
        templates: [
          'Drifting alone in a metal [KEYWORD]. Watching the Milky Way outside the glass, searching for a sparkling [KEYWORD_2] in the quiet vacuum.',
          'A spacesuit reflection of a distant planet. Floating without gravity, holding a memory of a warm [KEYWORD] under the alien starlight.',
          'A cosmic voyage through a [ADJECTIVE] galaxy. Space ship humming while chasing a neon [KEYWORD] in the void.',
          'An astronaut looking at a fading Earth. Clutching a worn physical [KEYWORD] inside a metal spaceship under the cold [AMBIENT].',
          'A dreamy synth track about stardust. Floating through a colorful nebula, holding a glowing [KEYWORD_2] made of alien crystals.',
        ],
        keywords: [
          { name: '우주선 캐빈', eng: 'spaceship cabin' },
          { name: '산소마스크', eng: 'oxygen mask' },
          { name: '금속 선체', eng: 'metal hull' },
          { name: '혜성의 꼬리', eng: 'comet tail' },
          { name: '성운', eng: 'nebula clouds' },
          { name: '우주 먼지', eng: 'cosmic dust' },
          { name: '우주 헬멧', eng: 'space helmet' },
          { name: '제어 패널', eng: 'control panel' },
        ],
      },
      magic_forest: {
        name: '신비한 마법 숲 (Magic Forest)',
        templates: [
          'Walking into a forest that glows in the dark. Magical flowers blooming around a mossy [KEYWORD], mist reflecting a [ADJECTIVE] light.',
          'Whispering spirits in the ancient trees. Following a glowing [KEYWORD_2] to find a hidden golden [KEYWORD] under the moon.',
          'An ancient spell written on a stone tablet. Fairies dancing around a bubbling [KEYWORD] inside a secret cave.',
          'A mystical folk ballad. Walking along a path covered with glowing mushrooms, holding a wooden [KEYWORD_2] that hums with magic.',
          'Encountering a mythical beast near the lake. Staring into its glowing eyes while holding a sacred [KEYWORD] under the starry night sky.',
        ],
        keywords: [
          { name: '발광 버섯', eng: 'glowing mushrooms' },
          { name: '요정의 불빛', eng: 'fairy lights' },
          { name: '수정 호수', eng: 'crystal lake' },
          { name: '고대 지팡이', eng: 'ancient staff' },
          { name: '엘프 잎사귀', eng: 'elven leaf' },
          { name: '마법 꽃', eng: 'magic flower' },
          { name: '보글거리는 샘', eng: 'bubbling pool' },
          { name: '황금 도토리', eng: 'golden acorn' },
        ],
      },
      apocalypse: {
        name: '종말 이후의 세계 (Apocalypse)',
        templates: [
          'A dark industrial track about a ruined world. Walking through ash and dust, wearing a heavy [KEYWORD] while acid rain falls.',
          'The last city on Earth. Staring at crumbling ruins from the top of the [KEYWORD_2], clutching a broken [KEYWORD] that holds memories.',
          'A [ADJECTIVE] story of survival in a wasteland. Fighting for water, holding a rusted [KEYWORD] under the red and dusty sky.',
          'Silence covering the empty metropolis. Watching weeds grow over forgotten cars, finding a worn [KEYWORD_2] inside a dusty store.',
          'A heavy, emotional ballad of the last human. Singing a final song to the empty skies, holding a glowing [KEYWORD] artifact.',
        ],
        keywords: [
          { name: '무너진 벽', eng: 'ruined walls' },
          { name: '방독면', eng: 'gas mask' },
          { name: '산성비', eng: 'acid rain' },
          { name: '녹슨 엔진', eng: 'rusted engine' },
          { name: '갈라진 틈새 풀', eng: 'weed cracks' },
          { name: '마른 모래바람', eng: 'dry dust' },
          { name: '고철 더미', eng: 'scrap metal' },
          { name: '부서진 드론', eng: 'broken drone' },
        ],
      },
      time_travel: {
        name: '시공간 여행 (Time Travel)',
        templates: [
          'A fast-paced synth track about a time traveler. Jumping through a glowing [KEYWORD] portal to witness history change.',
          'Rewriting the past to save a future love. Adjusting the dial of a clockwork [KEYWORD_2], holding a faded photo of a [KEYWORD].',
          'A [ADJECTIVE] journey through different eras. Walking past castles and cyber cities, wearing a retro [KEYWORD] coat under the sky.',
          'Lost in a time loop. Watching the same events repeat, staring at a ticking [KEYWORD_2] that holds a cosmic secret.',
          'A mysterious orchestral tune. Finding an ancient artifact that controls time, holding a golden [KEYWORD] key that glows brightly.',
        ],
        keywords: [
          { name: '포탈 게이트', eng: 'portal gate' },
          { name: '회중시계', eng: 'pocket watch' },
          { name: '태엽 장치', eng: 'clockwork gears' },
          { name: '빈티지 코트', eng: 'vintage coat' },
          { name: '시공간 지도', eng: 'timeline map' },
          { name: '나침반 바늘', eng: 'compass needle' },
          { name: '모래시계', eng: 'sandglass glass' },
          { name: '골동품 열쇠', eng: 'antique key' },
        ],
      },
      underwater_city: {
        name: '심해의 도시 (Sunken City)',
        templates: [
          'A dreamy, submerged ambient track about exploring a sunken city. Watching bioluminescent creatures swim past a mossy [KEYWORD].',
          'Walking through glass tunnels deep in the ocean. Staring at ancient ruins of the [KEYWORD_2], holding a glowing [KEYWORD] crystal.',
          'A [ADJECTIVE] siren song echoing through the deep. Following a blue light to a hidden temple, finding a golden [KEYWORD] key.',
          'Submarine hum in the dark abyss. Staring at giant sea creatures through the window, holding a heavy oxygen [KEYWORD] tank.',
          'A mysterious acoustic tune. Seaweed waving like trees in the current, finding a forgotten chest containing a silver [KEYWORD_2].',
        ],
        keywords: [
          { name: '유리 터널', eng: 'glass tunnels' },
          { name: '고대 유적', eng: 'ancient ruins' },
          { name: '야광 산호', eng: 'glow coral' },
          { name: '기포 기둥', eng: 'bubble column' },
          { name: '청동 문', eng: 'bronze door' },
          { name: '조개껍데기', eng: 'sea shell' },
          { name: '잠수 헬멧', eng: 'diving helmet' },
          { name: '해초 숲', eng: 'seaweed forest' },
        ],
      },
      steampunk: {
        name: '스팀펑크 비행선 (Steampunk)',
        templates: [
          'An energetic folk-rock song about a steampunk airship. Propellers roaring, looking through brass binoculars at a floating [KEYWORD].',
          'Flying above the clouds in a steam-powered ship. Wearing leather goggles, holding a copper [KEYWORD_2] under the warm afternoon sun.',
          'A [ADJECTIVE] inventor building a giant machine. Steam rising from copper pipes, adjusting gears with a metal [KEYWORD].',
          'An adventure to a floating island. Holding a paper map and a clockwork [KEYWORD_2], navigating through stormy winds.',
          'A grand journey through the skies. Airship docking at a floating city, carrying a wooden trunk filled with [KEYWORD].',
        ],
        keywords: [
          { name: '증기 엔진', eng: 'steam engine' },
          { name: '구리 파이프', eng: 'copper pipe' },
          { name: '가죽 고글', eng: 'leather goggles' },
          { name: '황동 톱니바퀴', eng: 'brass gears' },
          { name: '비행선', eng: 'flying airship' },
          { name: '석탄 화로', eng: 'coal furnace' },
          { name: '금속 레버', eng: 'metal lever' },
          { name: '오일 램프', eng: 'oil lamp' },
        ],
      },
      mythology: {
        name: '고대 신화 & 전설 (Mythology)',
        templates: [
          'A grand orchestral track about a battle of gods. Thunder roaring, holding a legendary sword made of a [KEYWORD] stone.',
          'An ancient temple hidden in the mountains. Climbing stone steps, looking at carvings of a [KEYWORD_2] under the golden sunset.',
          'A [ADJECTIVE] bard singing of ancient kings. Strumming a wooden harp, telling tales of a golden [KEYWORD] that ruled the world.',
          'A mystical ritual under the full moon. Priests chanting in ancient tongues around a stone altar, holding a sacred [KEYWORD_2].',
          'Chasing a mythical bird through the clouds. Finding a single glowing feather of a [KEYWORD], feeling a legendary power.',
        ],
        keywords: [
          { name: '제단', eng: 'stone altar' },
          { name: '성배', eng: 'holy chalice' },
          { name: '전설의 검', eng: 'magic sword' },
          { name: '황금 양털', eng: 'gold fleece' },
          { name: '대리석 기둥', eng: 'marble pillar' },
          { name: '빛나는 활', eng: 'glowing bow' },
          { name: '고대 양장본', eng: 'ancient scroll' },
          { name: '올리브 가지', eng: 'olive branch' },
        ],
      },
      alien_planet: {
        name: '외계 행성 탐험 (Alien Planet)',
        templates: [
          'A strange, atmospheric synth track. Walking on purple grass under two moons, holding a scanner to check an alien [KEYWORD].',
          'Gravity-defying plants floating in the air. Staring at an active volcano that shoots blue fire from the top of the [KEYWORD_2].',
          'A [ADJECTIVE] explorer contacting alien life. Whispering greetings to a glowing creature, holding out a shiny [KEYWORD] as a gift.',
          'Spaceship landed on a red desert. Taking soil samples inside a test tube, wearing a heavy [KEYWORD_2] spacesuit under the sky.',
          'A dreamy cosmic melody. Starlight shining in multiple colors, watching a strange liquid metal [KEYWORD] flow down a valley.',
        ],
        keywords: [
          { name: '중력장', eng: 'gravity field' },
          { name: '두 개의 달', eng: 'dual moons' },
          { name: '보랏빛 토양', eng: 'purple soil' },
          { name: '발광 크리스탈', eng: 'glass crystal' },
          { name: '시험관', eng: 'test tube' },
          { name: '우주 방사선', eng: 'cosmic rays' },
          { name: '금속 스캐너', eng: 'metal scanner' },
          { name: '방열 슈트', eng: 'thermal suit' },
        ],
      },
      dreamscape: {
        name: '꿈속의 몽환 세계 (Dreamscape)',
        templates: [
          'A surreal, dreamy track about walking in a world of dreams. Gravity fading, watching stairs float up to a cloudy [KEYWORD].',
          'Walking through doors that lead to nowhere. Finding a mirror that shows a forgotten memory of a [KEYWORD_2] under a pink sky.',
          'A [ADJECTIVE] lullaby of a dream traveler. Flying through clouds of cotton candy, holding a glowing [KEYWORD] balloon.',
          'Clock faces melting on trees. Listening to the quiet whisper of a shadow, holding a key that unlocks the next [KEYWORD_2].',
          'A beautiful, floating piano melody. Walking past floating islands under a starry sky, catching falling stardust with a [KEYWORD].',
        ],
        keywords: [
          { name: '공중 계단', eng: 'floating stairs' },
          { name: '거울 수면', eng: 'mirror surface' },
          { name: '솜사탕 구름', eng: 'cotton clouds' },
          { name: '네온 풍선', eng: 'neon balloons' },
          { name: '황금 열쇠', eng: 'gold key' },
          { name: '종이 날개', eng: 'paper wings' },
          { name: '시계 바늘', eng: 'clock faces' },
          { name: '별가루 길', eng: 'stardust path' },
        ],
      },
    },
  },
  nature: {
    name: '계절 & 자연 (Seasons & Nature)',
    subcategories: {
      spring_breeze: {
        name: '따스한 봄바람 (Warm Spring Breeze)',
        templates: [
          'A song filled with the scent of [KEYWORD] carried by a warm spring breeze. Whispering secrets under the [AMBIENT], feeling the soft touch of new beginnings.',
          'Walking down the sunny [KEYWORD_2] as a gentle breeze shakes the trees. Holding a beautiful [KEYWORD] and smiling in the [ADJECTIVE] sunlight.',
          'Under the [AMBIENT], dreams of spring start to bloom like a delicate [KEYWORD]. A story of hope and warmth after a long cold winter.',
          'Feeling the gentle touch of spring wind on my cheeks. Finding a small [KEYWORD] hiding under the grass, feeling [ADJECTIVE] and peaceful.',
          'A light acoustic melody about a lazy afternoon with spring breeze. Sitting on the grass with a [KEYWORD] in hand, staring at the clear blue [AMBIENT].',
        ],
        keywords: [
          { name: '따스한 바람', eng: 'warm wind' },
          { name: '꽃봉오리', eng: 'flower bud' },
          { name: '자전거 도로', eng: 'bicycle path' },
          { name: '노란 돗자리', eng: 'yellow picnic blanket' },
          { name: '부드러운 스웨터', eng: 'soft sweater' },
          { name: '잔디밭', eng: 'green lawn' },
          { name: '따뜻한 커피', eng: 'warm coffee' },
          { name: '나비 날개', eng: 'butterfly wing' },
        ],
      },
      cherry_blossom: {
        name: '흩날리는 벚꽃 (Cherry Blossoms)',
        templates: [
          'A dreamy romantic song about walking under falling [KEYWORD]. Pink petals dancing in the [AMBIENT], keeping a sweet promise made under the cherry blossoms.',
          'A love story blooming under the cherry blossom trees. Laughing together at the [KEYWORD_2] while catching a drifting [KEYWORD].',
          'Pink snow falling from the sky under the starry [AMBIENT]. Staring at your shining eyes while holding a precious [KEYWORD].',
          'A bittersweet memory of a spring day. Stepping on the pink petals along the [KEYWORD_2], clutching a faded [KEYWORD] that brings back your smile.',
          'Strolling through a street filled with cherry blossoms. Hum of a [ADJECTIVE] song, holding a fresh [KEYWORD] under the warm spring sky.',
        ],
        keywords: [
          { name: '분홍 꽃잎', eng: 'pink petals' },
          { name: '피크닉 도시락', eng: 'picnic lunch' },
          { name: '삼각대', eng: 'camera tripod' },
          { name: '종이컵', eng: 'paper cup' },
          { name: '분홍 리본', eng: 'pink ribbon' },
          { name: '오래된 벤치', eng: 'old bench' },
          { name: '봄날의 햇살', eng: 'spring sun' },
          { name: '벚나무 가지', eng: 'cherry branch' },
        ],
      },
      spring_rain: {
        name: '촉촉한 봄비 (Gentle Spring Rain)',
        templates: [
          'A melancholic acoustic track about a quiet spring rain tapping on the window. Feeling the warmth of [KEYWORD] while listening to the raindrops under the [AMBIENT].',
          'Strolling down the wet [KEYWORD_2] under a shared umbrella. Small green leaves drinking the spring rain, holding a [KEYWORD] close to my chest.',
          "The scent of wet soil and fresh grass. Finding a blooming [KEYWORD] under the [AMBIENT], washing away last winter's [ADJECTIVE] sadness.",
          'Sitting in a cozy cafe, watching the spring rain fall on the [KEYWORD_2]. Writing down old stories on a [KEYWORD] under the gray sky.',
          'A gentle piano ballad celebrating the healing spring rain. Watching the drops polish a shiny [KEYWORD] under the quiet [AMBIENT].',
        ],
        keywords: [
          { name: '장화', eng: 'rain boot' },
          { name: '초록 새싹', eng: 'green sprout' },
          { name: '젖은 흙', eng: 'wet dirt' },
          { name: '투명 우산', eng: 'clear umbrella' },
          { name: '편지 한 장', eng: 'paper letter' },
          { name: '창문 유리', eng: 'window glass' },
          { name: '빗방울 동심원', eng: 'drop ring' },
          { name: '축축한 도로', eng: 'damp road' },
        ],
      },
      summer_sea: {
        name: '푸른 여름 바다 (Sunny Summer Sea)',
        templates: [
          'A refreshing, high-energy track about running towards the blue sea. Sticking our feet in the [KEYWORD_2], throwing a colorful [KEYWORD] into the waves.',
          'Salty breeze, hot sunshine, and a vast ocean. Collecting pretty [KEYWORD] on the sand under the bright [AMBIENT] with friends.',
          'A summer romance by the beach. Watching the sunset paint the sea pink, sharing a cool [KEYWORD] at the edge of the [KEYWORD_2].',
          'Diving into the refreshing cool water. Leaving our worries on the hot sand, holding a shiny [KEYWORD] under the sunny [AMBIENT].',
          'Screaming our dreams to the endless ocean horizon. A [ADJECTIVE] summer melody, drawing our initials on the sand with a [KEYWORD].',
        ],
        keywords: [
          { name: '백사장', eng: 'sandy beach' },
          { name: '조개껍데기 백', eng: 'seashell bag' },
          { name: '시원한 주스', eng: 'cold juice' },
          { name: '비치 파라솔', eng: 'beach umbrella' },
          { name: '선글라스', eng: 'sunglasses' },
          { name: '수영복', eng: 'swimming suit' },
          { name: '하얀 파도', eng: 'white waves' },
          { name: '서핑보드', eng: 'surfboard' },
        ],
      },
      summer_night: {
        name: '낭만적인 여름밤 (Romantic Summer Night)',
        templates: [
          'A dreamy synth-pop song about walking under the starry summer night sky. The sound of [KEYWORD_2] echoing, holding a cold [KEYWORD] to cool down.',
          'Sitting on the grass, watching fireflies dance in the dark. Whispering secret wishes under the warm [AMBIENT], keeping a precious [KEYWORD].',
          'A city summer night rooftop party. City lights twinkling like a distant [KEYWORD], feeling [ADJECTIVE] and free under the midnight sky.',
          'Walking along the quiet beach at night. Footprints washed away by the tide, looking at the dark sky while holding a glowing [KEYWORD].',
          'Hum of a distant guitar melody. Spending a [ADJECTIVE] summer night around a glowing [KEYWORD] with laughter echoing.',
        ],
        keywords: [
          { name: '여름철 별자리', eng: 'summer star' },
          { name: '캔맥주', eng: 'cold beer' },
          { name: '개똥벌레', eng: 'firefly light' },
          { name: '캠핑 랜턴', eng: 'camping lantern' },
          { name: '반바지', eng: 'cotton shorts' },
          { name: '바닷가 모닥불', eng: 'beach bonfire' },
          { name: '풀벌레 소리', eng: 'grass cricket' },
          { name: '별빛 길', eng: 'starlight path' },
        ],
      },
      summer_shower: {
        name: '시원한 소나기 (Refreshing Summer Shower)',
        templates: [
          'A sudden summer shower drenching the hot city streets. Running under the roof of the [KEYWORD_2], laughing while holding a wet [KEYWORD].',
          'Cool raindrops breaking the summer heat. Staring at the reflection of neon lights on the wet [KEYWORD_2], holding a [KEYWORD] under the sky.',
          'A refreshing song about a sudden rain clearing the dusty air. Dancing in the street under the [AMBIENT] with a [ADJECTIVE] feeling.',
          'Taking shelter from a heavy shower. Sharing a warm look inside a small store, holding a damp [KEYWORD] under the [AMBIENT].',
          'Sunlight breaking through the rain clouds, creating a rainbow. Finding a wet [KEYWORD] on the street, feeling happy and [ADJECTIVE].',
        ],
        keywords: [
          { name: '갑작스런 비', eng: 'sudden rain' },
          { name: '아스팔트 냄새', eng: 'concrete smell' },
          { name: '가게 처마', eng: 'store roof' },
          { name: '물웅덩이', eng: 'water puddle' },
          { name: '하얀 김', eng: 'white vapor' },
          { name: '젖은 머리칼', eng: 'wet hair' },
          { name: '천둥소리', eng: 'thunder sound' },
          { name: '젖은 운동화', eng: 'wet sneakers' },
        ],
      },
      autumn_leaves: {
        name: '쓸쓸한 단풍 (Melancholic Fall Leaves)',
        templates: [
          'A melancholic acoustic track about walking on a path covered with crunchy leaves. Holding a dry [KEYWORD] in my hand under the [AMBIENT].',
          'Fading colors of autumn. Staring at the falling [KEYWORD] at the quiet park, remembering a [ADJECTIVE] farewell under the chilly wind.',
          'A lonely stroll along the crimson [KEYWORD_2]. Writing a letter to a past lover, pressing a beautiful [KEYWORD] inside a diary.',
          'The scent of autumn in the air. Stepping on golden leaves on the [KEYWORD_2], holding a [KEYWORD] that brings back warm memories.',
          'A warm piano ballad about the passing season. Watching a single [KEYWORD] float away in the autumn creek under the quiet [AMBIENT].',
        ],
        keywords: [
          { name: '단풍잎', eng: 'maple leaf' },
          { name: '은행잎', eng: 'ginkgo leaf' },
          { name: '마른 나뭇가지', eng: 'dry branch' },
          { name: '가죽 수첩', eng: 'leather notebook' },
          { name: '갈색 코트', eng: 'brown coat' },
          { name: '울 목도리', eng: 'woolen scarf' },
          { name: '도토리', eng: 'acorn shell' },
          { name: '책갈피', eng: 'book marker' },
        ],
      },
      autumn_sunset: {
        name: '노을빛 가을 하늘 (Autumn Sunset Sky)',
        templates: [
          'A beautiful indie song about staring at the deep orange autumn sunset. Standing on the [KEYWORD_2], holding a warm [KEYWORD] in the cool air.',
          'Golden rays painting the city in warm colors. Staring at the sky under the quiet [AMBIENT], thinking of you while holding a [KEYWORD].',
          'A peaceful walk under the crimson sky. Watching shadows grow longer on the [KEYWORD_2], holding a [KEYWORD] with a [ADJECTIVE] heart.',
          'The sky burning in purple and orange. Whispering a silent goodbye to the day, looking at the first star while keeping a [KEYWORD] safe.',
          'A cozy acoustic tune about an autumn evening. Watching the sky fade to night, drinking a hot [KEYWORD] under the calm [AMBIENT].',
        ],
        keywords: [
          { name: '저녁노을', eng: 'sunset cloud' },
          { name: '따뜻한 코코아', eng: 'hot cocoa' },
          { name: '카메라 뷰파인더', eng: 'camera frame' },
          { name: '주황색 조명', eng: 'orange lights' },
          { name: '지붕 창문', eng: 'roof window' },
          { name: '한적한 도로', eng: 'empty road' },
          { name: '종이비행기', eng: 'paper plane' },
          { name: '부드러운 숄', eng: 'soft shawl' },
        ],
      },
      autumn_wind: {
        name: '낙엽 타는 바람 (Chilly Autumn Wind)',
        templates: [
          'A chilly autumn wind blowing through the empty streets. Wrapping a scarf tight, holding a [KEYWORD] while walking along the [KEYWORD_2].',
          'The rustling sound of dry leaves in the wind. A lonely melody carrying the scent of [KEYWORD] under the gray and cloudy [AMBIENT].',
          'Watching the last leaves fall from the trees. Feeling the chilly air on my face, looking at a forgotten [KEYWORD] on the park bench.',
          'A [ADJECTIVE] song about the wind that welcomes winter. Whispering secrets to the cold wind, holding a fading [KEYWORD] tight.',
          'Walking past a dim streetlamp on a windy autumn night. Listening to the wind howl, carrying thoughts of a [KEYWORD] under the starry sky.',
        ],
        keywords: [
          { name: '찬바람', eng: 'cold wind' },
          { name: '마른 낙엽', eng: 'dry leaves' },
          { name: '모닥불 연기', eng: 'camp fire' },
          { name: '모직 재킷', eng: 'wool jacket' },
          { name: '군고구마', eng: 'hot potato' },
          { name: '풍경', eng: 'wind chime' },
          { name: '우체통', eng: 'mailbox box' },
          { name: '갈색 부츠', eng: 'brown boots' },
        ],
      },
      winter_snow: {
        name: '새하얀 첫눈 (Pure White Snow)',
        templates: [
          'A sparkling winter song about the first snow falling from the sky. Making a small [KEYWORD] under the white [AMBIENT], wishing for a happy year.',
          'Pure white snow covering the busy city streets. Footprints on the [KEYWORD_2] made by two people holding a warm [KEYWORD] together.',
          'Snowflakes landing softly on my eyelashes. Looking up at the gray sky under the [AMBIENT], holding a [KEYWORD] with gloved hands.',
          'A romantic winter ballad. Watching the snow turn the world into a fairy tale, writing your name on the snow-covered [KEYWORD_2].',
          'A cozy holiday tune. Snow piling up outside the window, watching a beautiful [KEYWORD] melt on my palm under the warm room lights.',
        ],
        keywords: [
          { name: '함박눈', eng: 'snow flakes' },
          { name: '눈사람', eng: 'snow man' },
          { name: '빨간 털장갑', eng: 'red mittens' },
          { name: '방한화', eng: 'winter boots' },
          { name: '눈뭉치', eng: 'snow ball' },
          { name: '귀마개', eng: 'earmuffs' },
          { name: '회색 구름', eng: 'grey clouds' },
          { name: '가로등 불빛', eng: 'street lamp' },
        ],
      },
      winter_hearth: {
        name: '따뜻한 벽난로 (Cozy Winter Hearth)',
        templates: [
          'A cozy acoustic track about staying warm inside on a freezing day. Listening to the crackling fire, drinking a hot [KEYWORD] under the [AMBIENT].',
          'Wrapping a thick blanket around my shoulders. Reading a book by the fireplace, keeping a precious [KEYWORD] close under the warm glow.',
          'A peaceful winter evening inside a cabin. The sound of wind outside, sharing a sweet [KEYWORD] around the warm hearth with family.',
          'Melting the cold snow off our hands. Staring at the dancing orange flames, holding a warm [KEYWORD] with a [ADJECTIVE] smile.',
          'A sweet lullaby about a cozy winter home. Starlight shining through the window, resting my head near the crackling [KEYWORD] fire.',
        ],
        keywords: [
          { name: '통나무', eng: 'wood log' },
          { name: '주황빛 불꽃', eng: 'orange flame' },
          { name: '양털 담요', eng: 'wool blanket' },
          { name: '핫초코', eng: 'hot chocolate' },
          { name: '벽난로 집게', eng: 'fireplace tool' },
          { name: '흔들의자', eng: 'rocking chair' },
          { name: '뜨개 양말', eng: 'knit socks' },
          { name: '군고구마', eng: 'sweet potato' },
        ],
      },
      winter_wind: {
        name: '시린 겨울 바람 (Cold Winter Wind)',
        templates: [
          'A cold winter wind blowing through the empty valley. Footsteps echoing on the frozen [KEYWORD_2], holding a [KEYWORD] tightly in my coat.',
          'A bittersweet song about a lonely winter night. Frost forming on the window, watching a single [KEYWORD] freeze under the [AMBIENT].',
          'The sound of harsh wind howling outside. Remembering your warm embrace while holding a cold [KEYWORD] in an empty, silent room.',
          'Walking on the icy [KEYWORD_2] with heavy footsteps. Shivering in the [ADJECTIVE] cold, looking for a distant light with a [KEYWORD].',
          'A melancholic indie song. Chasing a breath that turns white in the winter air, staring at the bleak sky with a [KEYWORD].',
        ],
        keywords: [
          { name: '서리 낀 창문', eng: 'frost window' },
          { name: '하얀 입김', eng: 'cold breath' },
          { name: '빙판길', eng: 'ice pavement' },
          { name: '두꺼운 코트', eng: 'thick coat' },
          { name: '은색 열쇠', eng: 'silver key' },
          { name: '고요한 길', eng: 'silent street' },
          { name: '따뜻한 차', eng: 'hot tea' },
          { name: '얼어붙은 호수', eng: 'frozen lake' },
        ],
      },
    },
  },
};

// --- 2.1 Local Lyrics Style Templates Database ---
const LYRICS_STYLE_TEMPLATES = {
  poetic: {
    // Ballad / Acoustic
    love: {
      verse1:
        '바람이 불어오는 길목에 서서\n네가 남겨두고 간 [KEYWORD](을)를 들여다봐.\n익숙한 발걸음 소리 들릴 것만 같은데\n[AMBIENT] 아래서 흐려지는 우리 기억.',
      chorus:
        '내 마음에 핀 꽃처럼 붉게 물들던 너\n아직도 내 귓가엔 너의 목소리 맴도는데\n그리움이 머무는 [KEYWORD_2] 언덕 위에서\n오늘도 너의 이름을 혼잣말로 불러본다.',
      verse2:
        '서랍 속에 숨겨둔 편지 한 장처럼\n꺼내볼 때마다 눈물 짓게 만드는 이름.\n참 따뜻했던 [KEYWORD](와)과 함께한 날들\n이제는 돌아갈 수 없는 꿈이 되었네.',
      bridge:
        '후회로 가득한 어젯밤 꿈속에서도\n너는 여전히 환하게 웃고만 있었어\n이 슬픈 [AMBIENT] 속에서 널 보낼 수 있을까.',
      outro:
        '차갑게 불어오는 내 마음에\n마지막 약속으로 남은 [KEYWORD]\n이젠 안녕, 나의 따뜻했던 봄날.',
    },
    life: {
      verse1:
        '오늘 하루도 참 고단했었지\n무거운 가방을 내려놓고 창밖을 봐.\n[KEYWORD](을)를 꼭 쥔 손끝에 닿는 온기\n[AMBIENT] 속에 길을 잃은 나를 안아줘.',
      chorus:
        '울어도 괜찮아, 쓰러져도 괜찮아\n너의 아픔을 달래줄 노래가 여기 있으니\n어두운 밤이 지나고 밝아올 [KEYWORD_2] 아침엔\n다시 한번 미소 지을 수 있을 거야.',
      verse2:
        '바쁘게 걷는 사람들 틈바구니 속에\n나 혼자만 멈춰 서 있는 것 같을 때\n오래된 [KEYWORD](을)를 보며 잠시 쉬어가며\n마음의 빈자리를 가만히 채워본다.',
      bridge:
        '거센 바람이 앞을 가로막을 때도\n내 곁을 지켜준 소중한 기억들이 있어\n이 [AMBIENT] 속에서도 한 걸음 내딛을 수 있길.',
      outro: '소소했던 나의 하루가\n[KEYWORD_2](이)라는 위로로 가득하길.',
    },
    passion: {
      verse1:
        '달려가는 시간 끝에 서서\n우리의 꿈과 [KEYWORD](을)를 가슴에 품어.\n차가운 현실이 발걸음을 붙잡아도\n[AMBIENT] 아래 타오르는 불씨.',
      chorus:
        '더 높이 날아가자, 한계를 뛰어넘어\n우리 청춘의 푸른 빛을 세상에 보여줘\n거친 세상 속 [KEYWORD_2] 언덕을 향해\n포기하지 않고 달릴 거야, 영원히.',
      verse2:
        '넘어지고 쓰러지는 날이 많았지만\n그 상처는 오히려 우리를 단단하게 해.\n눈물 어린 눈에 비친 [KEYWORD]의 약속\n다시 한번 힘을 내어 흙을 털어내.',
      bridge:
        '어둠이 아무리 짙게 깔려도\n우리가 함께라면 두려울 건 전혀 없어\n이 뜨거운 [AMBIENT] 속에서 심장이 뛰는 한.',
      outro: '끝나지 않을 우리의 여정\n[KEYWORD_2](을)를 향해 힘차게 달려가.\n청춘은 지금부터야.',
    },
    solitude: {
      verse1:
        '깊은 새벽, 시계 초침 소리만 가득한 방\n홀로 남겨진 고독과 [KEYWORD]의 무게.\n차가운 공기 속에 스며드는 생각들\n[AMBIENT] 속에 가라앉는 외로움.',
      chorus:
        '어두운 밤하늘에 길을 잃어버린 별 하나\n아무도 대답 없는 침묵의 방 안에서\n쓸쓸히 깜빡이는 [KEYWORD_2] 불빛 아래\n나만의 아픈 고백을 나직이 읊조린다.',
      verse2:
        '잊혀진 기억 속의 사진첩을 펼치듯\n하나씩 떠올리는 지난날의 후회들.\n가슴속 깊이 묻어둔 [KEYWORD]의 상처가\n차가운 바람을 타고 다시 찾아오네.',
      bridge:
        '외로움이 나를 삼켜버릴 듯 덮쳐와도\n홀로 견디는 이 시간 끝에 빛이 있겠지\n이 적막한 [AMBIENT] 속에서 눈을 감으면.',
      outro:
        '차갑게 흐르는 새벽 공기 속에\n어둠 속 스며드는 [KEYWORD_2]\n나직한 한숨으로 마무리되는 밤.',
    },
    fantasy: {
      verse1:
        '은빛 안개 낀 미지의 숲을 지나\n오래된 전설 속 [KEYWORD](을)를 찾아 떠나.\n시간이 멈춘 신비로운 공간 속에서\n[AMBIENT] 아래 펼쳐진 환상의 우주.',
      chorus:
        '차원 너머 날아오르는 하얀 날개처럼\n우리가 상상했던 그 먼 세계로 가자\n별빛이 흐르는 [KEYWORD_2] 은하수 위에서\n영원한 마법의 노래를 함께 부르자.',
      verse2:
        '유리 병에 담긴 우주의 먼지들\n손끝에 닿으면 펼쳐지는 오로라.\n신비로운 주문을 품은 [KEYWORD]와 함께\n현실의 벽을 깨고 새로운 세상을 만나.',
      bridge:
        '중력을 벗어나 우주 끝까지 날아갈 때\n신비한 마법이 우리를 감싸 안아줄 거야\n이 우주적인 [AMBIENT] 속에서 기적이 일어나길.',
      outro: '환상 속에 펼쳐진 보랏빛 우주\n나의 소중한 [KEYWORD_2]\n꿈결 속으로 사라지는 멜로디.',
    },
    nature: {
      verse1:
        '나뭇잎 사이로 내리쬐는 오후의 햇살\n지저귀는 새들과 [KEYWORD]의 노랫소리.\n숲길을 따라 걷는 아늑한 시간 속에\n[AMBIENT] 아래 피어나는 들꽃들의 향기.',
      chorus:
        '불어오는 계절의 바람을 따라서\n푸르른 자연의 품속으로 깊이 들어가\n눈부시게 빛나는 [KEYWORD_2] 풍경 속에서\n이 아름다운 계절의 순간을 노래하자.',
      verse2:
        '물방울 똑똑 떨어지는 비 갠 아침\n상쾌한 흙내음과 풀벌레 소리.\n대지에 피어나는 초록빛 [KEYWORD]와 함께\n지친 마음의 피로를 자연스레 씻어내.',
      bridge:
        '계절의 순리대로 피고 지는 꽃들처럼\n우리 마음의 슬픔도 자연스레 흘러가리\n이 평화로운 [AMBIENT] 속에서 잠시 쉬어가길.',
      outro:
        '자연의 품에 기대어 눈을 감고\n불어오는 계절의 바람과 [KEYWORD_2]\n평화로운 자연의 자장가.',
    },
  },
  groovy: {
    // R&B / Hip-hop
    love: {
      verse1:
        'Yeah, 어두운 방안 조명은 Low\n네 생각에 또 [KEYWORD] 위를 서성여 내 발걸음.\n비트 위에 섞이는 짙은 숨소리\n[AMBIENT] 불빛 아래 우린 어디로 가는지.',
      chorus:
        'Oh baby, 귓가에 맴도는 네 멜로디\n내 심장을 흔들어놓은 [KEYWORD_2]의 밤\n다시 한번 내 손을 잡아 줘, Tonight\n이 R&B 그루브 속에 널 가둬두고 싶어.',
      verse2:
        '너와 나눴던 카톡 대화창 위로\n의미 없는 말들과 지워진 [KEYWORD].\n차갑게 가라앉은 우리 사이의 바이브\n다시 핫하게 되돌릴 수는 없는지 묻고 있어.',
      bridge:
        '네가 떠난 빈자리, 비트의 메아리\n아직도 잊지 못해 난 여기 이 자리\n이 [AMBIENT] 아래 너와 나누던 그 입맞춤.',
      outro: '네 목소릴 찾아 헤매는 밤\n나의 [KEYWORD], 그렇게 Fade out.',
    },
    life: {
      verse1:
        '지친 발걸음 퇴근길의 셔틀버스 안\n헤드폰을 꽂고 [KEYWORD](으)로 세상을 차단해.\n고민 가득한 내 머릿속의 라임들\n[AMBIENT] 속에 흘러가는 어두운 도시의 불빛.',
      chorus:
        '난 내 갈 길을 가, 누구라 해도 날 못 막아\n힘겨운 하루 끝에 외치는 나의 소울 바이브\n[KEYWORD_2]를 딛고 일어설 내일 아침엔\n새롭게 비상할 내 모습을 지켜봐 봐.',
      verse2:
        '어깨를 짓누르는 현실의 가짜 위로들\n난 귀를 닫고 비트 위에 진심을 적어내.\n거친 세상 속 나만의 무기 [KEYWORD]\n이 라임과 리듬이 결국 날 증명할 테니까.',
      bridge:
        '가끔 주저앉아 다 포기하고 싶을 때\n날 굳건히 세워준 가슴속 뜨거운 비트\n이 [AMBIENT] 속에 스며드는 나의 진솔한 고백.',
      outro: '내 삶은 나만의 그루브로 흘러가\n더 찬란히 빛날 [KEYWORD_2]\nKeep it real, my life.',
    },
    passion: {
      verse1:
        'Mic Check, One Two, 달리기 시작해\n가슴에 품은 뜨거운 [KEYWORD]와 이 비트.\n포기란 단어는 내 사전에 없어\n[AMBIENT] 아래 심장을 두드리는 808 드럼.',
      chorus:
        '더 높이 올라가, 거침없이 터트려\n우리의 무대 위에서 청춘의 랩을 뱉어\n거친 바다 끝 [KEYWORD_2](을)를 넘어서\n승리를 향해 달릴 뿐이야, We never stop.',
      verse2:
        '넘어지고 쓰러지는 날이 많았지만\n그 상처는 오히려 우리를 단단하게 해.\n내 가슴 깊이 새겨둔 [KEYWORD]의 신념\n이 랩과 플로우로 세상을 뒤집어놓을 테니.',
      bridge:
        '한계라는 장벽을 무참히 깨부수고\n우리가 써 내려갈 청춘의 금빛 역사\n이 폭발적인 [AMBIENT] 속에서 소리쳐봐.',
      outro:
        '우리의 청춘은 멈추지 않아\n저 높은 [KEYWORD_2](을)를 향해 플로우를 타\nTurn up the volume!',
    },
    solitude: {
      verse1:
        '새벽 두 시, 홀로 켜진 모니터 앞\n비트 없는 방안에 깔리는 [KEYWORD]의 어둠.\n라디오 소리도 쓸쓸히 흩어지는 이 시간\n[AMBIENT] 속에 가라앉는 고독한 영혼.',
      chorus:
        '아무도 내 목소릴 듣지 못하는 밤\n쓸쓸한 808 드럼 패드 위에 눈물을 적셔\n내 귓가를 스치는 [KEYWORD_2] 메아리 속에\n끝없는 외로움을 가사로 적어 내린다.',
      verse2:
        '오래된 기억들이 먼지처럼 내려앉아\n가슴 속 상처를 들쑤시는 쓰라린 생각들.\n날 잡아줄 손길 없는 어두운 방, [KEYWORD]\n결국 난 음악 속에 숨어 슬픔을 뱉어내.',
      bridge:
        '적막함이 온 몸을 차갑게 옥죄어와도\n난 이 비트 위에서 내 슬픈 영혼을 달래\n이 차가운 [AMBIENT] 속에서 눈물이 멈출 때까지.',
      outro: '새벽 공기 속에 흩어지는 연기처럼\n멀어지는 너의 [KEYWORD_2]',
    },
    fantasy: {
      verse1:
        '네온 네이비 은하수를 서핑해\n오래된 신화 속 [KEYWORD](을)를 찾아 떠나는 플로우.\n시공간을 왜곡하는 신비한 바이브 속에서\n[AMBIENT] 아래 은밀히 열리는 가상현실.',
      chorus:
        '우주선을 타고 별빛 그루브를 타\n현실을 탈출해 판타지 은하계로 날아가자\n신비한 빛이 나는 [KEYWORD_2] 행성 위에서\n새로운 음악의 마법을 뿜어낼 거야.',
      verse2:
        '홀로그램 너머 비치는 미지의 코드들\n손끝을 대면 쏟아지는 찬란한 오로라.\n비현실의 경계선을 넘나드는 [KEYWORD]\n차원 이동을 시작해, 우주적 사이버 바이브.',
      bridge:
        '중력을 거슬러 하늘 높이 솟구칠 때\n신비한 네온 빛이 우리 앞길을 인도해\n이 몽환적인 [AMBIENT] 우주 속에서 기적을 믿어.',
      outro: '우주 그루브 속으로 사라지는 선율\n신비로운 [KEYWORD_2] 행성',
    },
    nature: {
      verse1:
        '빌딩 숲을 벗어나 자연의 소리를 들어\n살랑이는 바람과 [KEYWORD]의 로파이 비트.\n계곡물 소리가 청량하게 귓가를 감싸고\n[AMBIENT] 아래 속삭이는 풀잎들의 랩소디.',
      chorus:
        '자연의 그루브를 느껴 봐, 다 같이 손을 흔들어\n도심을 떠나 푸르른 녹음 속으로 뛰어들어\n눈부신 햇살 비치는 [KEYWORD_2] 계곡에서\n계절의 자유를 맘껏 노래해봐.',
      verse2:
        '비 온 뒤 상쾌해진 숲길을 걸으며\n흙내음 속에서 머릿속 복잡한 잡념을 지워.\n나뭇잎 틈새 비치는 초록빛 [KEYWORD]\n지친 심신의 온기를 가만히 되찾아가.',
      bridge:
        '자연이 주는 평화로운 위로 속에\n내 모든 외로움과 상처를 가만히 녹여내\n이 아늑한 [AMBIENT] 숲속에서 힐링하며.',
      outro: '자연의 비트 위에 얹은 목소리\n계절의 바람과 [KEYWORD_2]',
    },
  },
  catchy: {
    // Pop / Electronic
    love: {
      verse1:
        'Hey DJ, turn it up, 불을 밝혀 봐\n네 맘을 뒤흔들 [KEYWORD]의 시작인 걸.\n심장 박동을 키우는 베이스라인 소리\n[AMBIENT] 속에 춤추는 우릴 봐 봐.',
      chorus:
        '1, 2, 3! 내 손을 잡고 점프해 봐, Tonight!\n네 사랑을 고백해 줘, 짜릿한 [KEYWORD_2] 훅라인\nBaby, 멈추지 마, 이 일렉트로 바이브 속에\n영원히 함께 춤추고 싶은 걸, Yeah!',
      verse2:
        '너의 눈빛에 내 심장은 Overheat\n반복되는 비트처럼 멈추지 않는 두근거림.\n서로 주고받는 하트 모양의 [KEYWORD]\n이 짜릿한 케미스트리, 심장이 터질 것 같아.',
      bridge:
        '불을 꺼도 빛나는 우리만의 스테이지\n네 모든 매력에 난 이미 중독된 것 같아\n이 뜨거운 [AMBIENT] 속에서 더 높이 비상해.',
      outro: 'Hey baby, 멈추지 마, 이 일렉트로 팝\n나만의 [KEYWORD], 영원히 노래해',
    },
    life: {
      verse1:
        '월요일 아침 알람 소리를 깨부수고\n나만의 리듬으로 [KEYWORD](을)를 재생해.\n답답한 도심 속을 탈출하는 가벼운 발걸음\n[AMBIENT] 아래서 반짝이는 빌딩들의 댄스 플로어.',
      chorus:
        '기분 좋은 팝 비트를 타고 달려 봐\n우울한 기분은 저 멀리 던져버려, Fly!\n[KEYWORD_2] 위를 걷는 것처럼 신나게\n오늘 하루도 내 멋대로 즐겨볼 거야, Go!',
      verse2:
        '상사들의 잔소리도 한 귀로 흘려보내\n이어폰 너머 들리는 짜릿한 신스 팝 비트.\n내 삶의 에너지 충전기는 바로 [KEYWORD]\n신나게 리듬을 타며 스트레스를 날려버려.',
      bridge:
        '어두운 그림자가 앞길을 가로막을 때도\n내 곁엔 날 일으켜줄 시원한 음악이 있어\n이 신나는 [AMBIENT] 속에서 볼륨을 한껏 높여봐.',
      outro: '내 멋진 인생의 퍼레이드\n반짝이는 [KEYWORD_2]',
    },
    passion: {
      verse1:
        '가슴 터질 듯한 사이렌 소리와 함께\n스타트 라인 위에 품은 뜨거운 [KEYWORD].\n앞만 보고 달려갈 에너지 가득해\n[AMBIENT] 아래 폭발하는 레이저 조명.',
      chorus:
        '더 강하게 터트려 봐, 에너제틱하게!\n우리의 젊음을 이 일렉트로 비트에 태워\n저 거친 결승선 너머 [KEYWORD_2](을)를 향해\n누구보다 빠르게 돌진할 거야, We run the world!',
      verse2:
        '주변의 부정적인 편견과 시기심들\n전부 밟아버리고 더 맹렬히 달릴 에너자이저.\n내 가슴 깊이 장전된 [KEYWORD]의 불꽃\n세상 모든 스테이지를 뜨겁게 폭발시킬 테니.',
      bridge:
        '장벽을 무참히 박살내고 날아올라\n우리가 새로 써 내려갈 승리의 역사\n이 열정적인 [AMBIENT] 속에서 세상을 흔들어봐.',
      outro: '우린 절대 멈추지 않아\n승리의 [KEYWORD_2](을)를 쟁취해',
    },
    solitude: {
      verse1:
        '화려한 클럽 불빛이 다 꺼진 뒤\n홀로 남은 골목길 위의 [KEYWORD] 블루스.\n이어폰 흘러나오는 먹먹한 하우스 비트\n[AMBIENT] 아래 번지는 나만의 슬픈 고독.',
      chorus:
        '화려함 속에 숨겨둔 차가운 눈물\n아무도 모르게 이 일렉트로 비트에 묻어\n귓가를 차갑게 때리는 [KEYWORD_2] 훅라인\n외로움 속에서 쓸쓸히 춤추며 밤을 지샌다.',
      verse2:
        '소음 가득한 SNS 속 사람들의 허상\n그 틈에 갇혀 홀로 고립된 듯한 방 안.\n외로운 불빛 아래 홀로 빛나는 [KEYWORD]\n차가운 신디사이저 음색에 맘을 위로하네.',
      bridge:
        '적막감이 밀려와 나를 삼키려 해도\n비트 위를 달리며 슬픈 감정을 불태워\n이 기계적인 [AMBIENT] 속에서 아침이 밝아올 때까지.',
      outro: '네온 빛 속에 차갑게 흩어지는\n외로운 [KEYWORD_2] 블루스',
    },
    fantasy: {
      verse1:
        '네온 빛 사이버 게이트를 활짝 열어\n오래된 가상 월드 속 [KEYWORD](을)를 찾아서.\n차원을 순간이동하는 짜릿한 전자 비트\n[AMBIENT] 아래 빛나는 초현실 아케이드.',
      chorus:
        '스타게이트를 통과해 판타지 세계로 가자\n신비한 네온 은하수를 향해 점프해, Fly!\n우주선 너머 펼쳐진 [KEYWORD_2] 은하 위에서\n끝없는 댄스 페스티벌을 시작할 거야.',
      verse2:
        '디지털 세계에 새겨진 마법의 공식들\n손끝을 대면 터져 나오는 일렉트릭 스파크.\n신비한 주문을 품은 [KEYWORD] 데이터셋\n완벽하게 매핑된 환상 속 우주 바이브.',
      bridge:
        '중력을 비웃으며 더 높이 날아갈 때\n사이버 네온 조명이 우리를 비춰줄 거야\n이 우주적인 [AMBIENT] 속에서 오로라 춤을 춰.',
      outro: '사이버네틱 판타지 월드\n나의 빛나는 [KEYWORD_2]',
    },
    nature: {
      verse1:
        '답답한 회색 빌딩을 뒤로하고 탈출해\n초록빛 숲속에서 들리는 [KEYWORD] 비트.\n청량한 시냇물 소리가 리듬에 믹싱되고\n[AMBIENT] 아래 춤추는 꽃잎들의 랩소디.',
      chorus:
        '자연의 일렉트로니카, 다 같이 손을 위로!\n도심을 탈출해 푸르른 녹음 속으로 뛰어들어\n눈부신 햇빛 비치는 [KEYWORD_2] 바닷가에서\n이 상쾌한 계절의 청량함을 만끽해봐.',
      verse2:
        '비 개어 맑게 갠 오솔길을 따라 걸으며\n피톤치드 가득한 공기 속 잡념을 다 지워.\n나뭇잎 틈으로 반짝이는 초록빛 [KEYWORD]\n이 시원한 숲속 그루브에 몸을 실어 봐.',
      bridge:
        '자연의 아늑함이 주는 따뜻한 힐링 속에\n내 오랜 피로와 상처를 시원히 날려보내\n이 평화로운 [AMBIENT] 숲속 축제를 즐기며.',
      outro: '자연의 비트 위에 얹은 일렉트로 팝\n시원한 바람과 [KEYWORD_2]',
    },
  },
  powerful: {
    // Rock
    love: {
      verse1:
        '일그러진 디스토션 기타, 심장이 끓어올라\n찢어진 가슴속엔 [KEYWORD]의 상처만 남아.\n소리쳐 봐도 대답 없는 메아리\n[AMBIENT] 아래 폭발하는 록앤롤!',
      chorus:
        '내 전력을 다해 소리쳐, 널 가질 수 없다면!\n심장을 태워버릴 강력한 [KEYWORD_2] 기타 솔로\nBaby, 이 거친 사운드 속에 내 마음을 던져\n우리 뜨겁게 타올랐던 그 밤을 돌려내라고!',
      verse2:
        '너와 나눴던 차가운 시선들의 조각\n유리 파편처럼 흩어져 맘을 사정없이 찔러.\n피투성이가 된 채 꽉 쥐고 있는 [KEYWORD]\n절대 널 보낼 수 없어, 죽도록 달릴 테니까.',
      bridge:
        '폭풍우가 몰아치는 어두운 절벽 끝에서\n내 모든 분노와 열정을 기타 줄에 실어 튕겨\n이 파괴적인 [AMBIENT] 속에서 터지는 비명.',
      outro: '거칠게 포효하는 드럼 비트 속에\n나의 울부짖는 [KEYWORD]',
    },
    life: {
      verse1:
        '숨이 턱 끝까지 턱턱 막혀오는 회색 도시\n세상의 편견들에 맞서 [KEYWORD](을)를 던져.\n발목을 꽉 붙잡는 거친 모래바람 속\n[AMBIENT] 아래서 이를 악문 청춘의 분노.',
      chorus:
        '날 억압하는 사슬을 전부 끊어내버려!\n내 인생의 주인공은 바로 나니까, Shout it out!\n[KEYWORD_2]를 발판 삼아 우뚝 일어설 내일\n더 뜨겁게 타오를 내 열정을 지켜봐.',
      verse2:
        '남들의 눈치 따윈 이제 보지 않겠어\n디스토션 기타 볼륨을 최대로 올린 채 소리쳐.\n가슴속 깊이 묵혀둔 나만의 신조 [KEYWORD]\n내 거친 신념이 결국 이 세상을 흔들 테니.',
      bridge:
        '폭풍 같은 좌절이 나를 쓰러뜨리려 해도\n난 절대 굴복하지 않고 끝까지 맞서 싸우겠어\n이 터질 듯한 [AMBIENT] 속에서 전율하는 영혼.',
      outro: '거친 내 인생의 로드무비\n자유로운 [KEYWORD_2] 파이터',
    },
    passion: {
      verse1:
        '심장 박동 터질 듯한 기타 리프와 함께\n타오르는 불길 속에 던진 [KEYWORD].\n앞을 가로막는 건 무참히 짓밟고 가겠어\n[AMBIENT] 아래 질주하는 헤비메탈 드럼.',
      chorus:
        '더 뜨겁게 불태워 봐, 폭발적으로!\n우리의 분노와 청춘을 이 메탈 사운드에 실어\n거친 사막의 끝 [KEYWORD_2](을)를 향해\n끝없이 포효하며 달릴 거야, We are the fire!',
      verse2:
        '무기력함과 비웃음을 보낸 모든 이들에게\n나의 터질 듯한 샤우팅으로 진실을 증명해.\n내 뜨거운 피에 흐르는 굳건한 [KEYWORD]\n세상 모든 무대를 뒤집어 엎어놓을 때까지.',
      bridge:
        '한계라는 장벽을 통쾌하게 박살내고\n우리가 피워낼 청춘의 붉은 태양\n이 열정적인 [AMBIENT] 속에서 소리질러봐!',
      outro: '우리의 열정은 식지 않아\n끝없는 [KEYWORD_2](을)를 쟁취해',
    },
    solitude: {
      verse1:
        '적막이 흐르는 밤, 기타 줄 하나를 튕겨\n방안을 가득 채우는 [KEYWORD]의 우울한 피드백.\n차가운 소음 속에 나직하게 읊조리는 가사\n[AMBIENT] 속에 갇혀버린 쓸쓸한 메탈러.',
      chorus:
        '침묵 속에서 터지는 나의 서글픈 비명\n아무도 대답 없는 방에서 심장을 찢어 발겨\n귓가를 고통스럽게 때리는 [KEYWORD_2] 리프 속에\n절망의 눈물을 흘리며 밤새 기타를 울린다.',
      verse2:
        '오래된 기억들이 비수처럼 꽂혀와\n가슴 속 상처를 마구 긁어대며 피가 흘러.\n날 구원해줄 이 없는 어두운 감옥, [KEYWORD]\n결국 난 앰프 볼륨을 키워 분노를 토해내.',
      bridge:
        '적막함이 나를 덮치고 찢어발기려 해도\n기타 노이즈 위에 내 슬픈 영혼을 태우겠어\n이 파괴적인 [AMBIENT] 속에서 내 심장이 멈출 때까지.',
      outro: '어둠 속으로 사라지는 기타의 여음\n나의 쓸쓸한 [KEYWORD_2]',
    },
    fantasy: {
      verse1:
        '은빛 전설의 검을 고쳐 쥐고서\n오래된 차원의 성문 [KEYWORD](을)를 부숴.\n우주를 요동치게 만드는 광폭한 드럼 비트\n[AMBIENT] 아래 열리는 판타지 전장.',
      chorus:
        '드래곤의 날개를 타고 날아올라\n신비한 성운 너머 판타지 세계를 구원하자\n빛나는 검을 쥔 [KEYWORD_2] 전사들의 외침\n메탈의 심장으로 전설의 파이어를 뿜어라!',
      verse2:
        '차원 균열 너머 비치는 미지의 마법들\n검 끝을 겨누면 쏟아지는 천둥 번개.\n신성한 약속을 품은 전설의 [KEYWORD]\n어둠의 무리를 쓸어버릴 우주적 메탈 바이브.',
      bridge:
        '중력을 거부하고 우주 끝까지 질주할 때\n승리의 락 스피릿이 우리 영혼을 감싸 안아\n이 전설적인 [AMBIENT] 속에서 신화를 창조해.',
      outro: '판타지 메탈 월드\n나의 승리의 [KEYWORD_2]',
    },
    nature: {
      verse1:
        '도시를 뒤흔드는 콘크리트 소음을 떠나\n천둥 번개 치는 대자연 속 [KEYWORD] 락스피릿.\n거친 빗소리가 폭풍처럼 드럼에 믹스되고\n[AMBIENT] 아래 포효하는 대지의 거친 울림.',
      chorus:
        '자연의 메탈, 거친 대지에 발을 굴러라!\n폭풍우 속으로 거침없이 뛰어들어 소리쳐\n눈부신 번개 치는 [KEYWORD_2] 절벽 위에서\n생명의 거친 야성을 뜨겁게 노래하자.',
      verse2:
        '거친 비바람 속 산길을 홀로 오르며\n빗물 속에 머릿속 복잡한 절망을 씻어내.\n거친 바위 틈에 피어난 강인한 [KEYWORD]\n자연의 에너지를 받아 심장에 피를 불어넣어.',
      bridge:
        '대자연이 선사하는 거칠고 위대한 힘 속에\n내 안에 숨겨진 약함과 상처를 용기로 바꾼다\n이 웅장한 [AMBIENT] 폭풍 속에서 소리쳐봐.',
      outro: '자연의 야성을 담은 락 앤 롤\n휘몰아치는 폭풍과 [KEYWORD_2]',
    },
  },
  smoky: {
    // Jazz
    love: {
      verse1:
        '스모키한 클럽, 위스키 한 잔에 담긴 밤\n연기 너머로 희미하게 보이는 [KEYWORD]의 기억.\n피아노 선율 위에 흩어지는 쓸쓸한 숨소리\n[AMBIENT] 속에 흐려지는 너의 미소.',
      chorus:
        'Oh baby, 내 귀에 대고 속삭이던 그 말들\n재즈 그루브 속에 녹아든 달콤한 [KEYWORD_2]\n스윙하는 리듬에 취해 너와 춤추던 밤\n다시 돌아갈 수 없는 그 낭만의 밤을 노래해.',
      verse2:
        '테이블 위에 외롭게 흩어진 장미 꽃잎들\n네가 떠난 자리엔 쌉싸름한 연기만 자욱해.\n오래된 축음기에서 흐르는 [KEYWORD]\n가슴을 쓸어내리는 색소폰의 서글픈 애드립.',
      bridge:
        '와인 잔에 번지는 네온 조명의 흔들림\n아직도 널 잊지 못해 난 혼자 여기에 멈춰\n이 몽환적인 [AMBIENT] 속에서 널 부르고 있어.',
      outro: '연기 속으로 희미하게 멀어지는 너\n나의 [KEYWORD], 그렇게 안녕.',
    },
    life: {
      verse1:
        '하루 일과를 마치고 찾은 재즈 바 모퉁이\n머리를 식혀줄 재즈 라디오에 [KEYWORD](을)를 실어.\n아코디언 연주가 아늑하게 감싸는 테이블\n[AMBIENT] 아래 흘러가는 쓸쓸한 인생사의 독백.',
      chorus:
        '한 잔의 술에 씁쓸한 고단함을 털어넣어\n어깨 힘을 빼고 재즈 리듬에 몸을 맡겨봐\n[KEYWORD_2] 아침이 오면 다시 일상을 살겠지만\n오늘 이 밤만큼은 낭만 가득히 젖어들래.',
      verse2:
        '성공을 향한 사람들의 이기적인 발걸음들\n난 그 속도에서 벗어나 나만의 블루스를 불러.\n삶의 지혜가 담긴 따뜻한 [KEYWORD]\n마음 한 구석 아늑한 쉼표를 찍어본다.',
      bridge:
        '차가운 바람이 옷깃을 매섭게 여밀 때\n내 맘을 부드럽게 감싸줄 색소폰 선율\n이 아늑한 [AMBIENT] 속에서 깊어가는 인생의 밤.',
      outro: '내 삶은 재즈처럼 예측할 수 없어 더 멋져\n깊고 푸르게 흐를 [KEYWORD_2]',
    },
    passion: {
      verse1:
        '흥겨운 딕시랜드 재즈 트럼펫 소리와 함께\n젊음의 무대 위에 던진 뜨거운 [KEYWORD].\n실패해도 유쾌하게 웃어넘길 즉흥 연주\n[AMBIENT] 아래 반짝이는 스윙 댄서들의 구두.',
      chorus:
        '더 신나게 연주해 봐, 브라스 밴드처럼!\n우리의 열정과 스윙 리듬을 온 세상에 전파해\n저 푸른 언덕 [KEYWORD_2](을)를 향해서\n유쾌하게 스윙하며 나아갈 거야, Sing, Sing, Sing!',
      verse2:
        '현실의 장벽이 가로막아 골치가 아플 때마다\n비밥의 빠른 드럼 비트처럼 화려한 기교로 뚫고 나가.\n가슴에 영원히 춤출 [KEYWORD]의 바운스\n어두운 세상을 재즈의 빛으로 화려하게 물들일 테니.',
      bridge:
        '유쾌하게 트롬본을 불며 전진해\n우리가 창조할 청춘의 멋진 스윙 템포\n이 활기찬 [AMBIENT] 속에서 발을 맞춰 춤춰봐.',
      outro: '우리의 청춘은 늘 재즈처럼 스윙해\n유쾌한 [KEYWORD_2] 라이프',
    },
    solitude: {
      verse1:
        '밤 12시, 조용한 골목의 재즈 바\n혼자 마시는 와인 잔에 비친 [KEYWORD]의 그림자.\n축음기에서 낮게 깔리는 더블 베이스 소리\n[AMBIENT] 속에 홀로 남겨진 외로운 재즈 싱어.',
      chorus:
        '아무도 귀 기울여 듣지 않는 나의 블루스\n쓸쓸히 홀로 무대 조명 아래 서서 눈물짓네\n가슴 깊은 곳 파고드는 [KEYWORD_2]의 한숨 속에\n끝없는 외로움을 쓸쓸히 노래 부른다.',
      verse2:
        '차갑게 가라앉은 거리의 안개처럼\n마음 속 아픈 추억들이 가만히 밀려와.\n쓸쓸히 귓가를 두드리는 [KEYWORD]\n차분한 피아노 코드로 눈물을 대신해.',
      bridge:
        '고독함이 내 어깨를 무겁게 감싸 안아도\n난 이 쓸쓸한 블루스 리듬 위에 내 영혼을 기대\n이 적막한 [AMBIENT] 속에서 밤이 새도록.',
      outro: '안개 속에 흐려지는 트럼펫의 울림\n쓸쓸한 나의 [KEYWORD_2]',
    },
    fantasy: {
      verse1:
        '보랏빛 은하수가 흐르는 가상의 재즈 바\n신비한 마법의 주문 [KEYWORD](을)를 속삭여.\n시공간을 넘나드는 몽환적인 쿨 재즈 선율\n[AMBIENT] 아래 펼쳐진 신비로운 우주 카페.',
      chorus:
        '우주선을 타고 신비의 별빛 스윙을 춰\n현실을 잊고 판타지 은하의 세계로 함께 가\n찬란히 반짝이는 [KEYWORD_2] 항성 위에서\n시간을 멈추고 영원한 재즈 마법을 걸자.',
      verse2:
        '홀로그램 컵에 담긴 은하수 칵테일들\n손을 뻗으면 흩어지는 별가루 오로라.\n신비로운 비밀을 품은 [KEYWORD] 악보\n차원이 다른 몽환적인 재즈 바이브.',
      bridge:
        '중력을 잊은 채 허공에서 춤을 출 때\n신비한 별빛 조명이 우리를 감싸 안아줄 거야\n이 우주적인 [AMBIENT] 속에서 기적을 즐겨.',
      outro: '몽환적인 우주 재즈 카페\n나의 빛나는 [KEYWORD_2]',
    },
    nature: {
      verse1:
        '푸르른 나뭇 그늘 아래 돗자리를 펴고\n지저귀는 새소리와 [KEYWORD]의 재즈 왈츠.\n살랑이는 시원한 바람이 볼을 스쳐 갈 때\n[AMBIENT] 아래 평화로이 피어난 들꽃의 향기.',
      chorus:
        '자연의 보사노바, 다 같이 가볍게 스텝을\n도시를 벗어나 초록빛 품속으로 깊이 들어가\n은은한 햇빛 비치는 [KEYWORD_2] 숲속에서\n평화로운 계절의 낭만을 가만히 느껴봐.',
      verse2:
        '상쾌하게 갠 비 온 뒤의 오솔길을 걸으며\n상쾌한 피톤치드 들이마시며 머리를 비워.\n나뭇잎 틈으로 스며드는 온화한 [KEYWORD]\n이 고즈넉한 숲속 재즈 왈츠에 몸을 맡겨봐.',
      bridge:
        '숲속이 주는 평화롭고 고요한 평화 속에\n내 지친 영혼과 고단함을 시원히 녹여보내\n이 아늑한 [AMBIENT] 숲속에서 낮잠을 자며.',
      outro: '자연의 품에서 부르는 스탠다드 재즈\n온화한 계절의 바람과 [KEYWORD_2]',
    },
  },
  traditional: {
    // Trot / Traditional Korean
    love: {
      verse1:
        '아아, 야속한 사람아 가슴을 다 태워놓고\n내 손에 남겨진 것은 [KEYWORD]의 눈물이더냐.\n사랑의 밧줄로 꼭 묶어놓은 내 마음\n[AMBIENT] 아래서 한숨지며 울고만 있네.',
      chorus:
        '얼쑤! 돌려라 돌아라, 떠나간 내 사랑아\n가슴에 박힌 못은 아픈 [KEYWORD_2] 흔적이네\n사랑했다면 가지를 말지, 왜 나를 두고 갔나\n쿵짝쿵짝 신나는 Trot 가락에 눈물을 실어 보낸다!',
      verse2:
        '정 주지 말자던 다짐도 다 소용없어라\n얼굴만 보면 사르르 녹아내리는 내 마음.\n눈물 젖은 손수건에 적어둔 [KEYWORD]\n이 몹쓸 사랑 때문에 가슴이 찢어지네.',
      bridge:
        '바람아 불어라, 야속한 내 사랑아\n가슴속 깊은 한을 이 노래에 실어 날려라\n이 슬픈 [AMBIENT] 속에서 목놓아 불러본다.',
      outro: '무정한 내 님아, 가슴 아픈 [KEYWORD]\n잘 가요, 안녕히 가세요.',
    },
    life: {
      verse1:
        '세상살이 힘들다 한탄을 해서 무엇하리\n내 등 뒤의 무거운 짐, [KEYWORD](으)로 잊어버리자.\n굽이굽이 고개 넘어 힘겨운 세상길\n[AMBIENT] 아래서 땀방울 흘리며 웃어보자꾸나.',
      chorus:
        '에헤야 디야! 신나게 한판 놀아보세\n어차피 한 번뿐인 인생, 웃으며 살아가자\n[KEYWORD_2] 디디고 굳세게 일어설 내일\n풍악을 울려라, 아리아리랑 고개를 넘어가세!',
      verse2:
        '돈 없고 빽 없다고 기죽을 필요 전혀 없어\n어깨 쫙 펴고 당당히 세상과 맞서보세.\n내 가슴 깊이 품은 대장부의 신조 [KEYWORD]\n신명 나는 가락에 스트레스를 확 날려버려.',
      bridge:
        '모진 눈보라가 앞길을 꽉 막아도\n내 곁엔 나를 믿어준 소중한 사람들이 있어\n이 신명 나는 [AMBIENT] 속에서 어깨춤을 춰보자.',
      outro: '내 인생은 내가 주인, 신나게 살아보세\n찬란히 비상할 [KEYWORD_2]\n얼씨구 좋다!',
    },
    passion: {
      verse1:
        '우리는 대장부, 씩씩하게 일어선다\n가슴속 깊이 품은 뜨거운 [KEYWORD]의 투지.\n포기란 두 글자는 절대 있을 수 없다\n[AMBIENT] 아래 웅장하게 울려 퍼지는 징과 꽹과리.',
      chorus:
        '와그르르 깨부수자, 앞길을 막는 장벽들을!\n청춘의 뜨거운 피를 이 가락에 실어 태워라\n저 높은 봉우리 [KEYWORD_2](을)를 향해서\n거침없이 깃발을 꽂아보자, 아자아자 화이팅!',
      verse2:
        '세상이 아무리 우리를 비웃고 깔보아도\n우리의 신명 나는 샤우팅으로 본때를 보여준다.\n뜨거운 애국심과 불타는 [KEYWORD]\n세상만사 모든 고민을 단숨에 물리쳐버릴 테니.',
      bridge:
        '기개를 드높여 하늘 높이 솟구쳐라\n우리가 새로 써 내려갈 영광의 역사\n이 열정 가득한 [AMBIENT] 속에서 만세를 불러보자.',
      outro: '우리의 도전은 멈추지 않는다\n빛나는 [KEYWORD_2](을)를 향해 나아가자\n지화자 좋다!',
    },
    solitude: {
      verse1:
        '적막한 밤, 호롱불 아래 홀로 앉아\n방바닥을 쓸며 되새기는 [KEYWORD]의 그리움.\n바람 소리마저 야속하게 울어대고\n[AMBIENT] 속에 가라앉는 애달픈 나그네.',
      chorus:
        '아아, 내 마음을 달래줄 이 그 어디에 있나\n쓸쓸한 대금 소리에 눈물을 흘려보낸다\n귓가를 스치는 [KEYWORD_2] 바람결 속에\n한 많은 내 청춘의 아픔을 쓸쓸히 한탄하네.',
      verse2:
        '세월아 가지 마라, 늙어가는 내 청춘아\n가슴 속 맺힌 응어리가 가시처럼 찔러대.\n외로운 베갯머리 홀로 적시는 [KEYWORD]\n한스러운 이 밤을 한숨으로 지새우네.',
      bridge:
        '적막함이 온 방을 차갑게 덮쳐와도\n난 이 노래 가락 위에 서글픈 마음을 달래\n이 애달픈 [AMBIENT] 속에서 눈물이 마를 때까지.',
      outro: '바람 속으로 사라지는 아코디언의 애절한 가락\n나의 눈물 서린 [KEYWORD_2]',
    },
    fantasy: {
      verse1:
        '도술을 부려 하늘을 나는 구름 위에 올라\n신비한 동양 신화 속 [KEYWORD](을)를 찾아가세.\n바람을 다스리는 신비로운 피리 소리\n[AMBIENT] 아래 열리는 도화원의 환상세계.',
      chorus:
        '신선이 되어 구름 타고 둥둥 떠다니세\n현세의 고민 다 잊고 낙원으로 날아가세\n찬란히 반짝이는 [KEYWORD_2] 도화원 위에서\n신명 나는 마법의 굿판을 한판 벌여보세.',
      verse2:
        '오색 구름 너머 비치는 미지의 비술들\n부채를 치면 터져 나오는 신비한 안개.\n신령스러운 비밀을 품은 [KEYWORD] 부적\n차원이 다른 동양풍 환상 바이브.',
      bridge:
        '축지법을 써서 천리 만리를 순식간에 날아갈 때\n신비한 도술이 우리 앞길을 밝혀주리라\n이 신비 가득한 [AMBIENT] 도원경에서 기적을 즐겨보세.',
      outro: '신비로운 동양 판타지 월드\n나의 빛나는 [KEYWORD_2]\n지화자 둥둥!',
    },
    nature: {
      verse1:
        '청산리 벽계수야 수이 감을 자랑 마라\n푸르른 초목과 [KEYWORD]의 타령 소리.\n맑은 시냇물에 발을 담그고 쉬어갈 때\n[AMBIENT] 아래 피어난 들꽃들의 향긋한 잔치.',
      chorus:
        '풍악을 울려라, 자연의 잔치판이 열렸네\n도심을 탈출해 푸르른 자연의 품으로 안겨봐\n눈부신 햇빛 비치는 [KEYWORD_2] 정자 아래서\n청산의 아름다움을 시원하게 타령해보세.',
      verse2:
        '비 갠 뒤 맑게 갠 오솔길을 따라 걸으며\n청량한 숲속 맑은 공기를 들이마셔 봐.\n나뭇잎 새로 쏟아지는 초록빛 [KEYWORD]\n이 평화로운 대자연 가락에 몸을 흔들어봐.',
      bridge:
        '자연의 넓은 품이 선사하는 아늑함 속에\n내 묵은 시름과 슬픔을 시원히 씻어보내세\n이 아름다운 [AMBIENT] 강산 속에서 한바탕 놀아보자.',
      outro: '자연의 품에서 부르는 신명 나는 타령\n시원한 봄바람과 [KEYWORD_2]',
    },
  },
};

// --- 2.2 Local English Lyrics Style Templates Database ---
const LYRICS_STYLE_TEMPLATES_EN = {
  poetic: {
    // Ballad / Acoustic
    love: {
      verse1:
        'Standing at the alleyway where the wind blows,\nI look closely at the [KEYWORD] you left behind.\nI feel like I might hear your familiar footsteps,\nOur memories fading under the [AMBIENT].',
      chorus:
        'You, who colored red like a flower blooming in my heart,\nYour voice still lingers in my ears.\nOn the hill of [KEYWORD_2] where longing stays,\nToday again, I softly call your name.',
      verse2:
        "Like a single letter hidden inside the drawer,\nIt's a name that makes me tear up whenever I take it out.\nThe days I spent with the warm [KEYWORD],\nNow they've become a dream I can never return to.",
      bridge:
        'Even in my dreams last night filled with regret,\nYou were still smiling so brightly.\nIn this sad [AMBIENT], will I be able to let you go.',
      outro:
        'In my heart that is blowing cold,\n[KEYWORD] remains as the last promise.\nGoodbye now, my warm spring day.',
    },
    life: {
      verse1:
        'Today must have been a very exhausting day,\nPut down your heavy bag and look out the window.\nThe warmth touching the fingertips tightly holding [KEYWORD],\nHug me, who is lost in the [AMBIENT].',
      chorus:
        "It's okay to cry, it's okay to fall down,\nBecause the song that will comfort your pain is right here.\nIn the [KEYWORD_2] morning that will rise after the dark night passes,\nYou will be able to smile once again.",
      verse2:
        "In the middle of the people walking busily,\nWhen it feels like I'm the only one standing still.\nLooking at the old [KEYWORD], I take a temporary rest,\nAnd quietly fill the empty space in my heart.",
      bridge:
        'Even when the strong wind blocks the way ahead,\nThere are precious memories that kept my side.\nI hope to take a step forward even in this [AMBIENT].',
      outro: 'May my small daily life\nBe filled with comfort called [KEYWORD_2].',
    },
    passion: {
      verse1:
        'Standing at the end of running time,\nWe embrace our dreams and [KEYWORD] in our hearts.\nEven if cold reality catches our footsteps,\nThe ember burns under the [AMBIENT].',
      chorus:
        "Let's fly higher, beyond the limit,\nShow the blue light of our youth to the world.\nToward the [KEYWORD_2] hill in this rough world,\nWe will run without giving up, forever.",
      verse2:
        'There were many days when we fell and stumbled,\nBut those wounds rather make us stronger.\nThe promise of [KEYWORD] reflected in tearful eyes,\nShake off the dust and try again.',
      bridge:
        'No matter how dark the darkness settles,\nIf we are together, there is nothing to fear.\nAs long as the heart beats in this hot [AMBIENT].',
      outro: 'Our journey will not end,\nRunning vigorously toward [KEYWORD_2].\nYouth starts now.',
    },
    solitude: {
      verse1:
        'Deep night, a room filled only with the sound of clock ticking,\nThe weight of loneliness and [KEYWORD] left alone.\nThoughts permeating the cold air,\nLoneliness sinking into the [AMBIENT].',
      chorus:
        'A single star lost in the dark night sky,\nIn the silent room where no one answers.\nUnder the lonely [KEYWORD_2] light,\nI quietly recite my own painful confession.',
      verse2:
        'Like unfolding a photo album in forgotten memories,\nThe regrets of the past coming up one by one.\nThe wound of [KEYWORD] buried deep in the heart,\nComes back again riding the cold wind.',
      bridge:
        'Even if loneliness comes over to swallow me up,\nThere will be light at the end of this time of enduring alone.\nIf I close my eyes in this quiet [AMBIENT].',
      outro:
        'In the cold flowing dawn air,\n[KEYWORD_2] permeating the darkness,\nA night that ends with a quiet sigh.',
    },
    fantasy: {
      verse1:
        'Passing through the silver misty mysterious forest,\nI leave to find the [KEYWORD] in the old legend.\nIn a mysterious space where time has stopped,\nThe fantasy universe unfolded under the [AMBIENT].',
      chorus:
        "Like white wings flying beyond dimensions,\nLet's go to that distant world we imagined.\nOn the [KEYWORD_2] Milky Way where starlight flows,\nLet's sing the eternal magic song together.",
      verse2:
        'The dust of the universe contained in a glass bottle,\nAn aurora unfolding when it touches the fingertips.\nTogether with the [KEYWORD] containing a mysterious spell,\nBreak the wall of reality and meet a new world.',
      bridge:
        'When flying out of gravity to the end of the universe,\nA mysterious magic will wrap around and hug us.\nMay a miracle happen in this cosmic [AMBIENT].',
      outro:
        'Purple universe unfolded in fantasy,\nMy precious [KEYWORD_2],\nA melody disappearing into a dream.',
    },
    nature: {
      verse1:
        'The afternoon sun shining through the leaves,\nThe birds chirping and the song of [KEYWORD].\nIn the cozy time walking along the forest trail,\nThe scent of wildflowers blooming under the [AMBIENT].',
      chorus:
        "Following the wind of the blowing season,\nGo deep into the embrace of green nature.\nIn the dazzlingly shining [KEYWORD_2] scenery,\nLet's sing the moment of this beautiful season.",
      verse2:
        'Rainy morning with water drops falling drip-drop,\nThe fresh smell of earth and the sound of grass bugs.\nTogether with the green [KEYWORD] blooming on the earth,\nWash away the fatigue of the tired heart naturally.',
      bridge:
        'Like flowers that bloom and fade according to the season,\nMay the sadness of our hearts also flow away naturally.\nI hope to take a rest in this peaceful [AMBIENT].',
      outro:
        'Leaning on the embrace of nature, I close my eyes,\nThe wind of the blowing season and [KEYWORD_2],\nA peaceful lullaby of nature.',
    },
  },
  groovy: {
    // R&B / Hip-hop
    love: {
      verse1:
        'Yeah, room is dim, the lights are low,\nThinking of you, pacing on this [KEYWORD].\nWhispering breath fading on the beat,\nUnder [AMBIENT], where are we heading now.',
      chorus:
        'Oh baby, your melody lingers in my ears,\nThe night of [KEYWORD_2] that shook my heart.\nHold my hand once again, Tonight,\nI want to lock you in this R&B groove.',
      verse2:
        "Over the Chat screen we shared,\nMeaningless words and deleted [KEYWORD].\nThe cold vibe that settled between us,\nI'm asking if we can make it hot again.",
      bridge:
        "Your empty space, the echo of the beat,\nStill can't forget, I'm standing right here,\nThe kiss I shared with you under this [AMBIENT].",
      outro: 'Searching for your voice in the night,\nMy [KEYWORD], just like that, Fade out.',
    },
    life: {
      verse1:
        'Tired footsteps on the shuttle bus home,\nPlug in the headphones, block the world with [KEYWORD].\nMy head is full of rhyming lines,\nDim city lights flowing inside the [AMBIENT].',
      chorus:
        'I walk my way, no one can stop me,\nMy soul vibe shouting at the end of a hard day.\nRising tomorrow morning stepping on [KEYWORD_2],\nWatch me fly to a brand new height.',
      verse2:
        'The fake comforts pressing down my shoulders,\nI close my ears and write my truth on the beat.\nMy own weapon in this rough world, [KEYWORD],\nThis rhythm and rhyme will prove me in the end.',
      bridge:
        'When I want to sit down and give up everything,\nThe hot beat in my chest that keeps me strong,\nMy honest confession permeating inside this [AMBIENT].',
      outro:
        'My life flows in my own groove,\nShining brighter tomorrow, my [KEYWORD_2],\nKeep it real, my life.',
    },
    passion: {
      verse1:
        'Mic Check, One Two, starting to run,\nWith the hot [KEYWORD] and this beat in my chest.\nThe word surrender is not in my book,\nThe 808 drum beating the heart under [AMBIENT].',
      chorus:
        'Go higher, blast it without hesitation,\nSpit the rap of youth on our stage.\nBeyond the [KEYWORD_2] at the end of the rough sea,\nJust running toward victory, We never stop.',
      verse2:
        "There were many days when we fell and stumbled,\nBut those wounds rather make us stronger.\nMy faith of [KEYWORD] engraved deep in my chest,\nI'll flip the world with this flow and rap.",
      bridge:
        'Smashing the barrier called limit,\nThe golden history of youth we will write,\nShout it out in this explosive [AMBIENT].',
      outro:
        'Our youth never stops,\nRide the flow toward that high [KEYWORD_2],\nTurn up the volume!',
    },
    solitude: {
      verse1:
        '2 AM, in front of the single monitor,\nThe darkness of [KEYWORD] spreading in a room with no beat.\nRadio sound scattering lonely at this hour,\nA lonely soul sinking into the [AMBIENT].',
      chorus:
        'The night when no one hears my voice,\nSoaking the drum pad with tears of [KEYWORD_2].\nIn the echo of [KEYWORD] passing my ears,\nI write down my endless loneliness as lyrics.',
      verse2:
        'Old memories settling down like dust,\nPainful thoughts scratching the wounds in my heart.\nNo hand to hold me in this dark room of [KEYWORD],\nIn the end I turn up the amp and spit out my anger.',
      bridge:
        'Even if silence wraps and suffocates me,\nI soothe my sad soul on this beat,\nUntil the tears stop in this cold [AMBIENT].',
      outro: 'Like smoke scattering in the dawn air,\nYour fading [KEYWORD_2].',
    },
    fantasy: {
      verse1:
        'Surf through the neon navy galaxy,\nLeaving to find the [KEYWORD] in the old myth.\nInside the mysterious vibe bending space and time,\nA virtual reality quietly opening under [AMBIENT].',
      chorus:
        'Get on the spaceship, ride the starlight groove,\nEscape reality and fly to the fantasy galaxy.\nOn the [KEYWORD_2] planet shining with mystery,\nWe will play the magic of new music.',
      verse2:
        'Mysterious codes reflecting beyond the hologram,\nA brilliant aurora bursting when you touch it.\nThe [KEYWORD] dataset containing mysterious spell,\nA cosmic cyber vibe perfectly mapped in fantasy.',
      bridge:
        'When rising high against gravity,\nThe cyber neon lights will guide our way,\nBelieve in miracles in this dreamy [AMBIENT] space.',
      outro: 'Melody disappearing into the cosmic groove,\nThe mysterious [KEYWORD_2] planet.',
    },
    nature: {
      verse1:
        'Leave the concrete city and hear the sound of nature,\nThe rustling wind and the lofi beat of [KEYWORD].\nThe stream sound mixing cool in the rhythm,\nA rhapsody of grass leaves whispering under [AMBIENT].',
      chorus:
        'Feel the groove of nature, wave your hands together,\nLeave the city and jump into the green forest.\nIn the [KEYWORD_2] valley shining with sunlight,\nSing the freedom of the season as much as you want.',
      verse2:
        'Walking along the trail refreshed after the rain,\nClear all the complex thoughts in the smell of earth.\nThe green [KEYWORD] sparkling through the leaves,\nRide your body on this cool forest groove.',
      bridge:
        'In the peaceful comfort that nature gives,\nMelting my fatigue and wounds softly,\nEnjoying this cozy [AMBIENT] forest festival.',
      outro: 'Voice placed on the beat of nature,\nThe cool wind and [KEYWORD_2].',
    },
  },
  catchy: {
    // Pop / Electronic
    love: {
      verse1:
        "Hey DJ, turn it up, light it up,\nIt's the beginning of the [KEYWORD] to shake your heart.\nThe sound of bassline raising the heart rate,\nLook at us dancing in the [AMBIENT].",
      chorus:
        "1, 2, 3! Jump holding my hand, Tonight!\nConfess your love, the electric [KEYWORD_2] hook,\nBaby, don't stop, inside this electro vibe,\nI want to dance together forever, Yeah!",
      verse2:
        "My heart is overheating by your eyes,\nHeartbeat that won't stop like a repeating beat.\nThe heart-shaped [KEYWORD] we send and receive,\nThis thrilling chemistry, my heart feels like exploding.",
      bridge:
        "Our own stage that shines even when the lights are off,\nI think I'm already addicted to all your charms,\nFly higher in this hot [AMBIENT].",
      outro: "Hey baby, don't stop, this electro pop,\nMy own [KEYWORD], sing forever.",
    },
    life: {
      verse1:
        'Breaking the alarm sound on Monday morning,\nI play the [KEYWORD] with my own rhythm.\nLight footsteps escaping the stuffy city,\nDance floor of buildings sparkling under [AMBIENT].',
      chorus:
        'Ride the good pop beat and run,\nThrow away the blue mood far away, Fly!\nExcitedly as if walking on [KEYWORD_2],\nI will enjoy today in my own way, Go!',
      verse2:
        "Let the boss's nagging go in one ear and out the other,\nThe thrilling synth pop beat coming over the earphones.\nMy life's energy charger is [KEYWORD],\nRide the rhythm and blow away all the stress.",
      bridge:
        'Even when dark shadows block the way ahead,\nThere is cool music to raise me up next to me,\nTurn up the volume in this exciting [AMBIENT].',
      outro: 'The parade of my wonderful life,\nThe sparkling [KEYWORD_2].',
    },
    passion: {
      verse1:
        'With the heart-bursting siren sound,\nThe hot [KEYWORD] held on the start line.\nFull of energy to run looking only ahead,\nLaser lights exploding under [AMBIENT].',
      chorus:
        'Blast it stronger, energetically!\nPut our youth on this electro beat.\nToward the [KEYWORD_2] beyond the rough finish line,\nWe will charge faster than anyone, We run the world!',
      verse2:
        'All the negative prejudices and jealousy around,\nAn energizer that will step on them and run harder.\nThe flame of [KEYWORD] loaded deep in my chest,\nIt will blow up every stage in the world.',
      bridge:
        'Smash the barrier and fly up,\nThe victory history of youth we will write anew,\nShake the world in this passionate [AMBIENT].',
      outro: 'We never stop,\nSeize the victory [KEYWORD_2].',
    },
    solitude: {
      verse1:
        'After all the bright club lights are turned off,\n[KEYWORD] blues on the lonely alleyway.\nThe heavy house beat flowing from the earphones,\nMy own sad loneliness spreading under [AMBIENT].',
      chorus:
        'The cold tears hidden in the glamour,\nBury it in this electro beat without anyone knowing.\nThe [KEYWORD_2] hook beating the ears coldly,\nDancing lonely in loneliness, spending the night.',
      verse2:
        'The illusion of people in the noise-filled SNS,\nIn the room isolated alone trapped in between.\nThe [KEYWORD] shining alone under the lonely light,\nComforting my heart with the cold synthesizer tone.',
      bridge:
        'Even if loneliness comes to swallow me,\nI burn my sad emotions running on the beat,\nUntil the morning rises in this mechanical [AMBIENT].',
      outro: 'Coldly scattering in the neon light,\nThe lonely [KEYWORD_2] blues.',
    },
    fantasy: {
      verse1:
        'Open the neon cyber gate wide,\nSearching for the [KEYWORD] in the old virtual world.\nThe thrilling electronic beat teleporting dimensions,\nThe surreal arcade glowing under [AMBIENT].',
      chorus:
        'Pass the stargate and go to the fantasy world,\nJump toward the mysterious neon galaxy, Fly!\nOn the [KEYWORD_2] galaxy spread beyond the spaceship,\nWe will start the endless dance festival.',
      verse2:
        'Magic formulas engraved in the digital world,\nElectric sparks bursting when you touch it.\nThe [KEYWORD] dataset containing mysterious spells,\nThe fantasy space vibe perfectly mapped.',
      bridge:
        'When flying higher laughing at gravity,\nThe cyber neon lights will illuminate us,\nDance the aurora dance in this cosmic [AMBIENT].',
      outro: 'Cybernetic fantasy world,\nMy sparkling [KEYWORD_2].',
    },
    nature: {
      verse1:
        'Escape the stuffy gray buildings,\nThe [KEYWORD] beat heard in the green forest.\nRefreshing stream sound mixed in the rhythm,\nRhapsody of leaves dancing under [AMBIENT].',
      chorus:
        "Nature's electronica, raise your hands together!\nEscape the city and jump into the green forest.\nOn the [KEYWORD_2] beach with dazzling sunlight,\nEnjoy this fresh coolness of the season.",
      verse2:
        'Walking along the trail cleared after rain,\nWash away all the complex thoughts in the air.\nThe green [KEYWORD] sparkling through the leaves,\nPut your body on this cool forest groove.',
      bridge:
        'In the warm healing that nature gives,\nBlow away my old fatigue and wounds coolly,\nEnjoying this peaceful [AMBIENT] forest festival.',
      outro: 'Electro pop placed on the beat of nature,\nThe cool wind and [KEYWORD_2].',
    },
  },
  powerful: {
    // Rock
    love: {
      verse1:
        'Distorted guitar, the heart is boiling up,\nOnly the wound of [KEYWORD] remains in the torn chest.\nNo answer in the echo even if I shout,\nRock n roll exploding under [AMBIENT]!',
      chorus:
        "Shout with all my power, if I can't have you!\nThe powerful [KEYWORD_2] guitar solo to burn the heart,\nBaby, throw my heart into this rough sound,\nGive me back the night we burned so hot!",
      verse2:
        "Pieces of cold gazes we shared,\nScattering like glass shards, stabbing the heart.\nThe [KEYWORD] I hold tight while bleeding,\nI can't let you go, I will run to death.",
      bridge:
        'At the end of the dark cliff where the storm hits,\nI play my anger and passion on the guitar strings,\nThe scream bursting in this destructive [AMBIENT].',
      outro: 'In the rough drumming beat,\nMy roaring [KEYWORD].',
    },
    life: {
      verse1:
        'The gray city where breath is choked up,\nThrow the [KEYWORD] against the prejudices of the world.\nInside the rough sand wind holding the ankles,\nYoung anger gritting the teeth under [AMBIENT].',
      chorus:
        "Shout with all my power, if I can't have you!\nThe powerful [KEYWORD_2] guitar solo to burn the heart,\nBaby, throw my heart into this rough sound,\nGive me back the night we burned so hot!",
      verse2:
        "I won't care about others' opinions anymore,\nShout with the distortion guitar volume at maximum.\nMy own creed [KEYWORD] buried deep in my chest,\nMy rough faith will shake this world in the end.",
      bridge:
        'Even if storm-like frustration tries to knock me down,\nI will never surrender and fight to the end,\nThe soul trembling in this bursting [AMBIENT].',
      outro: 'The road movie of my rough life,\nThe free [KEYWORD_2] fighter.',
    },
    passion: {
      verse1:
        'With the guitar riff that will burst the heart,\nThe [KEYWORD] thrown into the burning flame.\nI will step on and go over anything that blocks,\nHeavy metal drums racing under [AMBIENT].',
      chorus:
        'Burn it hotter, explosively!\nPut our anger and youth on this metal sound.\nToward the [KEYWORD_2] at the end of the rough desert,\nWe will roar and run, We are the fire!',
      verse2:
        'To all those who sent helplessness and ridicule,\nProve the truth with my bursting shouting.\nThe firm [KEYWORD] flowing in my hot blood,\nUntil we flip over all the stages in the world.',
      bridge:
        'Break the barrier called limit,\nThe red sun of youth we will bloom,\nShout out in this passionate [AMBIENT]!',
      outro: 'Our passion does not cool down,\nSeize the endless [KEYWORD_2].',
    },
    solitude: {
      verse1:
        'At the quiet night, pluck a single guitar string,\nMelancholic feedback of [KEYWORD] filling the room.\nLyrics whispered quietly inside the cold noise,\nA lonely metalhead trapped inside the [AMBIENT].',
      chorus:
        'My sad scream bursting in silence,\nTear the heart in the room where no one answers.\nIn the [KEYWORD_2] riff that hurts the ears,\nI weep and make the guitar cry all night.',
      verse2:
        'Old memories stabbing like daggers,\nScratching the wounds in the heart, bleeding.\nThe dark prison with no savior, [KEYWORD],\nIn the end I turn up the amp and spit my anger.',
      bridge:
        'Even if silence covers and tears me down,\nI burn my sad soul on the guitar noise,\nUntil my heart stops in this destructive [AMBIENT].',
      outro: 'Guitar echo disappearing into the darkness,\nMy lonely [KEYWORD_2].',
    },
    fantasy: {
      verse1:
        'Hold the silver sword of legend again,\nSmash the gate of the old dimension [KEYWORD].\nThe wild drum beat making the universe shake,\nThe fantasy battlefield opening under [AMBIENT].',
      chorus:
        "Fly riding the dragon's wings,\nSave the fantasy world beyond the mysterious nebula.\nThe shout of the [KEYWORD_2] warriors holding the sword,\nPour out the legendary fire with the metal heart!",
      verse2:
        'Mysterious magic reflecting beyond the dimension crack,\nLightning and thunder pouring when the sword is aimed.\nThe legendary [KEYWORD] containing the holy promise,\nThe cosmic metal vibe sweeping away the darkness.',
      bridge:
        'When racing to the end of the universe defying gravity,\nThe victory rock spirit wraps our souls,\nCreate a myth in this legendary [AMBIENT].',
      outro: 'Fantasy metal world,\nMy victorious [KEYWORD_2].',
    },
    nature: {
      verse1:
        'Leave the concrete noise shaking the city,\nThe [KEYWORD] rock spirit in the storming nature.\nRough rain sound mixed in the drums like a storm,\nThe rough echo of the earth roaring under [AMBIENT].',
      chorus:
        "Metal of nature, stomp your feet on the rough earth!\nJump into the storm and shout without hesitation.\nOn the [KEYWORD_2] cliff where dazzling lightning hits,\nLet's sing the rough wildness of life.",
      verse2:
        'Climbing the mountain trail alone in the rough storm,\nWash away the complex despair in the rain.\nThe strong [KEYWORD] blooming in the rough rocks,\nReceive the energy of nature and breathe fire into the heart.',
      bridge:
        'In the rough and great power that nature gives,\nChange my weakness and wounds into courage,\nShout inside this grand [AMBIENT] storm.',
      outro: 'Rock n roll containing the wildness of nature,\nThe storm and [KEYWORD_2].',
    },
  },
  smoky: {
    // Jazz
    love: {
      verse1:
        'Smoky club, a night contained in a glass of whiskey,\nThe memory of [KEYWORD] faintly visible beyond the smoke.\nThe lonely breath scattering on the piano melody,\nYour smile fading inside the [AMBIENT].',
      chorus:
        'Oh baby, the words you whispered in my ears,\nThe sweet [KEYWORD_2] melted in the jazz groove.\nThe night we danced swinging in the rhythm,\nSing that romantic night we can never return to.',
      verse2:
        'Rose petals scattered lonely on the table,\nOnly bitter smoke is thick where you left.\nThe [KEYWORD] flowing from the old gramophone,\nThe sad sax ad-lib brushing the heart.',
      bridge:
        "The shake of neon lights spreading in the wine glass,\nStill can't forget you, I'm stopped here alone,\nCalling you in this dreamy [AMBIENT].",
      outro: 'You, fading faintly into the smoke,\nMy [KEYWORD], goodbye just like that.',
    },
    life: {
      verse1:
        "The jazz bar corner found after the day's work,\nPut [KEYWORD] on the jazz radio to cool the head.\nThe table cozy wrapped by the accordion play,\nThe monologue of life flowing under [AMBIENT].",
      chorus:
        "Pour the bitter tiredness into a glass of drink,\nRelax the shoulders and put yourself on the jazz rhythm.\nThough I'll live the routine when the [KEYWORD_2] morning comes,\nI want to soak in romance tonight.",
      verse2:
        'The selfish footsteps of people running for success,\nI step out of that speed and sing my own blues.\nThe warm [KEYWORD] containing the wisdom of life,\nQuietly putting a cozy comma in my heart.',
      bridge:
        'When the cold wind wraps the collar harshly,\nThe sax melody that will wrap my heart softly,\nThe deep jazz night of life inside this cozy [AMBIENT].',
      outro:
        "My life is unpredictable like jazz, so it's cooler,\nFlowing deep and blue, my [KEYWORD_2].",
    },
    passion: {
      verse1:
        'With the cheerful dixieland jazz trumpet sound,\nThe hot [KEYWORD] thrown on the stage of youth.\nThe improvised play that we laugh off even if we fail,\nThe shoes of swing dancers sparkling under [AMBIENT].',
      chorus:
        'Play it more excitingly, like a brass band!\nSpread our passion and swing rhythm to the world.\nToward the blue hill [KEYWORD_2],\nWe will swing and go, Sing, Sing, Sing!',
      verse2:
        'Whenever reality blocks the way and gives a headache,\nBreak through with ad-libs like fast bebop drums.\nThe bounce of [KEYWORD] that will dance forever in the chest,\nColoring the dark world with jazz lights.',
      bridge:
        'Play the trombone cheerfully and advance,\nThe cool swing tempo of youth we will create,\nStomp the feet and dance in this lively [AMBIENT].',
      outro: 'Our youth always swings like jazz,\nCheerful [KEYWORD_2] life.',
    },
    solitude: {
      verse1:
        'Midnight, jazz bar where all customers left,\nHearing the jazz piano and [KEYWORD] alone.\nThe smoke lingering in the empty space,\nMy own lonely shadow under the [AMBIENT].',
      chorus:
        'Whispering my blues to the empty glass,\nThe trumpet crying instead of my tears.\nInside the [KEYWORD_2] melody flowing slow,\nI spend the night with my lonely soul.',
      verse2:
        "Old photos fading on the wall,\nThe memories of the past coming up like smoke.\nThe [KEYWORD] I couldn't say back then,\nNow it flows as a sax solo.",
      bridge:
        'Even if the cold night covers me,\nI stay in this jazz bar and play my blues,\nUntil the morning light breaks the [AMBIENT].',
      outro: 'Fading slowly into the night,\nMy sweet [KEYWORD_2] blues.',
    },
    fantasy: {
      verse1:
        'Passing the velvet curtain of the cyber lounge,\nSearching for the [KEYWORD] in the old jazz cosmos.\nThe acoustic contrabass teleporting my mind,\nThe fantasy bar glowing under [AMBIENT].',
      chorus:
        'Fly on the spaceship, ride the jazz starlight,\nEscape reality and go to the swing galaxy.\nOn the [KEYWORD_2] nebula with starlight,\nWe will play the swing of the universe.',
      verse2:
        'Mysterious stars sparkling in the velvet sky,\nColoring the room with purple aura.\nThe [KEYWORD] of space containing romance,\nA vintage jazz vibe perfectly mapped in space.',
      bridge:
        'Defying gravity and rising to the galaxy,\nThe vintage trumpet will guide our way,\nBelieve in romance in this cosmic [AMBIENT].',
      outro: 'Jazz groove disappearing into the cosmos,\nThe romantic [KEYWORD_2] nebula.',
    },
    nature: {
      verse1:
        "Escape the city's noise, listen to nature,\nThe swing of [KEYWORD] in the green trees.\nThe stream sound mixing cozy in the rhythm,\nThe grass leaves whispering jazz under [AMBIENT].",
      chorus:
        "Nature's swing, wave your body together,\nLeave the city and go to the green forest.\nIn the [KEYWORD_2] garden with soft sunlight,\nLet's sing the romance of this season.",
      verse2:
        'Walking the trail refreshed after the rain,\nClear all the complex thoughts in the forest air.\nThe green [KEYWORD] sparkling through the leaves,\nPut your body on this cozy forest swing.',
      bridge:
        'In the cozy comfort that nature gives,\nMelting my fatigue and wounds softly,\nEnjoying this peaceful [AMBIENT] jazz bar.',
      outro: 'Swing jazz placed on the beat of nature,\nThe soft wind and [KEYWORD_2].',
    },
  },
  traditional: {
    // Trot / Traditional Korean
    love: {
      verse1:
        "Oh, my heartless love, you burned my heart completely,\nIs the tear of [KEYWORD] all that's left in my hand?\nMy heart tightly bound with the rope of love,\nSighing and crying under the [AMBIENT].",
      chorus:
        "Eulssigu! Spin and spin, my departed love,\nThe nail driven in my chest is the painful trace of [KEYWORD_2].\nIf you loved me, you shouldn't have left, why leave me behind?\nSending my tears on the upbeat, exciting Trot rhythm!",
      verse2:
        'No use promising not to give my heart away,\nMy heart melts the moment I see your face.\n[KEYWORD] written on the wet handkerchief,\nMy heart is tearing apart because of this cruel love.',
      bridge:
        'Blow, wind, my heartless love,\nSend the deep sorrow of my heart flying on this song,\nI cry out your name inside this sad [AMBIENT].',
      outro: 'My heartless love, my painful [KEYWORD],\nGoodbye, fare you well.',
    },
    life: {
      verse1:
        "What's the use of complaining that life is hard,\nLet's forget the heavy burden on my back with [KEYWORD].\nOver the rough, winding hills of life's path,\nLet's sweat and laugh under the [AMBIENT].",
      chorus:
        "Eheradiya! Let's play an exciting round,\nLife is only once anyway, let's live smiling.\nStepping on [KEYWORD_2] to rise up strongly tomorrow,\nPlay the music, let's cross the Arirang hill!",
      verse2:
        'No need to feel down for having no money or power,\nStretch your shoulders and stand tall to face the world.\nMy deep manly creed [KEYWORD] in my chest,\nBlow away the stress with this exciting tune.',
      bridge:
        "Even if the harsh blizzard blocks my path,\nI have precious people by my side who believe in me,\nLet's dance the shoulder dance in this exciting [AMBIENT].",
      outro:
        "I am the master of my life, let's live excitingly,\nVigorously soaring [KEYWORD_2],\nEulssigu chotda!",
    },
    passion: {
      verse1:
        'We are strong men, rising up bravely,\nThe burning passion and fighting spirit of [KEYWORD] deep in our chest.\nThere is absolutely no such word as giving up,\nGongs and cymbals echoing grandly under [AMBIENT].',
      chorus:
        "Crash and break the barriers blocking our way!\nBurn the hot blood of youth on this rhythm.\nToward the high peak of [KEYWORD_2],\nLet's plant our flag without hesitation, go go fighting!",
      verse2:
        'No matter how much the world mocks and looks down on us,\nWe will show them with our exciting shouting.\nWarm patriotism and burning [KEYWORD],\nWe will drive away all worries of the world at once.',
      bridge:
        "Raise our spirit high and soar into the sky,\nThe history of glory that we will write anew,\nLet's shout hurrah in this passionate [AMBIENT].",
      outro:
        'Our challenge will never stop,\nHeading towards the shining [KEYWORD_2],\nJihwaja chotda!',
    },
    solitude: {
      verse1:
        'On a quiet night, sitting alone under the lamp,\nBrushing the floor and recalling the longing of [KEYWORD].\nEven the sound of the wind cries heartlessly,\nA sorrowful wanderer sinking into the [AMBIENT].',
      chorus:
        'Ah, where is the one who will comfort my heart,\nSending my tears on the lonely sound of the bamboo flute.\nIn the [KEYWORD_2] wind brushing past my ears,\nI lonely complain about the pain of my youthful years.',
      verse2:
        "Time, don't go, my aging youth,\nThe deep regrets in my chest stab me like thorns.\n[KEYWORD] alone wetting my lonely pillow,\nI spend this sorrowful night with deep sighs.",
      bridge:
        'Even when the cold silence covers the entire room,\nI comfort my sorrowful heart on this song melody,\nUntil my tears dry up in this sad [AMBIENT].',
      outro:
        'The sorrowful melody of the accordion disappearing into the wind,\nMy tear-stained [KEYWORD_2].',
    },
    fantasy: {
      verse1:
        "Using magic to ride on the clouds flying in the sky,\nLet's go find the [KEYWORD] in the mysterious Eastern myth.\nThe mystical flute sound that controls the wind,\nThe fantasy world of Peach Blossom Garden opening under [AMBIENT].",
      chorus:
        "Become a Taoist immortal and float on the clouds,\nForget all worries of the world and fly to paradise.\nOn the brilliantly shining [KEYWORD_2] Peach Blossom Garden,\nLet's play an exciting, magical game.",
      verse2:
        'Mysterious secrets shining beyond the five-colored clouds,\nMagic fog bursting out when you wave the fan.\n[KEYWORD] amulet containing sacred secrets,\nAn Eastern fantasy vibe of a different dimension.',
      bridge:
        "When flying thousands of miles in an instant using teleportation,\nThe mystical magic will light up our path ahead,\nLet's enjoy the miracle in this mysterious [AMBIENT] garden.",
      outro: 'Mysterious Eastern fantasy world,\nMy shining [KEYWORD_2],\nJihwaja dungdung!',
    },
    nature: {
      verse1:
        "Deep blue stream, don't boast your quick flowing,\nThe green trees and the traditional song of [KEYWORD].\nWhen resting with feet dipped in the clear stream water,\nA sweet feast of wildflowers blooming under [AMBIENT].",
      chorus:
        "Play the music, the feast of nature has opened,\nEscape the city and embrace the green nature.\nUnder the [KEYWORD_2] pavilion with dazzling sunlight,\nLet's sing the beauty of this river and mountain.",
      verse2:
        'Walking along the trail cleared after the rain,\nInhale the fresh forest air and clear your mind.\nThe green [KEYWORD] pouring through the leaves,\nShake your body to this peaceful nature rhythm.',
      bridge:
        "In the cozy comfort that nature's wide embrace gives,\nWash away my old worries and sadness clean,\nLet's play and have fun in this beautiful [AMBIENT] land.",
      outro:
        'An exciting traditional song sung in the embrace of nature,\nThe cool spring wind and [KEYWORD_2].',
    },
  },
};

// --- 7. Lyrics Wizard Operations ---

// Global, rich dictionary of poetic and diverse keywords (Programmatically generated to contain 2300+ entries)
const LYRICS_GLOBAL_KEYWORDS = (() => {
  const list = [];

  // 1. Add single base words
  const baseWords = [
    { name: '바람', eng: 'wind' },
    { name: '비', eng: 'rain' },
    { name: '눈', eng: 'snow' },
    { name: '꽃', eng: 'flower' },
    { name: '낙엽', eng: 'fallen leaves' },
    { name: '바다', eng: 'ocean' },
    { name: '파도', eng: 'wave' },
    { name: '하늘', eng: 'sky' },
    { name: '구름', eng: 'cloud' },
    { name: '별빛', eng: 'starlight' },
    { name: '햇살', eng: 'sunshine' },
    { name: '안개', eng: 'fog' },
    { name: '노을', eng: 'sunset' },
    { name: '새벽', eng: 'dawn' },
    { name: '밤하늘', eng: 'night sky' },
    { name: '폭풍', eng: 'storm' },
    { name: '숲', eng: 'forest' },
    { name: '은하수', eng: 'milky way' },
    { name: '사막', eng: 'desert' },
    { name: '태양', eng: 'sun' },
    { name: '달빛', eng: 'moonlight' },
    { name: '파란 장미', eng: 'blue rose' },
    { name: '나비', eng: 'butterfly' },
    { name: '단풍', eng: 'maple' },
    { name: '폭우', eng: 'heavy rain' },
    { name: '들꽃', eng: 'wildflower' },
    { name: '천둥', eng: 'thunder' },
    { name: '바다안개', eng: 'sea fog' },
    { name: '초승달', eng: 'crescent moon' },
    { name: '커피', eng: 'coffee' },
    { name: '머그잔', eng: 'mug' },
    { name: '우산', eng: 'umbrella' },
    { name: '열쇠', eng: 'key' },
    { name: '자물쇠', eng: 'lock' },
    { name: '편지', eng: 'letter' },
    { name: '일기장', eng: 'diary' },
    { name: '액자', eng: 'photo frame' },
    { name: '거울', eng: 'mirror' },
    { name: '시계', eng: 'clock' },
    { name: '모래시계', eng: 'hourglass' },
    { name: '전화기', eng: 'telephone' },
    { name: '가로등', eng: 'streetlamp' },
    { name: '골목길', eng: 'alleyway' },
    { name: '창문', eng: 'window' },
    { name: '정원', eng: 'garden' },
    { name: '책상', eng: 'desk' },
    { name: '열차', eng: 'train' },
    { name: '정류장', eng: 'bus stop' },
    { name: '나침반', eng: 'compass' },
    { name: '촛불', eng: 'candle' },
    { name: '연기', eng: 'smoke' },
    { name: '종이비행기', eng: 'paper plane' },
    { name: '우체통', eng: 'mailbox' },
    { name: '오르골', eng: 'music box' },
    { name: '열쇠고리', eng: 'keychain' },
    { name: '낡은 책', eng: 'old book' },
    { name: '유리병', eng: 'glass bottle' },
    { name: '반지', eng: 'ring' },
    { name: '티켓', eng: 'ticket' },
    { name: '그림자', eng: 'shadow' },
    { name: '메아리', eng: 'echo' },
    { name: '발자국', eng: 'footprint' },
    { name: '조각', eng: 'piece' },
    { name: '퍼즐', eng: 'puzzle' },
    { name: '흔적', eng: 'trace' },
    { name: '온기', eng: 'warmth' },
    { name: '한기', eng: 'coldness' },
    { name: '한숨', eng: 'sigh' },
    { name: '눈물', eng: 'tear' },
    { name: '미소', eng: 'smile' },
    { name: '떨림', eng: 'flutter' },
    { name: '설렘', eng: 'excitement' },
    { name: '상처', eng: 'wound' },
    { name: '흉터', eng: 'scar' },
    { name: '고독', eng: 'solitude' },
    { name: '자유', eng: 'freedom' },
    { name: '속삭임', eng: 'whisper' },
    { name: '고백', eng: 'confession' },
    { name: '약속', eng: 'promise' },
    { name: '거짓말', eng: 'lie' },
    { name: '비밀', eng: 'secret' },
    { name: '인연', eng: 'fate' },
    { name: '기억', eng: 'memory' },
    { name: '꿈', eng: 'dream' },
    { name: '미련', eng: 'regret' },
    { name: '그리움', eng: 'longing' },
    { name: '침묵', eng: 'silence' },
    { name: '노이즈', eng: 'noise' },
    { name: '아픔', eng: 'pain' },
    { name: '미움', eng: 'hate' },
    { name: '용기', eng: 'courage' },
    { name: '방황', eng: 'wandering' },
    { name: '구원', eng: 'salvation' },
    { name: '네온사인', eng: 'neon sign' },
    { name: '아스팔트', eng: 'asphalt' },
    { name: '빌딩', eng: 'building' },
    { name: '신호등', eng: 'traffic light' },
    { name: '라디오', eng: 'radio' },
    { name: '헤드폰', eng: 'headphones' },
    { name: '레코드판', eng: 'vinyl' },
    { name: '흑백 사진', eng: 'monochrome photo' },
    { name: '연대기', eng: 'chronicle' },
    { name: '텔레비전', eng: 'television' },
    { name: '사이렌', eng: 'siren' },
    { name: '지하철', eng: 'subway' },
    { name: '옥상', eng: 'rooftop' },
    { name: '퍼레이드', eng: 'parade' },
    { name: '가면', eng: 'mask' },
    { name: '골목', eng: 'alley' },
    { name: '비상구', eng: 'emergency exit' },
    { name: '군중', eng: 'crowd' },
    { name: '날개', eng: 'wings' },
    { name: '새장', eng: 'cage' },
    { name: '불꽃', eng: 'flame' },
    { name: '재', eng: 'ash' },
    { name: '심연', eng: 'abyss' },
    { name: '미로', eng: 'maze' },
    { name: '신기루', eng: 'mirage' },
    { name: '파편', eng: 'fragment' },
    { name: '궤도', eng: 'orbit' },
    { name: '시공간', eng: 'spacetime' },
    { name: '영원', eng: 'eternity' },
    { name: '순간', eng: 'moment' },
    { name: '별먼지', eng: 'stardust' },
    { name: '프리즘', eng: 'prism' },
    { name: '깃털', eng: 'feather' },
    { name: '중력', eng: 'gravity' },
    { name: '우주', eng: 'universe' },
    { name: '오로라', eng: 'aurora' },
    { name: '차원', eng: 'dimension' },
  ];

  baseWords.forEach((w) => list.push(w));

  // 2. Generate combined modifier-noun combinations (2300+ entries)
  const prefixes = [
    { ko: '푸른', en: 'blue' },
    { ko: '붉은', en: 'red' },
    { ko: '어두운', en: 'dark' },
    { ko: '밝은', en: 'bright' },
    { ko: '차가운', en: 'cold' },
    { ko: '따뜻한', en: 'warm' },
    { ko: '조용한', en: 'quiet' },
    { ko: '슬픈', en: 'sad' },
    { ko: '기쁜', en: 'joyful' },
    { ko: '아픈', en: 'painful' },
    { ko: '영원한', en: 'eternal' },
    { ko: '순간의', en: 'momentary' },
    { ko: '비밀스런', en: 'secret' },
    { ko: '잊혀진', en: 'forgotten' },
    { ko: '기억속', en: 'remembered' },
    { ko: '꿈꾸는', en: 'dreamy' },
    { ko: '지워진', en: 'erased' },
    { ko: '부서진', en: 'broken' },
    { ko: '눈물겨운', en: 'tearful' },
    { ko: '흔들리는', en: 'shaking' },
    { ko: '깊은', en: 'deep' },
    { ko: '맑은', en: 'clear' },
    { ko: '빛나는', en: 'shining' },
    { ko: '희미한', en: 'faint' },
    { ko: '외로운', en: 'lonely' },
    { ko: '찬란한', en: 'brilliant' },
    { ko: '그리운', en: 'longed-for' },
    { ko: '쓸쓸한', en: 'melancholy' },
    { ko: '스쳐간', en: 'passing' },
    { ko: '흩어진', en: 'scattered' },
    { ko: '멈춰진', en: 'stopped' },
    { ko: '남겨진', en: 'leftover' },
  ];

  const nouns = [
    { ko: '바람', en: 'wind' },
    { ko: '비', en: 'rain' },
    { ko: '눈', en: 'snow' },
    { ko: '꽃', en: 'flower' },
    { ko: '바다', en: 'ocean' },
    { ko: '파도', en: 'wave' },
    { ko: '하늘', en: 'sky' },
    { ko: '구름', en: 'cloud' },
    { ko: '별빛', en: 'starlight' },
    { ko: '햇살', en: 'sunshine' },
    { ko: '안개', en: 'fog' },
    { ko: '노을', en: 'sunset' },
    { ko: '새벽', en: 'dawn' },
    { ko: '밤하늘', en: 'night sky' },
    { ko: '폭풍', en: 'storm' },
    { ko: '숲', en: 'forest' },
    { ko: '은하수', en: 'milky way' },
    { ko: '사막', en: 'desert' },
    { ko: '태양', en: 'sun' },
    { ko: '달빛', en: 'moonlight' },
    { ko: '장미', en: 'rose' },
    { ko: '나비', en: 'butterfly' },
    { ko: '커피', en: 'coffee' },
    { ko: '우산', en: 'umbrella' },
    { ko: '열쇠', en: 'key' },
    { ko: '자물쇠', en: 'lock' },
    { ko: '편지', en: 'letter' },
    { ko: '일기장', en: 'diary' },
    { ko: '거울', en: 'mirror' },
    { ko: '시계', en: 'clock' },
    { ko: '모래시계', en: 'hourglass' },
    { ko: '가로등', en: 'streetlamp' },
    { ko: '골목길', en: 'alleyway' },
    { ko: '창문', en: 'window' },
    { ko: '책상', en: 'desk' },
    { ko: '열차', en: 'train' },
    { ko: '정류장', en: 'bus stop' },
    { ko: '나침반', en: 'compass' },
    { ko: '촛불', en: 'candle' },
    { ko: '연기', en: 'smoke' },
    { ko: '그림자', en: 'shadow' },
    { ko: '메아리', en: 'echo' },
    { ko: '발자국', en: 'footprint' },
    { ko: '눈물', en: 'tear' },
    { ko: '미소', en: 'smile' },
    { ko: '속삭임', en: 'whisper' },
    { ko: '약속', en: 'promise' },
    { ko: '거짓말', en: 'lie' },
    { ko: '비밀', en: 'secret' },
    { ko: '기억', en: 'memory' },
    { ko: '꿈', en: 'dream' },
    { ko: '미련', en: 'regret' },
    { ko: '침묵', en: 'silence' },
    { ko: '네온사인', en: 'neon sign' },
    { ko: '레코드판', en: 'vinyl' },
    { ko: '사진', en: 'photo' },
    { ko: '옥상', en: 'rooftop' },
    { ko: '날개', en: 'wings' },
    { ko: '새장', en: 'cage' },
    { ko: '불꽃', en: 'flame' },
    { ko: '재', en: 'ash' },
    { ko: '심연', en: 'abyss' },
    { ko: '미로', en: 'maze' },
    { ko: '신기루', en: 'mirage' },
    { ko: '파편', en: 'fragment' },
    { ko: '궤도', en: 'orbit' },
    { ko: '시공간', en: 'spacetime' },
    { ko: '영원', en: 'eternity' },
    { ko: '깃털', en: 'feather' },
    { ko: '중력', en: 'gravity' },
    { ko: '우주', en: 'universe' },
    { ko: '별먼지', en: 'stardust' },
  ];

  prefixes.forEach((p) => {
    nouns.forEach((n) => {
      list.push({
        name: `${p.ko} ${n.ko}`,
        eng: `${p.en} ${n.en}`,
      });
    });
  });

  return list;
})();

let currentLyricsKeywordsPool = [];

/**
 * Unbiased Fisher-Yates shuffle (returns a new array). The previously used
 * `sort(() => 0.5 - Math.random())` trick is biased and tends to keep elements
 * near their original spots, which made keyword rerolls feel repetitive.
 */
function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function refreshLyricsKeywordsPool(forceKeywords = []) {
  const poolSize = 30;
  const seen = new Set();
  const newPool = [];

  const pushUnique = (item) => {
    if (!item || !item.eng || seen.has(item.eng)) return;
    if (newPool.length >= poolSize) return;
    seen.add(item.eng);
    newPool.push(item);
  };

  // 1. Forced keywords first (e.g. currently selected ones, to keep them visible)
  forceKeywords.forEach(pushUnique);

  // 2. The current subcategory's themed keywords — always shown so the specific
  //    mood's signature options are available.
  shuffleArray(getCurrentSubcategoryKeywords()).forEach(pushUnique);

  // 3. Sibling subcategories of the same category — on-theme but adds variety so
  //    the visible options aren't always the same 8 words.
  shuffleArray(getCategoryRelevantKeywords()).forEach(pushUnique);

  // 4. Fill any remaining slots with the global keyword pool for extra variety.
  shuffleArray(LYRICS_GLOBAL_KEYWORDS).forEach(pushUnique);

  // Relevant (forced + subcategory) keywords stay near the front on purpose so
  // the user sees mood-appropriate options first.
  currentLyricsKeywordsPool = newPool;
}

/**
 * Maps a genre to its corresponding lyrics style key
 */
function getGenreLyricStyle(genre) {
  const g = (genre || '').toLowerCase();
  if (g === 'jazz') return 'smoky';
  if (g === 'trot') return 'traditional';
  return 'poetic';
}

/**
 * Compiles dynamic lyric lines into a standard song structure
 */
function compileFullLyrics(genre, category, subcategory, kw1, kw2, adj, amb, lang = 'ko') {
  const style = getGenreLyricStyle(genre);
  const styleData =
    lang === 'en' ? LYRICS_STYLE_TEMPLATES_EN[style] : LYRICS_STYLE_TEMPLATES[style];
  if (!styleData) return '가사 스타일 데이터를 찾을 수 없습니다.';

  const categoryData = styleData[category];
  if (!categoryData) return '선택한 대분류에 대응하는 가사 템플릿이 없습니다.';

  function formatLine(line) {
    if (!line) return '';
    return line
      .replace(/\[KEYWORD\]/g, kw1)
      .replace(/\[KEYWORD_2\]/g, kw2)
      .replace(/\[ADJECTIVE\]/g, adj)
      .replace(/\[AMBIENT\]/g, amb);
  }

  let fullLyrics = '';
  fullLyrics += `[Verse 1]\n${formatLine(categoryData.verse1)}\n\n`;
  fullLyrics += `[Chorus]\n${formatLine(categoryData.chorus)}\n\n`;
  fullLyrics += `[Verse 2]\n${formatLine(categoryData.verse2)}\n\n`;
  fullLyrics += `[Bridge]\n${formatLine(categoryData.bridge)}\n\n`;
  fullLyrics += `[Chorus]\n${formatLine(categoryData.chorus)}\n\n`;
  fullLyrics += `[Outro]\n${formatLine(categoryData.outro)}`;

  return fullLyrics;
}

// Vocabulary helpers for template replacement (global fallback)
const ADJECTIVES = [
  'melancholic',
  'painful',
  'warm',
  'nostalgic',
  'bittersweet',
  'dreamy',
  'cyberpunk',
  'sparkling',
  'shadowy',
  'cozy',
  'sorrowful',
  'mystical',
];
const AMBIENTS = [
  'pouring rain',
  'warm afternoon sun',
  'dim neon signs',
  'flickering streetlamps',
  'cold starlight',
  'silent midnight',
  'autumn sunset',
  'foggy sunrise',
];

/**
 * Category-specific adjective & ambient pools.
 * [ADJECTIVE] / [AMBIENT] placeholders are filled from the pool that matches
 * the currently selected lyrics category, so the mood always stays consistent.
 */
const CATEGORY_VOCAB = {
  love: {
    adjectives: [
      'romantic',
      'sweet',
      'tender',
      'bittersweet',
      'heartfelt',
      'longing',
      'aching',
      'nostalgic',
      'passionate',
      'gentle',
      'dreamy',
      'warm',
      'melancholic',
      'sentimental',
      'fragile',
      'devoted',
    ],
    ambients: [
      'warm afternoon sun',
      'soft candlelight',
      'falling cherry blossoms',
      'gentle spring rain',
      'golden sunset',
      'starry night sky',
      'quiet snowfall',
      'dim cafe lights',
      'moonlit window',
      'blooming flower garden',
      'glowing fireflies',
      'hazy morning light',
    ],
  },
  life: {
    adjectives: [
      'cozy',
      'peaceful',
      'warm',
      'hopeful',
      'comforting',
      'gentle',
      'refreshing',
      'weary',
      'calm',
      'sincere',
      'heartwarming',
      'mellow',
      'soothing',
      'content',
      'tender',
      'quiet',
    ],
    ambients: [
      'warm afternoon sun',
      'soft morning light',
      'gentle breeze',
      'golden sunset',
      'quiet rainy day',
      'glowing streetlamps',
      'cozy lamplight',
      'fresh spring air',
      'drifting clouds',
      'evening city glow',
      'soft cafe ambience',
      'calm twilight',
    ],
  },
  passion: {
    adjectives: [
      'fierce',
      'burning',
      'electric',
      'unstoppable',
      'triumphant',
      'bold',
      'defiant',
      'energetic',
      'fearless',
      'soaring',
      'explosive',
      'relentless',
      'vibrant',
      'blazing',
      'rebellious',
      'daring',
    ],
    ambients: [
      'blazing sunlight',
      'stormy sky',
      'roaring stadium lights',
      'electric night',
      'fiery sunset',
      'thunderous clouds',
      'neon city lights',
      'scorching desert heat',
      'blinding spotlights',
      'crackling bonfire',
      'rising dawn',
      'sparkling fireworks',
    ],
  },
  solitude: {
    adjectives: [
      'lonely',
      'melancholic',
      'quiet',
      'somber',
      'hollow',
      'wistful',
      'fragile',
      'distant',
      'gloomy',
      'faded',
      'restless',
      'numb',
      'aching',
      'desolate',
      'shadowy',
      'bittersweet',
    ],
    ambients: [
      'silent midnight',
      'cold starlight',
      'flickering streetlamps',
      'pouring rain',
      'foggy dawn',
      'dim moonlight',
      'empty streets',
      'gray overcast sky',
      'late night neon',
      'fading dusk',
      'hushed snowfall',
      'lonely lighthouse glow',
    ],
  },
  fantasy: {
    adjectives: [
      'mystical',
      'ethereal',
      'cosmic',
      'surreal',
      'enchanted',
      'otherworldly',
      'magical',
      'luminous',
      'celestial',
      'dreamlike',
      'ancient',
      'glowing',
      'shimmering',
      'futuristic',
      'hypnotic',
      'transcendent',
    ],
    ambients: [
      'glowing nebula',
      'shimmering aurora',
      'neon-drenched city',
      'misty enchanted forest',
      'swirling stardust',
      'twin moons rising',
      'crystal cavern light',
      'endless starry void',
      'floating islands',
      'electric digital rain',
      'ancient temple glow',
      'cosmic twilight',
    ],
  },
  nature: {
    adjectives: [
      'serene',
      'breezy',
      'vibrant',
      'peaceful',
      'refreshing',
      'lush',
      'tranquil',
      'blossoming',
      'gentle',
      'radiant',
      'crisp',
      'wild',
      'idyllic',
      'soothing',
      'golden',
      'verdant',
    ],
    ambients: [
      'warm spring breeze',
      'golden autumn light',
      'gentle morning dew',
      'clear blue sky',
      'soft summer rain',
      'drifting clouds',
      'sunlit meadow',
      'misty mountain air',
      'rustling forest',
      'glistening ocean waves',
      'blooming flower field',
      'fresh dawn light',
    ],
  },
};

/**
 * Returns the adjective/ambient pool for a given category, falling back to the
 * global pools when a category has no dedicated vocabulary.
 */
function getCategoryVocab(category) {
  const vocab = CATEGORY_VOCAB[category];
  if (vocab && vocab.adjectives.length && vocab.ambients.length) return vocab;
  return { adjectives: ADJECTIVES, ambients: AMBIENTS };
}

/**
 * Returns the themed keyword list of the currently selected subcategory.
 */
function getCurrentSubcategoryKeywords() {
  const catData = LYRICS_DATABASE[selectedLyricsCategory];
  if (!catData) return [];
  const subData = catData.subcategories[selectedLyricsSubcategory];
  if (!subData || !Array.isArray(subData.keywords)) return [];
  return subData.keywords;
}

/**
 * Gathers every keyword across ALL subcategories of the currently selected
 * category (deduped), with the current subcategory's keywords listed first.
 * This gives a much larger yet still on-theme pool to draw rerolls from, so
 * picks stop recycling the same 8 words.
 */
function getCategoryRelevantKeywords() {
  const catData = LYRICS_DATABASE[selectedLyricsCategory];
  if (!catData) return [];
  const seen = new Set();
  const list = [];
  const ordered = [
    selectedLyricsSubcategory,
    ...Object.keys(catData.subcategories).filter((k) => k !== selectedLyricsSubcategory),
  ];
  ordered.forEach((subKey) => {
    const sub = catData.subcategories[subKey];
    const kws = sub && Array.isArray(sub.keywords) ? sub.keywords : [];
    kws.forEach((kw) => {
      if (kw && kw.eng && !seen.has(kw.eng)) {
        seen.add(kw.eng);
        list.push(kw);
      }
    });
  });
  return list;
}

/**
 * Looks up a keyword object (Korean name + eng) by its English tag, searching
 * the current category's keywords first, then the global keyword pool.
 */
function findKeywordObj(eng) {
  const catKw = getCategoryRelevantKeywords().find((k) => k.eng === eng);
  if (catKw) return catKw;
  return LYRICS_GLOBAL_KEYWORDS.find((k) => k.eng === eng) || { name: eng, eng: eng };
}

// Remembers the previous reroll so we never reproduce the exact same set twice
// in a row, guaranteeing visible change on every refresh.
let lastLyricsKeywordSelection = [];

/**
 * Clears the current selection and picks `count` random keywords. Draws from the
 * whole category's keyword set (all subcategories) so rerolls stay on-theme yet
 * vary widely, uses an unbiased shuffle, and avoids repeating the previous set.
 * Returns the chosen keyword objects.
 */
function selectRandomSubcategoryKeywords(count) {
  let pool = getCategoryRelevantKeywords();
  if (pool.length < count) pool = [...pool, ...LYRICS_GLOBAL_KEYWORDS];

  const lastSig = [...lastLyricsKeywordSelection].sort().join('|');
  let chosenObjs = [];
  for (let attempt = 0; attempt < 8; attempt++) {
    const shuffled = shuffleArray(pool);
    chosenObjs = shuffled.slice(0, Math.min(count, shuffled.length));
    const sig = chosenObjs
      .map((k) => k.eng)
      .sort()
      .join('|');
    // Accept once it differs from the last reroll (or if the pool is too small
    // to differ, just accept after the first try).
    if (sig !== lastSig || pool.length <= count) break;
  }

  selectedLyricsKeywords.clear();
  chosenObjs.forEach((k) => selectedLyricsKeywords.add(k.eng));
  lastLyricsKeywordSelection = chosenObjs.map((k) => k.eng);
  return chosenObjs;
}

// --- 3. State Management ---
let activeGenre = 'jazz';
const selectedTags = {
  subgenre: new Set(),
  vocals: new Set(),
  vocaltexture: new Set(),
  tempo: new Set(),
  rhythmbeats: new Set(),
  instruments: new Set(),
  mood: new Set(),
  productionera: new Set(),
};

// Lyrics Wizard State
let selectedLyricsCategory = 'love';
let selectedLyricsSubcategory = 'regret';
const selectedLyricsKeywords = new Set(); // holds English keyword tags
let generatedFullLyricsKo = '';
let generatedFullLyricsEn = '';
let currentLyricsLang = 'ko'; // 'ko' or 'en'
let activeLyricsTab = 'theme'; // 'theme' or 'full'
const manuallySelectedCategories = new Set();

// Playlist State
let playlistTracks = [];

// --- 4. DOM Elements ---
const genreSelector = document.getElementById('genre-selector');
const poolSubgenre = document.getElementById('pool-subgenre');
const poolVocals = document.getElementById('pool-vocals');
const poolVocaltexture = document.getElementById('pool-vocaltexture');
const poolTempo = document.getElementById('pool-tempo');
const poolRhythmbeats = document.getElementById('pool-rhythmbeats');
const poolInstruments = document.getElementById('pool-instruments');
const poolMood = document.getElementById('pool-mood');
const poolProductionera = document.getElementById('pool-productionera');

const promptOutput = document.getElementById('prompt-output');
const charCounter = document.getElementById('char-counter');
const outputWarning = document.getElementById('output-warning');
const toggleOptimizer = document.getElementById('toggle-optimizer');
const toggleRestrained = document.getElementById('toggle-restrained');
const toggleCalmVerse = document.getElementById('toggle-calm-verse');
const toggleHumanVocal = document.getElementById('toggle-human-vocal');

const btnCopy = document.getElementById('btn-copy');
const btnPreview = document.getElementById('btn-preview');
const btnRandom = document.getElementById('btn-random');
const btnRandomGenre = document.getElementById('btn-random-genre');
const btnRandomUnselected = document.getElementById('btn-random-unselected');
const btnReset = document.getElementById('btn-reset');

// Lyrics DOM
const lyricsCategory = document.getElementById('lyrics-category');
const lyricsSubcategory = document.getElementById('lyrics-subcategory');
const poolLyricsKeywords = document.getElementById('pool-lyrics-keywords');
const lyricsThemeText = document.getElementById('lyrics-theme-text');
const btnCopyLyrics = document.getElementById('btn-copy-lyrics');
const btnGenerateLyrics = document.getElementById('btn-generate-lyrics');
const btnRandomLyricsMood = document.getElementById('btn-random-lyrics-mood');
const btnRandomLyricsCat = document.getElementById('btn-random-lyrics-cat');
const btnRandomLyrics = document.getElementById('btn-random-lyrics');

// Lyrics Tabs DOM
const tabBtnTheme = document.getElementById('tab-btn-theme');
const tabBtnFull = document.getElementById('tab-btn-full');
const lyricsThemeContainer = document.getElementById('lyrics-theme-container');
const lyricsFullContainer = document.getElementById('lyrics-full-container');
const lyricsFullText = document.getElementById('lyrics-full-text');
const lyricsLangSelector = document.getElementById('lyrics-lang-selector');
const btnLangKo = document.getElementById('btn-lang-ko');
const btnLangEn = document.getElementById('btn-lang-en');

// Playlist DOM
const playlistDrawer = document.getElementById('playlist-drawer');
const drawerToggle = document.getElementById('drawer-toggle');
const btnCloseDrawer = document.getElementById('btn-close-drawer');
const playlistTracksContainer = document.getElementById('playlist-tracks');
const playlistBadge = document.getElementById('playlist-badge');
const playlistTitleInput = document.getElementById('playlist-title');
const btnCopyAllTracks = document.getElementById('btn-copy-all-tracks');
const btnExportPlaylist = document.getElementById('btn-export-playlist');
const btnClearPlaylist = document.getElementById('btn-clear-playlist');
const btnAddToPlaylistStyle = document.getElementById('btn-add-to-playlist-style');
const btnAddToPlaylistLyrics = document.getElementById('btn-add-to-playlist-lyrics');

const visualizerContainer = document.getElementById('visualizer-container');

// --- 5. Web Audio Synthesizer Engine ---
let audioCtx = null;
let isPreviewPlaying = false;
let synthTimer = null;
let activeSourceNodes = [];

function initAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
}

function playVibePreview() {
  initAudioContext();

  if (isPreviewPlaying) {
    stopVibePreview();
    return;
  }

  isPreviewPlaying = true;
  updatePreviewButtonUI(true);

  const masterGain = audioCtx.createGain();
  masterGain.gain.setValueAtTime(0.18, audioCtx.currentTime); // safety volume

  const delayNode = audioCtx.createDelay(1.0);
  const delayFeedback = audioCtx.createGain();
  delayNode.delayTime.value = 0.35;
  delayFeedback.gain.value = 0.35;

  delayNode.connect(delayFeedback);
  delayFeedback.connect(delayNode);

  masterGain.connect(audioCtx.destination);
  masterGain.connect(delayNode);
  delayNode.connect(audioCtx.destination);

  activeSourceNodes.push(masterGain, delayNode, delayFeedback);

  let bpm = 95;
  const selectedTempoTag = Array.from(selectedTags.tempo)[0];
  if (selectedTempoTag) {
    const digits = selectedTempoTag.match(/\d+/);
    if (digits) bpm = parseInt(digits[0], 10);
  } else {
    const defaultBpms = {
      jazz: 85,
      ballad: 70,
      pop: 118,
      rock: 130,
      rnb: 88,
      hiphop: 92,
      electronic: 126,
      acoustic: 80,
      trot: 125,
    };
    bpm = defaultBpms[activeGenre] || 95;
  }

  const stepDuration = 60 / bpm;
  let currentStep = 0;

  let chords = [];
  let bassNotes = [];

  switch (activeGenre) {
    case 'jazz':
      chords = [
        [261.63, 329.63, 392.0, 493.88],
        [220.0, 261.63, 329.63, 392.0],
        [293.66, 349.23, 440.0, 523.25],
        [196.0, 246.94, 293.66, 349.23],
      ];
      bassNotes = [65.41, 55.0, 73.42, 49.0];
      break;
    case 'ballad':
      chords = [
        [261.63, 329.63, 392.0, 523.25],
        [246.94, 293.66, 392.0, 587.33],
        [220.0, 261.63, 329.63, 440.0],
        [174.61, 261.63, 349.23, 440.0],
      ];
      bassNotes = [65.41, 61.74, 55.0, 43.65];
      break;
    case 'pop':
      chords = [
        [261.63, 329.63, 392.0],
        [392.0, 493.88, 587.33],
        [220.0, 261.63, 329.63],
        [349.23, 440.0, 523.25],
      ];
      bassNotes = [130.81, 98.0, 110.0, 87.31];
      break;
    case 'rock':
      chords = [
        [130.81, 196.0, 261.63],
        [98.0, 146.83, 196.0],
        [110.0, 164.81, 220.0],
        [87.31, 130.81, 174.61],
      ];
      bassNotes = [65.41, 49.0, 55.0, 43.65];
      break;
    case 'rnb':
      chords = [
        [293.66, 349.23, 440.0, 493.88, 587.33],
        [329.63, 392.0, 493.88, 587.33, 659.25],
        [349.23, 440.0, 523.25, 587.33, 698.46],
        [293.66, 349.23, 440.0, 493.88, 587.33],
      ];
      bassNotes = [73.42, 82.41, 87.31, 73.42];
      break;
    case 'hiphop':
      chords = [
        [233.08, 277.18, 349.23],
        [207.65, 261.63, 311.13],
        [185.0, 220.0, 277.18],
        [220.0, 277.18, 329.63],
      ];
      bassNotes = [58.27, 51.91, 46.25, 43.65];
      break;
    case 'electronic':
      chords = [
        [261.63, 392.0, 523.25, 587.33],
        [293.66, 349.23, 440.0, 587.33],
        [349.23, 440.0, 523.25, 698.46],
        [392.0, 493.88, 587.33, 783.99],
      ];
      bassNotes = [65.41, 73.42, 87.31, 98.0];
      break;
    case 'acoustic':
      chords = [
        [196.0, 246.94, 293.66, 392.0],
        [261.63, 329.63, 392.0, 523.25],
        [293.66, 369.99, 440.0, 587.33],
        [164.81, 246.94, 329.63, 392.0],
      ];
      bassNotes = [98.0, 65.41, 73.42, 82.41];
      break;
    case 'trot':
      chords = [
        [261.63, 329.63, 392.0],
        [293.66, 349.23, 440.0],
        [329.63, 392.0, 493.88],
        [349.23, 440.0, 523.25],
      ];
      bassNotes = [130.81, 146.83, 164.81, 174.61];
      break;
  }

  function playStep() {
    const chordIndex = Math.floor(currentStep / 4) % chords.length;
    const innerStep = currentStep % 4;
    const now = audioCtx.currentTime;

    if (innerStep === 0 || innerStep === 2) {
      playBassTone(bassNotes[chordIndex], now, stepDuration * 1.8);
    }

    if (activeGenre === 'jazz') {
      if (innerStep === 0) {
        playChordTone(chords[chordIndex], now, stepDuration * 3.5, 'triangle', 0.05);
      }
    } else if (activeGenre === 'ballad') {
      const notes = chords[chordIndex];
      const noteToPlay = notes[innerStep % notes.length];
      playChordTone([noteToPlay], now, stepDuration * 0.9, 'sine', 0.12);
    } else if (activeGenre === 'pop') {
      playChordTone(chords[chordIndex], now, stepDuration * 0.4, 'triangle', 0.07);
    } else if (activeGenre === 'rock') {
      if (innerStep === 0 || innerStep === 2) {
        playRockGuitar(chords[chordIndex], now, stepDuration * 1.5);
      }
    } else if (activeGenre === 'rnb') {
      const notes = chords[chordIndex];
      const noteToPlay = notes[(innerStep * 2) % notes.length];
      playChordTone([noteToPlay], now, stepDuration * 1.2, 'sine', 0.08);
      if (innerStep === 1 || innerStep === 3) {
        playSnapNoise(now);
      }
    } else if (activeGenre === 'hiphop') {
      if (innerStep === 0) {
        playChordTone(chords[chordIndex], now, stepDuration * 2.5, 'sine', 0.06);
      }
      if (innerStep === 1 || innerStep === 3) {
        playSnareNoise(now);
      }
    } else if (activeGenre === 'electronic') {
      const notes = chords[chordIndex];
      const n1 = notes[innerStep % notes.length];
      const n2 = notes[(innerStep + 1) % notes.length];
      playChordTone([n1], now, stepDuration * 0.25, 'square', 0.05, 1200);
      playChordTone([n2], now + stepDuration * 0.5, stepDuration * 0.25, 'square', 0.05, 1200);
    } else if (activeGenre === 'acoustic') {
      const notes = chords[chordIndex];
      notes.forEach((freq, idx) => {
        playGuitarPluck(freq, now + idx * 0.03, stepDuration * 1.2);
      });
    } else if (activeGenre === 'trot') {
      if (innerStep % 2 === 1) {
        playChordTone(chords[chordIndex], now, stepDuration * 0.3, 'sawtooth', 0.05, 800);
      }
      const melodyScales = chords[chordIndex];
      const melNote = melodyScales[Math.floor(Math.random() * melodyScales.length)] * 2;
      playChordTone([melNote], now, stepDuration * 0.25, 'sine', 0.04);
    }

    currentStep++;
    synthTimer = setTimeout(playStep, stepDuration * 1000);
  }

  function playBassTone(freq, time, duration) {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.frequency.value = freq;
    osc.type = activeGenre === 'hiphop' ? 'sine' : 'triangle';
    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(0.18, time + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, time + duration);
    osc.connect(gain);
    gain.connect(masterGain);
    osc.start(time);
    osc.stop(time + duration);
  }

  function playChordTone(
    freqs,
    time,
    duration,
    oscType = 'sine',
    volume = 0.05,
    filterCutoff = 2000
  ) {
    const filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(filterCutoff, time);
    filter.connect(masterGain);

    freqs.forEach((freq) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.frequency.value = freq;
      osc.type = oscType;
      gain.gain.setValueAtTime(0, time);
      gain.gain.linearRampToValueAtTime(volume / freqs.length, time + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, time + duration);
      osc.connect(gain);
      gain.connect(filter);
      osc.start(time);
      osc.stop(time + duration);
    });
  }

  function playRockGuitar(freqs, time, duration) {
    const waveshaper = audioCtx.createWaveShaper();
    waveshaper.curve = makeDistortionCurve(100);
    waveshaper.connect(masterGain);

    freqs.forEach((freq) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.frequency.value = freq;
      osc.type = 'sawtooth';
      gain.gain.setValueAtTime(0, time);
      gain.gain.linearRampToValueAtTime(0.08 / freqs.length, time + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, time + duration);
      osc.connect(gain);
      gain.connect(waveshaper);
      osc.start(time);
      osc.stop(time + duration);
    });
  }

  function playGuitarPluck(freq, time, duration) {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.frequency.value = freq;
    osc.type = 'triangle';
    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(0.08, time + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, time + duration);

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1000, time);
    filter.frequency.exponentialRampToValueAtTime(200, time + duration);

    osc.connect(gain);
    gain.connect(filter);
    filter.connect(masterGain);
    osc.start(time);
    osc.stop(time + duration);
  }

  function playSnapNoise(time) {
    const bufferSize = audioCtx.sampleRate * 0.05;
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const noise = audioCtx.createBufferSource();
    noise.buffer = buffer;

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1500;
    filter.Q.value = 3.0;

    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0.05, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.04);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(masterGain);
    noise.start(time);
  }

  function playSnareNoise(time) {
    const bufferSize = audioCtx.sampleRate * 0.15;
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const noise = audioCtx.createBufferSource();
    noise.buffer = buffer;

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1000;
    filter.Q.value = 1.5;

    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(0.07, time + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.12);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(masterGain);
    noise.start(time);
  }

  function makeDistortionCurve(amount) {
    const k = typeof amount === 'number' ? amount : 50;
    const n_samples = 44100;
    const curve = new Float32Array(n_samples);
    const deg = Math.PI / 180;
    for (let i = 0; i < n_samples; ++i) {
      const x = (i * 2) / n_samples - 1;
      curve[i] = ((3 + k) * x * 20 * deg) / (Math.PI + k * Math.abs(x));
    }
    return curve;
  }

  playStep();
}

function stopVibePreview() {
  if (synthTimer) {
    clearTimeout(synthTimer);
    synthTimer = null;
  }
  activeSourceNodes.forEach((node) => {
    try {
      node.disconnect();
    } catch (e) {}
  });
  activeSourceNodes = [];
  isPreviewPlaying = false;
  updatePreviewButtonUI(false);
}

function updatePreviewButtonUI(isPlaying) {
  const playIcon = btnPreview.querySelector('.play-icon');
  const stopIcon = btnPreview.querySelector('.stop-icon');
  const textSpan = btnPreview.querySelector('span');

  if (isPlaying) {
    playIcon.style.display = 'none';
    stopIcon.style.display = 'inline-block';
    textSpan.innerText = '정지하기';
    btnPreview.classList.add('btn-primary');
    btnPreview.classList.remove('btn-secondary');
    visualizerContainer.style.display = 'flex';
  } else {
    playIcon.style.display = 'inline-block';
    stopIcon.style.display = 'none';
    textSpan.innerText = '분위기 미리듣기';
    btnPreview.classList.remove('btn-primary');
    btnPreview.classList.add('btn-secondary');
    visualizerContainer.style.display = 'none';
  }
}

// --- 6. Tag Renderer & UI Builders ---

function renderAllOptionPools() {
  const data = GENRE_DATABASE[activeGenre];

  renderPool(poolSubgenre, 'subgenre', data.subgenres, true);
  renderPool(poolVocals, 'vocals', data.vocals, true);
  renderPool(poolVocaltexture, 'vocaltexture', data.vocalTextures, false);
  renderPool(poolTempo, 'tempo', data.tempos, true);
  renderPool(poolRhythmbeats, 'rhythmbeats', data.rhythmBeats, true);
  renderPool(poolInstruments, 'instruments', data.instruments, false);
  renderPool(poolMood, 'mood', data.moods, false);
  renderPool(poolProductionera, 'productionera', data.productionEra, false);
}

function renderPool(container, category, tagArray, isSingleSelect) {
  container.innerHTML = '';

  tagArray.forEach((tagObj) => {
    const btn = document.createElement('button');
    btn.className = 'tag-btn';
    btn.dataset.eng = tagObj.eng;
    btn.dataset.category = category;
    btn.title = tagObj.desc || '';

    btn.innerHTML = `${tagObj.name} <span class="eng-tag">(${tagObj.eng})</span>`;

    btn.addEventListener('click', () => {
      toggleTag(category, tagObj.eng, btn, isSingleSelect);
    });

    if (selectedTags[category].has(tagObj.eng)) {
      btn.classList.add('selected');
    }

    container.appendChild(btn);
  });
}

function toggleTag(category, engTag, buttonEl, isSingleSelect) {
  const set = selectedTags[category];

  if (set.has(engTag)) {
    set.delete(engTag);
    buttonEl.classList.remove('selected');
    if (set.size === 0) {
      manuallySelectedCategories.delete(category);
    }
  } else {
    if (isSingleSelect) {
      set.clear();
      buttonEl.parentNode.querySelectorAll('.tag-btn').forEach((btn) => {
        btn.classList.remove('selected');
      });
    }
    set.add(engTag);
    buttonEl.classList.add('selected');
    manuallySelectedCategories.add(category);
  }

  // A manual tag edit means the result no longer matches a clean preset.
  clearArtistPresetHighlight();
  compilePrompt();
}

/**
 * Priority-based Prompt Compiler and Optimizer (Auto-Trim under 120 Limit)
 */
function compilePrompt() {
  const outputWarningBox = document.getElementById('output-warning');

  // Tag Categories in ORDER of importance (highest to lowest) for Auto-Trim priority
  const categoriesPriority = [
    { key: 'genre', name: '장르' },
    { key: 'subgenre', name: '서브 장르' },
    { key: 'vocals', name: '보컬 구성' },
    { key: 'tempo', name: '템포(BPM)' },
    { key: 'rhythmbeats', name: '리듬/비트' },
    { key: 'vocaltexture', name: '보컬 음색' },
    { key: 'instruments', name: '악기' },
    { key: 'mood', name: '분위기' },
    { key: 'productionera', name: '음향/믹스' },
  ];

  let finalPrompt = '';
  let isTrimmed = false;
  const removedTags = [];

  // Helper to compile a temporary prompt from the active sets
  function makePromptString(activeState) {
    const parts = [];
    // 1. Genre
    const genreData = GENRE_DATABASE[activeGenre];
    if (genreData) parts.push(genreData.engTag);

    // Remaining in category order
    categoriesPriority.slice(1).forEach((cat) => {
      const set = activeState[cat.key];
      if (set) {
        set.forEach((tag) => parts.push(tag));
      }
    });

    if (toggleRestrained && toggleRestrained.checked) {
      parts.push('restrained', 'steady melody');
    }
    if (toggleCalmVerse && toggleCalmVerse.checked) {
      parts.push('quiet verse', 'intimate verse');
    }
    if (toggleHumanVocal && toggleHumanVocal.checked) {
      parts.push(
        'raw vocals',
        'no autotune',
        'live performance feel',
        'naturally strained on high notes',
        'slightly breathy'
      );
    }

    return parts.join(', ');
  }

  // Clone current selections state
  const tempState = {};
  categoriesPriority.forEach((cat) => {
    if (cat.key !== 'genre') {
      tempState[cat.key] = new Set(selectedTags[cat.key]);
    }
  });

  let rawPrompt = makePromptString(selectedTags);

  // Check if we need to optimize
  if (toggleOptimizer.checked && rawPrompt.length > 200) {
    isTrimmed = true;

    // Trim loop: remove lowest priority elements one by one until length <= 200
    // We loop backwards through the categoriesPriority array (i.e. starting from productionera)
    for (let i = categoriesPriority.length - 1; i >= 1; i--) {
      const catKey = categoriesPriority[i].key;
      const set = tempState[catKey];

      if (set && set.size > 0) {
        // Remove tags from this category until empty or prompt fits
        const tagsArr = Array.from(set);
        // Remove tags from the end of the set
        for (let j = tagsArr.length - 1; j >= 0; j--) {
          const removedTag = tagsArr[j];
          set.delete(removedTag);
          removedTags.push(removedTag);

          rawPrompt = makePromptString(tempState);
          if (rawPrompt.length <= 200) break;
        }
      }
      if (rawPrompt.length <= 200) break;
    }
    finalPrompt = rawPrompt;
  } else {
    finalPrompt = rawPrompt;
  }

  // Update textarea
  promptOutput.value = finalPrompt;
  const charLength = finalPrompt.length;
  charCounter.innerText = `${charLength} / 200자`;

  // Clear classes
  charCounter.className = 'char-counter';

  if (charLength === 0) {
    charCounter.classList.add('safe');
    outputWarningBox.style.display = 'none';
  } else if (charLength <= 150) {
    charCounter.classList.add('safe');
    outputWarningBox.style.display = 'none';
  } else if (charLength <= 200) {
    charCounter.classList.add('warning');
    if (isTrimmed && removedTags.length > 0) {
      outputWarningBox.innerHTML = `⚙️ <strong>자동 최적화 완료 (Auto-Trim)</strong>: 글자 수 초과로 덜 중요한 태그(${removedTags.join(', ')})가 제외되었습니다.`;
      outputWarningBox.style.display = 'block';
      outputWarningBox.style.color = 'var(--secondary)';
    } else {
      outputWarningBox.style.display = 'none';
    }
  } else {
    charCounter.classList.add('overflow');
    outputWarningBox.innerHTML = `⚠️ <strong>글자 수 초과!</strong> (${charLength}/200자) 자동 최적화 기능이 꺼져있거나 태그가 너무 많습니다. 일부 태그를 수동으로 해제해주세요.`;
    outputWarningBox.style.display = 'block';
    outputWarningBox.style.color = 'var(--accent-red)';
  }
}

/**
 * Renders the artist "feel" preset buttons into the genre panel.
 */
function renderArtistPresets() {
  const pool = document.getElementById('artist-preset-pool');
  if (!pool) return;
  pool.innerHTML = '';

  ARTIST_PRESETS.forEach((preset) => {
    const btn = document.createElement('button');
    btn.className = 'artist-preset-btn';
    btn.dataset.presetId = preset.id;
    btn.title = `${preset.desc} · ${GENRE_DATABASE[preset.genre] ? GENRE_DATABASE[preset.genre].name : preset.genre}`;
    btn.innerHTML = `<span class="ap-emoji">${preset.emoji}</span><span class="ap-text"><span class="ap-name">${preset.name}</span><span class="ap-desc">${preset.desc}</span></span>`;
    btn.addEventListener('click', () => applyArtistPreset(preset.id));
    pool.appendChild(btn);
  });
}

/**
 * Applies an artist preset: switches genre, auto-selects the signature tags,
 * and lets compilePrompt() build the ready-to-paste, on-vibe style prompt.
 */
function applyArtistPreset(presetId) {
  const preset = ARTIST_PRESETS.find((p) => p.id === presetId);
  if (!preset || !GENRE_DATABASE[preset.genre]) return;
  if (isPreviewPlaying) stopVibePreview();

  // Switch to the preset's genre and clear any existing selection.
  activeGenre = preset.genre;
  document.querySelectorAll('.genre-card').forEach((card) => {
    card.classList.toggle('active', card.dataset.genre === preset.genre);
  });
  Object.keys(selectedTags).forEach((c) => selectedTags[c].clear());
  manuallySelectedCategories.clear();

  // Auto-select the signature tags (single-value and multi-value categories).
  const t = preset.tags;
  const addOne = (cat, val) => {
    if (val) {
      selectedTags[cat].add(val);
      manuallySelectedCategories.add(cat);
    }
  };
  const addMany = (cat, arr) => {
    (arr || []).forEach((v) => {
      selectedTags[cat].add(v);
      manuallySelectedCategories.add(cat);
    });
  };
  addOne('subgenre', t.subgenre);
  addOne('vocals', t.vocals);
  addOne('tempo', t.tempo);
  addOne('rhythmbeats', t.rhythmbeats);
  addOne('productionera', t.productionera);
  addMany('vocaltexture', t.vocaltexture);
  addMany('instruments', t.instruments);
  addMany('mood', t.mood);

  // Highlight the active preset button.
  document.querySelectorAll('.artist-preset-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.presetId === presetId);
  });

  renderAllOptionPools();
  compilePrompt();
  showToast(
    `🎤 '${preset.name}' 느낌으로 세팅 완료! 가수 이름 없이 음색·악기·프로덕션으로 재현했어요.`
  );
}

/**
 * Main Genre Switcher
 */
function clearArtistPresetHighlight() {
  document
    .querySelectorAll('.artist-preset-btn.active')
    .forEach((btn) => btn.classList.remove('active'));
}

function switchGenre(genreId) {
  if (!GENRE_DATABASE[genreId]) return;
  if (isPreviewPlaying) stopVibePreview();

  clearArtistPresetHighlight();
  activeGenre = genreId;
  resetSelections(false);

  document.querySelectorAll('.genre-card').forEach((card) => {
    card.classList.toggle('active', card.dataset.genre === genreId);
  });

  renderAllOptionPools();
  compilePrompt();
}

function resetSelections(shouldCompile = true) {
  Object.keys(selectedTags).forEach((c) => selectedTags[c].clear());
  manuallySelectedCategories.clear();
  if (shouldCompile) {
    document.querySelectorAll('.tag-btn').forEach((btn) => btn.classList.remove('selected'));
    compilePrompt();
  }
}

/**
 * Randomize tags within the CURRENT active genre
 */
function randomizeWithinGenre(silent = false) {
  if (isPreviewPlaying) stopVibePreview();

  Object.keys(selectedTags).forEach((c) => selectedTags[c].clear());
  manuallySelectedCategories.clear();

  const data = GENRE_DATABASE[activeGenre];
  const pickRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const pickRandomMultiple = (arr, count) => {
    const shuffled = [...arr].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
  };

  // Pick Subgenre
  if (data.subgenres.length > 0) selectedTags.subgenre.add(pickRandom(data.subgenres).eng);
  // Pick Basic Vocals
  if (data.vocals.length > 0) selectedTags.vocals.add(pickRandom(data.vocals).eng);
  // Pick Vocal Texture
  if (data.vocalTextures.length > 0 && Math.random() > 0.3) {
    selectedTags.vocaltexture.add(pickRandom(data.vocalTextures).eng);
  }
  // Pick Tempo
  if (data.tempos.length > 0) selectedTags.tempo.add(pickRandom(data.tempos).eng);
  // Pick Rhythm
  if (data.rhythmBeats.length > 0 && Math.random() > 0.2) {
    selectedTags.rhythmbeats.add(pickRandom(data.rhythmBeats).eng);
  }
  // Pick 1-3 Instruments
  if (data.instruments.length > 0) {
    const chosen = pickRandomMultiple(data.instruments, Math.floor(Math.random() * 3) + 1);
    chosen.forEach((i) => selectedTags.instruments.add(i.eng));
  }
  // Pick 1-2 Moods
  if (data.moods.length > 0) {
    const chosen = pickRandomMultiple(data.moods, Math.floor(Math.random() * 2) + 1);
    chosen.forEach((m) => selectedTags.mood.add(m.eng));
  }
  // Pick Production Era
  if (data.productionEra.length > 0 && Math.random() > 0.4) {
    selectedTags.productionera.add(pickRandom(data.productionEra).eng);
  }

  renderAllOptionPools();
  compilePrompt();
  if (!silent) {
    showToast(`🎲 ${data.name} 장르 내에서 태그가 랜덤 조합되었습니다!`);
  }
}

/**
 * Completely randomize main genre + tag combinations
 */
function randomizePrompt() {
  if (isPreviewPlaying) stopVibePreview();

  const genres = Object.keys(GENRE_DATABASE);
  activeGenre = genres[Math.floor(Math.random() * genres.length)];

  document.querySelectorAll('.genre-card').forEach((card) => {
    card.classList.toggle('active', card.dataset.genre === activeGenre);
  });

  randomizeWithinGenre(true);
  showToast('🎲 전체 메인 장르 및 세부 태그가 무작위 조합되었습니다!');
}

/**
 * Randomize only UNSELECTED detailed options, preserving current manual choices
 */
function randomizeUnselectedTags() {
  if (isPreviewPlaying) stopVibePreview();

  // Clear any existing tags in categories that were NOT manually selected by the user
  Object.keys(selectedTags).forEach((category) => {
    if (!manuallySelectedCategories.has(category)) {
      selectedTags[category].clear();
    }
  });

  const data = GENRE_DATABASE[activeGenre];
  const pickRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const pickRandomMultiple = (arr, count) => {
    const shuffled = [...arr].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
  };

  let filledCount = 0;

  // 1. Subgenre (single-select)
  if (selectedTags.subgenre.size === 0 && data.subgenres.length > 0) {
    selectedTags.subgenre.add(pickRandom(data.subgenres).eng);
    filledCount++;
  }

  // 2. Basic Vocals (single-select)
  if (selectedTags.vocals.size === 0 && data.vocals.length > 0) {
    selectedTags.vocals.add(pickRandom(data.vocals).eng);
    filledCount++;
  }

  // 3. Vocal Texture (multi-select)
  if (selectedTags.vocaltexture.size === 0 && data.vocalTextures.length > 0) {
    if (Math.random() > 0.2) {
      const count = Math.floor(Math.random() * 2) + 1;
      const chosen = pickRandomMultiple(data.vocalTextures, count);
      chosen.forEach((t) => selectedTags.vocaltexture.add(t.eng));
      filledCount++;
    }
  }

  // 4. Tempo (single-select)
  if (selectedTags.tempo.size === 0 && data.tempos.length > 0) {
    selectedTags.tempo.add(pickRandom(data.tempos).eng);
    filledCount++;
  }

  // 5. Rhythm Beats (single-select)
  if (selectedTags.rhythmbeats.size === 0 && data.rhythmBeats.length > 0) {
    selectedTags.rhythmbeats.add(pickRandom(data.rhythmBeats).eng);
    filledCount++;
  }

  // 6. Instruments (multi-select)
  if (selectedTags.instruments.size === 0 && data.instruments.length > 0) {
    const count = Math.floor(Math.random() * 3) + 1;
    const chosen = pickRandomMultiple(data.instruments, count);
    chosen.forEach((i) => selectedTags.instruments.add(i.eng));
    filledCount++;
  }

  // 7. Moods (multi-select)
  if (selectedTags.mood.size === 0 && data.moods.length > 0) {
    const count = Math.floor(Math.random() * 2) + 1;
    const chosen = pickRandomMultiple(data.moods, count);
    chosen.forEach((m) => selectedTags.mood.add(m.eng));
    filledCount++;
  }

  // 8. Production/Era (multi-select)
  if (selectedTags.productionera.size === 0 && data.productionEra.length > 0) {
    if (Math.random() > 0.3) {
      selectedTags.productionera.add(pickRandom(data.productionEra).eng);
      filledCount++;
    }
  }

  if (filledCount > 0) {
    renderAllOptionPools();
    compilePrompt();
    showToast('🎲 선택하신 항목은 유지하고 나머지 빈 요소를 랜덤으로 채웠습니다!');
  } else {
    showToast('ℹ️ 이미 모든 세부 카테고리에 최소 하나의 옵션이 선택되어 있습니다.');
  }
}

// --- 7. Lyrics Wizard Operations ---

/**
 * Initialize Lyrics selectors and draw keywords
 */
function initLyricsWizard() {
  // Bind 대분류 변경 시
  lyricsCategory.addEventListener('change', (e) => {
    selectedLyricsCategory = e.target.value;
    selectedLyricsKeywords.clear();
    updateLyricsSubcategoryOptions();
    refreshLyricsKeywordsPool();
    renderLyricsKeywords();
  });

  // Bind 중분류 변경 시
  lyricsSubcategory.addEventListener('change', (e) => {
    selectedLyricsSubcategory = e.target.value;
    selectedLyricsKeywords.clear();
    refreshLyricsKeywordsPool();
    renderLyricsKeywords();
  });

  // Initialize selectors
  selectedLyricsKeywords.clear();
  updateLyricsSubcategoryOptions();
  refreshLyricsKeywordsPool();
  renderLyricsKeywords();
}

/**
 * Redraw Sub-category dropdown list based on category selection
 */
function updateLyricsSubcategoryOptions() {
  const catData = LYRICS_DATABASE[selectedLyricsCategory];
  lyricsSubcategory.innerHTML = '';

  Object.keys(catData.subcategories).forEach((subKey) => {
    const option = document.createElement('option');
    option.value = subKey;
    option.innerText = catData.subcategories[subKey].name;
    lyricsSubcategory.appendChild(option);
  });

  // Default to first subcategory
  selectedLyricsSubcategory = Object.keys(catData.subcategories)[0];
  lyricsSubcategory.value = selectedLyricsSubcategory;
}

/**
 * Draw keyword pool (소분류)
 */
function renderLyricsKeywords() {
  poolLyricsKeywords.innerHTML = '';

  currentLyricsKeywordsPool.forEach((keywordObj) => {
    const btn = document.createElement('button');
    btn.className = 'tag-btn';
    btn.dataset.eng = keywordObj.eng;
    btn.innerText = keywordObj.name;

    btn.addEventListener('click', () => {
      if (selectedLyricsKeywords.has(keywordObj.eng)) {
        selectedLyricsKeywords.delete(keywordObj.eng);
        btn.classList.remove('selected');
      } else {
        // Enforce maximum 4 keywords to avoid cluttering templates
        if (selectedLyricsKeywords.size >= 4) {
          showToast('⚠️ 세부 소재 키워드는 최대 4개까지만 선택 가능합니다.');
          return;
        }
        selectedLyricsKeywords.add(keywordObj.eng);
        btn.classList.add('selected');
      }
    });

    if (selectedLyricsKeywords.has(keywordObj.eng)) {
      btn.classList.add('selected');
    }

    poolLyricsKeywords.appendChild(btn);
  });
}

/**
 * Dynamically compiles a rich lyrics prompt string from templates
 */
// Appended descriptive clauses. They make every generated theme more detailed
// (Suno responds well to rich, cinematic descriptions) and consume the leftover
// selected keywords so all 4 picks appear in the prompt, not just 2.
const DETAIL_FRAGMENTS = [
  'Cinematic close-ups linger on a [K3] and a [K4], every frame steeped in [ADJ2] emotion beneath the [AMB2].',
  'Vivid sensory details — the quiet weight of a [K3], the faint glow of a [K4] — wrap the whole scene in a [ADJ2] mood under the [AMB2].',
  'The story deepens around a [K3] left behind and a [K4] held close, painting a richly [ADJ2] atmosphere across the [AMB2].',
  'Layered imagery weaves a [K3] into a fading [K4], each moment colored by [ADJ2] feelings under the [AMB2].',
  'Down to the smallest detail: a [K3] catching the light, a [K4] slipping away, all soaked in a [ADJ2] haze beneath the [AMB2].',
  'Textured, film-like scenes follow a [K3] and a distant [K4], breathing a deeply [ADJ2] air through the [AMB2].',
  'Slow, intimate shots dwell on a [K3] and a [K4], the air trembling with [ADJ2] tension under the [AMB2].',
];

// Remember the last template so consecutive generations don't repeat it.
let lastLyricsTemplateIndex = -1;

function generateLyricsTheme() {
  const catData = LYRICS_DATABASE[selectedLyricsCategory];
  const subCatData = catData.subcategories[selectedLyricsSubcategory];

  if (!subCatData) return;

  // --- Pick a template, avoiding an immediate repeat for more variety ---
  const templates = subCatData.templates;
  let idx = Math.floor(Math.random() * templates.length);
  if (templates.length > 1 && idx === lastLyricsTemplateIndex) {
    idx = (idx + 1 + Math.floor(Math.random() * (templates.length - 1))) % templates.length;
  }
  lastLyricsTemplateIndex = idx;
  const chosenTemplate = templates[idx];

  // --- Assemble up to 4 DISTINCT keywords: the user's selections first, then
  //     topped up from the category pool so the detail clause always has material ---
  const relevantPool = getCategoryRelevantKeywords();
  const fillPool =
    relevantPool.length >= 4 ? relevantPool : [...relevantPool, ...LYRICS_GLOBAL_KEYWORDS];
  const used = new Set();
  const kws = [];
  shuffleArray(Array.from(selectedLyricsKeywords)).forEach((eng) => {
    if (eng && !used.has(eng)) {
      used.add(eng);
      kws.push(eng);
    }
  });
  for (const k of shuffleArray(fillPool)) {
    if (kws.length >= 4) break;
    if (!used.has(k.eng)) {
      used.add(k.eng);
      kws.push(k.eng);
    }
  }
  while (kws.length < 4) kws.push(kws[0] || 'dream');
  const [kw1, kw2, kw3, kw4] = kws;

  // --- Two adjectives + two ambients from the category pool for richer, varied
  //     but still mood-consistent descriptive language ---
  const vocab = getCategoryVocab(selectedLyricsCategory);
  const adjs = shuffleArray(vocab.adjectives);
  const ambs = shuffleArray(vocab.ambients);
  const adj = adjs[0];
  const adj2 = adjs[1] || adjs[0];
  const amb = ambs[0];
  const amb2 = ambs[1] || ambs[0];

  // --- Base line from the template (fills [KEYWORD] and [KEYWORD_2] if present) ---
  const base = chosenTemplate
    .replace(/\[KEYWORD\]/g, kw1)
    .replace(/\[KEYWORD_2\]/g, kw2)
    .replace(/\[ADJECTIVE\]/g, adj)
    .replace(/\[AMBIENT\]/g, amb);

  // --- Detail fragment always places kw3 + kw4 ---
  const fragment = DETAIL_FRAGMENTS[Math.floor(Math.random() * DETAIL_FRAGMENTS.length)]
    .replace(/\[K3\]/g, kw3)
    .replace(/\[K4\]/g, kw4)
    .replace(/\[ADJ2\]/g, adj2)
    .replace(/\[AMB2\]/g, amb2);

  // --- Guarantee all user-selected keywords appear in the final output.
  //     Many templates lack [KEYWORD_2], so one or more selected keywords can
  //     get silently dropped. We detect missing ones and append short, natural
  //     detail sentences so every selection is visible in the prompt. ---
  const MISSING_KW_FILLS = [
    (k) => `A ${k} lingers quietly in the scene, the final ${adj2} detail.`,
    (k) => `The ${k} remains unspoken but present throughout the ${adj2} atmosphere.`,
    (k) => `Every frame carries the faint trace of a ${k} beneath the ${amb2}.`,
    (k) => `Small and telling, a ${k} completes the ${adj2} picture.`,
    (k) => `The shadow of a ${k} falls over every ${adj2} moment.`,
    (k) => `A distant ${k} colors the scene with ${adj2} undertones.`,
    (k) => `The ${k} surfaces quietly, soaked in the ${adj2} mood.`,
  ];

  let combined = base + ' ' + fragment;

  // Only check the keywords the user actually selected (not the auto-fill ones).
  const userSelectedKws = kws.slice(0, selectedLyricsKeywords.size);
  userSelectedKws.forEach((eng, i) => {
    if (eng && !combined.includes(eng)) {
      const filler = MISSING_KW_FILLS[i % MISSING_KW_FILLS.length](eng);
      combined += ' ' + filler;
    }
  });

  lyricsThemeText.innerText = combined;

  // Compile full lyrics locally (uses the two primary keywords + mood words)
  generatedFullLyricsKo = compileFullLyrics(
    activeGenre,
    selectedLyricsCategory,
    selectedLyricsSubcategory,
    kw1,
    kw2,
    adj,
    amb,
    'ko'
  );
  generatedFullLyricsEn = compileFullLyrics(
    activeGenre,
    selectedLyricsCategory,
    selectedLyricsSubcategory,
    kw1,
    kw2,
    adj,
    amb,
    'en'
  );
  updateLyricsFullTextDisplay();
}

function updateLyricsFullTextDisplay() {
  if (lyricsFullText) {
    const text = currentLyricsLang === 'en' ? generatedFullLyricsEn : generatedFullLyricsKo;
    if (text && text.trim() !== '') {
      lyricsFullText.innerText = text;
      lyricsFullText.classList.remove('placeholder');
    } else {
      lyricsFullText.innerText = '가사 주제를 생성하면 여기에 실제 가사 전문이 렌더링됩니다.';
      lyricsFullText.classList.add('placeholder');
    }
  }
}

/**
 * Randomize tags only inside the current selected Mood (Category & Subcategory locked)
 */
function randomizeLyricsWithinMood() {
  // Category & subcategory stay locked → pick relevant keywords from this mood.
  const count = Math.floor(Math.random() * 4) + 1;
  const chosenObjs = selectRandomSubcategoryKeywords(count);

  refreshLyricsKeywordsPool(chosenObjs);
  renderLyricsKeywords();
  generateLyricsTheme();
  showToast('🎲 현재 주제 및 무드가 고정된 상태에서 소재가 랜덤 조합되었습니다!');
}

/**
 * Randomize Mood & Keywords inside the current selected Category (Category locked)
 */
function randomizeLyricsWithinCategory() {
  const catData = LYRICS_DATABASE[selectedLyricsCategory];

  // Pick random subcategory (mood) within the locked category
  const subKeys = Object.keys(catData.subcategories);
  selectedLyricsSubcategory = subKeys[Math.floor(Math.random() * subKeys.length)];
  lyricsSubcategory.value = selectedLyricsSubcategory;

  // Pick relevant keywords from the newly chosen subcategory
  const count = Math.floor(Math.random() * 4) + 1;
  const chosenObjs = selectRandomSubcategoryKeywords(count);

  refreshLyricsKeywordsPool(chosenObjs);
  renderLyricsKeywords();
  generateLyricsTheme();
  showToast(`🎲 ${catData.name} 대분류 안에서 무드와 소재가 랜덤 조합되었습니다!`);
}

/**
 * Totally randomize Category, Mood, and Keywords
 */
function randomizeLyricsAll() {
  const categories = Object.keys(LYRICS_DATABASE);
  selectedLyricsCategory = categories[Math.floor(Math.random() * categories.length)];
  lyricsCategory.value = selectedLyricsCategory;

  updateLyricsSubcategoryOptions();

  const catData = LYRICS_DATABASE[selectedLyricsCategory];
  const subKeys = Object.keys(catData.subcategories);
  selectedLyricsSubcategory = subKeys[Math.floor(Math.random() * subKeys.length)];
  lyricsSubcategory.value = selectedLyricsSubcategory;

  // Pick relevant keywords from the newly chosen subcategory
  const kwCount = Math.floor(Math.random() * 4) + 1;
  const chosenObjs = selectRandomSubcategoryKeywords(kwCount);

  refreshLyricsKeywordsPool(chosenObjs);
  renderLyricsKeywords();
  generateLyricsTheme();
  showToast('🎲 가사 위자드의 모든 요소가 완전 무작위 랜덤 조합되었습니다!');
}

// --- 8. Clipboard & Toast Helpers ---

function handleCopyToClipboard(text, successMessage) {
  if (
    !text ||
    text.trim() === '' ||
    text.startsWith('위 요소를 선택') ||
    text.startsWith('위에서 요소를')
  ) {
    showToast('⚠️ 복사할 내용이 없습니다!');
    return;
  }

  navigator.clipboard
    .writeText(text)
    .then(() => {
      showToast(successMessage);
    })
    .catch((err) => {
      // fallback
      const textArea = document.createElement('textarea');
      textArea.value = text;
      textArea.style.position = 'fixed';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      try {
        document.execCommand('copy');
        showToast(successMessage);
      } catch (e) {
        showToast('❌ 복사에 실패했습니다.');
      }
      document.body.removeChild(textArea);
    });
}

function showToast(message) {
  const existingToast = document.querySelector('.toast-msg');
  if (existingToast) {
    document.body.removeChild(existingToast);
  }

  const toast = document.createElement('div');
  toast.className = 'toast-msg';
  toast.innerText = message;
  document.body.appendChild(toast);

  toast.offsetHeight; // trigger reflow
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      if (toast.parentNode) document.body.removeChild(toast);
    }, 300);
  }, 2200);
}

// --- 9. Initializer ---
function init() {
  // Bind main genre cards with click and Drag-and-Drop sorting
  const genreSelector = document.getElementById('genre-selector');
  let draggedCard = null;
  let dragOccurred = false;

  document.querySelectorAll('.genre-card').forEach((card) => {
    // Standard click event for selection
    card.addEventListener('click', (e) => {
      if (dragOccurred) return;
      switchGenre(card.dataset.genre);
    });

    // Drag start
    card.addEventListener('dragstart', (e) => {
      draggedCard = card;
      dragOccurred = true;
      // Delay adding dragging class slightly to allow browser to capture the ghost image properly
      setTimeout(() => {
        card.classList.add('dragging');
      }, 0);
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', card.dataset.genre);
    });

    // Drag end
    card.addEventListener('dragend', () => {
      draggedCard = null;
      card.classList.remove('dragging');
      document.querySelectorAll('.genre-card').forEach((c) => c.classList.remove('dragging'));
      // Reset dragOccurred after a tiny delay so click handler bypasses
      setTimeout(() => {
        dragOccurred = false;
      }, 50);
    });
  });

  if (genreSelector) {
    genreSelector.addEventListener('dragover', (e) => {
      e.preventDefault();
      const afterElement = getDragAfterElement(genreSelector, e.clientX, e.clientY);
      const dragging = document.querySelector('.genre-card.dragging');
      if (dragging) {
        if (afterElement == null) {
          genreSelector.appendChild(dragging);
        } else {
          genreSelector.insertBefore(dragging, afterElement);
        }
      }
    });

    genreSelector.addEventListener('drop', (e) => {
      e.preventDefault();
    });
  }

  // Bind main console buttons
  btnCopy.addEventListener('click', () => {
    handleCopyToClipboard(promptOutput.value, '📋 스타일 프롬프트가 복사되었습니다!');
  });
  btnPreview.addEventListener('click', playVibePreview);
  btnRandom.addEventListener('click', randomizePrompt);
  btnRandomGenre.addEventListener('click', () => {
    randomizeWithinGenre(false);
  });
  btnRandomUnselected.addEventListener('click', () => {
    randomizeUnselectedTags();
  });
  btnReset.addEventListener('click', () => {
    resetSelections(true);
    showToast('🔄 모든 선택이 초기화되었습니다.');
  });

  // Bind auto-optimizer toggle
  toggleOptimizer.addEventListener('change', compilePrompt);
  if (toggleRestrained) {
    toggleRestrained.addEventListener('change', compilePrompt);
  }
  if (toggleCalmVerse) {
    toggleCalmVerse.addEventListener('change', compilePrompt);
  }
  if (toggleHumanVocal) {
    toggleHumanVocal.addEventListener('change', compilePrompt);
  }

  // Bind Lyrics Actions
  if (
    tabBtnTheme &&
    tabBtnFull &&
    lyricsThemeContainer &&
    lyricsFullContainer &&
    lyricsLangSelector
  ) {
    tabBtnTheme.addEventListener('click', () => {
      tabBtnTheme.classList.add('active');
      tabBtnFull.classList.remove('active');
      lyricsThemeContainer.classList.add('active');
      lyricsFullContainer.classList.remove('active');
      lyricsLangSelector.style.display = 'none';
      activeLyricsTab = 'theme';
    });

    tabBtnFull.addEventListener('click', () => {
      tabBtnFull.classList.add('active');
      tabBtnTheme.classList.remove('active');
      lyricsFullContainer.classList.add('active');
      lyricsThemeContainer.classList.remove('active');
      lyricsLangSelector.style.display = 'flex';
      activeLyricsTab = 'full';
    });
  }

  if (btnLangKo && btnLangEn) {
    btnLangKo.addEventListener('click', () => {
      currentLyricsLang = 'ko';
      btnLangKo.classList.add('active');
      btnLangEn.classList.remove('active');
      updateLyricsFullTextDisplay();
    });

    btnLangEn.addEventListener('click', () => {
      currentLyricsLang = 'en';
      btnLangEn.classList.add('active');
      btnLangKo.classList.remove('active');
      updateLyricsFullTextDisplay();
    });
  }

  btnCopyLyrics.addEventListener('click', () => {
    if (activeLyricsTab === 'theme') {
      handleCopyToClipboard(lyricsThemeText.innerText, '📋 가사 테마 프롬프트가 복사되었습니다!');
    } else {
      const text = currentLyricsLang === 'en' ? generatedFullLyricsEn : generatedFullLyricsKo;
      handleCopyToClipboard(text, '📋 가사 전문이 복사되었습니다!');
    }
  });

  btnGenerateLyrics.addEventListener('click', () => {
    generateLyricsTheme();
    showToast('🔮 가사 주제 및 전문이 성공적으로 빌드되었습니다!');
  });
  btnRandomLyricsMood.addEventListener('click', randomizeLyricsWithinMood);
  btnRandomLyricsCat.addEventListener('click', randomizeLyricsWithinCategory);
  btnRandomLyrics.addEventListener('click', randomizeLyricsAll);

  const btnRerollKeywords = document.getElementById('btn-reroll-keywords');
  if (btnRerollKeywords) {
    btnRerollKeywords.addEventListener('click', () => {
      // Pick 4 fresh, mood-relevant keywords, auto-select them, and rebuild the
      // lyrics prompt so the new keywords are placed into it right away.
      const chosenObjs = selectRandomSubcategoryKeywords(4);
      refreshLyricsKeywordsPool(chosenObjs);
      renderLyricsKeywords();
      generateLyricsTheme();
      showToast('🔄 상세 소재 4개가 새로 뽑혀 가사 프롬프트에 반영되었습니다!');
    });
  }

  // Bind Playlist Actions
  drawerToggle.addEventListener('click', togglePlaylistDrawer);
  btnCloseDrawer.addEventListener('click', togglePlaylistDrawer);
  btnAddToPlaylistStyle.addEventListener('click', addCurrentStyleToPlaylist);
  btnAddToPlaylistLyrics.addEventListener('click', addCurrentLyricsToPlaylist);
  btnCopyAllTracks.addEventListener('click', copyAllTracks);
  btnExportPlaylist.addEventListener('click', exportPlaylistToText);
  btnClearPlaylist.addEventListener('click', clearPlaylist);

  // Bind Suno Meta Chips copy
  document.querySelectorAll('.meta-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const tag = chip.dataset.tag;
      handleCopyToClipboard(tag, `📋 메타 태그 ${tag}가 복사되었습니다!`);
    });
  });

  // Init modules
  renderArtistPresets();
  initLyricsWizard();
  initResizablePanels();
  switchGenre('jazz');
  generateLyricsTheme(); // initial render
}

// --- 10. Suno Playlist Builder & Helper Engine ---

function togglePlaylistDrawer() {
  playlistDrawer.classList.toggle('open');
}

function addCurrentStyleToPlaylist() {
  const currentStyle = promptOutput.value;
  if (!currentStyle || currentStyle.trim() === '' || currentStyle.startsWith('위에서 요소를')) {
    showToast('⚠️ 추가할 스타일 프롬프트가 없습니다!');
    return;
  }

  // Create a new track
  const track = {
    id: Date.now(),
    genre: activeGenre.toUpperCase(),
    stylePrompt: currentStyle,
    lyricsTheme: '',
    lyricsFullKo: '',
    lyricsFullEn: '',
    lyricsActiveLang: 'ko',
  };

  playlistTracks.push(track);
  renderPlaylist();

  // Open drawer to show success visual feedback
  if (!playlistDrawer.classList.contains('open')) {
    playlistDrawer.classList.add('open');
  }
  showToast('🎵 새로운 트랙 스타일이 플레이리스트에 추가되었습니다!');
}

function addCurrentLyricsToPlaylist() {
  const currentLyrics = lyricsThemeText.innerText;
  if (!currentLyrics || currentLyrics.trim() === '' || currentLyrics.startsWith('위 요소를 선택')) {
    showToast('⚠️ 추가할 가사 주제가 없습니다!');
    return;
  }

  // Smart Addition:
  // If the last track exists and doesn't have a lyrics theme yet, merge it.
  // Otherwise, create a new track with this lyrics.
  if (playlistTracks.length > 0) {
    const lastTrack = playlistTracks[playlistTracks.length - 1];
    if (!lastTrack.lyricsTheme || lastTrack.lyricsTheme.trim() === '') {
      lastTrack.lyricsTheme = currentLyrics;
      lastTrack.lyricsFullKo = generatedFullLyricsKo;
      lastTrack.lyricsFullEn = generatedFullLyricsEn;
      lastTrack.lyricsActiveLang = currentLyricsLang;
      renderPlaylist();
      if (!playlistDrawer.classList.contains('open')) {
        playlistDrawer.classList.add('open');
      }
      showToast('📝 마지막 트랙에 가사가 결합되었습니다!');
      return;
    }
  }

  // Fallback: Create new track
  const track = {
    id: Date.now(),
    genre: 'N/A',
    stylePrompt: '',
    lyricsTheme: currentLyrics,
    lyricsFullKo: generatedFullLyricsKo,
    lyricsFullEn: generatedFullLyricsEn,
    lyricsActiveLang: currentLyricsLang,
  };

  playlistTracks.push(track);
  renderPlaylist();

  if (!playlistDrawer.classList.contains('open')) {
    playlistDrawer.classList.add('open');
  }
  showToast('📝 새로운 트랙으로 가사가 플레이리스트에 추가되었습니다!');
}

function deleteTrack(id) {
  playlistTracks = playlistTracks.filter((track) => track.id !== id);
  renderPlaylist();
  showToast('🗑️ 트랙이 삭제되었습니다.');
}

function moveTrack(id, direction) {
  const index = playlistTracks.findIndex((track) => track.id === id);
  if (index === -1) return;

  if (direction === 'up' && index > 0) {
    const temp = playlistTracks[index];
    playlistTracks[index] = playlistTracks[index - 1];
    playlistTracks[index - 1] = temp;
  } else if (direction === 'down' && index < playlistTracks.length - 1) {
    const temp = playlistTracks[index];
    playlistTracks[index] = playlistTracks[index + 1];
    playlistTracks[index + 1] = temp;
  }
  renderPlaylist();
}

function copyTrack(id) {
  const track = playlistTracks.find((track) => track.id === id);
  if (!track) return;

  let copyText = '';
  if (track.stylePrompt) {
    copyText += `[Style of Music]\n${track.stylePrompt}\n\n`;
  }
  if (track.lyricsTheme) {
    copyText += `[Lyrics Theme / Topic]\n${track.lyricsTheme}\n\n`;
  }
  const hasLyrics = track.lyricsFullKo || track.lyricsFullEn;
  if (hasLyrics) {
    const text = track.lyricsActiveLang === 'en' ? track.lyricsFullEn : track.lyricsFullKo;
    copyText += `[Lyrics]\n${text}`;
  }

  handleCopyToClipboard(copyText.trim(), '📋 해당 트랙 정보가 복사되었습니다!');
}

function clearPlaylist() {
  if (playlistTracks.length === 0) return;

  if (confirm('🔥 정말 플레이리스트 보관함을 비우시겠습니까?')) {
    playlistTracks = [];
    renderPlaylist();
    showToast('🔥 보관함이 초기화되었습니다.');
  }
}

function renderPlaylist() {
  // Update badge count
  playlistBadge.innerText = playlistTracks.length;

  // Clear container
  playlistTracksContainer.innerHTML = '';

  if (playlistTracks.length === 0) {
    const emptyText = document.createElement('p');
    emptyText.className = 'empty-text';
    emptyText.innerHTML =
      "보관함이 비어 있습니다.<br>프롬프트나 가사 영역에서 <strong>'➕ 트랙 추가'</strong>를 누르세요!";
    playlistTracksContainer.appendChild(emptyText);
    return;
  }

  // Draw track items
  playlistTracks.forEach((track, index) => {
    const card = document.createElement('div');
    card.className = 'playlist-track-card';

    const hasLyrics = track.lyricsFullKo || track.lyricsFullEn;

    card.innerHTML = `
      <div class="track-header">
        <div class="track-title-info">
          <span class="track-index">${index + 1}</span>
          <span class="track-genre">${track.genre}</span>
        </div>
        <div class="track-actions">
          <button class="btn-track-action move-up" title="위로 이동" ${index === 0 ? 'disabled style="opacity: 0.3; cursor: not-allowed;"' : ''}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 15l-6-6-6 6"/></svg>
          </button>
          <button class="btn-track-action move-down" title="아래로 이동" ${index === playlistTracks.length - 1 ? 'disabled style="opacity: 0.3; cursor: not-allowed;"' : ''}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>
          </button>
          <button class="btn-track-action copy" title="트랙 복사">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
            </svg>
          </button>
          <button class="btn-track-action delete" title="삭제">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/></svg>
          </button>
        </div>
      </div>
      <div class="track-body">
        ${
          track.stylePrompt
            ? `
          <div class="track-prompt-sec">
            <span class="track-sec-label">Style Prompt</span>
            <span class="track-sec-content">${track.stylePrompt}</span>
          </div>
        `
            : ''
        }
        ${
          track.lyricsTheme
            ? `
          <div class="track-lyrics-sec">
            <span class="track-sec-label">Lyrics Theme</span>
            <span class="track-sec-content">${track.lyricsTheme}</span>
            ${
              hasLyrics
                ? `
              <div class="track-lyrics-full-toggle" style="margin-top: 0.35rem;">
                <div class="track-lyrics-lang-toggle">
                  <button class="track-lang-btn ${track.lyricsActiveLang === 'ko' ? 'active' : ''}" data-lang="ko">한글</button>
                  <button class="track-lang-btn ${track.lyricsActiveLang === 'en' ? 'active' : ''}" data-lang="en">영어</button>
                </div>
                <button class="btn-text-toggle-lyrics" data-track-id="${track.id}">📝 가사 전문 보기</button>
                <pre class="track-lyrics-full-content" id="lyrics-content-${track.id}" style="display: none;">${track.lyricsActiveLang === 'en' ? track.lyricsFullEn : track.lyricsFullKo}</pre>
              </div>
            `
                : ''
            }
          </div>
        `
            : ''
        }
      </div>
    `;

    // Event listeners inside card
    card.querySelector('.move-up').addEventListener('click', () => moveTrack(track.id, 'up'));
    card.querySelector('.move-down').addEventListener('click', () => moveTrack(track.id, 'down'));
    card.querySelector('.copy').addEventListener('click', () => copyTrack(track.id));
    card.querySelector('.delete').addEventListener('click', () => deleteTrack(track.id));

    if (hasLyrics) {
      const toggleBtn = card.querySelector('.btn-text-toggle-lyrics');
      const content = card.querySelector(`#lyrics-content-${track.id}`);
      const koBtn = card.querySelector(`.track-lang-btn[data-lang="ko"]`);
      const enBtn = card.querySelector(`.track-lang-btn[data-lang="en"]`);

      if (koBtn && enBtn && content) {
        koBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          track.lyricsActiveLang = 'ko';
          koBtn.classList.add('active');
          enBtn.classList.remove('active');
          content.innerText = track.lyricsFullKo;
        });

        enBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          track.lyricsActiveLang = 'en';
          enBtn.classList.add('active');
          koBtn.classList.remove('active');
          content.innerText = track.lyricsFullEn;
        });
      }

      if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
          if (content) {
            const isHidden = content.style.display === 'none';
            content.style.display = isHidden ? 'block' : 'none';
            toggleBtn.innerText = isHidden ? '❌ 가사 접기' : '📝 가사 전문 보기';
          }
        });
      }
    }

    playlistTracksContainer.appendChild(card);
  });
}

function copyAllTracks() {
  if (playlistTracks.length === 0) {
    showToast('⚠️ 복사할 트랙이 없습니다!');
    return;
  }

  const title = playlistTitleInput.value || 'My Suno Playlist';
  let output = `=== SUNO AI PLAYLIST: ${title} ===\n\n`;

  playlistTracks.forEach((track, index) => {
    output += `[TRACK ${index + 1}] (Genre: ${track.genre})\n`;
    if (track.stylePrompt) {
      output += `- STYLE PROMPT: ${track.stylePrompt}\n`;
    }
    if (track.lyricsTheme) {
      output += `- LYRICS THEME: ${track.lyricsTheme}\n`;
    }
    const hasLyrics = track.lyricsFullKo || track.lyricsFullEn;
    if (hasLyrics) {
      const lyricsText = track.lyricsActiveLang === 'en' ? track.lyricsFullEn : track.lyricsFullKo;
      output += `- LYRICS:\n${lyricsText
        .split('\n')
        .map((line) => '  ' + line)
        .join('\n')}\n`;
    }
    output += `\n`;
  });

  handleCopyToClipboard(output.trim(), '📋 전체 플레이리스트 텍스트가 복사되었습니다!');
}

function exportPlaylistToText() {
  if (playlistTracks.length === 0) {
    showToast('⚠️ 내보낼 트랙이 없습니다!');
    return;
  }

  const title = playlistTitleInput.value || 'My Suno Playlist';
  let output = `=== SUNO AI PLAYLIST: ${title} ===\n`;
  output += `Generated Date: ${new Date().toLocaleString()}\n\n`;

  playlistTracks.forEach((track, index) => {
    output += `[TRACK ${index + 1}] (Genre: ${track.genre})\n`;
    if (track.stylePrompt) {
      output += `STYLE PROMPT:\n${track.stylePrompt}\n\n`;
    }
    if (track.lyricsTheme) {
      output += `LYRICS THEME:\n${track.lyricsTheme}\n\n`;
    }
    const hasLyrics = track.lyricsFullKo || track.lyricsFullEn;
    if (hasLyrics) {
      const lyricsText = track.lyricsActiveLang === 'en' ? track.lyricsFullEn : track.lyricsFullKo;
      output += `LYRICS:\n${lyricsText}\n\n`;
    }
    output += `-------------------------------------------\n\n`;
  });

  const blob = new Blob([output], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${title.replace(/\s+/g, '_')}_suno_playlist.txt`;
  document.body.appendChild(a);
  a.click();

  setTimeout(() => {
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  }, 0);

  showToast('💾 플레이리스트 파일 다운로드가 시작되었습니다!');
}

/**
 * Calculates the closest element to insert the dragged element before or after
 */
function getDragAfterElement(container, x, y) {
  const draggableElements = [...container.querySelectorAll('.genre-card:not(.dragging)')];
  const isHorizontal = window.innerWidth <= 768; // matching the media query in style.css

  return draggableElements.reduce(
    (closest, child) => {
      const box = child.getBoundingClientRect();
      if (isHorizontal) {
        const offset = x - box.left - box.width / 2;
        if (offset < 0 && offset > closest.offset) {
          return { offset: offset, element: child };
        } else {
          return closest;
        }
      } else {
        const offset = y - box.top - box.height / 2;
        if (offset < 0 && offset > closest.offset) {
          return { offset: offset, element: child };
        } else {
          return closest;
        }
      }
    },
    { offset: Number.NEGATIVE_INFINITY }
  ).element;
}

/**
 * Initializes mouse drag-to-resize columns
 */
function initResizablePanels() {
  const leftResizer = document.getElementById('resizer-left');
  const rightResizer = document.getElementById('resizer-right');
  const appWorkspace = document.querySelector('.app-workspace');

  if (!leftResizer || !rightResizer || !appWorkspace) return;

  // Track panel sizes (matching initial values in CSS)
  let leftWidth = 310;
  let rightWidth = 400;

  function makeResizable(resizer, side) {
    let startX, startWidth;

    resizer.addEventListener('mousedown', (e) => {
      e.preventDefault();
      startX = e.clientX;

      if (side === 'left') {
        startWidth = leftWidth;
      } else {
        startWidth = rightWidth;
      }

      resizer.classList.add('active');
      document.body.style.cursor = 'col-resize';
      document.body.style.userSelect = 'none';

      function onMouseMove(e) {
        const deltaX = e.clientX - startX;

        if (side === 'left') {
          let newWidth = startWidth + deltaX;
          // Constraints (min: 200px, max: 600px)
          if (newWidth < 200) newWidth = 200;
          if (newWidth > 600) newWidth = 600;
          leftWidth = newWidth;
          appWorkspace.style.setProperty('--left-panel-width', `${leftWidth}px`);
        } else {
          let newWidth = startWidth - deltaX; // dragging to the left increases right panel width
          // Constraints (min: 250px, max: 700px)
          if (newWidth < 250) newWidth = 250;
          if (newWidth > 700) newWidth = 700;
          rightWidth = newWidth;
          appWorkspace.style.setProperty('--right-panel-width', `${rightWidth}px`);
        }
      }

      function onMouseUp() {
        resizer.classList.remove('active');
        document.body.style.cursor = '';
        document.body.style.userSelect = '';
        document.removeEventListener('mousemove', onMouseMove);
        document.removeEventListener('mouseup', onMouseUp);
      }

      document.addEventListener('mousemove', onMouseMove);
      document.addEventListener('mouseup', onMouseUp);
    });
  }

  makeResizable(leftResizer, 'left');
  makeResizable(rightResizer, 'right');
}

document.addEventListener('DOMContentLoaded', init);
