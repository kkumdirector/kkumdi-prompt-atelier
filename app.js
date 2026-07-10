/*
 * Prompt Atelier
 * 모든 문구와 조합 규칙이 이 파일 안에 있습니다.
 * 옵션을 추가하려면 아래 DATA의 배열에 같은 형식으로 항목을 더하세요.
 */

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const option = (value, ko, en, icon = '', desc = '') => ({ value, ko, en, icon, desc });

const DATA = {
  steps: [
    ['subject', '대상'], ['style', '화풍'], ['scene', '장면'],
    ['camera', '구도'], ['light', '빛·비율'], ['avoid', '제외']
  ],
  subjects: [
    option('person', '인물', 'person', '◉', '여성·남성·인물 사진'),
    option('character', '캐릭터', 'character', '✦', '귀여운 캐릭터·마스코트'),
    option('animal', '동물', 'animal', '♣', '반려동물·야생동물'),
    option('landscape', '풍경', 'landscape', '△', '자연·도시·여행 장면'),
    option('product', '제품', 'product', '◇', '광고·상세 페이지'),
    option('food', '음식', 'food', '◐', '요리·디저트·음료'),
    option('architecture', '공간·건축', 'architecture', '▥', '인테리어·건물'),
    option('abstract', '추상 이미지', 'abstract image', '∞', '패턴·개념·배경')
  ],
  styles: [
    option('photo', '사실적인 사진', 'photorealistic photography', '◉', '실제로 촬영한 듯'),
    option('cinematic', '시네마틱', 'cinematic film still', '▰', '영화의 한 장면'),
    option('anime', '애니메이션', 'high-quality anime illustration', '✧', '선명한 선과 셀 채색'),
    option('3d', '3D 렌더', 'polished 3D render', '⬡', '입체적이고 매끈하게'),
    option('pencil', '색연필', 'colored-pencil drawing on textured paper', '╱', '손으로 그린 질감'),
    option('watercolor', '수채화', 'delicate watercolor painting', '≈', '번지는 맑은 색'),
    option('oil', '유화', 'expressive oil painting', '▧', '붓 자국과 깊은 색'),
    option('storybook', '동화책', 'whimsical storybook illustration', '❖', '따뜻하고 서정적으로'),
    option('clay', '클레이', 'handcrafted clay art', '●', '말랑한 미니어처'),
    option('pixel', '픽셀 아트', 'detailed pixel art', '▦', '레트로 게임 느낌'),
    option('minimal', '미니멀', 'minimal editorial illustration', '○', '단순하고 세련되게'),
    option('dream', '몽환적 초현실', 'dreamlike surreal art', '☾', '현실과 꿈의 경계')
  ],
  moods: [
    option('calm', '평온한', 'serene and peaceful'), option('warm', '따뜻한', 'warm and comforting'),
    option('cute', '귀여운', 'adorable and playful'), option('romantic', '로맨틱한', 'romantic and tender'),
    option('mysterious', '신비로운', 'mysterious and enigmatic'), option('dreamy', '몽환적인', 'ethereal and dreamy'),
    option('dramatic', '극적인', 'dramatic and intense'), option('energetic', '활기찬', 'energetic and lively'),
    option('luxury', '고급스러운', 'luxurious and refined'), option('dark', '어두운', 'dark and moody'),
    option('nostalgic', '향수 어린', 'nostalgic and sentimental'), option('futuristic', '미래적인', 'futuristic and visionary')
  ],
  colors: [
    { value: 'natural', ko: '자연스러운 색', en: 'natural true-to-life colors', colors: ['#b7a78a', '#64715b', '#e2d6c3'] },
    { value: 'pastel', ko: '파스텔', en: 'soft pastel color palette', colors: ['#f8c7d4', '#c6d8fa', '#f8edba'] },
    { value: 'vivid', ko: '선명한 원색', en: 'bold vivid colors', colors: ['#ff4d43', '#315aff', '#ffe13d'] },
    { value: 'warm', ko: '따뜻한 색', en: 'warm amber and earthy palette', colors: ['#ffad4d', '#9c493d', '#f3d6a2'] },
    { value: 'cool', ko: '차가운 색', en: 'cool blue and teal palette', colors: ['#326a8f', '#70c7c7', '#d8edf5'] },
    { value: 'mono', ko: '흑백', en: 'timeless monochrome palette', colors: ['#171717', '#777', '#e9e9e9'] },
    { value: 'muted', ko: '차분한 저채도', en: 'muted desaturated palette', colors: ['#7d8075', '#9c7e75', '#c9c2b4'] },
    { value: 'neon', ko: '네온', en: 'electric neon color palette', colors: ['#ff3df2', '#28e7ff', '#5b35ff'] },
    { value: 'green', ko: '초록 중심', en: 'lush green-focused palette', colors: ['#153c2b', '#4f9b55', '#d4edb0'] }
  ],
  locations: [
    option('studio', '깔끔한 스튜디오', 'in a clean professional studio'),
    option('room', '아늑한 실내', 'in a cozy lived-in interior'),
    option('city', '도시 거리', 'on an atmospheric city street'),
    option('alley', '골목길', 'in a characterful narrow alley'),
    option('forest', '숲', 'in a lush enchanted forest'),
    option('field', '넓은 들판', 'in a wide open field'),
    option('beach', '바닷가', 'on a scenic beach by the ocean'),
    option('mountain', '산과 계곡', 'among majestic mountains and valleys'),
    option('fantasy', '판타지 세계', 'in an imaginative fantasy world'),
    option('space', '우주', 'in vast outer space'),
    option('simple', '단색 배경', 'against a clean solid-color background'),
    option('unspecified', '장소 지정 안 함', '')
  ],
  times: [
    option('morning', '맑은 아침', 'during a fresh clear morning'),
    option('day', '밝은 낮', 'in bright daylight'),
    option('golden', '해 질 무렵', 'during golden hour at sunset'),
    option('blue', '해진 직후', 'during cinematic blue hour'),
    option('night', '깊은 밤', 'at night'),
    option('timeless', '시간 지정 안 함', '')
  ],
  weather: [
    option('clear', '맑음', 'under clear weather'), option('cloud', '흐림', 'under soft overcast skies'),
    option('rain', '비', 'in gentle atmospheric rain'), option('snow', '눈', 'with softly falling snow'),
    option('fog', '안개', 'wrapped in delicate mist and fog'), option('wind', '바람', 'with a visible gentle breeze'),
    option('none', '날씨 지정 안 함', '')
  ],
  backgrounds: [
    option('minimal', '단순하게', 'minimal uncluttered background'),
    option('balanced', '적당히', 'balanced environmental detail'),
    option('rich', '풍부하게', 'richly layered detailed background')
  ],
  shots: [
    option('extreme-close', '얼굴 아주 가까이', 'extreme close-up', '◉', '눈·입술 등 디테일'),
    option('close', '얼굴과 어깨', 'close-up portrait', '⬤', '표정이 중심'),
    option('medium', '허리 위', 'medium shot', '◒', '인물과 분위기 균형'),
    option('full', '전신', 'full-body shot', '♙', '옷과 자세까지'),
    option('wide', '주변까지 넓게', 'wide establishing shot', '▭', '배경과 이야기 중심'),
    option('macro', '아주 작은 디테일', 'macro close-up', '⌕', '재질과 표면 강조'),
    option('top', '위에서 전체', 'overhead flat-lay view', '⊙', '정돈된 배치'),
    option('auto', '자동으로', '', '✦', 'AI에 맡기기')
  ],
  angles: [
    option('eye', '눈높이', 'eye-level viewpoint'), option('low', '아래에서', 'low-angle viewpoint'),
    option('high', '위에서', 'high-angle viewpoint'), option('side', '옆모습', 'side-profile viewpoint'),
    option('three-quarter', '살짝 비스듬히', 'three-quarter viewpoint'), option('dynamic', '역동적으로 기울임', 'dynamic Dutch angle')
  ],
  depths: [
    option('shallow', '배경 흐림', 'shallow depth of field with soft bokeh'),
    option('medium', '자연스러운 선명도', 'natural medium depth of field'),
    option('deep', '전체가 선명함', 'deep focus with foreground and background sharp'),
    option('flat', '평면적인 그림', 'flat layered depth')
  ],
  compositions: [
    option('thirds', '안정적인 삼분할', 'rule-of-thirds composition'),
    option('center', '정중앙', 'centered symmetrical composition'),
    option('negative', '넓은 여백', 'generous negative space'),
    option('diagonal', '대각선 흐름', 'dynamic diagonal composition'),
    option('frame', '주변이 감싸는 구도', 'natural framing around the subject'),
    option('candid', '우연히 포착한 듯', 'candid spontaneous composition')
  ],
  lenses: [
    option('portrait', '인물이 예쁜 느낌', '85mm portrait-lens look'),
    option('natural', '눈으로 보는 듯', '50mm natural perspective'),
    option('wide', '공간이 넓게', '24mm wide-angle perspective'),
    option('tele', '배경이 가까워 보이게', 'telephoto compression'),
    option('graphic', '렌즈 느낌 없음', 'clean illustrative perspective')
  ],
  lights: [
    option('soft', '부드러운 자연광', 'soft diffused natural light', '☼', '편안하고 자연스럽게'),
    option('back', '뒤에서 비추는 빛', 'luminous backlighting with rim light', '◐', '윤곽이 빛나게'),
    option('window', '창문으로 드는 빛', 'gentle directional window light', '▤', '생활감과 입체감'),
    option('dramatic', '극적인 명암', 'dramatic high-contrast chiaroscuro lighting', '◑', '강한 긴장감'),
    option('studio', '깔끔한 스튜디오광', 'polished professional studio lighting', '◇', '광고처럼 정교하게'),
    option('golden', '따뜻한 황금빛', 'warm golden-hour glow', '●', '감성적이고 따뜻하게'),
    option('neon', '컬러 네온광', 'colorful cinematic neon lighting', '≋', '도시적이고 미래적으로'),
    option('magical', '마법 같은 발광', 'ethereal magical volumetric light', '✦', '몽환적인 빛줄기')
  ],
  details: [
    option('simple', '깔끔하게', 'clean and intentionally simple'),
    option('balanced', '적당히 자세하게', 'finely detailed'),
    option('high', '매우 정교하게', 'highly detailed with refined textures'),
    option('max', '극도로 섬세하게', 'intricate micro-details and masterful finish')
  ],
  ratios: [
    { value: '1:1', ko: '정사각형', en: 'square 1:1 composition', w: 27, h: 27 },
    { value: '16:9', ko: '가로 영상', en: 'wide 16:9 composition', w: 39, h: 22 },
    { value: '9:16', ko: '세로 영상', en: 'vertical 9:16 composition', w: 18, h: 32 },
    { value: '4:5', ko: '세로 포스트', en: 'portrait 4:5 composition', w: 24, h: 30 },
    { value: '3:2', ko: '가로 사진', en: 'landscape 3:2 composition', w: 36, h: 24 },
    { value: '2:3', ko: '세로 사진', en: 'portrait 2:3 composition', w: 22, h: 33 },
    { value: '21:9', ko: '시네마', en: 'ultrawide cinematic 21:9 composition', w: 42, h: 18 },
    { value: 'custom', ko: '직접 입력', en: 'custom aspect ratio', w: 29, h: 23 }
  ],
  negatives: [
    option('blur', '흐릿함·저화질', 'blurry, low resolution, out of focus'),
    option('anatomy', '어색한 신체', 'bad anatomy, deformed body, unnatural proportions'),
    option('hands', '잘못된 손가락', 'malformed hands, extra fingers, missing fingers'),
    option('face', '일그러진 얼굴', 'distorted face, asymmetrical eyes, unnatural facial features'),
    option('limbs', '팔다리 오류', 'extra limbs, missing limbs, fused body parts'),
    option('text', '글자·로고', 'text, letters, logo, typography'),
    option('watermark', '워터마크·서명', 'watermark, signature, artist name'),
    option('crop', '대상이 잘림', 'cropped subject, cut-off body, out of frame'),
    option('busy', '산만한 배경', 'cluttered background, distracting elements'),
    option('plastic', '과도한 보정', 'plastic skin, overprocessed, excessive retouching'),
    option('duplicate', '중복된 대상', 'duplicate subjects, cloned objects'),
    option('noise', '노이즈·압축 깨짐', 'noise, jpeg artifacts, compression artifacts')
  ]
};

