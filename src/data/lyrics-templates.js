// Local lyrics style templates (KO + EN).
// Extracted from the original monolithic app.js (behaviour unchanged).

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

