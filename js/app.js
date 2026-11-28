/* =====================================================
   DATA
===================================================== */
const LAY={
  gokrak:{n:'극락',h:'極樂',c:'#bcd6dd',soul:'청백색'},
  iseung:{n:'이승',h:'',c:'#c88a2e',soul:'호박색'},
  jiok:{n:'지옥',h:'地獄',c:'#1d3a2f',soul:'흑록색'}
};
const CATS=[
  {id:'world',n:'세계관',h:'世界',e:'WORLD',d:'세 개의 층, 결계, 신목, 종말의 이유'},
  {id:'regions',n:'지역',h:'地',e:'REGIONS',d:'신당에서 승천문까지, 아홉 개의 땅'},
  {id:'races',n:'종족',h:'族',e:'RACES',d:'여우 · 호랑이 · 거미, 그리고 돌연변이'},
  {id:'characters',n:'인물',h:'人',e:'PERSONS',d:'세 가문의 당주와 신당의 여우들'},
  {id:'spirits',n:'영혼 · 보스',h:'魂',e:'SPIRITS',d:'극락 영혼, 지옥 영혼, 길을 막는 자들'},
  {id:'story',n:'스토리',h:'傳',e:'STORY',d:'프롤로그부터 엔딩 분기까지'},
  {id:'endings',n:'엔딩',h:'結',e:'ENDINGS',d:'이무기를 어떻게 할 것인가'},
  {id:'archive',n:'자료실',h:'庫',e:'ARCHIVE',d:'용어집 · 콘셉트 아트 · 레퍼런스'}
];

// block helpers
const P=v=>({t:'p',v}), H=v=>({t:'h',v}), UL=v=>({t:'ul',v}), Q=v=>({t:'q',v}),
      ST=v=>({t:'steps',v}), TB=(head,rows)=>({t:'tb',head,rows}), IM=(src,cap)=>({t:'im',src,cap});