const SUBJECT_FIELDS = {
  person: [
    { key: 'personType', label: '어떤 인물인가요?', options: [option('woman', '성인 여성', 'an adult woman'), option('man', '성인 남성', 'an adult man'), option('older-woman', '중년·노년 여성', 'a mature older woman'), option('older-man', '중년·노년 남성', 'a mature older man'), option('child', '어린이', 'a child'), option('group', '여러 사람', 'a group of people'), option('neutral', '지정하지 않음', 'a person')] },
    { key: 'appearance', label: '전체적인 인상', options: [option('natural', '자연스러운', 'with natural authentic beauty'), option('elegant', '우아한', 'with elegant refined appearance'), option('cute', '사랑스러운', 'with a charming adorable appearance'), option('fashion', '패셔너블한', 'with a high-fashion appearance'), option('fantasy', '비현실적으로 신비한', 'with an otherworldly mystical appearance'), option('strong', '강인한', 'with a strong confident appearance')] },
    { key: 'expression', label: '표정', options: [option('gentle', '은은한 미소', 'wearing a gentle subtle smile'), option('bright', '밝은 웃음', 'laughing brightly'), option('calm', '차분한 표정', 'with a calm composed expression'), option('serious', '진지한 표정', 'with a serious focused expression'), option('wonder', '놀라움과 호기심', 'with an expression of wonder and curiosity'), option('natural', '자연스럽게', 'with a natural candid expression')] },
    { key: 'hair', label: '헤어스타일', options: [option('long', '긴 머리', 'with flowing long hair'), option('short', '짧은 머리', 'with stylish short hair'), option('wave', '웨이브 머리', 'with soft wavy hair'), option('tied', '묶은 머리', 'with neatly tied-back hair'), option('wind', '바람에 날리는 머리', 'with hair flowing in the breeze'), option('unspecified', '지정하지 않음', '')] },
    { key: 'outfit', label: '의상', options: [option('casual', '편안한 일상복', 'wearing tasteful casual clothes'), option('formal', '정장·포멀', 'wearing elegant formal attire'), option('dress', '드레스', 'wearing a flowing elegant dress'), option('traditional', '전통 의상', 'wearing refined traditional clothing'), option('fantasy', '판타지 의상', 'wearing intricate fantasy attire'), option('minimal', '단순한 의상', 'wearing simple timeless clothing')] },
    { key: 'pose', label: '자세와 행동', options: [option('standing', '자연스럽게 서 있음', 'standing in a relaxed natural pose'), option('walking', '걷고 있음', 'walking naturally'), option('sitting', '앉아 있음', 'sitting comfortably'), option('looking', '카메라를 바라봄', 'looking toward the viewer'), option('away', '다른 곳을 바라봄', 'gazing thoughtfully into the distance'), option('motion', '역동적인 동작', 'captured in a dynamic expressive motion')] }
  ],
  character: [
    { key: 'characterType', label: '캐릭터 종류', options: [option('mascot', '귀여운 마스코트', 'an adorable original mascot character'), option('adventurer', '판타지 모험가', 'a charming fantasy adventurer'), option('robot', '작은 로봇', 'a lovable small robot'), option('animal', '동물형 캐릭터', 'a cute anthropomorphic animal character'), option('magical', '마법 생명체', 'a whimsical magical creature'), option('hero', '히어로', 'an appealing original hero character')] },
    { key: 'proportion', label: '몸 비율', options: [option('chibi', '머리가 큰 SD', 'with super-deformed chibi proportions'), option('cute', '짧고 동글동글', 'with small rounded cute proportions'), option('normal', '일반적인 비율', 'with natural character proportions'), option('tall', '길고 세련된 비율', 'with tall elegant proportions')] },
    { key: 'charExpression', label: '성격과 표정', options: [option('happy', '명랑하고 행복한', 'cheerful and happy'), option('shy', '수줍고 조심스러운', 'shy and gentle'), option('mischief', '장난기 많은', 'playful and mischievous'), option('brave', '용감하고 당당한', 'brave and confident'), option('sleepy', '나른하고 졸린', 'sleepy and relaxed')] },
    { key: 'charMaterial', label: '표면 느낌', options: [option('soft', '폭신폭신한', 'with a soft fluffy texture'), option('smooth', '매끈한', 'with smooth clean surfaces'), option('handmade', '손으로 만든', 'with charming handmade imperfections'), option('glossy', '반짝이는', 'with polished glossy surfaces')] },
    { key: 'charAction', label: '행동', options: [option('wave', '손을 흔듦', 'waving enthusiastically'), option('run', '신나게 달림', 'running with joyful energy'), option('sit', '조용히 앉아 있음', 'sitting in a charming pose'), option('explore', '무언가를 탐험함', 'curiously exploring the surroundings'), option('magic', '마법을 사용함', 'casting a swirl of gentle magic')] }
  ],
  animal: [
    { key: 'animalType', label: '어떤 동물인가요?', options: [option('cat', '고양이', 'a beautiful cat'), option('dog', '강아지', 'a lovable dog'), option('rabbit', '토끼', 'a gentle rabbit'), option('fox', '여우', 'an elegant fox'), option('bird', '새', 'a graceful bird'), option('wild', '야생동물', 'a majestic wild animal')] },
    { key: 'animalMood', label: '동물의 모습', options: [option('cute', '귀엽고 사랑스러운', 'looking adorable and lovable'), option('majestic', '위엄 있는', 'looking majestic and dignified'), option('curious', '호기심 많은', 'looking curious and alert'), option('sleep', '편안히 쉬는', 'resting peacefully'), option('action', '활동적인', 'captured in lively motion')] },
    { key: 'animalView', label: '표현 초점', options: [option('eyes', '눈과 표정', 'emphasizing expressive eyes and face'), option('fur', '털과 깃털', 'emphasizing detailed fur or feathers'), option('body', '몸 전체', 'showing the complete natural body'), option('habitat', '서식 환경', 'shown naturally within its habitat')] }
  ],
  landscape: [
    { key: 'landType', label: '풍경 종류', options: [option('mountain', '산과 계곡', 'a majestic mountain valley'), option('forest', '깊은 숲', 'a deep lush forest'), option('ocean', '바다와 해변', 'a vast ocean and scenic shore'), option('city', '도시 전경', 'an atmospheric cityscape'), option('village', '작은 마을', 'a charming small village'), option('fantasy', '상상 속 세계', 'an expansive imaginary fantasy landscape')] },
    { key: 'season', label: '계절', options: [option('spring', '봄', 'in fresh blooming spring'), option('summer', '여름', 'in lush vibrant summer'), option('autumn', '가을', 'in richly colored autumn'), option('winter', '겨울', 'in quiet snowy winter'), option('none', '지정하지 않음', '')] },
    { key: 'scale', label: '공간의 느낌', options: [option('intimate', '가까이 머무는 느낌', 'with an intimate immersive sense of place'), option('grand', '웅장하고 광활하게', 'with a grand monumental sense of scale'), option('minimal', '고요하고 단순하게', 'with serene minimalist scenery'), option('layered', '겹겹이 깊게', 'with many atmospheric layers receding into the distance')] }
  ],
  product: [
    { key: 'productType', label: '제품 종류', options: [option('cosmetic', '화장품', 'a premium cosmetic product'), option('fashion', '패션 소품', 'a stylish fashion accessory'), option('tech', '전자제품', 'a sleek technology product'), option('bottle', '병·음료', 'an elegantly designed bottle'), option('furniture', '가구·생활용품', 'a refined home and lifestyle product'), option('generic', '직접 설명한 제품', 'a carefully designed product')] },
    { key: 'productMood', label: '광고 방향', options: [option('premium', '프리미엄', 'premium luxury advertising'), option('clean', '깨끗하고 기능적', 'clean functional commercial presentation'), option('natural', '자연 친화적', 'organic nature-inspired advertising'), option('playful', '즐겁고 컬러풀', 'playful colorful advertising'), option('futuristic', '미래적', 'futuristic innovative advertising')] },
    { key: 'surface', label: '놓이는 표면', options: [option('stone', '돌·대리석', 'displayed on elegant stone'), option('wood', '나무', 'displayed on warm natural wood'), option('reflect', '반사되는 바닥', 'displayed on a subtle reflective surface'), option('fabric', '부드러운 천', 'displayed on softly folded fabric'), option('float', '공중에 떠 있음', 'floating weightlessly in space')] }
  ],
  food: [
    { key: 'foodType', label: '음식 종류', options: [option('meal', '한 끼 요리', 'a beautifully prepared main dish'), option('dessert', '디저트', 'an exquisite dessert'), option('bread', '빵·베이커리', 'freshly baked artisan bread and pastry'), option('drink', '음료', 'a refreshing crafted beverage'), option('fruit', '과일·신선 식재료', 'fresh colorful produce'), option('custom', '직접 설명한 음식', 'carefully styled food')] },
    { key: 'foodStyle', label: '담아내는 방식', options: [option('restaurant', '고급 레스토랑', 'elegant fine-dining plating'), option('home', '따뜻한 집밥', 'warm inviting home-style presentation'), option('rustic', '자연스럽고 소박하게', 'rustic artisanal styling'), option('minimal', '미니멀하게', 'minimal modern food styling'), option('abundant', '풍성하게', 'abundant generous presentation')] },
    { key: 'foodFocus', label: '강조할 느낌', options: [option('fresh', '신선함', 'emphasizing freshness'), option('steam', '따뜻한 김', 'with appetizing rising steam'), option('texture', '바삭함과 질감', 'emphasizing mouthwatering texture'), option('juicy', '촉촉함과 윤기', 'with fresh juicy highlights'), option('cold', '시원함', 'with crisp condensation and refreshing chill')] }
  ],
  architecture: [
    { key: 'spaceType', label: '공간 종류', options: [option('home', '주거 공간', 'a thoughtfully designed residential interior'), option('cafe', '카페·매장', 'a distinctive café or retail interior'), option('hotel', '호텔·리조트', 'a refined hotel or resort space'), option('building', '건물 외관', 'a striking architectural exterior'), option('garden', '정원·야외 공간', 'a harmonious landscaped outdoor space'), option('fantasy', '상상 속 건축', 'an imaginative impossible architectural space')] },
    { key: 'archStyle', label: '건축 스타일', options: [option('modern', '현대적 미니멀', 'modern minimalist design'), option('classic', '고전적', 'timeless classical design'), option('traditional', '전통적', 'refined traditional architecture'), option('industrial', '인더스트리얼', 'raw industrial design'), option('organic', '자연과 어우러진', 'organic biophilic design'), option('future', '미래적', 'visionary futuristic architecture')] },
    { key: 'materials', label: '주요 재료', options: [option('wood', '따뜻한 나무', 'warm natural wood materials'), option('stone', '돌과 콘크리트', 'textured stone and concrete'), option('glass', '유리와 금속', 'sleek glass and metal'), option('mixed', '여러 자연 소재', 'a harmonious mix of natural materials'), option('color', '과감한 색과 재료', 'bold colorful materials')] }
  ],
  abstract: [
    { key: 'abstractType', label: '추상 표현', options: [option('flow', '흐르는 형태', 'flowing organic abstract forms'), option('geometric', '기하학 도형', 'precise geometric abstraction'), option('particles', '빛과 입자', 'luminous particles and energy'), option('ink', '잉크 번짐', 'expressive spreading ink forms'), option('fabric', '천처럼 부드러운 형태', 'soft sculptural fabric-like forms'), option('pattern', '반복 패턴', 'rhythmic repeating patterns')] },
    { key: 'abstractEnergy', label: '움직임', options: [option('still', '고요함', 'quiet balanced stillness'), option('gentle', '부드러운 흐름', 'gentle fluid movement'), option('dynamic', '강한 움직임', 'dynamic energetic motion'), option('chaos', '질서 있는 혼돈', 'complex controlled chaos')] },
    { key: 'abstractUse', label: '용도 느낌', options: [option('art', '예술 작품', 'as a gallery-quality art piece'), option('background', '깔끔한 배경', 'as a refined background image'), option('poster', '강렬한 포스터', 'as a bold editorial poster'), option('texture', '재질과 텍스처', 'as a richly tactile visual texture')] }
  ]
};

