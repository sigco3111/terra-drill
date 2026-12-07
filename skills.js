// 테라 드릴 스킬 트리: 6계통 x 24 = 144개. 모든 스킬은 데이터로만 정의하고 효과 엔진은 index.html에 있음.
// 효과 코드: P=클릭 기본값 +n, M=수익 +n%, C=치명 확률 +n%, X=치명 배율 +n, K=연타 보너스 한도 +n%, D=보조 드론 +n기, R=희귀 광물 확률 +n%, W=세계 변화만(수익 +1%)
export const BR=[
 {id:'mine',name:'채굴',color:'#f0a050'},
 {id:'air',name:'대기',color:'#8ec8ff'},
 {id:'water',name:'물',color:'#4fc0e8'},
 {id:'soil',name:'토양과 식물',color:'#7bd05a'},
 {id:'eco',name:'생태',color:'#ffd45a'},
 {id:'civ',name:'문명',color:'#d9d9ee'}];
const NAMES={
mine:['드릴 강화 I','드릴 강화 II','드릴 강화 III','연타 증폭','크리티컬 천공','채집 반경 I','채집 반경 II','채집 반경 III','자석 수집','수집 드론 1기','수집 드론 3기','수집 드론 군집','광맥 탐지','보너스 광맥','연쇄 폭파','열 드릴','레이저 커터','지각 스캐너','광역 수집','광물 압축','정제소','희귀 광물 확률','심층 시추','채굴 폭주'],
air:['가스 포집','산소 합성기','온실가스 방출','대기압 상승','오존층 형성','구름 씨뿌리기','첫 번째 구름','먼지 폭풍 억제','바람 생성','산성비 중화','비 시작','폭우','번개 충전','오로라','기온 상승 I','기온 상승 II','기온 안정화','계절 시작','무지개','안개 정원','대기 순환','궤도 반사경','하늘색 전환','푸른 하늘'],
water:['얼음 탐사','얼음 채굴','융해 장치','첫 웅덩이','지하수 시추','샘 건설','물줄기','개울','호수 I','호수 II','강 개통','빙하 해동','수증기 응결','습지','관개 수로','빗물 저장','온천','물 정화','염분 조절','바다 형성','조수','산호 씨앗','물 반사 조명','물의 순환'],
soil:['토양 분석','미생물 투입','이끼 씨앗','이끼 확산','지의류','첫 풀','풀밭 확장','꽃 씨앗','꽃밭','덩굴','관목','첫 나무','숲 I','숲 II','뿌리 네트워크','광합성 증폭','열매','씨앗 바람 전파','거대 나무','대나무 숲','습지 식물','사막 선인장','발광 식물','생명의 나무'],
eco:['벌레 알','첫 곤충','나비 I','나비 떼','꿀벌','개구리','물고기 방류','새 둥지','철새 도래','작은 동물','사슴 무리','포식자 균형','분해자','먹이사슬 I','먹이사슬 II','진화 가속','변종 출현','발광 해파리','공생 관계','대이동','생태 도감 I','생태 도감 II','멸종 위기 복원','행성 생태계'],
civ:['기지 확장 I','기지 확장 II','에너지 패널','배터리 뱅크','건설 로봇','자동 건설','연구소','연구 속도 I','연구 속도 II','물류 드론','자원 순환','궤도 위성','행성 지도','거점 건설','정착민 1','정착민 2','마을 형성','거리 조명','통신 탑','우주 엘리베이터','귀환 신호','이주선 도착','행성 이름 짓기','테라포밍 완료']};
const FX={
mine:'P1 P2 P3 K10 C3 M3 M3 M4 M4 D1 D1 D1 R2 R2 C3 P4 P4 M5 M6 M5 M6 R3 P6 M10',
air:'M1 M1 W K5 C1 M2 W K5 M1 W M2 M3 C2 R1 M2 M2 K5 M2 W M2 M2 M3 M3 M5',
water:'W M1 W M1 M2 W M1 M2 M2 M3 M2 C1 K5 M2 R1 M2 W M2 M2 M3 M2 R1 M3 M5',
soil:'W M1 W M2 M1 M2 M2 C1 M2 K5 M2 M3 M3 M3 M2 M3 R1 M2 M4 M3 M2 M2 R1 M6',
eco:'W M1 C1 K5 M2 W M2 C1 M2 M2 M3 W M2 M3 M3 C2 R1 M2 M3 K5 M2 M3 M3 M6',
civ:'M2 M2 M2 M2 D1 M3 M2 M3 M3 D1 M3 M3 R1 M3 M3 M4 M4 W M4 M5 K10 M5 M6 M10'};
// 세계 변화(눈에 보이는 효과) 설명. 키: '계통id+번호'
export const WORLD={
 air7:'구름이 하늘에 떠다닙니다',air11:'비가 내리기 시작합니다',air12:'비가 거세집니다',air19:'무지개가 걸립니다',air23:'하늘이 푸르게 바뀝니다',
 soil8:'꽃이 피어납니다',soil11:'관목이 자랍니다',soil12:'나무가 자라기 시작합니다',soil14:'숲이 짙어집니다',soil19:'거대한 나무가 자랍니다',
 eco3:'나비가 날아옵니다',eco4:'나비 떼가 모입니다',eco8:'새가 날아옵니다',eco9:'철새가 도착합니다',
 civ3:'기지에 태양 전지판이 설치됩니다',civ15:'정착민 로봇이 걸어 다닙니다',civ16:'정착민이 늘어납니다',civ18:'거리에 불이 켜집니다'};