const E=[
/* ================= 세계관 ================= */
{id:'w-layers',cat:['world'],code:'HR-W-001',name:'세 개의 층',hanja:'',sub:'극락 · 이승 · 지옥 — 위에서 아래로 이어지는 수직 세계',layer:'iseung',img:'w_layers',
 meta:[['구조','상단 극락 / 중단 이승 / 하단 지옥'],['공통점','극락과 지옥은 모두 [[저승|w-layers]]에 속한다'],['원칙','영혼은 억지로 흐르게 해서는 안 된다']],
 body:[
  P('세계는 위에서부터 극락, 이승, 지옥의 세 층으로 나뉜다. 극락과 지옥은 성질이 서로 다르지만 둘 다 저승이라는 같은 뿌리를 가진다. 반대편에 놓인 두 세계가 아니라, **같은 저승의 두 면**이다.'),
  P('이승은 몸을 가진 세 종족이 사는 땅이며, 죽은 영혼이 위나 아래로 흘러가는 길목이다. 영혼이 억지로 흘러가게 되면 이치를 거스르게 되어 세상이 혼란스러워진다.'),
  TB(['층','성격','구성','영혼의 색'],[
    ['극락','미련을 놓은 영혼이 오르는 곳','연꽃, 향, 햇빛','청백색'],
    ['이승','세 종족이 사는 땅. 죽은 영혼이 위나 아래로 흘러가는 길목','세 종족이 사는 땅','호박색'],
    ['지옥','미련과 원한에 붙잡힌 영혼이 가는 곳. 쓰레기장 같은 역할','칠흑 같은 어둠, 썩은 식물의 줄기와 뿌리','흑록색']
  ]),
  Q('「놓아야 오른다」 — 이 세계의 가장 오래된 이치.'),
 ],rel:['w-barrier','s-gokrak','s-jiok','w-end']},

{id:'w-barrier',cat:['world'],code:'HR-W-002',name:'결계',hanja:'結界',sub:'이승의 위아래를 감싸며 문(門)을 지키는 하나의 결계',layer:'iseung',img:null,seal:'結',sealLabel:'이미지 대기',
 meta:[['범위','이승의 위와 아래 전체'],['역할','저승의 영혼이 이승에 닿지 못하게 막는다'],['수호','[[여우 종족|r-fox]]'],['중심','[[신당|l-sindang]]의 [[신목|w-tree]]']],
 body:[
  P('결계는 이승의 위아래를 감싸며 문(門)을 지키는 하나의 결계다. 평소에는 저승의 영혼이 이승에 닿지 못한다. 이 결계를 지키는 것은 여우 종족이다.'),
  H('결계에 금이 가면'),
  UL(['위에서는 극락의 영혼이 **꽃비와 별똥별**로 떨어진다.','아래에서는 지옥의 영혼이 **썩은 식물 줄기**로 솟아오른다.']),
  P('결계의 균열은 [[돌연변이|r-mutant]]의 금단의 주술에서 시작되었다. 자세한 경위는 [[종말의 이유|w-cause]]에 기록되어 있다.'),
 ],rel:['w-repair','w-tree','w-end','r-fox']},

{id:'w-repair',cat:['world'],code:'HR-W-003',name:'결계 복구',hanja:'',sub:'처치 · 포박 · 정화 · 부적 — 다섯 걸음의 의식',layer:'iseung',img:'w_repair',
 meta:[['수행자','[[현령|c-hyeonryeong]]'],['도구','[[비단 주머니|c-hyeonryeong]], 부적'],['장소','[[신당|l-sindang]] 안쪽 [[신목|w-tree]]']],
 body:[
  P('결계는 저승의 영혼을 거두어 정화함으로써 복구된다. 정화된 영혼에 대한 부적을 신목에 붙일 때마다 결계가 조금씩 되살아난다.'),
  ST(['저승의 영혼을 처치한다.','영혼을 비단 주머니에 가둔다.','신당 안쪽 신목의 오방천에 주머니를 매단다. 달빛이 영혼을 정화한다.','정화된 영혼에 대한 부적을 쓴다.','부적을 신목에 붙인다. 붙일 때마다 결계가 복구된다.']),
  P('달빛 정화는 신당의 [[백령|c-baek]]이, 천을 매고 보수하는 일은 [[청령|c-cheong]]이 맡는다.'),
 ],rel:['w-tree','w-barrier','c-hyeonryeong','s-jiok']},

{id:'w-tree',cat:['world'],code:'HR-W-004',name:'신목',hanja:'神木',sub:'결계의 상태를 보여 주는 지표, 정화된 영혼을 다는 장치',layer:'iseung',img:'w_tree',
 meta:[['위치','[[신당|l-sindang]] 한가운데'],['기능','결계 상태의 지표 / 결계 복구 장치'],['관리','신당의 여우 NPC']],
 body:[
  P('신당 한가운데에는 신목이 자리 잡고 있다. 신목은 결계의 상태를 보여 주는 지표이자, 정화된 영혼을 달아 결계를 고치는 장치다.'),
  P('여우 NPC는 신당에 머물며 신목의 천을 매고 보수해 결계가 무너지지 않게 한다.'),
 ],rel:['l-sindang','w-repair','w-barrier']},

{id:'w-end',cat:['world'],code:'HR-W-005',name:'종말',hanja:'',sub:'극락과 지옥이 이승 위에서 섞이기 시작한다',layer:'iseung',img:'gupum1',
 meta:[['징후','저승의 기운이 이승을 침범'],['극락의 해','향과 빛에 취해 정신을 잃는다'],['지옥의 해','줄기에 붙잡혀 생명력을 잃고 저승으로 넘어간다']],
 body:[
  P('평소 극락과 지옥은 위아래로 떨어져 있다. 결계가 무너질수록 둘은 이승 위에서 섞이기 시작한다.'),
  P('저승의 기운(식물의 줄기와 뿌리, 별똥별)이 이승을 점점 침범한다. 극락의 향과 빛에 취한 존재는 정신을 잃고, 지옥의 줄기에 붙잡힌 존재는 생명력을 잃어 끝내 저승 쪽으로 넘어간다.'),
  H('지역별 침식 정도'),
  UL(['**초반 · [[낙성원|l-nakseongwon]]** — 꽃비와 저승의 기운이 아직 따로 보인다.','**중반 · [[사궁|l-sagung]] 부근** — 극락의 꽃과 썩은 줄기가 같은 자리에 핀다.','**후반 · [[구품연지|l-gupum]]** — 연꽃밭 전체를 썩은 줄기가 뒤덮는다. 가장 아름다운 곳이 가장 위험한 곳이 된다.']),
 ],rel:['w-barrier','w-cause','l-gupum','l-nakseongwon']},

{id:'w-cause',cat:['world'],code:'HR-W-006',name:'종말의 이유',hanja:'',sub:'소원을 믿은 자들의 금단의 주술',layer:'iseung',img:null,seal:'彼',sealLabel:'프롤로그 · 이미지 대기',
 meta:[['원인','금단의 주술로 이무기의 영혼을 불러내려 함'],['실행자','[[돌연변이|r-mutant]]'],['결과','결계에 큰 결함 — 저승의 영혼이 이승으로'],['게임 내','프롤로그']],
 body:[
  P('여우와 호랑이가 섞인 돌연변이 종족은 차별과 박해에서 벗어나고자 했다. 이무기가 소원을 들어준다는 소문을 믿은 그들은 금단의 주술로 이무기의 영혼을 불러오려 했고, 그 과정에서 저승과 이승을 가르던 결계에 큰 결함을 냈다.'),
  P('그 틈새로 저승의 영혼이 뚫고 들어오면서 세상이 혼란스러워졌다. 돌연변이는 프롤로그 이후 사망하며, 그 죽음은 [[이무기|b-imugi]]가 성장하는 양분이 된다. 이 장면이 게임의 프롤로그다.'),
 ],rel:['r-mutant','b-imugi','w-barrier','p-story']},

/* ================= 종족 ================= */
{id:'r-fox',cat:['races'],code:'HR-R-001',name:'여우',hanja:'',alias:'매구',sub:'주술사 — 신당을 지은 결계의 수호자',layer:'iseung',img:'hyeonryeong',imgPos:'12% 40%',ptr:true,
 meta:[['호칭','매구'],['역할','주술사'],['거점','[[신당|l-sindang]]'],['당주','[[현령|c-hyeonryeong]]'],['특징','꼬리 수 = 연륜과 영력의 성취']],
 body:[
  P('여우 종족은 중심 전각인 신당을 지었고, 신당은 결계의 심장이다. 주인공의 종족이며, 직접 움직이는 입장이다. 이 외의 여우 NPC는 신당에 머물며 결계가 무너지지 않도록 계속 보수한다.'),
  H('종족 특성 — 꼬리'),
  UL(['꼬리 수는 영물의 연륜과 영력의 성취를 나타낸다.','세월과 영력을 쌓을수록 꼬리가 하나씩 늘어난다.','꼬리 수에는 고정된 최대치가 정해져 있지 않다.','영력에 따라 꼬리를 숨기거나 드러낼 수 있다.']),
  H('신당의 여우'),
  P('[[청령|c-cheong]] · [[적령|c-jeok]] · [[황령|c-hwang]] · [[백령|c-baek]] 네 여우가 오방의 기운으로 신당을 돌본다.'),
 ],rel:['c-hyeonryeong','l-sindang','w-barrier','r-tiger']},

{id:'r-tiger',cat:['races'],code:'HR-R-002',name:'호랑이',hanja:'山君',alias:'산군',sub:'퇴마사 — 해치는 영혼만 베는 칼',layer:'iseung',img:'sanun',imgPos:'12% 35%',ptr:true,
 meta:[['호칭','산군(山君)'],['역할','퇴마사'],['당주','[[산운|c-sanun]]'],['기운','금(金)']],
 body:[
  P('호랑이 종족은 퇴마사다. 지옥 영혼은 거침없이 베지만, 극락 영혼 앞에서는 망설인다. 퇴마사는 다른 존재를 해치는 영혼만 퇴마하는데, 극락 영혼은 누구도 해치지 않기 때문이다.'),
  H('외형'),
  UL(['작은 호랑이 귀와 줄무늬가 섞인 꼬리를 지닌 인간형 외관.','호랑이의 줄무늬와 山 문양이 어우러진 반가면.','엽전과 매듭 장식이 달린 넓은 갓.']),
  P('이 망설임은 스토리 중반 [[사궁|l-sagung]]에서 처음 모습을 드러낸다.'),
 ],rel:['c-sanun','s-gokrak','s-jiok','r-fox']},

{id:'r-spider',cat:['races'],code:'HR-R-003',name:'거미',hanja:'',alias:'유라',sub:'인형술사 — 영혼을 붙잡는 줄',layer:'iseung',img:'yura',imgPos:'15% 45%',ptr:true,
 meta:[['호칭','유라'],['역할','인형술사'],['당주','[[이름 미정|c-spider-head]]'],['관련 지역','[[사궁|l-sagung]], [[허울 공방|l-heoul]]']],
 body:[
  P('거미 종족은 인형술사다. 영혼을 인형에 붙잡아 이승에 떠돌게 한다. 이는 극락행을 막고 지옥을 만드는 일이지만, 거미는 이를 모른다.'),
  P('거미가 영혼을 인형에 붙잡고 있다는 사실은 [[허울 공방|l-heoul]]의 인형술사를 쓰러뜨린 뒤에 드러난다. [[이무기 처단|e-slay]] 엔딩이 거미가 한 일과 구조가 같다고 해석되는 까닭이 여기에 있다.'),
 ],rel:['c-spider-head','l-sagung','l-heoul','e-slay']},

{id:'r-mutant',cat:['races','characters'],code:'HR-R-004',name:'돌연변이',hanja:'',sub:'여우와 호랑이의 피가 섞인 자 — 금단의 주술을 쓴 자',layer:'iseung',img:null,seal:'變',sealLabel:'이미지 대기',
 meta:[['종족','여우 + 호랑이의 혼혈'],['역할','금단의 주술을 쓴 자'],['관계','[[현령|c-hyeonryeong]]의 친우 — 주인공과 피가 이어짐'],['최후','프롤로그 이후 사망'],['성별','<span class="wait">기록 대기</span>'],['나이','<span class="wait">기록 대기</span>'],['외형 · 법구','<span class="wait">기록 대기</span>']],
 body:[
  P('여우와 호랑이가 섞인 종족. 어느 쪽에도 속하지 못해 차별과 박해를 받았다. 이들은 이무기가 소원을 들어준다는 소문을 믿고 금단의 주술을 썼고, 그 일이 [[결계|w-barrier]]를 무너뜨렸다.'),
  P('돌연변이는 프롤로그 이후 사망하며, 그 죽음은 이무기가 성장하는 양분이 된다. 그리고 이무기 안에는 이 친우의 영혼이 깃들어 있다.'),
  P('현령은 박해받던 이 친우를 곁에서 지켜보면서도 끝내 지켜 주지 못했다. 현령은 친우의 이름을 입에 올리지 않는다.'),
 ],rel:['c-hyeonryeong','b-imugi','w-cause','e-ascend']},

/* ================= 인물 ================= */
{id:'c-hyeonryeong',cat:['characters'],code:'HR-C-001',name:'현령',hanja:'玄鈴',sub:'쾌활한 가면을 쓴 매구의 당주 — 이 이야기의 주인공',layer:'iseung',img:'hyeonryeong',
 meta:[['성별','남성'],['종족','[[매구|r-fox]]'],['나이','수백 겨울을 살아온 영물. 외형에는 나이가 드러나지 않는다.'],['기운','수(水) — 깊고 고요한 물의 성질'],['직책','매구의 당주 / [[신당|l-sindang]]의 주술사'],['법구','부채, 비단 주머니']],
 body:[
  H('법구'),
  UL(['**부채** — 주술을 다루는 법구.','**비단 주머니** — 영혼을 가두는 데 사용. [[결계 복구|w-repair]]의 첫 도구.']),
  IM('maegu_items','매구의 법구 — 부채 · 비단 주머니'),
  H('성격'),
  UL(['기본적으로 쾌활하고 장난스러운 성격.','특유의 높은 텐션과 농담은 무너진 내면을 감추기 위한 가면이다.','자신의 상처와 과거를 마주하지 않으려 한다.','모든 인물에게 호의적이지만 자신만의 선이 있다.']),
  H('핵심 서사'),
  TB(['항목','내용'],[
    ['핵심 상처','박해받던 친우([[돌연변이|r-mutant]])를 곁에서 지켜보면서도 끝내 지켜 주지 못했다.'],
    ['방어기제','농담과 쾌활함으로 슬픔을 부정한다. 친우의 이름을 입에 올리지 않는다.'],
    ['감정의 균열','극락의 영혼을 비단 주머니에 담을 때 / 꿈에서 깨어날 때 / 이무기를 마주할 때'],
    ['엔딩과의 연결','[[이무기|b-imugi]] 안에는 친우의 영혼이 깃들어 있다. 처단, 승천, 신으로 모심 — 어느 선택이든 친우를 향한 현령의 선택과 이어진다.']
  ]),
 ],rel:['r-fox','c-sanun','r-mutant','w-repair','b-imugi']},

{id:'c-sanun',cat:['characters'],code:'HR-C-002',name:'산운',hanja:'山雲',sub:'절제된 퇴마사 — 현령 대신 싸우지 않고, 길을 열어 주는 자',layer:'iseung',img:'sanun',
 meta:[['성별','남성'],['종족','[[산군|r-tiger]]'],['나이','<span class="wait">불명</span>'],['기운','금(金) — 절제, 결단, 단단한 질서'],['직책','산군의 당주 / 주술사를 도와 영혼을 제압하는 퇴마사'],['법구','월도, 두루마리']],
 body:[
  H('법구'),
  UL(['**월도** — 악령을 직접 베고 제압하는 산군의 주무구.','**두루마리** — 퇴마 의식과 영혼 제압에 사용하는 주술 도구.']),
  IM('sanun_items','산운의 법구 — 월도 · 두루마리'),
  H('외형'),
  UL(['작은 호랑이 귀와 줄무늬가 섞인 호랑이 꼬리를 지닌 인간형 외관.','호랑이의 줄무늬와 山 문양이 어우러진 반가면을 착용한다.','넓은 갓에 엽전과 매듭 장식이 달려 있다.','짙은 색 한복과 버뮤다 형태의 하의, 굽이 있는 나막신을 착용한다.']),
  H('성격'),
  UL(['말수가 적고 신중하다. 말을 꺼내기 전에 상대를 충분히 살피는 편.','엄격하지만 불필요하게 권위를 내세우지는 않는다.','종족의 규율을 중시하나, 규율 자체보다 규율이 지키고자 하는 것을 중요하게 여긴다.','영혼이라고 해서 무조건 적대하지 않는다. 퇴치의 명분이 명확해야 칼을 뽑는다.','평소에는 무던하고 무심한 듯 보이나, 제 영역과 보호해야 할 존재에 대해서는 단호하다.']),
  H('게임 내 역할'),
  P('산운은 현령을 대신해 전투를 수행하는 동료가 아니라, 현령이 자신의 역할을 수행할 수 있도록 돕는 **조력자형 NPC**다. 핵심 콘셉트는 「절제된 퇴마사」 — 산운은 현령을 대신하지 않고, 현령이 나아갈 길을 열어 준다.'),
  TB(['역할','내용'],[
    ['① 전투 보조 — 일시적인 제압','현령이 강한 적에게 포위되거나 위험한 공격을 받을 때 개입한다. 월도로 공격을 끊거나 두루마리로 적을 잠시 구속하고, 현령이 공격할 틈을 만든다. 적을 직접 처치하지 않고 마무리는 현령에게 맡긴다.'],
    ['② 특수 상호작용 — 퇴마 의식','특정 악령이나 봉인된 장소에서 상호작용하면 발생. 산운이 두루마리를 펼쳐 악령을 제압 → 두루마리의 주술로 영혼의 움직임을 봉쇄 → 현령이 비단 주머니로 영혼을 수습.'],
    ['③ 환경 상호작용 — 길 열기','현령 혼자 해결할 수 없는 강한 영적 장벽이나 장애물을 월도로 끊어 길을 연다. 현령은 열린 길로 다음 구역에 진입한다.']
  ]),
 ],rel:['r-tiger','c-hyeonryeong','s-gokrak','l-sagung']},

{id:'c-spider-head',cat:['characters'],code:'HR-C-003',name:'거미의 당주',hanja:'',sub:'이름 미정 — 유라 가문을 이끄는 영물',layer:'iseung',img:'yura',
 meta:[['이름','<span class="wait">미정</span>'],['종족','[[거미(유라)|r-spider]]'],['성별 · 나이','<span class="wait">기록 대기</span>'],['직책','유라 가문의 당주'],['법구','가위, 방울, 붉은 문양의 책 <span class="wait">(용도 기록 없음)</span>']],
 body:[
  P('유라 가문의 당주. 이름과 상세 설정은 아직 기록되지 않았다. 설정 시트에는 갓 아래로 거미의 다리가 뻗어 나온 모습, 그리고 가위·방울·붉은 문양이 새겨진 책 세 가지 법구가 그려져 있다.'),
  P('거미는 영혼을 인형에 붙잡아 이승에 떠돌게 하지만, 그것이 극락행을 막는 일임을 알지 못한다.'),
 ],rel:['r-spider','l-sagung','l-heoul']},

{id:'c-cheong',cat:['characters'],code:'HR-C-004',name:'청령',hanja:'靛鈴',sub:'신당의 여우 · 靑 · 木',layer:'iseung',img:'npc_cheong',small:true,
 meta:[['색','청(靑)'],['기운','목(木)'],['맡은 일','결계 보수, 천 매는 일'],['소속','[[신당|l-sindang]]']],
 body:[P('신목에 천을 매고 결계를 보수하는 신당의 여우. 결계가 무너지지 않도록 곁에서 지킨다.')],rel:['w-tree','c-jeok','c-hwang','c-baek']},
{id:'c-jeok',cat:['characters'],code:'HR-C-005',name:'적령',hanja:'赤鈴',sub:'신당의 여우 · 赤 · 火',layer:'iseung',img:'npc_jeok',small:true,
 meta:[['색','적(赤)'],['기운','화(火)'],['맡은 일','법구 제작과 강화'],['소속','[[신당|l-sindang]]']],
 body:[P('법구를 만들고 강화하는 신당의 여우.')],rel:['c-cheong','c-hwang','c-baek']},
{id:'c-hwang',cat:['characters'],code:'HR-C-006',name:'황령',hanja:'黃鈴',sub:'신당의 여우 · 黃 · 土',layer:'iseung',img:'npc_hwang',small:true,
 meta:[['색','황(黃)'],['기운','토(土)'],['맡은 일','기록과 안내'],['소속','[[신당|l-sindang]]']],
 body:[P('기록을 남기고 길을 안내하는 신당의 여우.')],rel:['c-cheong','c-jeok','c-baek']},
{id:'c-baek',cat:['characters'],code:'HR-C-007',name:'백령',hanja:'白鈴',sub:'신당의 여우 · 白 · 金',layer:'iseung',img:'npc_baek',small:true,
 meta:[['색','백(白)'],['기운','금(金)'],['맡은 일','달빛 정화'],['소속','[[신당|l-sindang]]']],
 body:[P('달빛으로 영혼을 정화하는 신당의 여우. [[결계 복구|w-repair]]의 세 번째 걸음을 맡는다.')],rel:['w-repair','c-cheong','c-jeok','c-hwang']},

/* ================= 영혼 · 보스 ================= */
{id:'s-gokrak',cat:['spirits'],code:'HR-S-001',name:'극락 영혼',hanja:'',sub:'승천을 바라는 존재 — 누구도 해치지 않는다',layer:'gokrak',img:'gupum2',
 meta:[['소속','저승 — 극락'],['색','청백색'],['성질','승천을 바라는 존재'],['대표','[[이무기 영혼체|b-imugi]]']],
 body:[
  P('극락 영혼은 승천을 바라는 존재다. 최종 보스인 이무기가 여기에 속한다.'),
  P('극락 영혼은 누구도 해치지 않기 때문에, 퇴마사인 [[호랑이|r-tiger]]는 그 앞에서 망설인다. 그러나 결계가 무너지면 극락의 영혼은 꽃비와 별똥별로 이승에 떨어지고, 그 향과 빛에 취한 존재는 정신을 잃는다. 해치지 않는 존재가 해가 되는 모순이 극락 구간의 위험이다.'),
 ],rel:['b-imugi','l-gupum','r-tiger','s-jiok']},
{id:'s-jiok',cat:['spirits'],code:'HR-S-002',name:'지옥 영혼',hanja:'',sub:'원한을 품은 적대적 존재 — 일반적으로 만나는 적',layer:'jiok',img:'heuksu',
 meta:[['소속','저승 — 지옥'],['색','흑록색'],['성질','원한을 품은 적대적 존재'],['처리','처치 → [[비단 주머니|c-hyeonryeong]] → 정화']],
 body:[
  P('지옥 영혼은 원한을 품은 적대적 존재로, 게임 내에서 일반적으로 등장한다. 호랑이는 이들을 거침없이 벤다.'),
  P('처치한 영혼은 비단 주머니에 가두어 신목에 매달고, 달빛으로 정화해 [[결계를 복구|w-repair]]하는 데 쓴다.'),
 ],rel:['l-heuksu','l-cheolsan','w-repair','s-gokrak']},
{id:'b-collector',cat:['spirits'],code:'HR-B-001',name:'수집자',hanja:'',sub:'영혼 수집자 — 첫 번째 보스',layer:'iseung',img:null,seal:'集',sealLabel:'이미지 대기',
 meta:[['출현','[[낙성원|l-nakseongwon]]'],['순서','첫 보스'],['상세','<span class="wait">기록 대기</span>']],
 body:[P('낙성원에서 만나는 첫 번째 보스. 영혼을 수집하는 자라는 것 외의 설정은 아직 기록되지 않았다.')],rel:['l-nakseongwon','p-story']},
{id:'b-maker',cat:['spirits'],code:'HR-B-002',name:'인형술사',hanja:'',sub:'허울 공방의 보스 — 빈 몸을 깎는 거미 종족',layer:'iseung',img:null,seal:'造',sealLabel:'이미지 대기',
 meta:[['종족','[[거미(유라)|r-spider]]'],['출현','[[허울 공방|l-heoul]]의 보스'],['상세','<span class="wait">기록 대기</span>']],
 body:[P('허울 공방의 보스인 거미 종족 인형술사. 영혼이 들어갈 빈 몸을 깎아 인형을 만든다. 이 보스를 쓰러뜨린 뒤, 거미가 영혼을 인형에 붙잡고 있다는 사실이 드러난다.')],rel:['l-heoul','r-spider','p-story']},
{id:'b-controller',cat:['spirits'],code:'HR-B-003',name:'조종자',hanja:'',sub:'인형 조종자 — 거미줄 궁전의 주인',layer:'iseung',img:null,seal:'操',sealLabel:'이미지 대기',
 meta:[['출현','[[사궁|l-sagung]]'],['상세','<span class="wait">기록 대기</span>']],
 body:[P('거미줄로 엮은 궁전 사궁의 인형 조종자. 이 싸움 즈음부터 극락과 저승의 기운이 섞이고, 극락 영혼 앞에서 산군의 망설임이 처음 나타난다.')],rel:['l-sagung','r-spider','r-tiger','p-story']},
{id:'b-imugi',cat:['spirits'],code:'HR-B-004',name:'이무기 영혼체',hanja:'',sub:'최종 보스 — 승천을 바라는 극락 영혼, 그 안에 깃든 친우',layer:'gokrak',img:null,seal:'蛇',sealLabel:'이미지 대기',
 meta:[['출현','[[승천문|l-ascension]]'],['분류','[[극락 영혼|s-gokrak]]'],['내포','[[돌연변이|r-mutant]]의 영혼'],['분기','[[엔딩 세 갈래|e-slay]]']],
 body:[
  P('이무기가 소원을 들어준다는 소문이 모든 일의 시작이었다. 돌연변이의 금단의 주술로 불려 나온 이무기의 영혼은, 프롤로그 이후 돌연변이의 죽음을 양분 삼아 성장했다.'),
  P('이무기 안에는 현령의 친우, 곧 돌연변이의 영혼이 깃들어 있다. 승천문에서 이 영혼체를 어떻게 하느냐에 따라 엔딩이 세 갈래로 갈린다.'),
 ],rel:['l-ascension','e-slay','e-deify','e-ascend','c-hyeonryeong','r-mutant']},

/* ================= 지역 ================= */
{id:'l-sindang',cat:['regions'],code:'HR-L-001',name:'신당',hanja:'神堂',sub:'여우가 지은 중심 당집 — 결계의 심장',layer:'iseung',img:'sindang',order:1,
 meta:[['층','이승'],['진행','1 · 시작 지점'],['성격','거점 / 여우 · 호랑이의 쉼터'],['중심','[[신목|w-tree]]']],
 body:[P('여우가 지은 중심 당집. 한가운데에 신목이 자리 잡은 결계의 심장이며, 게임의 거점이다. 여우와 호랑이는 이곳에서 쉬며 역할을 이어 간다.'),P('신당에는 [[청령|c-cheong]], [[적령|c-jeok]], [[황령|c-hwang]], [[백령|c-baek]]이 머문다.')],rel:['w-tree','r-fox','w-repair','l-nakseongwon']},
{id:'l-nakseongwon',cat:['regions'],code:'HR-L-002',name:'낙성원',hanja:'落星原',sub:'별똥별과 꽃비가 떨어지는 들판',layer:'iseung',img:'nakseongwon',order:2,ero:1,
 meta:[['층','이승'],['진행','2'],['출현','[[수집자|b-collector]] (영혼 수집자)'],['침식','초반']],
 body:[P('별똥별과 꽃비가 떨어지는 들판. 결계에 금이 간 뒤 극락의 영혼이 꽃비와 별똥별로 처음 내려앉는 곳이며, 첫 보스인 수집자가 이곳에서 기다린다.'),P('침식은 아직 초반이다. 꽃비와 저승의 기운이 따로 보인다.')],rel:['b-collector','l-sindang','l-heuksu','w-end']},
{id:'l-heuksu',cat:['regions'],code:'HR-L-003',name:'흑수 나루',hanja:'黑水',sub:'칠흑 같은 어둠 속, 썩은 뿌리로 덮인 쓰레기장의 입구',layer:'jiok',img:'heuksu',order:3,
 meta:[['층','지옥'],['진행','3'],['출현','첫 [[지옥 영혼|s-jiok]]들 / 하층 입구']],
 body:[P('칠흑 같은 어둠 속에서 썩은 줄기와 뿌리가 물가를 뒤덮은 쓰레기장의 입구. 고인 물이 검게 썩어 있다. 처음으로 지옥 영혼들과 마주하는 곳이며, 아래층으로 향하는 길목이다.')],rel:['s-jiok','l-nakseongwon','l-heoul','l-cheolsan']},
{id:'l-heoul',cat:['regions'],code:'HR-L-004',name:'허울 공방',hanja:'',sub:'영혼이 들어갈 빈 몸을 깎는 공방',layer:'iseung',img:'heoul',order:4,
 meta:[['층','이승'],['진행','4'],['출현','[[인형술사|b-maker]] (허울 공방의 보스 · 거미 종족)']],
 body:[P('영혼이 들어갈 빈 몸을 깎는 공방. 천장에 매달린 인형들과 부적, 늘어진 천이 공방을 메운다. 이곳의 보스 인형술사를 쓰러뜨리면 거미가 영혼을 인형에 붙잡고 있다는 사실이 드러난다.')],rel:['b-maker','r-spider','l-heuksu','l-cheolsan']},
{id:'l-cheolsan',cat:['regions'],code:'HR-L-005',name:'철산',hanja:'鐵山',sub:'버려진 법구와 쇠붙이가 쌓여 산이 된 쓰레기 더미',layer:'jiok',img:'cheolsan',order:5,
 meta:[['층','지옥'],['진행','5'],['출현','지옥 영혼과의 본격 전투']],
 body:[P('버려진 법구와 쇠붙이가 쌓여 산이 된 쓰레기 더미. 썩은 뿌리가 쇠를 감고 올라온다. 지옥 영혼과의 본격적인 전투가 벌어지는 구간이다.')],rel:['s-jiok','l-heoul','l-sagung']},
{id:'l-sagung',cat:['regions'],code:'HR-L-006',name:'사궁',hanja:'絲宮',sub:'거미줄로 엮은 높은 곳의 궁전',layer:'iseung',img:'sagung',order:6,ero:2,
 meta:[['층','이승, 높은 곳'],['진행','6'],['출현','[[조종자|b-controller]] (인형 조종자)'],['침식','중반']],
 body:[P('거미줄로 엮은 궁전. 이곳 부근에서는 극락의 꽃과 썩은 줄기가 같은 자리에 핀다. 극락과 저승의 기운이 섞이기 시작하며, 극락 영혼 앞에서 호랑이의 망설임이 처음 나타난다.')],rel:['b-controller','r-spider','r-tiger','l-gupum']},
{id:'l-gupum',cat:['regions'],code:'HR-L-007',name:'구품연지',hanja:'九品蓮池',sub:'금빛 연꽃 연못 — 가장 아름다운 곳이 가장 위험하다',layer:'gokrak',img:'gupum1',img2:'gupum2',order:7,ero:3,
 meta:[['층','극락'],['진행','7'],['출현','[[극락 영혼|s-gokrak]] 구간'],['침식','후반']],
 body:[P('금빛 연꽃 연못, 향과 꽃비. 극락 영혼이 등장하는 구간이다. 아름답지만 위험하다. 침식은 후반에 이르러 연꽃밭 전체를 썩은 줄기가 뒤덮는다. 가장 아름다운 곳이 가장 위험한 곳이 된다.'),IM('gupum2','구품연지 — 빛기둥과 황금 줄')],rel:['s-gokrak','l-sagung','l-ascension','w-end']},
{id:'l-ascension',cat:['regions'],code:'HR-L-008',name:'승천문',hanja:'昇天門',sub:'하늘로 열린 거대한 문',layer:'gokrak',img:null,seal:'門',sealLabel:'이미지 대기',order:8,
 meta:[['층','극락'],['진행','8 · 종착 지점'],['출현','[[이무기 영혼체|b-imugi]] (최종)']],
 body:[P('하늘로 열린 거대한 문. 여정의 끝이며, 이무기 영혼체와 마주하는 곳이다. 이곳에서 엔딩 루트가 갈린다.')],rel:['b-imugi','e-slay','e-deify','e-ascend','l-gupum']},
{id:'l-mugan',cat:['regions'],code:'HR-L-009',name:'무간',hanja:'無間',sub:'지옥 최하층 — 가장 깊은 곳',layer:'jiok',img:null,seal:'無',sealLabel:'히든 · 이미지 대기',order:null,
 meta:[['층','지옥 최하층'],['진행','<span class="wait">선택 (히든 지역)</span>'],['상세','<span class="wait">기록 대기</span>']],
 body:[P('지옥의 가장 깊은 곳. 진행 경로에 포함되지 않는 히든 지역이며, 들어갈지는 선택에 달려 있다.')],rel:['l-heuksu','l-cheolsan','s-jiok']},

/* ================= 엔딩 ================= */
{id:'e-slay',cat:['endings'],code:'HR-E-001',name:'이무기 처단',hanja:'',sub:'이무기를 쓰러뜨린다',layer:'gokrak',img:null,seal:'斬',sealLabel:'엔딩 이미지 대기',
 meta:[['선택','이무기를 쓰러뜨린다'],['해석','극락행을 막는 셈이라, 거미가 한 일과 구조가 같다']],
 body:[P('승천문에서 이무기를 쓰러뜨리는 길. 세계관의 기준에서 보면 영혼이 오르는 길을 막는 일이므로, [[거미|r-spider]]가 영혼을 인형에 붙잡아 극락행을 막은 것과 구조가 같다.'),P('이무기 안에는 [[돌연변이|r-mutant]]의 영혼이 깃들어 있다. 이 선택은 곧 현령이 친우에게 내리는 선택이기도 하다.')],rel:['b-imugi','r-spider','e-deify','e-ascend']},
{id:'e-deify',cat:['endings'],code:'HR-E-002',name:'신으로 모심',hanja:'',sub:'이무기를 용으로 만들어 이승의 신으로 모신다',layer:'iseung',img:null,seal:'神',sealLabel:'엔딩 이미지 대기',
 meta:[['선택','이무기를 용으로 만들어 신으로 모신다'],['해석','고의적으로 승천시켜 용으로 만든 뒤, 다시 이승으로 끌어내려 신의 자리에 앉힌다']],
 body:[P('이무기를 용으로 만들어 이승의 신으로 모시는 길. 고의적으로 승천을 시켜 용으로 만든 뒤 다시 이승으로 끌어내려 신의 자리에 앉힌다.'),P('「놓아야 오른다」는 원칙에서 보면, 오른 영혼을 다시 끌어내리는 선택이다.')],rel:['b-imugi','e-slay','e-ascend','c-hyeonryeong']},
{id:'e-ascend',cat:['endings'],code:'HR-E-003',name:'이무기 승천',hanja:'',sub:'이무기를 놓아 극락으로 승천시킨다',layer:'gokrak',img:null,seal:'昇',sealLabel:'엔딩 이미지 대기',
 meta:[['선택','이무기를 놓아 극락으로 승천시킨다'],['해석','「놓아야 오른다」는 세계관 원칙에 가장 맞는다']],
 body:[P('이무기를 붙잡지 않고 놓아 극락으로 올려 보내는 길. 「놓아야 오른다」는 세계관의 원칙에 가장 맞는 선택이다.'),P('그 안의 친우를 놓아주는 일이기도 하다. 친우의 이름을 입에 올리지 못하던 [[현령|c-hyeonryeong]]이 마지막으로 마주하는 질문이다.')],rel:['b-imugi','r-mutant','e-slay','e-deify']}
];