const defaultState = () => ({
  step: 0,
  language: 'en',
  hasStarted: false,
  selections: {
    subject: 'person', style: 'photo', mood: 'calm', color: 'natural',
    location: 'studio', time: 'day', weather: 'none', background: 'balanced',
    shot: 'medium', angle: 'eye', depth: 'shallow', composition: 'thirds', lens: 'portrait',
    light: 'soft', detail: 'high', ratio: '1:1',
    personType: 'woman', appearance: 'natural', expression: 'gentle', hair: 'wave', outfit: 'casual', pose: 'looking'
  },
  customRatio: '',
  negatives: ['blur', 'anatomy', 'hands', 'face', 'text', 'watermark'],
  styleStrength: '2',
  idea: '', extra: '', negativeExtra: ''
});

let state = defaultState();
let toastTimer;

function findOption(collection, value) {
  return collection?.find(item => item.value === value);
}

function selectValue(key, value) {
  state.hasStarted = true;
  state.selections[key] = value;
  if (key === 'subject') {
    const fields = SUBJECT_FIELDS[value] || [];
    fields.forEach(field => {
      if (!state.selections[field.key]) state.selections[field.key] = field.options[0].value;
    });
    renderDynamicFields();
  }
  if (key === 'ratio') renderCustomRatio();
  renderSelectedStates();
  updatePrompt();
}