// 계통 사이 선행 조건 (같은 계통 이전 번호는 기본으로 필요)
const CROSS={ air1:['mine2'],water1:['mine2'],air11:['water2'],water4:['air7'],soil1:['water1'],soil3:['water4'],soil6:['water7'],soil12:['air11'],
 eco1:['soil3'],eco2:['soil6'],eco3:['soil8'],eco7:['water9'],eco8:['soil12'],civ1:['mine3'],civ5:['mine10'],civ15:['soil13','eco10'],
 mine19:['civ5'],mine22:['mine18'],civ20:['mine23'],air22:['civ12'],water20:['air16'],soil19:['water15'],eco20:['eco16'],civ24:['soil24','eco24','air24','water24']};
const OFF={mine:0,air:3,water:3,soil:5,eco:8,civ:7};
export const SK=[];export const BYID={};
BR.forEach((b,bi)=>{const fx=FX[b.id].split(' ');for(let k=1;k<=24;k++){
 const id=b.id+k,code=fx[k-1],ch=code[0],n=+code.slice(1)||0;
 const eff={};let txt='';
 if(ch==='P'){eff.pow=n;txt='클릭당 +'+n}else if(ch==='M'){eff.mul=n/100;txt='수익 +'+n+'%'}else if(ch==='C'){eff.crit=n/100;txt='치명 확률 +'+n+'%'}
 else if(ch==='K'){eff.combo=n/100;txt='연타 보너스 한도 +'+n+'%'}else if(ch==='D'){eff.drone=n;txt='보조 드론 +'+n+'기 (클릭마다 +15%)'}
 else if(ch==='R'){eff.rare=n/100;txt='희귀 광물 확률 +'+n+'% (10배)'}else{eff.mul=.01;txt='수익 +1%'}
 const world=WORLD[id]||null;
 const req=[];if(k>1)req.push(b.id+(k-1));for(const c of(CROSS[id]||[]))req.push(c);
 const cost=Math.round(60*Math.pow(1.5,k-1+OFF[b.id])*(1+bi*.02)*(b.id==="mine"&&k<=3?.25:1));
 const s={id,br:b.id,bi,k,name:NAMES[b.id][k-1],eff,txt,world,req,cost};SK.push(s);BYID[id]=s}});