const BY=Object.fromEntries(E.map(e=>[e.id,e]));
const LABEL={ 'p-story':'스토리' };

/* story */
const STORY=[
 {k:'PROLOGUE · 제3자 시점',t:'프롤로그',p:'[[돌연변이|r-mutant]]가 이무기의 영혼을 불러오려 금단의 주술을 행한다. [[결계|w-barrier]]에 금이 간다. 이 장면은 훗날 이무기가 성장하는 양분이 된 돌연변이의 최후이기도 하다.',pro:true,im:['sindang'],imPos:'50% 30%'},
 {k:'CHAPTER 1',t:'기상',p:'[[현령|c-hyeonryeong]]이 꿈에서 깬다. 주인공은 여우 종족이며, 돌연변이와 피가 이어진 인물이다.'},
 {k:'CHAPTER 2',t:'신당, 낙성원',p:'거점 [[신당|l-sindang]]에서 여우와 호랑이의 역할이 드러난다. 이어 [[낙성원|l-nakseongwon]]에서 첫 보스 [[수집자|b-collector]]를 만난다.',im:['nakseongwon']},
 {k:'CHAPTER 3',t:'흑수 나루, 허울 공방, 철산',p:'[[지옥 영혼|s-jiok]]과 싸우며 [[인형술사|b-maker]]를 쓰러뜨린다. 거미가 영혼을 인형에 붙잡고 있다는 사실이 드러난다.',im:['heuksu','heoul','cheolsan'],multi:true},
 {k:'CHAPTER 4',t:'사궁',p:'[[조종자|b-controller]]와 싸운다. 극락과 저승의 기운이 섞이고, 극락 영혼 앞에서 [[산군|r-tiger]]의 망설임이 처음 나타난다.',im:['sagung']},
 {k:'CHAPTER 5',t:'구품연지, 승천문',p:'[[구품연지|l-gupum]]를 지나 최종 보스 [[이무기 영혼체|b-imugi]]와 마주한다. 이곳에서 엔딩 루트가 갈린다.',im:['gupum2']}
];