function makeChoice(item, key, className = 'choice-card') {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = className;
  button.dataset.key = key;
  button.dataset.value = item.value;
  button.innerHTML = `${item.icon ? `<span class="choice-icon">${item.icon}</span>` : ''}<span class="choice-name">${item.ko}</span>${item.desc ? `<span class="choice-desc">${item.desc}</span>` : ''}`;
  button.addEventListener('click', () => selectValue(key, item.value));
  return button;
}

function renderChoiceList(target, collection, key, className) {
  const root = typeof target === 'string' ? $(target) : target;
  root.replaceChildren(...collection.map(item => makeChoice(item, key, className)));
}

function renderChips(target, collection, key) {
  renderChoiceList(target, collection, key, 'chip');
}

function renderColors() {
  const cards = DATA.colors.map(item => {
    const button = makeChoice(item, 'color', 'color-card');
    button.innerHTML = `<span class="swatches">${item.colors.map(color => `<i style="background:${color}"></i>`).join('')}</span><span>${item.ko}</span>`;
    return button;
  });
  $('#colorOptions').replaceChildren(...cards);
}

function renderRatios() {
  const cards = DATA.ratios.map(item => {
    const button = makeChoice(item, 'ratio', 'ratio-card');
    button.innerHTML = `<span class="ratio-shape" style="--w:${item.w}px;--h:${item.h}px"></span><strong>${item.value === 'custom' ? '직접' : item.value}</strong><small>${item.ko}</small>`;
    return button;
  });
  $('#ratioOptions').replaceChildren(...cards);
  const wrap = document.createElement('div');
  wrap.id = 'customRatioWrap';
  wrap.style.marginTop = '8px';
  wrap.innerHTML = '<input id="customRatio" type="text" inputmode="numeric" placeholder="예: 5:7 또는 1200×800" aria-label="사용자 지정 비율" />';
  $('#ratioOptions').after(wrap);
  $('#customRatio').value = state.customRatio;
  $('#customRatio').addEventListener('input', event => { state.customRatio = event.target.value.trim(); updatePrompt(); });
  renderCustomRatio();
}

function renderCustomRatio() {
  const wrap = $('#customRatioWrap');
  if (wrap) wrap.hidden = state.selections.ratio !== 'custom';
}

function renderDynamicFields() {
  const fields = SUBJECT_FIELDS[state.selections.subject] || [];
  const blocks = fields.map(field => {
    const block = document.createElement('div');
    block.className = 'field-block';
    const label = document.createElement('label');
    label.textContent = field.label;
    const chips = document.createElement('div');
    chips.className = 'chip-grid';
    field.options.forEach(item => chips.appendChild(makeChoice(item, field.key, 'chip')));
    block.append(label, chips);
    return block;
  });
  $('#dynamicSubjectFields').replaceChildren(...blocks);
  renderSelectedStates();
}

function renderSceneFields() {
  const fields = [
    ['location', '장소', DATA.locations], ['time', '시간대', DATA.times],
    ['weather', '날씨와 공기', DATA.weather], ['background', '배경의 정보량', DATA.backgrounds]
  ];
  const blocks = fields.map(([key, labelText, options]) => {
    const block = document.createElement('div');
    block.className = 'field-block';
    const label = document.createElement('label');
    label.textContent = labelText;
    const chips = document.createElement('div');
    chips.className = 'chip-grid';
    options.forEach(item => chips.appendChild(makeChoice(item, key, 'chip')));
    block.append(label, chips);
    return block;
  });
  $('#sceneFields').replaceChildren(...blocks);
}

function renderNegatives() {
  const items = DATA.negatives.map(item => {
    const wrap = document.createElement('div');
    wrap.className = 'check-item';
    wrap.innerHTML = `<input id="negative-${item.value}" type="checkbox" value="${item.value}" /><label for="negative-${item.value}">${item.ko}</label>`;
    const input = $('input', wrap);
    input.checked = state.negatives.includes(item.value);
    input.addEventListener('change', () => {
      state.hasStarted = true;
      state.negatives = input.checked
        ? [...new Set([...state.negatives, item.value])]
        : state.negatives.filter(value => value !== item.value);
      updatePrompt();
    });
    return wrap;
  });
  $('#negativeOptions').replaceChildren(...items);
}

function renderSteps() {
  $('#steps').replaceChildren(...DATA.steps.map(([key, name], index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'step-tab';
    button.dataset.index = index;
    button.textContent = `${String(index + 1).padStart(2, '0')} ${name}`;
    button.addEventListener('click', () => goToStep(index));
    return button;
  }));
}

function renderSelectedStates() {
  $$('[data-key][data-value]').forEach(button => {
    button.classList.toggle('selected', state.selections[button.dataset.key] === button.dataset.value);
    button.setAttribute('aria-pressed', String(button.classList.contains('selected')));
  });
}

function getSelected(key, collection) {
  return findOption(collection, state.selections[key]);
}

function getSubjectPhrases() {
  const fields = SUBJECT_FIELDS[state.selections.subject] || [];
  return fields.map(field => findOption(field.options, state.selections[field.key])).filter(Boolean);
}

function ratioValue() {
  return state.selections.ratio === 'custom' ? (state.customRatio || '사용자 지정') : state.selections.ratio;
}