/* =====================================================
   당주 컷 / 자료실 DATA
===================================================== */
const CL={
 'c-hyeonryeong':{k:'hr',hj:'玄',
  L:{main:'height:92%;left:3%;bottom:3%',side:'height:66%;left:38%;bottom:9%',back:'height:62%;left:58%;bottom:5%',wow:'height:40%;left:78%;bottom:7%'},
  P:{main:'height:74%;left:2%;bottom:4%',side:'height:36%;right:2%;top:3%',back:'height:33%;right:5%;top:41%',wow:'height:24%;right:2%;bottom:4%'}},
 'c-sanun':{k:'sn',hj:'山',
  L:{main:'height:92%;left:3%;bottom:3%',side:'height:68%;left:36%;bottom:7%',back:'height:64%;left:59%;bottom:4%',wow:'height:42%;left:80%;bottom:6%'},
  P:{main:'height:74%;left:2%;bottom:4%',side:'height:36%;right:2%;top:3%',back:'height:33%;right:5%;top:41%',wow:'height:26%;right:2%;bottom:4%'}},
 'c-spider-head':{k:'yr',hj:'絲',
  L:{main:'height:90%;left:1%;bottom:3%',front:'height:56%;left:46%;bottom:7%',back:'height:52%;left:72%;bottom:4%',wow:'height:30%;right:1%;top:6%'},
  P:{main:'height:58%;left:1%;bottom:4%',front:'height:30%;right:3%;top:3%',back:'height:30%;right:8%;top:36%',wow:'height:26%;right:2%;bottom:4%'}}
};
const CLK={hr:['main','side','back','wow'],sn:['main','side','back','wow'],yr:['main','front','back','wow']};
function cluster(id,mode){
  const c=CL[id]; if(!c)return '';
  const lay=c[mode];
  return `<div class="cl cl-${mode}" data-hj="${c.hj}">${CLK[c.k].map(n=>`<img src="img/cut/${c.k}_${n}.jpg" alt="" loading="lazy" style="${lay[n]}">`).join('')}</div>`;
}