function buildPrompt(language, stepLimit = state.step) {
  const lang = language === 'ko' ? 'ko' : 'en';
  const limit = Math.max(0, Math.min(4, Number(stepLimit)));
  const strength = Number(state.styleStrength);
  const stylePrefix = strength === 1
    ? (lang === 'ko' ? '자연스럽고 절제된' : 'subtle and natural')
    : strength === 3
      ? (lang === 'ko' ? '스타일이 매우 강하게 드러나는' : 'strongly stylized and visually distinctive')
      : '';

  const subject = getSelected('subject', DATA.subjects);
  const parts = [];
  if (state.idea) parts.push(lang === 'ko' ? `장면: ${state.idea}` : `Scene description: ${state.idea}`);
  else if (subject) parts.push(lang === 'ko' ? `${subject.ko} 이미지` : `An image featuring ${subject.en}`);
  parts.push(...getSubjectPhrases().map(item => item[lang]).filter(Boolean));

  if (limit >= 1) {
    if (stylePrefix) parts.push(stylePrefix);
    parts.push(...[
      getSelected('style', DATA.styles),
      getSelected('mood', DATA.moods),
      getSelected('color', DATA.colors)
    ].map(item => item?.[lang]).filter(Boolean));
  }

  if (limit >= 2) {
    parts.push(...[
      getSelected('location', DATA.locations),
      getSelected('time', DATA.times),
      getSelected('weather', DATA.weather),
      getSelected('background', DATA.backgrounds)
    ].map(item => item?.[lang]).filter(Boolean));
  }

  if (limit >= 3) {
    parts.push(...[
      getSelected('shot', DATA.shots),
      getSelected('angle', DATA.angles),
      getSelected('composition', DATA.compositions),
      getSelected('depth', DATA.depths),
      getSelected('lens', DATA.lenses)
    ].map(item => item?.[lang]).filter(Boolean));
  }

  if (limit >= 4) {
    parts.push(...[
      getSelected('light', DATA.lights),
      getSelected('detail', DATA.details)
    ].map(item => item?.[lang]).filter(Boolean));
    if (state.extra) parts.push(lang === 'ko' ? `추가 요소: ${state.extra}` : `Additional elements: ${state.extra}`);

    const ratio = ratioValue();
    const ratioItem = getSelected('ratio', DATA.ratios);
    if (state.selections.ratio === 'custom') {
      if (state.customRatio) parts.push(lang === 'ko' ? `${ratio} 화면 비율의 구도` : `composition designed for a ${ratio} aspect ratio`);
    } else if (ratioItem) parts.push(ratioItem[lang]);

    parts.push(lang === 'ko'
      ? '주제가 명확하고 시선이 자연스럽게 중심으로 향하는 완성도 높은 이미지'
      : 'clear visual hierarchy, coherent art direction, polished professional image');
  }
  return parts.filter(Boolean).join(lang === 'ko' ? ', ' : ', ');
}

function buildNegative(language) {
  const lang = language === 'ko' ? 'ko' : 'en';
  const parts = state.negatives
    .map(value => findOption(DATA.negatives, value)?.[lang])
    .filter(Boolean);
  if (state.negativeExtra) parts.push(state.negativeExtra);
  return parts.join(', ');
}

function updateSummary() {
  const keys = [['subject', DATA.subjects]];
  if (state.step >= 1) keys.push(['style', DATA.styles], ['mood', DATA.moods]);
  if (state.step >= 2) keys.push(['location', DATA.locations]);
  if (state.step >= 3) keys.push(['shot', DATA.shots]);
  if (state.step >= 4) keys.push(['light', DATA.lights]);
  const tags = keys.map(([key, list]) => getSelected(key, list)?.ko).filter(Boolean);
  if (state.step >= 4) tags.push(ratioValue());
  $('#summaryCard').innerHTML = tags.length
    ? tags.map(tag => `<span class="summary-tag">${escapeHTML(tag)}</span>`).join('')
    : '<span class="summary-placeholder">옵션을 고르면 여기에 요약됩니다.</span>';
}

function updatePrompt() {
  const isEmpty = !state.hasStarted;
  const isComplete = state.step === DATA.steps.length - 1;
  const isDraft = !isEmpty && !isComplete;
  $('.result-sticky').classList.toggle('is-empty', isEmpty);
  $('.result-sticky').classList.toggle('is-draft', isDraft);
  $('#resultTitle').textContent = isEmpty ? '새 프롬프트 시작' : isComplete ? '완성된 프롬프트' : '작성 중인 프롬프트';
  const nextStep = DATA.steps[state.step + 1]?.[1];
  $('#draftProgress').textContent = `${state.step + 1} / ${DATA.steps.length} · 작성 중`;
  $('#draftHelp').textContent = nextStep ? `다음 단계에서 ${nextStep} 내용을 추가합니다.` : '마지막 내용을 확인하고 있습니다.';
  const prompt = buildPrompt(state.language);
  const negative = buildNegative(state.language);
  $('#promptOutput').value = prompt;
  $('#negativeOutput').value = negative;
  const count = state.language === 'en' ? prompt.trim().split(/\s+/).filter(Boolean).length : prompt.replace(/\s/g, '').length;
  $('#wordCount').textContent = state.language === 'en' ? `${count} words` : `${count}자`;
  const ratio = ratioValue();
  $('#ratioNote').hidden = isEmpty || state.step < 4;
  $('#ratioNote').textContent = state.selections.ratio === 'custom' && !state.customRatio
    ? '직접 사용할 비율을 입력해 주세요.'
    : `사용 비율: ${ratio} · Midjourney에서는 끝에 “--ar ${ratio.replace('×', ':')}”를 붙여도 됩니다.`;
  updateSummary();
}

function promptFileContent() {
  return `PROMPT ATELIER\n==============================\n\n[ENGLISH PROMPT]\n${buildPrompt('en')}\n\n[KOREAN PROMPT]\n${buildPrompt('ko')}\n\n[NEGATIVE PROMPT]\n${buildNegative('en')}\n\n[ASPECT RATIO]\n${ratioValue()}\n`;
}

async function savePromptText() {
  const content = promptFileContent();
  const filename = `prompt-atelier-${ratioValue().replace(/[^0-9a-z]+/gi, '-')}.txt`;

  if ('showSaveFilePicker' in window) {
    try {
      const handle = await window.showSaveFilePicker({
        suggestedName: filename,
        types: [{ description: '텍스트 문서', accept: { 'text/plain': ['.txt'] } }]
      });
      const writable = await handle.createWritable();
      await writable.write(content);
      await writable.close();
      showToast(`저장 완료: ${handle.name || filename}`);
      return;
    } catch (error) {
      if (error?.name === 'AbortError') {
        showToast('파일 저장을 취소했어요.');
        return;
      }
    }
  }

  downloadFile(filename, content);
  showToast('다운로드를 요청했어요. 보이지 않으면 Chrome이나 Edge에서 열어주세요.');
}

function goToStep(index, shouldScroll = true) {
  state.step = Math.max(0, Math.min(DATA.steps.length - 1, index));
  $$('.step-panel').forEach((panel, i) => panel.classList.toggle('active', i === state.step));
  $$('.step-tab').forEach((tab, i) => {
    tab.classList.toggle('active', i === state.step);
    tab.classList.toggle('completed', i < state.step);
  });
  const [, name] = DATA.steps[state.step];
  const percent = Math.round(((state.step + 1) / DATA.steps.length) * 100);
  $('#progressText').textContent = `${state.step + 1} / ${DATA.steps.length} · ${name}`;
  $('#progressPercent').textContent = `${percent}%`;
  $('#progressBar').style.width = `${percent}%`;
  $('#prevButton').disabled = state.step === 0;
  $('#nextButton').textContent = state.step === DATA.steps.length - 1 ? '프롬프트 완성 ✓' : '다음 단계 →';
  updatePrompt();
  if (shouldScroll && window.innerWidth < 1080) $('.builder').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function randomItem(collection) {
  return collection[Math.floor(Math.random() * collection.length)];
}

function fillInspiration() {
  state.hasStarted = true;
  const subject = getSelected('subject', DATA.subjects);
  state.selections.style = randomItem(DATA.styles).value;
  state.selections.mood = randomItem(DATA.moods).value;
  state.selections.color = randomItem(DATA.colors).value;
  state.selections.location = randomItem(DATA.locations.filter(item => item.value !== 'unspecified')).value;
  state.selections.time = randomItem(DATA.times.filter(item => item.value !== 'timeless')).value;
  state.selections.weather = randomItem(DATA.weather).value;
  state.selections.shot = randomItem(DATA.shots.filter(item => item.value !== 'auto')).value;
  state.selections.angle = randomItem(DATA.angles).value;
  state.selections.composition = randomItem(DATA.compositions).value;
  state.selections.depth = randomItem(DATA.depths).value;
  state.selections.light = randomItem(DATA.lights).value;
  state.selections.ratio = randomItem(DATA.ratios.filter(item => item.value !== 'custom')).value;
  (SUBJECT_FIELDS[subject.value] || []).forEach(field => { state.selections[field.key] = randomItem(field.options).value; });
  renderCustomRatio();
  renderSelectedStates();
  updatePrompt();
  showToast('새로운 조합으로 채웠어요. 마음에 들게 조금씩 바꿔보세요.');
}

function setLanguage(language) {
  state.language = language;
  $$('.language-tab').forEach(tab => tab.classList.toggle('active', tab.dataset.language === language));
  updatePrompt();
}

function copyText(text) {
  if (!text) return Promise.resolve(false);
  if (navigator.clipboard?.writeText) return navigator.clipboard.writeText(text).then(() => true).catch(() => fallbackCopy(text));
  return Promise.resolve(fallbackCopy(text));
}

function fallbackCopy(text) {
  const area = document.createElement('textarea');
  area.value = text;
  area.style.position = 'fixed';
  area.style.opacity = '0';
  document.body.appendChild(area);
  area.select();
  const ok = document.execCommand('copy');
  area.remove();
  return ok;
}

function showToast(message) {
  clearTimeout(toastTimer);
  $('#toast').textContent = message;
  $('#toast').classList.add('show');
  toastTimer = setTimeout(() => $('#toast').classList.remove('show'), 2400);
}

function escapeHTML(value) {
  return String(value).replace(/[&<>'"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));
}

function stateSnapshot() {
  return JSON.parse(JSON.stringify({ ...state, step: 0 }));
}

function loadSnapshot(snapshot, shouldScroll = true) {
  const fresh = defaultState();
  state = {
    ...fresh,
    ...snapshot,
    selections: { ...fresh.selections, ...(snapshot.selections || {}) },
    negatives: Array.isArray(snapshot.negatives) ? snapshot.negatives : fresh.negatives
  };
  state.hasStarted = snapshot.hasStarted !== undefined ? Boolean(snapshot.hasStarted) : true;
  $('#idea').value = state.idea || '';
  $('#extra').value = state.extra || '';
  $('#negativeExtra').value = state.negativeExtra || '';
  $('#styleStrength').value = state.styleStrength || '2';
  updateStrengthLabel();
  renderDynamicFields();
  renderNegatives();
  if ($('#customRatio')) $('#customRatio').value = state.customRatio || '';
  renderCustomRatio();
  renderSelectedStates();
  setLanguage(state.language || 'en');
  goToStep(state.step || 0, shouldScroll);
  updatePrompt();
}

const PRESET_KEY = 'prompt-atelier-presets-v1';
function getPresets() {
  try { return JSON.parse(localStorage.getItem(PRESET_KEY)) || []; }
  catch { return []; }
}
function setPresets(presets) {
  localStorage.setItem(PRESET_KEY, JSON.stringify(presets));
  updatePresetCount();
}
function updatePresetCount() { $('#presetCount').textContent = getPresets().length; }

function savePreset() {
  const suggestion = state.idea ? state.idea.slice(0, 24) : `${getSelected('subject', DATA.subjects)?.ko || '이미지'} 설정`;
  const name = window.prompt('이 설정의 이름을 적어주세요.', suggestion);
  if (!name?.trim()) return;
  const presets = getPresets();
  presets.unshift({ id: Date.now(), name: name.trim(), created: new Date().toISOString(), state: stateSnapshot() });
  setPresets(presets.slice(0, 50));
  showToast('현재 설정을 브라우저에 보관했어요.');
}

function renderPresetList() {
  const presets = getPresets();
  if (!presets.length) {
    $('#presetList').innerHTML = '<div class="empty-state">아직 저장한 설정이 없습니다.<br />마음에 드는 조합을 보관해 보세요.</div>';
    return;
  }
  $('#presetList').replaceChildren(...presets.map(preset => {
    const item = document.createElement('div');
    item.className = 'preset-item';
    const subject = findOption(DATA.subjects, preset.state?.selections?.subject)?.ko || '이미지';
    const ratio = preset.state?.selections?.ratio || '1:1';
    item.innerHTML = `<div><strong>${escapeHTML(preset.name)}</strong><small>${subject} · ${ratio} · ${new Date(preset.created).toLocaleDateString('ko-KR')}</small></div><div class="preset-actions"><button class="mini-button load" type="button">불러오기</button><button class="mini-button danger delete" type="button">삭제</button></div>`;
    $('.load', item).addEventListener('click', () => { loadSnapshot(preset.state); $('#presetDialog').close(); showToast('저장한 설정을 불러왔어요.'); });
    $('.delete', item).addEventListener('click', () => {
      setPresets(getPresets().filter(item => item.id !== preset.id));
      renderPresetList();
    });
    return item;
  }));
}

function downloadFile(filename, content, type = 'text/plain') {
  const blob = new Blob([content], { type: `${type};charset=utf-8` });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

function updateStrengthLabel() {
  const labels = { '1': '자연스럽게', '2': '균형', '3': '강렬하게' };
  $('#styleStrengthValue').textContent = labels[state.styleStrength] || '균형';
  $$('.strength-buttons [data-strength]').forEach(button => {
    button.classList.toggle('selected', button.dataset.strength === String(state.styleStrength));
    button.setAttribute('aria-pressed', String(button.classList.contains('selected')));
  });
}

function forceScrollTop() {
  const root = document.documentElement;
  const previous = root.style.scrollBehavior;
  root.style.scrollBehavior = 'auto';
  window.scrollTo(0, 0);
  requestAnimationFrame(() => window.scrollTo(0, 0));
  setTimeout(() => {
    window.scrollTo(0, 0);
    root.style.scrollBehavior = previous;
  }, 200);
}

function returnHome(showMessage = true) {
  loadSnapshot(defaultState(), false);
  forceScrollTop();
  if (showMessage) showToast('처음 화면으로 돌아왔어요.');
}

function bindEvents() {
  $('#homeButton').addEventListener('click', () => returnHome());
  $('#homeBrand').addEventListener('click', event => { event.preventDefault(); returnHome(); });
  $('#startPromptButton').addEventListener('click', () => {
    $('.builder').scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => $('[data-key="subject"]')?.focus(), 350);
  });
  $('#idea').addEventListener('input', event => { state.hasStarted = true; state.idea = event.target.value.trim(); updatePrompt(); });
  $('#extra').addEventListener('input', event => { state.hasStarted = true; state.extra = event.target.value.trim(); updatePrompt(); });
  $('#negativeExtra').addEventListener('input', event => { state.hasStarted = true; state.negativeExtra = event.target.value.trim(); updatePrompt(); });
  $('#styleStrength').addEventListener('input', event => { state.hasStarted = true; state.styleStrength = event.target.value; updateStrengthLabel(); updatePrompt(); });
  $('#styleStrength').addEventListener('change', event => { state.hasStarted = true; state.styleStrength = event.target.value; updateStrengthLabel(); updatePrompt(); });
  $$('.strength-buttons [data-strength]').forEach(button => button.addEventListener('click', () => {
    state.hasStarted = true;
    state.styleStrength = button.dataset.strength;
    $('#styleStrength').value = state.styleStrength;
    updateStrengthLabel();
    updatePrompt();
  }));
  $('#prevButton').addEventListener('click', () => goToStep(state.step - 1));
  $('#nextButton').addEventListener('click', () => {
    state.hasStarted = true;
    updatePrompt();
    if (state.step < DATA.steps.length - 1) goToStep(state.step + 1);
    else { $('.result').scrollIntoView({ behavior: 'smooth', block: 'start' }); showToast('프롬프트가 완성됐어요. 복사해서 사용하세요.'); }
  });
  $('#resetButton').addEventListener('click', () => {
    if (window.confirm('선택한 내용을 모두 초기화할까요?')) { loadSnapshot(defaultState()); showToast('처음 상태로 돌아왔어요.'); }
  });
  $$('.language-tab').forEach(tab => tab.addEventListener('click', () => setLanguage(tab.dataset.language)));
  $$('.copy-button').forEach(button => button.addEventListener('click', async () => {
    const ok = await copyText($('#' + button.dataset.copy).value);
    showToast(ok ? '클립보드에 복사했어요.' : '복사하지 못했습니다. 직접 선택해 주세요.');
  }));
  $('#copyAllButton').addEventListener('click', async () => {
    const ratio = ratioValue();
    const full = `PROMPT\n${buildPrompt(state.language)}\n\nNEGATIVE PROMPT\n${buildNegative(state.language)}\n\nASPECT RATIO\n${ratio}`;
    const ok = await copyText(full);
    showToast(ok ? '전체 프롬프트를 복사했어요.' : '복사하지 못했습니다.');
  });
  $('#downloadButton').addEventListener('click', savePromptText);
  $('#savePresetButton').addEventListener('click', savePreset);
  $('#openPresetsButton').addEventListener('click', () => { renderPresetList(); $('#presetDialog').showModal(); });
  $('#closeDialog').addEventListener('click', () => $('#presetDialog').close());
  $('#presetDialog').addEventListener('click', event => { if (event.target === $('#presetDialog')) $('#presetDialog').close(); });
  $('#exportSettings').addEventListener('click', () => downloadFile('prompt-atelier-library.json', JSON.stringify({ version: 1, presets: getPresets() }, null, 2), 'application/json'));
  $('#importSettings').addEventListener('change', async event => {
    const file = event.target.files[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      if (!Array.isArray(parsed.presets)) throw new Error('Invalid format');
      setPresets(parsed.presets.slice(0, 50));
      renderPresetList();
      showToast('보관함을 파일에서 가져왔어요.');
    } catch { showToast('올바른 보관함 파일이 아닙니다.'); }
    event.target.value = '';
  });
}

function init() {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  renderSteps();
  renderChoiceList('#subjectType', DATA.subjects, 'subject');
  renderChoiceList('#styleOptions', DATA.styles, 'style');
  renderChips('#moodOptions', DATA.moods, 'mood');
  renderColors();
  renderSceneFields();
  renderChoiceList('#shotOptions', DATA.shots, 'shot');
  renderChips('#angleOptions', DATA.angles, 'angle');
  renderChips('#depthOptions', DATA.depths, 'depth');
  renderChips('#compositionOptions', DATA.compositions, 'composition');
  renderChips('#lensOptions', DATA.lenses, 'lens');
  renderChoiceList('#lightOptions', DATA.lights, 'light');
  renderChips('#detailOptions', DATA.details, 'detail');
  renderRatios();
  renderNegatives();
  renderDynamicFields();
  bindEvents();
  renderSelectedStates();
  updateStrengthLabel();
  updatePresetCount();
  goToStep(0, false);
  updatePrompt();
  requestAnimationFrame(forceScrollTop);
}

init();
window.addEventListener('pageshow', event => { if (event.persisted) returnHome(false); });