const GLOSS_BASE=[
 ['저승','','극락과 지옥을 아우르는 말. 성질은 서로 다르지만 같은 뿌리를 가진, 이승 위아래의 두 세계.','w-layers','세계'],
 ['이승','此世','세 종족이 사는 땅. 죽은 영혼이 위나 아래로 흘러가는 길목. 영혼의 색은 호박색.','w-layers','세계'],
 ['극락','極樂','미련을 놓은 영혼이 오르는 곳. 연꽃, 향, 햇빛. 영혼의 색은 청백색.','w-layers','세계'],
 ['지옥','地獄','미련과 원한에 붙잡힌 영혼이 가는 곳. 쓰레기장 같은 역할. 영혼의 색은 흑록색.','w-layers','세계'],
 ['결계','結界','이승의 위아래를 감싸며 문(門)을 지키는 하나의 결계. 평소에는 저승의 영혼이 이승에 닿지 못하게 막는다.','w-barrier','세계'],
 ['결계 복구','','저승의 영혼을 처치·포박·정화하고 부적을 신목에 붙여 결계를 조금씩 되살리는 의식.','w-repair','세계'],
 ['침식','','결계가 무너질수록 저승의 기운(식물의 줄기와 뿌리, 별똥별)이 이승을 침범하는 정도. 초반 낙성원, 중반 사궁 부근, 후반 구품연지로 깊어진다.','w-end','세계'],
 ['종말','','극락과 지옥이 이승 위에서 섞이기 시작하는 상태. 극락의 향과 빛에 취하면 정신을 잃고, 지옥의 줄기에 붙잡히면 생명력을 잃는다.','w-end','세계'],
 ['금단의 주술','','돌연변이가 이무기의 영혼을 불러내려 행한 주술. 결계에 큰 결함을 낸 모든 일의 시작.','w-cause','세계'],
 ['놓아야 오른다','','이 세계의 가장 오래된 이치. 미련을 놓은 영혼만이 극락으로 오른다.','w-layers','세계'],
 ['영혼의 색','','극락은 청백색, 이승은 호박색, 지옥은 흑록색으로 구분된다.','w-layers','세계'],
 ['신목','神木','신당 한가운데의 나무. 결계의 상태를 보여 주는 지표이자 정화된 영혼을 달아 결계를 고치는 장치.','w-tree','세계'],
 ['오방천','','신목에 매다는 천. 영혼을 가둔 비단 주머니를 이 천에 매단다.','w-repair','세계'],
 ['달빛 정화','','비단 주머니에 가둔 영혼을 달빛으로 정화하는 일. 신당의 백령이 맡는다.','c-baek','세계'],
 ['승천','','영혼이 극락으로 오르는 일. 이무기를 놓아 승천시키는 길이 곧 한 갈래의 엔딩이다.','e-ascend','세계'],
 ['이무기','','소원을 들어준다는 소문의 존재. 돌연변이의 주술로 불려 나와 최종 보스 이무기 영혼체가 된다.','b-imugi','세계'],
 ['매구','','여우 종족의 호칭. 주술사로서 신당을 짓고 결계를 지킨다.','r-fox','종족 · 직분'],
 ['산군','山君','호랑이 종족의 호칭. 퇴마사로서 다른 존재를 해치는 영혼만 벤다.','r-tiger','종족 · 직분'],
 ['유라','','거미 종족의 호칭. 인형술사로서 영혼을 인형에 붙잡아 이승에 떠돌게 한다.','r-spider','종족 · 직분'],
 ['당주','當主','세 종족 가문의 우두머리. 현령(매구), 산운(산군), 거미의 당주(유라).','characters','종족 · 직분'],
 ['주술사','','여우 종족의 역할. 법구로 주술을 다루며 결계를 돌본다.','r-fox','종족 · 직분'],
 ['퇴마사','','호랑이 종족의 역할. 해치는 영혼은 거침없이 베지만 극락 영혼 앞에서는 망설인다.','r-tiger','종족 · 직분'],
 ['꼬리','','여우 종족의 연륜과 영력의 성취를 나타내는 표지. 영력을 쌓을수록 하나씩 늘며 고정된 최대치가 없다.','r-fox','종족 · 직분'],
 ['법구','','주술과 퇴마에 쓰는 도구. 현령의 부채·비단 주머니, 산운의 월도·두루마리 등.','c-hyeonryeong','법구'],
 ['부채','','현령이 주술을 다루는 법구.','c-hyeonryeong','법구'],
 ['비단 주머니','','영혼을 가두는 데 쓰는 현령의 법구. 결계 복구의 첫 도구.','c-hyeonryeong','법구'],
 ['월도','','산운이 악령을 직접 베고 제압하는 산군의 주무구.','c-sanun','법구'],
 ['두루마리','','퇴마 의식과 영혼 제압에 쓰는 산운의 주술 도구.','c-sanun','법구']
];
function buildGloss(){
  const auto=E.filter(e=>e.cat.some(c=>['regions','spirits','characters','endings'].includes(c))).map(e=>({
    t:e.name,h:e.hanja||'',d:e.sub,id:e.id,
    tag:e.cat.includes('regions')?'지명':e.cat.includes('endings')?'엔딩':e.cat.includes('characters')?'인물':'존재'}));
  const base=GLOSS_BASE.map(([t,h,d,id,tag])=>({t,h,d,id,tag}));
  const seen=new Set(base.map(x=>x.t));
  return base.concat(auto.filter(x=>!seen.has(x.t))).sort((a,b)=>a.t.localeCompare(b.t,'ko'));
}
const CHO=['ㄱ','ㄱ','ㄴ','ㄷ','ㄷ','ㄹ','ㅁ','ㅂ','ㅂ','ㅅ','ㅅ','ㅇ','ㅈ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
const initial=s=>{const c=s.charCodeAt(0);return (c>=0xAC00&&c<=0xD7A3)?CHO[Math.floor((c-0xAC00)/588)]:'기타'};
const ART=[
 {s:'sindang',c:'신당',g:'지역',id:'l-sindang'},{s:'nakseongwon',c:'낙성원',g:'지역',id:'l-nakseongwon'},
 {s:'heuksu',c:'흑수 나루',g:'지역',id:'l-heuksu'},{s:'heoul',c:'허울 공방',g:'지역',id:'l-heoul'},
 {s:'cheolsan',c:'철산',g:'지역',id:'l-cheolsan'},{s:'sagung',c:'사궁',g:'지역',id:'l-sagung'},
 {s:'gupum1',c:'구품연지 · 一',g:'지역',id:'l-gupum'},{s:'gupum2',c:'구품연지 · 二',g:'지역',id:'l-gupum'},
 {s:'hyeonryeong',c:'현령 — 캐릭터 시트',g:'당주',id:'c-hyeonryeong'},{s:'sanun',c:'산운 — 캐릭터 시트',g:'당주',id:'c-sanun'},
 {s:'yura',c:'거미의 당주 — 캐릭터 시트',g:'당주',id:'c-spider-head'},
 {s:'npc_cheong',c:'청령',g:'신당의 여우',id:'c-cheong'},{s:'npc_jeok',c:'적령',g:'신당의 여우',id:'c-jeok'},
 {s:'npc_hwang',c:'황령',g:'신당의 여우',id:'c-hwang'},{s:'npc_baek',c:'백령',g:'신당의 여우',id:'c-baek'},
 {s:'maegu_items',c:'매구의 법구 — 부채 · 비단 주머니',g:'법구',id:'c-hyeonryeong'},{s:'sanun_items',c:'산운의 법구 — 월도 · 두루마리',g:'법구',id:'c-sanun'}
];
const REF_CATS=[['氛','분위기','색감 · 톤 · 연출'],['建','건축 · 공간','당집 · 궁전 · 공방 · 연못'],['衣','의상 · 복식','한복 · 갓 · 가면 · 법구'],['草','자연 · 식물','연꽃 · 신목 · 썩은 줄기'],['紋','문양 · 상징','단청 · 부적 · 매듭'],['他','기타','']];
const REFS=[]; // 예: {cat:'건축 · 공간', src:'img/ref/xxx.jpg', title:'제목', from:'출처'}

/* =====================================================
   UTIL
===================================================== */
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
function rich(t){
  // allow limited html in meta (span.wait); data is authored here
  return t.replace(/\[\[([^\]|]+)\|([\w-]+)\]\]/g,(m,txt,id)=>{
    const target=(id==='p-story')?'story':id;
    return `<a class="ref" href="#${target}">${txt}</a>`;
  }).replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>');
}
const img=(n)=>`img/${n}.jpg`;
function layerChip(k){const l=LAY[k];return l?`<span class="chip"><i style="background:${l.c}"></i>${l.n}</span>`:''}
function sealed(ch,label){
  return `<div class="sealed"><svg class="enso" viewBox="0 0 200 150" aria-hidden="true"><path d="M100 18 C52 16 22 50 28 88 C34 124 76 138 112 130 C150 122 176 92 170 56 C166 36 148 22 126 20" fill="none" stroke="#8d8672" stroke-width="7" stroke-linecap="round" opacity=".55"/><path d="M100 18 C52 16 22 50 28 88 C34 124 76 138 112 130" fill="none" stroke="#b9b19b" stroke-width="2" stroke-linecap="round" opacity=".5"/></svg><div class="stamp"><b>${ch}</b><span>${esc(label||'이미지 대기')}</span></div></div>`;
}
function thumb(e){
  if(CL[e.id])return `<div class="im clim">${cluster(e.id,'L')}</div>`;
  if(e.img){return `<div class="im${e.ptr?' ptr':''}"><img src="${img(e.img)}" alt="${esc(e.name)}" style="${e.imgPos?`object-position:${e.imgPos}`:''}"></div>`}
  return `<div class="im sl"><b>${e.seal||'封'}</b></div>`;
}

/* =====================================================
   VIEWS
===================================================== */
function nav(active){
  $('#nav').innerHTML=[['home','홈','']].concat(CATS.map(c=>[c.id,c.n,c.h])).map(([id,n,h])=>`<a href="#${id}" class="${active===id?'on':''}">${n}${h?`<small>${h}</small>`:''}</a>`).join('');
}

function home(){
  const regs=E.filter(e=>e.cat.includes('regions'));
  const byLayer=k=>regs.filter(r=>r.layer===k);
  const chips=k=>byLayer(k).map(r=>`<a href="#${r.id}">${r.name}${r.hanja?` ${r.hanja}`:''}</a>`).join('');
  const route=regs.filter(r=>r.order).sort((a,b)=>a.order-b.order);
  const mugan=BY['l-mugan'];
  const ero=[BY['l-nakseongwon'],BY['l-sagung'],BY['l-gupum']];
  const eroTxt=['꽃비와 저승의 기운이 아직 따로 보인다.','극락의 꽃과 썩은 줄기가 같은 자리에 핀다.','연꽃밭 전체를 썩은 줄기가 뒤덮는다. 가장 아름다운 곳이 가장 위험한 곳이 된다.'];
  const eroLbl=['초반','중반','후반'];
  const feats=['c-hyeonryeong','c-sanun','c-spider-head'].map(id=>BY[id]);
  return `
  <section class="hero">
    <svg class="cloud" style="right:-60px;bottom:-30px;width:520px" viewBox="0 0 200 100" aria-hidden="true"><path d="M10 80 C10 55 40 50 50 62 C55 40 90 38 98 58 C108 44 140 46 144 66 C168 58 190 70 186 86 Z" fill="#1c1b18"/></svg>
    <div class="hero-in">
      <div class="vt" aria-hidden="true">玄輪</div>
      <div class="txt">
        <div class="k">設定 記錄所 · SETTING ARCHIVE</div>
        <h1>극락과 지옥 사이,<br>결계를 깁는 이야기</h1>
        <p>이승의 위아래를 감싼 하나의 결계에 금이 갔다. 위에서는 극락의 영혼이 꽃비로 떨어지고, 아래에서는 지옥의 영혼이 썩은 줄기로 솟아오른다. 여우 · 호랑이 · 거미 세 가문이 사는 이승에서, 현령은 영혼을 거두어 결계를 복구한다.</p>
        <div class="quote">놓아야 오른다.</div>
        <div class="btns"><a class="btn" href="#world">기록 열람</a><a class="btn ghost" href="#regions">지역 지도</a></div>
      </div>
      <div class="arch"><img src="${img('sindang')}" alt="신당"><div class="gate">神堂 · 結界의 心臟</div></div>
    </div>
  </section>

  <div class="wrap">
  <section class="sec">
    <div class="sec-h"><span class="no">壹</span><h2>세 개의 층</h2><span class="en">Three Layers</span></div>
    <div class="layers">
      <div class="band gokrak"><div class="bg" style="background-image:url(${img('gupum2')})"></div><div class="ov"></div>
        <div class="lab"><span class="big">극락</span><span class="hj">極樂</span></div>
        <div class="body"><div class="bmeta"><span class="soul"><i style="background:#bcd6dd"></i>영혼 · 청백색</span><span class="seal">저승</span></div>
          <p>미련을 놓은 영혼이 오르는 곳. 연꽃, 향, 햇빛.</p><div class="rchips">${chips('gokrak')}</div></div></div>
      <div class="barrier"><a href="#w-barrier">結　界</a></div>
      <div class="band iseung"><div class="bg" style="background-image:url(${img('sindang')});background-position:50% 35%"></div><div class="ov"></div>
        <div class="lab"><span class="big">이승</span><span class="hj">此世</span></div>
        <div class="body"><div class="bmeta"><span class="soul"><i style="background:#c88a2e"></i>영혼 · 호박색</span></div>
          <p>세 종족이 사는 땅. 죽은 영혼이 위나 아래로 흘러가는 길목.</p><div class="rchips">${chips('iseung')}</div></div></div>
      <div class="barrier"><a href="#w-barrier">結　界</a></div>
      <div class="band jiok"><div class="bg" style="background-image:url(${img('cheolsan')})"></div><div class="ov"></div>
        <div class="lab"><span class="big">지옥</span><span class="hj">地獄</span></div>
        <div class="body"><div class="bmeta"><span class="soul"><i style="background:#2f5a47"></i>영혼 · 흑록색</span><span class="seal">저승</span></div>
          <p>미련과 원한에 붙잡힌 영혼이 가는 곳. 쓰레기장 같은 역할.</p><div class="rchips">${chips('jiok')}</div></div></div>
    </div>
    <p style="margin-top:14px;font-size:13px;color:var(--ink3)">극락과 지옥은 반대편이 아니라 같은 저승의 두 면이다. <a class="ref" href="#w-layers">자세히 보기</a></p>
  </section>

  <section class="sec">
    <div class="sec-h"><span class="no">貳</span><h2>진행 경로</h2><span class="en">Route</span></div>
    <div class="route">
      ${route.map(r=>`<a class="node ${r.layer}" href="#${r.id}"><div class="dot">${r.order}</div><b>${r.name}</b><small>${r.hanja||''}</small></a>`).join('')}
      <a class="node hidden jiok" href="#${mugan.id}"><div class="dot">隱</div><b>${mugan.name}</b><small>${mugan.hanja} · 히든</small></a>
    </div>
  </section>

  <section class="sec">
    <div class="sec-h"><span class="no">參</span><h2>결계의 침식</h2><span class="en">Erosion</span></div>
    <div class="erosion">
      ${ero.map((r,i)=>`<a class="ero-card" href="#${r.id}"><div class="im"><img src="${img(r.img)}" alt="${r.name}"></div><div class="tx"><div class="st">${eroLbl[i]}</div><h3>${r.name} <small style="font-size:13px;color:var(--ink3)">${r.hanja}</small></h3><p>${eroTxt[i]}</p><div class="gauge ${i===2?'g3':''}">${[0,1,2].map(j=>`<span class="${j<=i?'on':''}"></span>`).join('')}</div></div></a>`).join('')}
    </div>
  </section>

  <section class="sec">
    <div class="sec-h"><span class="no">肆</span><h2>당주들</h2><span class="en">Heads of Houses</span></div>
    <div class="feat">
      ${feats.map(e=>`<a class="pcard" href="#${e.id}"><div class="im">${cluster(e.id,'P')}${cluster(e.id,'L')}</div><div class="tx"><div class="c">${e.code}</div><h3>${e.name}${e.hanja?`<small>${e.hanja}</small>`:''}</h3><p>${e.sub}</p></div></a>`).join('')}
    </div>
  </section>

  <section class="sec">
    <div class="sec-h"><span class="no">伍</span><h2>기록 분류</h2><span class="en">Index</span></div>
    <div class="cat-grid">
      ${CATS.map(c=>`<a class="cat" href="#${c.id}"><span class="hj">${c.h}</span><div class="n">${c.e}</div><h3>${c.n}</h3><p>${c.d}</p><span class="cnt">${count(c.id)}</span></a>`).join('')}
    </div>
  </section>
  </div>`;
}
function count(id){
  if(id==='story')return `${STORY.length} 장`;
  if(id==='archive')return '3 부';
  return `${E.filter(e=>e.cat.includes(id)).length} 건`;
}

function pageHead(c,extra=''){
  return `<div class="page-h"><div class="in"><div class="bighj" aria-hidden="true">${c.h}</div><div class="crumb"><a href="#home">홈</a> › ${c.n}</div><h1>${c.n}<small>${c.e}</small></h1><p>${c.d}</p>${extra}</div></div>`;
}
function card(e){
  return `<a class="lcard" href="#${e.id}">
    ${e.order?`<span class="ord">${e.order}</span>`:''}${e.layer&&e.cat.includes('regions')?`<span class="lay">${layerChip(e.layer)}</span>`:''}
    ${thumb(e)}<div class="tx"><div class="code">${e.code}</div><h3>${e.name}${e.hanja?`<small>${e.hanja}</small>`:''}${e.alias?`<small>${e.alias}</small>`:''}</h3><p>${e.sub}</p></div></a>`;
}
function catPage(id){
  const c=CATS.find(x=>x.id===id);
  const list=E.filter(e=>e.cat.includes(id));
  let extra='';
  if(id==='regions'){
    list.sort((a,b)=>(a.order??99)-(b.order??99));
  }
  let body;
  if(id==='characters'){
    const heads=list.filter(e=>['c-hyeonryeong','c-sanun','c-spider-head'].includes(e.id));
    const npc=list.filter(e=>e.id.startsWith('c-')&&e.small);
    const mut=list.filter(e=>e.id==='r-mutant');
    body=`<div class="group-t">三家 當主</div><div class="list">${heads.map(card).join('')}</div>
          <div class="group-t">神堂의 여우들</div><div class="list" style="grid-template-columns:repeat(4,1fr)">${npc.map(npcCard).join('')}</div>
          <div class="group-t">그 외</div><div class="list">${mut.map(card).join('')}</div>`;
  } else if(id==='spirits'){
    const gr=[['저승의 영혼',list.filter(e=>e.id.startsWith('s-'))],['길을 막는 자들',list.filter(e=>e.id.startsWith('b-'))]];
    body=gr.map(([t,l])=>`<div class="group-t">${t}</div><div class="list">${l.map(card).join('')}</div>`).join('');
  } else if(id==='regions'){
    body=`<div class="group-t">極樂</div><div class="list">${list.filter(e=>e.layer==='gokrak').map(card).join('')}</div>
          <div class="group-t">此世</div><div class="list">${list.filter(e=>e.layer==='iseung').map(card).join('')}</div>
          <div class="group-t">地獄</div><div class="list">${list.filter(e=>e.layer==='jiok').map(card).join('')}</div>`;
    extra=`<p style="margin-top:12px;font-size:13px;color:var(--ink3);letter-spacing:.06em">진행 순서 · 신당 → 낙성원 → 흑수 나루 → 허울 공방 → 철산 → 사궁 → 구품연지 → 승천문</p>`;
  } else {
    body=`<div class="list">${list.map(card).join('')}</div>`;
  }
  if(id==='endings'){
    extra=`<div class="intro-box" style="margin-top:22px"><b>갈림길.</b> 승천문에서 이무기 영혼체를 어떻게 하느냐에 따라 엔딩이 세 갈래로 갈린다. 이무기 안에는 현령의 친우의 영혼이 깃들어 있으므로, 어느 선택이든 친우를 향한 현령의 선택과 이어진다.</div>`;
  }
  return pageHead(c,'')+`<div class="wrap">${(id==='regions'||id==='endings')?extra:''}${id==='world'?worldTop():''}${body}</div>`;
}
function npcCard(e){
  return `<a class="lcard" href="#${e.id}"><div class="im" style="aspect-ratio:3/4;background:var(--paper2)"><img src="${img(e.img)}" alt="${e.name}" style="object-fit:contain"></div><div class="tx"><div class="code">${e.code}</div><h3>${e.name}<small>${e.hanja}</small></h3><p>${e.sub}</p></div></a>`;
}
function worldTop(){
  return `<div class="intro-box"><b>한 줄 요약.</b> 극락과 지옥은 같은 저승의 두 면이며, 이승은 그 사이의 길목이다. 이승의 위아래를 감싼 결계가 금이 가면서 두 세계가 이승 위에서 섞이기 시작했다.</div>`;
}

function block(b){
  switch(b.t){
    case 'p':return `<p>${rich(b.v)}</p>`;
    case 'h':return `<h2>${rich(b.v)}</h2>`;
    case 'ul':return `<ul>${b.v.map(x=>`<li>${rich(x)}</li>`).join('')}</ul>`;
    case 'q':return `<div class="quote">${rich(b.v)}</div>`;
    case 'steps':return `<div class="steps">${b.v.map(x=>`<div>${rich(x)}</div>`).join('')}</div>`;
    case 'tb':return `<table class="tbl"><thead><tr>${b.head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${b.rows.map(r=>`<tr>${r.map(c=>`<td>${rich(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
    case 'im':return `<figure class="fig-wide"><div class="frame"><img src="${img(b.src)}" alt="${esc(b.cap)}"></div><small>${b.cap}</small></figure>`;
  }
  return '';
}
function entryPage(e){
  const cat=CATS.find(c=>c.id===e.cat[0]);
  const siblings=E.filter(x=>x.cat.includes(cat.id));
  if(cat.id==='regions') siblings.sort((a,b)=>(a.order??99)-(b.order??99));
  const i=siblings.indexOf(e);
  const prev=siblings[i-1],next=siblings[i+1];
  const waiting=e.sealed||(!e.img&&e.seal);
  const hasFig=true;
  const fig = CL[e.id]
    ? `<figure class="frame" style="background:var(--paper3)"><div class="clbox">${cluster(e.id,'L')}</div><figcaption>${e.name}${e.hanja?` ${e.hanja}`:''}</figcaption></figure>`
    : e.img
    ? (e.small
       ? `<figure class="frame" style="max-width:280px;background:var(--paper2)"><img src="${img(e.img)}" alt="${esc(e.name)}" style="object-fit:contain;height:auto"><figcaption>${e.name}</figcaption></figure>`
       : `<figure class="frame"><img src="${img(e.img)}" alt="${esc(e.name)}" style="height:auto;max-height:600px;object-fit:contain;background:var(--heuk)"><figcaption>${e.name}${e.hanja?` ${e.hanja}`:''}</figcaption></figure>`)
    : `<figure class="frame">${sealed(e.seal||'封',e.sealLabel)}<figcaption>${e.name} — 記錄 待機</figcaption></figure>`;
  const second = e.img2?`<figure class="frame" style="margin-top:22px"><img src="${img(e.img2)}" alt="${esc(e.name)} 2" style="height:auto"><figcaption>${e.name} — 二</figcaption></figure>`:'';
  const metaRows=(e.meta||[]).map(([k,v])=>`<tr><th>${k}</th><td>${rich(v)}</td></tr>`).join('');
  let eroHtml='';
  if(e.ero){
    const lb=['','초반','중반','후반'][e.ero];
    eroHtml=`<div class="ero-bar"><span class="lbl">침식 · ${lb}</span><div class="gauge ${e.ero===3?'g3':''}">${[1,2,3].map(j=>`<span class="${j<=e.ero?'on':''}"></span>`).join('')}</div></div>`;
  }
  const rel=(e.rel||[]).map(id=>BY[id]).filter(Boolean);
  return `
  <div class="doc-bar"><div class="in"><span>DOC <b>${e.code}</b></span><span>분류 <b>${cat.n}</b></span><span>열람 등급 <b>공개</b></span><span class="${waiting?'wait':'ok'}">${waiting?'● 일부 기록 대기':'● 봉인 해제'}</span></div></div>
  <article class="entry">
    <div class="crumb"><a href="#home">홈</a> › <a href="#${cat.id}">${cat.n}</a> › ${e.name}</div>
    <header class="e-title">
      ${e.hanja?`<div class="hj">${e.hanja}</div>`:''}
      <h1>${e.name}${e.alias?` <span style="font-size:.45em;color:var(--ink3);letter-spacing:.2em">${e.alias}</span>`:''}</h1>
      <p class="sub">${e.sub}</p>
    </header>
    <div class="e-grid">
      <div>${fig}${second}</div>
      <aside class="e-side">
        <div>${layerChip(e.layer)} ${e.cat.includes('regions')?'':''}</div>
        <table class="meta">${metaRows}</table>
        ${eroHtml}
      </aside>
    </div>
    <div class="e-body">${(e.body||[]).map(block).join('')}</div>
    ${rel.length?`<div class="rel"><h4>RELATED · 관련 기록</h4><div class="tags">${rel.map(r=>`<a href="#${r.id}">${r.name}</a>`).join('')}</div></div>`:''}
    <div class="pn">${prev?`<a href="#${prev.id}"><small>◀ PREV</small>${prev.name}</a>`:'<span class="ph"></span>'}${next?`<a class="nx" href="#${next.id}"><small>NEXT ▶</small>${next.name}</a>`:'<span class="ph"></span>'}</div>
  </article>`;
}

function storyPage(){
  const c=CATS.find(x=>x.id==='story');
  return pageHead(c)+`<div class="wrap"><div class="tl">`+STORY.map((s,i)=>{
    const im=s.im?(s.multi?`<div class="im multi">${s.im.map(n=>`<img src="${img(n)}" alt="">`).join('')}</div>`:`<div class="im"><img src="${img(s.im[0])}" alt="" ${s.imPos?`style="object-position:${s.imPos}"`:''}></div>`):'';
    return `<div class="ch ${s.pro?'pro':''}"><div class="no">${s.pro?'序':i}</div><div class="card ${im?'':'noimg'}"><div class="t"><div class="k">${s.k}</div><h3>${s.t}</h3><p>${rich(s.p)}</p></div>${im}</div></div>`;
  }).join('')+`</div>
  <div class="intro-box"><b>엔딩 분기.</b> 승천문의 이무기 영혼체를 어떻게 하느냐에 따라 세 갈래로 갈린다 — <a class="ref" href="#e-slay">처단</a> · <a class="ref" href="#e-deify">신으로 모심</a> · <a class="ref" href="#e-ascend">승천</a>.</div></div>`;
}


/* ---------- 자료실 ---------- */
function archivePage(h){
  const c=CATS.find(x=>x.id==='archive');
  const sub=h==='archive-art'?'art':h==='archive-ref'?'ref':'gloss';
  const tabs=`<div class="tabs"><a href="#archive" class="${sub==='gloss'?'on':''}">용어집<small>GLOSSARY</small></a><a href="#archive-art" class="${sub==='art'?'on':''}">콘셉트 아트<small>CONCEPT ART</small></a><a href="#archive-ref" class="${sub==='ref'?'on':''}">레퍼런스<small>REFERENCE</small></a></div>`;
  let body='';
  if(sub==='gloss'){
    const G=buildGloss(),groups={};
    G.forEach(x=>{(groups[initial(x.t)]=groups[initial(x.t)]||[]).push(x)});
    const keys=Object.keys(groups).sort((a,b)=>a==='기타'?1:b==='기타'?-1:a.localeCompare(b,'ko'));
    const link=x=>x.id==='characters'?'#characters':'#'+x.id;
    body=`<div class="gl-tools"><input id="glq" type="search" placeholder="용어 검색" autocomplete="off" aria-label="용어 검색"><span class="n" id="gln">${G.length} 항목</span></div>
    <div class="gl-idx">${keys.map(k=>`<a href="#" data-k="${k}">${k}</a>`).join('')}</div>
    <div id="glist">${keys.map(k=>`<section class="gl-g" data-k="${k}"><h3>${k}</h3><dl>${groups[k].map(x=>`<div class="gl-i" data-s="${esc((x.t+' '+x.h+' '+x.d).toLowerCase())}"><dt>${x.t}${x.h?`<small>${x.h}</small>`:''}</dt><dd><span class="tag">${x.tag}</span>${x.d} <a class="ref" href="${link(x)}">기록 ▸</a></dd></div>`).join('')}</dl></section>`).join('')}</div>`;
  } else if(sub==='art'){
    const gs=['전체'].concat([...new Set(ART.map(a=>a.g))]);
    body=`<div class="gal-f">${gs.map((g,i)=>`<button data-g="${g}" class="${i?'':'on'}">${g}</button>`).join('')}</div>
    <div class="gal">${ART.map((a,i)=>`<button class="gi" data-i="${i}" data-g="${a.g}" aria-label="${esc(a.c)} 확대"><img src="${img(a.s)}" alt="${esc(a.c)}" loading="lazy"><div class="cap"><span>${a.c}</span><i>${a.g}</i></div></button>`).join('')}</div>
    <p style="margin-top:6px;font-size:13px;color:var(--ink3)">이미지를 누르면 확대됩니다. ← → 로 넘기고 ESC로 닫습니다.</p>`;
  } else {
    body=`<div class="intro-box" style="margin-top:22px"><b>레퍼런스 보관함.</b> 아직 비어 있습니다. 게임 제작에 참고한 자료를 모아 둘 칸만 먼저 마련해 두었습니다.</div>`+
      REF_CATS.map(([hj,n,d])=>{
        const items=REFS.filter(r=>r.cat===n||r.cat===(n+(d?'':'')));
        const cells=items.length?items.map(r=>`<a class="refc" href="${r.src}" target="_blank" rel="noopener"><img src="${r.src}" alt="${esc(r.title||'')}"><div>${r.title||''}${r.from?`<br><small style="color:var(--ink3)">${r.from}</small>`:''}</div></a>`).join(''):[1,2,3,4].map(()=>`<div class="slot"><b>空</b>자료 대기</div>`).join('');
        return `<section class="ref-c"><h3><span class="hj">${hj}</span>${n}<small>${d}</small></h3><div class="ref-g">${cells}</div></section>`;
      }).join('');
  }
  return pageHead(c,'')+`<div class="wrap">${tabs}${body}</div>`;
}
function afterRender(h){
  if(h==='archive'||(h.startsWith('archive')&&!['archive-art','archive-ref'].includes(h))){
    const q=$('#glq');if(!q)return;
    const apply=()=>{
      const v=q.value.trim().toLowerCase();let n=0;
      document.querySelectorAll('#glist .gl-i').forEach(el=>{const ok=!v||el.dataset.s.includes(v);el.style.display=ok?'':'none';if(ok)n++});
      document.querySelectorAll('#glist .gl-g').forEach(g=>{g.style.display=[...g.querySelectorAll('.gl-i')].some(i=>i.style.display!=='none')?'':'none'});
      $('#gln').textContent=n+' 항목';
    };
    q.addEventListener('input',apply);
    document.querySelectorAll('.gl-idx a').forEach(a=>a.addEventListener('click',ev=>{ev.preventDefault();const t=document.querySelector(`.gl-g[data-k="${a.dataset.k}"]`);if(t)window.scrollTo({top:t.getBoundingClientRect().top+scrollY-90,behavior:'smooth'})}));
  }
  if(h==='archive-art'){
    document.querySelectorAll('.gal-f button').forEach(b=>b.addEventListener('click',()=>{
      document.querySelectorAll('.gal-f button').forEach(x=>x.classList.toggle('on',x===b));
      const g=b.dataset.g;document.querySelectorAll('.gal .gi').forEach(el=>{el.hidden=!(g==='전체'||el.dataset.g===g)});
    }));
    document.querySelectorAll('.gal .gi').forEach(el=>el.addEventListener('click',()=>openLB(+el.dataset.i)));
  }
}
/* lightbox */
let lbI=0,lbList=[];
function lbVisible(){return ART.map((a,i)=>i).filter(i=>{const el=document.querySelector(`.gal .gi[data-i="${i}"]`);return !el||!el.hidden})}
function openLB(i){lbList=lbVisible();lbI=lbList.indexOf(i);if(lbI<0){lbList=ART.map((a,k)=>k);lbI=i}showLB();$('#lb').classList.add('on');document.body.style.overflow='hidden'}
function showLB(){
  const a=ART[lbList[lbI]];
  $('#lbImg').src=img(a.s);$('#lbImg').alt=a.c;
  $('#lbCap').innerHTML=`${a.c}<a class="ref" href="#${a.id}" id="lbGo">기록 ▸</a><small>${a.g} · ${lbI+1} / ${lbList.length}</small>`;
  $('#lbGo').addEventListener('click',closeLB);
}
function closeLB(){$('#lb').classList.remove('on');document.body.style.overflow=''}
function stepLB(d){lbI=(lbI+d+lbList.length)%lbList.length;showLB()}
$('#lbX').addEventListener('click',closeLB);$('#lbP').addEventListener('click',()=>stepLB(-1));$('#lbN').addEventListener('click',()=>stepLB(1));
$('#lb').addEventListener('click',ev=>{if(ev.target.id==='lb')closeLB()});
document.addEventListener('keydown',ev=>{if(!$('#lb').classList.contains('on'))return;if(ev.key==='Escape')closeLB();else if(ev.key==='ArrowLeft')stepLB(-1);else if(ev.key==='ArrowRight')stepLB(1)});

/* =====================================================
   ROUTER
===================================================== */
function route(){
  const h=(location.hash||'#home').slice(1)||'home';
  const app=$('#app');
  let html,active=h;
  if(h==='home'){html=home()}
  else if(h==='story'){html=storyPage()}
  else if(h.startsWith('archive')){html=archivePage(h);active='archive'}
  else if(CATS.some(c=>c.id===h)){html=catPage(h)}
  else if(BY[h]){html=entryPage(BY[h]);active=BY[h].cat[0]}
  else{html=home();active='home'}
  app.innerHTML=html;
  nav(active);
  window.scrollTo({top:0,behavior:'instant'});
  document.title=(BY[h]?BY[h].name+' · ':'')+'玄輪 · 현륜 설정 아카이브';
  afterRender(h);
}
window.addEventListener('hashchange',route);

/* search */
const idx=E.map(e=>({e,t:[e.name,e.hanja,e.alias,e.sub,e.code,(e.body||[]).map(b=>typeof b.v==='string'?b.v:'').join(' ')].join(' ').replace(/\[\[([^\]|]+)\|[\w-]+\]\]/g,'$1').toLowerCase()}));
buildGloss().forEach(g=>idx.push({e:{id:'archive',code:'용어집',name:g.t,hanja:g.h},t:(g.t+' '+g.h+' '+g.d).toLowerCase()}));
const q=$('#q'),res=$('#res');
q.addEventListener('input',()=>{
  const v=q.value.trim().toLowerCase();
  if(!v){res.style.display='none';return}
  const hits=idx.filter(x=>x.t.includes(v)).slice(0,10);
  res.innerHTML=hits.length?hits.map(({e})=>`<a href="#${e.id}"><i>${e.code}</i><span>${e.name}${e.hanja?` · ${e.hanja}`:''}</span></a>`).join(''):`<div class="none">일치하는 기록이 없습니다.</div>`;
  res.style.display='block';
});
res.addEventListener('click',()=>{res.style.display='none';q.value=''});
document.addEventListener('click',ev=>{if(!ev.target.closest('.search'))res.style.display='none'});

/* =====================================================
   INTRO
===================================================== */
(function(){
  const intro=$('#intro'),lines=$('#introLines'),title=$('#introTitle'),fan=$('#introFan');
  const stars=intro.querySelector('.stars');
  for(let i=0;i<7;i++){const s=document.createElement('i');s.style.left=(10+i*13)+'%';s.style.animationDelay=(i*0.9)+'s';s.style.animationDuration=(4+i%3)+'s';stars.appendChild(s)}
  /* 부채 SVG — 한지색 면 · 먹선 · 오방색 테두리 */
  (function(){
    const N=11,step=180/(N-1+1.12),h=step*.56,H=h*Math.PI/180,f=v=>v.toFixed(2);
    const pt=(r,a)=>[100-r*Math.cos(a),100-r*Math.sin(a)];
    const xy=p=>f(p[0])+' '+f(p[1]);
    const col=['#2e5b86','#a8322a','#c49a2a','#f6f1e4','#161614'];
    let g='';
    for(let i=0;i<N;i++){
      const o=(90-h)-i*step,c=(90-h)-i*1.2;
      const wedge=`M100 100 L${xy(pt(100,H))} A100 100 0 0 0 ${xy(pt(100,-H))} Z`;
      const band=`M${xy(pt(91,H))} L${xy(pt(100,H))} A100 100 0 0 0 ${xy(pt(100,-H))} L${xy(pt(91,-H))} A91 91 0 0 1 ${xy(pt(91,H))} Z`;
      const arc=r=>`M${xy(pt(r,H))} A${r} ${r} 0 0 0 ${xy(pt(r,-H))}`;
      g+=`<g class="pn" style="--i:${i};--n:${N-1};--o:${f(o)}deg;--c:${f(c)}deg">
        <path d="${wedge}" fill="${i%2?'#e6dbc0':'#f1ead8'}"/>
        <path d="${arc(70)}" fill="none" stroke="rgba(28,27,24,.22)" stroke-width=".5" stroke-dasharray="2 1.6"/>
        <path d="${arc(52)}" fill="none" stroke="rgba(28,27,24,.18)" stroke-width=".5" stroke-dasharray="2 1.6"/>
        <path d="${arc(34)}" fill="none" stroke="rgba(28,27,24,.14)" stroke-width=".5" stroke-dasharray="2 1.6"/>
        <path d="${band}" fill="${col[i%5]}"/>
        <path d="${arc(91)}" fill="none" stroke="#161614" stroke-width=".5"/>
        <path d="${wedge}" fill="none" stroke="#161614" stroke-width=".7" stroke-linejoin="round"/>
      </g>`;
    }
    fan.innerHTML=`<svg viewBox="0 0 200 200" aria-hidden="true">${g}<circle cx="100" cy="100" r="3.4" fill="#161614"/><circle cx="100" cy="100" r="1.4" fill="#c49a2a"/></svg>`;
  })();
  const script=[
    '이승과 저승을 가르던 문 앞에, 한 사람이 섰다.',
    '여우도 호랑이도 아닌 자.',
    '어느 쪽에서도 받아들여지지 못한 자.',
    '이무기가 소원을 들어준다는 소문 하나에, 그는 금단의 주문을 외웠다.',
    '그리고 —　금이 갔다.'
  ];
  const timers=[];let done=false;
  const later=(fn,ms)=>timers.push(setTimeout(fn,ms));
  function end(){
    if(done)return;done=true;timers.forEach(clearTimeout);
    try{sessionStorage.setItem('hr_intro','1')}catch(e){}
    intro.classList.add('gone');document.body.style.overflow='';
    setTimeout(()=>{intro.style.display='none'},1100);
  }
  function showTitle(){
    fan.classList.add('run');
    requestAnimationFrame(()=>requestAnimationFrame(()=>fan.classList.add('open')));   // 오른쪽에서 왼쪽으로 펼침
    later(()=>{lines.classList.add('out');title.classList.add('on');fan.classList.remove('open')},1900); // 화면이 가려진 순간 전환 → 오른쪽으로 접힘
    later(()=>title.classList.add('reveal'),3200);
    later(()=>fan.classList.remove('run'),3800);
    later(()=>title.classList.add('ready'),4300);
  }
  function play(){
    done=false;intro.style.display='flex';intro.classList.remove('gone');title.className='title';lines.className='lines';fan.className='fan';lines.innerHTML='';
    document.body.style.overflow='hidden';
    const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ps=script.map(t=>{const p=document.createElement('p');p.textContent=t;lines.appendChild(p);return p});
    const groups=[[0],[1,2],[3,4]];
    let t=600;
    groups.forEach(g=>{
      later(()=>{ps.forEach(p=>p.classList.remove('show'));ps.forEach((p,i)=>{p.style.display=g.includes(i)?'block':'none'});g.forEach((i,k)=>setTimeout(()=>ps[i].classList.add('show'),k*700))},t);
      t+=g.length*700+1900;
    });
    later(showTitle,t+200);
    if(reduce){timers.forEach(clearTimeout);title.classList.add('on','reveal','ready');lines.classList.add('out')}
  }
  $('#introSkip').addEventListener('click',end);
  $('#introEnter').addEventListener('click',end);
  document.addEventListener('keydown',ev=>{if(!done&&intro.style.display!=='none'&&(ev.key==='Escape'||ev.key==='Enter'))end()});
  $('#replay').addEventListener('click',()=>{window.scrollTo(0,0);play()});
  let seen=false;try{seen=sessionStorage.getItem('hr_intro')==='1'}catch(e){}
  if(seen){intro.style.display='none'}else{play()}
})();

route();
