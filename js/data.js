/* =====================================================================
   Seventy-Two — data (Ars Goetia 72 demons, kits, items, quests, maps)
   ===================================================================== */
(function () {
  const RANKS = {
    king:      { key:'king',      ko:'왕',   en:'King',      total:9,  color:'#e5b869' },
    duke:      { key:'duke',      ko:'공작', en:'Duke',      total:23, color:'#b992d6' },
    prince:    { key:'prince',    ko:'왕자', en:'Prince',    total:6,  color:'#8db4e8' },
    marquis:   { key:'marquis',   ko:'후작', en:'Marquis',   total:15, color:'#7fc4b6' },
    earl:      { key:'earl',      ko:'백작', en:'Earl',      total:7,  color:'#dd9b6a' },
    president: { key:'president', ko:'총재', en:'President', total:11, color:'#cdb679' },
    knight:    { key:'knight',    ko:'기사', en:'Knight',    total:1,  color:'#aeb8c2' },
  };

  const FLOORS = {
    1: { name:'봉인 던전 1층', zones:'잿빛 회랑 · 무너진 제단 · 봉인 감옥 · 봉인 왕좌' },
    2: { name:'망각의 성물고 (2층)', zones:'출몰 예정' },
    3: { name:'거울 회랑 (3층)', zones:'출몰 예정' },
    4: { name:'심연의 정원 (4층)', zones:'출몰 예정' },
    5: { name:'고에티아 왕좌 (5층)', zones:'출몰 예정' },
  };

  // [n, en, ko, rank, legions, element, form, formLabel, female, lore]
  const RAW = [
    [1,'Bael','바알','king',66,'번개','monster','괴수형 · 삼두 군주',0,'두꺼비·사람·고양이의 세 머리를 지닌 왕. 66군단을 지휘하며, 눈에 보이지 않는 은신의 비술을 가르친다. 아르스 고에티아의 첫 번째 대왕.'],
    [2,'Agares','아가레스','duke',31,'대지','beast','야수형 · 늙은 현자와 악어',0,'늙은 현자와 매, 악어의 형상. 도망친 자를 되돌리고, 폭풍과 멈춘 시간을 다스린다.'],
    [3,'Vassago','바사고','prince',26,'예지','nobleM','귀족형 · 온순한 왕자',0,'온순한 성품의 왕자. 잃어버린 것을 찾아내고 앞날을 비추는 예지의 거울을 지녔다.'],
    [4,'Samigina','사미기나','marquis',30,'암흑','beast','야수형 · 검은 말',0,'검은 말의 형상. 소수의자를 가르치며 죽은 자의 넋과 셈을 다룬다. (Gamigin)'],
    [5,'Marbas','마르바스','president',36,'독','beast','야수형 · 황금 사자 치유사',0,'황금 갈기의 거대한 사자. 병의 원인을 꿰뚫어 치유하고, 역병의 숨결로 적을 썩게 한다.'],
    [6,'Valefor','발레포르','duke',10,'바람','beast','야수형 · 사자와 거위',0,'사자와 거위가 섞인 괴이한 야수. 뛰어난 도둑이 되도록 가르친다.'],
    [7,'Amon','아몬','marquis',40,'화염','beast','야수형 · 뱀 꼬리 늑대',0,'까마귀 머리와 뱀 꼬리의 늑대. 과거와 미래를 계시하고 우정을 주선한다.'],
    [8,'Barbatos','바르바토스','duke',30,'바람','beast','야수형 · 사슴 사냥꾼',0,'사슴 뿔을 단 사냥꾼. 숲을 거닐며 새의 말을 알아듣고 모든 열쇠와 보화를 찾는다.'],
    [9,'Paimon','파이몬','king',200,'예지','nobleM','귀족형 · 낙타 위의 왕',0,'낙타를 탄 금관의 왕. 악사들이 나팔을 불며 앞서고, 모든 예술과 비밀을 가르친다.'],
    [10,'Buer','부에르','president',50,'수호','beast','야수형 · 오각 바퀴 사자',0,'다섯 개의 염소 다리가 수레바퀴처럼 뻗은 사자. 자연의 약초와 철학을 가르치는 수호신.'],
    [11,'Gusion','구시온','duke',40,'예지','beast','야수형 · 개머리 원숭이',0,'개머리 원숭이(키노케팔루스). 과거·현재·미래의 모든 질문에 답하고 호의를 얻어낸다.'],
    [12,'Sitri','시트리','prince',60,'매혹','nobleF','고위 귀족 여성형 · 표범 왕자',1,'표범의 머리와 그리폰 날개, 아름다운 여성 귀족의 모습을 한 왕자. 남녀의 사랑과 욕망을 불꽃처럼 일으킨다. ※ 원전에서는 남성 왕자로 전해지나, 본작에서는 고혹적인 여성 왕자로 각색.'],
    [13,'Beleth','벨레트','king',85,'매혹','nobleF','고위 귀족 여성형 · 음악의 여왕',1,'백마를 탄 위엄한 여왕. 음악 소리와 함께 나타나 사랑을 불러일으키는 왕. ※ 원전의 왕을 본작에서는 여왕으로 각색.'],
    [14,'Leraje','레라이에','marquis',30,'독','beast','야수형 · 초록 사냥꾼',0,'초록빛 사냥꾼. 화살이 닿는 곳에 역병을 퍼뜨리고 전투를 부추긴다.'],
    [15,'Eligos','엘리고스','duke',60,'강철','knight','기사형 · 창과 뱃발',0,'오랜 전투로 빛바랜 기사. 창과 뱃발을 들고 숨은 적과 전쟁의 비밀을 알아낸다.'],
    [16,'Zepar','제파르','duke',26,'매혹','knight','기사형 · 붉은 갑옷의 병사',0,'붉은 갑옷의 병사. 여인을 남자의 모습으로 바꾸고 사랑을 강제로 맺게 한다.'],
    [17,'Botis','보티스','president',60,'독','serpent','이형 · 뿔 달린 독사',0,'뿔 달린 독사. 과거와 미래를 말하고 적의를 녹여 화해를 맺게 한다.'],
    [18,'Bathin','바틴','duke',30,'대지','knight','기사형 · 뱀 꼬리 무사',0,'뱀 꼬리의 근엄한 무사, 창백한 말을 탄다. 약초의 비밀과 먼 땅으로의 이동을 돕는다.'],
    [19,'Sallos','살로스','duke',30,'매혹','nobleM','귀족형 · 악어 위의 사냥꾼',0,'악어를 탄 사냥꾼. 남녀 사이의 뜨거운 사랑을 지켜 주고 화합을 이끈다.'],
    [20,'Purson','퍼슨','king',22,'예지','nobleM','귀족형 · 사자 얼굴의 왕',0,'사자 얼굴의 왕. 곰을 타고 나팔을 불며, 숨은 보물과 모든 비밀을 꿰뚫는다.'],
    [21,'Marax','모락스','earl',30,'대지','beast','야수형 · 인간 얼굴의 황소',0,'인간의 얼굴을 한 황소. 천문학과 자유교양을 가르치며 훌륭한 사역마를 보낸다.'],
    [22,'Ipos','이포스','earl',36,'예지','avian','유조형 · 사자 머리 천사',0,'사자 머리와 거위 발을 가진 천사. 과거와 미래를 알려주며 용기를 북돋운다.'],
    [23,'Aim','아임','duke',26,'화염','beast','야수형 · 세 머리 귀족',0,'뱀·인간·송아지의 세 머리를 가진 귀족. 독사 위에 앉아 불을 지핀다.'],
    [24,'Naberius','나베리우스','marquis',19,'예지','avian','유조형 · 까마귀',0,'까마귀의 형상. 수사학과 모든 기술을 가르치며 잃어버린 명예를 되찾아 준다.'],
    [25,'Glasya-Labolas','글라시아-라볼라스','president',36,'화염','beast','야수형 · 그리폰 날개 개',0,'그리폰 날개의 개. 살인과 학문을 가르치고, 보이지 않게 화를 부른다. (대총재·백작)'],
    [26,'Bune','부네','duke',30,'죽음','monster','괴수형 · 세 머리 용',0,'개·그리폰·인간의 세 머리를 가진 용. 죽은 자의 목소리로 지혜와 보화를 가져온다.'],
    [27,'Ronove','로노베','marquis',19,'예지','nobleM','귀족형 · 지팡이 든 노현자',0,'지팡이를 든 노현자. 웅변술과 언어를 가르치며 사역마를 보낸다.'],
    [28,'Berith','베리트','duke',26,'화염','knight','기사형 · 붉은 병사',0,'붉은 옷을 입고 붉은 말을 탄 병사. 금속을 바꾸고 미래를 말한다.'],
    [29,'Astaroth','아스타로트','duke',40,'예지','nobleF','고위 귀족 여성형 · 여성 대공작',1,'고혹적인 검은 머리의 여성 대공작. 박쥐 날개와 금빛 왕관, 황혼의 비전서를 지녔다. 과거와 미래를 꿰뚫는 운명의 시선. ※ 원전에서는 추한 천사 형상으로 전해지나, 본작에서는 고혹적인 여성 대공작으로 각색.'],
    [30,'Forneus','포르네우스','marquis',29,'물','monster','괴수형 · 바다 괴수',0,'바다 괴수. 이름과 명성을 전하고 모든 언어와 웅변을 가르친다.'],
    [31,'Foras','포라스','president',29,'대지','nobleM','귀족형 · 강인한 현자',0,'강인한 현자. 약초와 보석의 비밀, 논리와 윤리를 가르치며 보이지 않는 것을 드러낸다.'],
    [32,'Asmoday','아스모데우스','king',72,'화염','monster','괴수형 · 삼두 왕',0,'황소·인간·숫양의 세 머리에 뱀 꼬리, 지옥 용을 탄 왕. 수학과 보물, 불굴의 힘을 준다. (Asmodeus)'],
    [33,'Gaap','가프','prince',66,'예지','nobleM','귀족형 · 네 왕을 거느린 대공',0,'네 왕을 거느린 대공. 철학과 자유교양을 가르치고 인연을 맺고 끊는 힘을 지녔다.'],
    [34,'Furfur','푸르푸르','earl',26,'번개','beast','야수형 · 불꽃 꼬리 사슴',0,'불꽃 꼬리의 사슴. 번개와 천둥을 일으키고 사람의 속마음을 들춰낸다.'],
    [35,'Marchosias','마르코시아스','marquis',30,'바람','nobleF','여성형 · 늑대귀 여기사',1,'그리폰 날개와 뱀 꼬리를 지닌 늑대귀의 여기사. 전투의 달인으로 천 년 뒤 천사로 돌아가기를 바란다. ※ 본작에서는 여성 기사로 각색.'],
    [36,'Stolas','스톨라스','prince',26,'예지','avian','유조형 · 왕관 쓴 올빼미',0,'왕관을 쓴 올빼미. 천체와 약초의 지식을 가르치며 별의 궤적으로 길을 비춘다.'],
    [37,'Phenex','페넥스','marquis',20,'화염','nobleF','여성형 · 불사조 여군주',1,'불꽃 날개의 불사조 여군주. 아름다운 노래로 시를 가르치고 불속에서 다시 태어난다.'],
    [38,'Halphas','할파스','earl',26,'암흑','avian','유조형 · 회색 비둘기',0,'회색 비둘기. 탑을 세우고 무기를 실어 나르며 전쟁의 징조를 울린다.'],
    [39,'Malphas','말파스','president',40,'바람','avian','유조형 · 까마귀',0,'까마귀. 아름다운 성채를 짓고 적의 생각을 꿰뚫으며 막강한 사역마를 보낸다.'],
    [40,'Raum','라움','earl',30,'암흑','avian','유조형 · 까마귀 백작',0,'까마귀 형상의 백작. 보물을 훔쳐 오고 과거와 미래를 말하며 건물을 무너뜨린다.'],
    [41,'Focalor','포칼로르','duke',30,'물','monster','괴수형 · 바다 괴수 위의 귀족',0,'바다 괴수를 탄 귀족. 바다와 바람을 주관하고 병사들을 익사시킨다.'],
    [42,'Vepar','베파르','duke',29,'물','female','여성형 · 인어 여공작',1,'인어의 모습을 한 여공작. 바닷물을 잔잔하게 또는 폭풍으로 바꾼다.'],
    [43,'Sabnock','사브낙','marquis',50,'강철','knight','기사형 · 사자 머리 무사',0,'사자 머리의 무사, 창백한 말을 탄다. 성채를 세우고 상처를 썩게 하는 갑옷을 준다.'],
    [44,'Shax','샥스','marquis',30,'바람','avian','유조형 · 비둘기',0,'비둘기. 감각을 빼앗고 숨은 보물을 찾아오며 남의 종을 훔쳐 온다.'],
    [45,'Vine','바인','king',36,'독','serpent','이형 · 사자 위의 왕',0,'사자를 탄 왕, 손에 독사를 쥐었다. 보물을 찾고 과거와 미래를 말하며 마법사의 탑을 무너뜨린다.'],
    [46,'Bifrons','비프론스','earl',6,'암흑','female','여성형 · 달빛의 여백작',1,'달빛 아래 피는 몬스터 여백작. 천문과 기하학, 장례의 향과 촛불의 마법을 가르친다. ※ 본작에서는 달빛의 여백작으로 각색.'],
    [47,'Vual','우알','duke',37,'대지','beast','야수형 · 낙타',0,'낙타. 먼 옛날의 사랑 이야기를 풀어내고 과거·현재·미래를 묻는 이에게 답한다. (Uvall)'],
    [48,'Haagenti','하겐티','president',33,'대지','beast','야수형 · 그리폰 날개 황소',0,'그리폰 날개의 황소. 사람을 현명하게 만들고 금속을 보통으로 바꾼다.'],
    [49,'Crocell','크로켈','duke',48,'물','nobleM','귀족형 · 천사의 모습',0,'천사의 모습을 한 공작. 뜨거운 물을 끓이고 기하학과 비밀의 소리를 가르친다.'],
    [50,'Furcas','푸르카스','knight',20,'강철','knight','기사형 · 백마의 노기사',0,'긴 흰 수염의 노기사. 창백한 말과 창을 지녔으며 철학과 논리, 손금과 불의 점을 가르친다. 72악마 중 유일한 기사.'],
    [51,'Balam','발람','king',40,'화염','monster','괴수형 · 세 머리 왕',0,'황소·인간·숫양의 세 머리와 뱀 꼬리, 불타는 눈. 과거와 미래를 말하고 보이지 않게 걷는다.'],
    [52,'Alloces','알로케스','duke',36,'강철','knight','기사형 · 사자 얼굴 병사',0,'사자 얼굴의 병사, 붉은 말을 탄다. 천문과 자유교양을 가르친다.'],
    [53,'Caim','카임','president',30,'바람','avian','유조형 · 지빠귀',0,'지빠귀. 동물의 말을 알아듣고 타오르는 땅을 불길로 밝힌다. (Camio)'],
    [54,'Murmur','무르무르','duke',30,'죽음','nobleM','귀족형 · 그리폰 위의 공작',0,'왕관과 그리폰을 탄 공작. 죽은 자의 영혼을 불러 철학을 논한다.'],
    [55,'Orobas','오로바스','prince',20,'대지','beast','야수형 · 황금빛 말',0,'황금빛 말. 과거와 미래, 신의 뜻을 전하며 누구에게도 거짓을 말하지 않는다.'],
    [56,'Gremory','그레모리','duke',26,'매혹','nobleF','고위 귀족 여성형 · 밤의 여공작',1,'낙타를 탄 고혹적인 여공작. 밤의 카메오와 금빛 왕관 아래 숨은 보물과 잃어버린 사랑을 찾아준다.'],
    [57,'Ose','오세','president',3,'예지','beast','야수형 · 표범',0,'표범. 사람을 학식에 빠지게 하고 미친 듯한 현시로 진실을 보여준다.'],
    [58,'Amy','에이미','president',36,'별','nobleM','귀족형 · 불꽃의 현자',0,'불꽃의 형상에서 사람으로 변한다. 점성술과 자유교양을 가르치며 보물을 지킨다.'],
    [59,'Orias','오리아스','marquis',30,'화염','beast','야수형 · 뱀 꼬리 사자',0,'뱀 꼬리의 사자, 말을 탄다. 별을 읽어 행운을 주고 사람을 존경받게 한다. (Orias)'],
    [60,'Vapula','바풀라','duke',36,'강철','knight','기사형 · 그리폰 날개 사자',0,'그리폰 날개의 사자. 철학과 기술, 장인의 손재주를 가르친다.'],
    [61,'Zagan','자간','king',33,'대지','monster','괴수형 · 그리폰 날개 황소',0,'그리폰 날개의 황소. 금속을 은으로 바꾸고 사람을 영리하게 만든다.'],
    [62,'Valac','볼락','president',38,'독','avian','유조형 · 두 머리 용을 탄 소년',0,'두 머리 용을 탄 소년. 뱀의 소리를 알아듣고 숨은 보물이 어디 있는지 알려준다. (Volac)'],
    [63,'Andras','안드라스','marquis',30,'화염','knight','기사형 · 까마귀 머리 천사',0,'까마귀 머리의 천사, 검은 늑대를 탄다. 불화를 뿌리고 적을 죽인다.'],
    [64,'Haures','하우레스','duke',36,'화염','knight','기사형 · 불타는 눈의 전사',0,'표범의 형상, 불타는 눈의 전사. 과거와 미래를 말하고 모든 것을 불태운다. (Flauros)'],
    [65,'Andrealphus','안드레알푸스','marquis',30,'바람','avian','유조형 · 공작새',0,'공작새. 수학과 천문을 가르치고 사람을 새의 모습으로 바꾼다.'],
    [66,'Cimejes','키메이에스','marquis',30,'강철','knight','기사형 · 흑마의 전사',0,'흑마를 탄 전사. 먼 땅의 언어와 보물, 검술을 가르친다. (Kimaris)'],
    [67,'Amdusias','암두시아스','duke',29,'번개','beast','야수형 · 외뿔 유니콘',0,'외뿔 유니콘. 나팔처럼 울부짖으며 천둥 소리를 내고 나무가 그 소리에 굽힌다.'],
    [68,'Belial','벨리알','king',80,'화염','nobleM','귀족형 · 불꽃 수레의 왕',0,'불꽃 수레 위의 두 천사. 높은 지위를 주고 모든 인연을 해결한다.'],
    [69,'Decarabia','데카라비아','marquis',30,'별','serpent','이형 · 오각형 안의 별',0,'오각형 안의 별. 새와 보석의 비밀을 알려주고 풀의 약효를 가르친다.'],
    [70,'Seere','세에레','prince',26,'바람','nobleM','귀족형 · 날개 말의 왕자',0,'유익한 날개 달린 말을 탄 왕자. 눈 깜짝할 사이에 먼 곳을 오가고 숨은 것을 드러낸다.'],
    [71,'Dantalion','단탈리온','duke',36,'예지','nobleM','귀족형 · 수많은 얼굴의 현자',0,'수많은 얼굴이 겹친 현자. 모든 사람의 속마음을 읽고 마음을 바꾸는 힘을 지녔다.'],
    [72,'Andromalius','안드로말리우스','earl',36,'독','serpent','이형 · 큰 뱀을 든 백작',0,'큰 뱀을 든 백작. 도둑을 찾아내 되돌리고 숨은 악의를 드러낸다.'],
  ];

  // ---- the five playable demons (Chapter 1) ----
  const KITS = {
    1: {
      id:'bael', portrait:'assets/portraits/bael.jpg', sprite:'bael',
      role:'왕 · 삼두 괴수형 군주', epithet:'제1의 왕',
      passive:{ name:'제1의 왕', desc:'동료(사역마)의 공격력 +15%.' },
      skills:[
        { id:'threeJudgment', kind:'main', name:'삼두의 심판', mp:14, cd:8,
          desc:'세 머리의 심판이 3연속으로 떨어진다 — ① 물리 강타, ② 연쇄 번개, ③ 맹독 폭발. 각각 다른 대상·다른 속성으로 폭격한다.',
          short:'3연속 폭격: 물리 → 번개 → 독' },
        { id:'lordStealth', kind:'auto', name:'군주의 은신', mp:0, cd:24,
          desc:'위기에 몰리면(HP 45% 이하) 잠시 투명화되어 적의 표적에서 벗어나고, 다음 일격이 2.5배 치명타로 터진다.',
          short:'HP 45% 이하 자동 발동 · 투명화 + 다음 공격 2.5배 치명타' },
      ],
      contractBase: 15,
      taunt: '…내가 제1의 왕 <b class="hl">바알</b>이다. 세 머리가 모두 자네를 보고 있군. 무릎을 꿇고 <b class="hl">계약</b>을 청하든가, 재가 되든가.',
      contractLine: '크큭… 자네의 <b class="hl">봉인</b>이 나를 옭아매는군. 좋다, 이 몸이 계약자의 <b class="hl">제1의 종</b>이 되어 주지.',
    },
    5: {
      id:'marbas', portrait:'assets/portraits/marbas.jpg', sprite:'marbas',
      role:'총재 · 사자형 치유사', epithet:'약학의 총재',
      passive:{ name:'약학의 총재', desc:'회복량 +20%. (회복약·황금빛 치유 모두 적용)' },
      skills:[
        { id:'plagueBreath', kind:'main', name:'역병의 숨결', mp:8, cd:5,
          desc:'전방 부채꼴로 썩은 독안개를 내뿜는다. 닿은 적에게 지속 독 피해를 주고 6초간 방어력을 25% 낮춘다.',
          short:'전방 부채꼴 독안개 · 지속 독 피해 + 방어력 -25%' },
        { id:'goldHeal', kind:'auto', name:'황금빛 치유', mp:0, cd:11,
          desc:'HP가 55% 아래로 떨어지면 황금빛 향연이 감돌며 HP를 크게 회복한다. (약학의 총재로 회복량 +20%)',
          short:'HP 55% 이하 자동 발동 · HP 회복' },
      ],
      contractBase: 45,
      taunt: '…후회 없는 선택을 하게. 나는 <b class="hl">마르바스</b>, 역병이자 약인 <b class="hl">총재</b>다. 자네의 상처가 향기를 낸다.',
      contractLine: '좋다, <b class="hl">계약</b>이다. 내 약학이 자네를 지켜 주지. 다만… 역병과 약은 한 끗 차이임을 잊지 말게.',
    },
    10: {
      id:'buer', portrait:'assets/portraits/buer.jpg', sprite:'buer',
      role:'총재 · 오각 바퀴 사자', epithet:'자연의 가호',
      passive:{ name:'자연의 가호', desc:'전투 중 HP가 지속적으로 재생된다. (초당 최대 HP의 1%)' },
      skills:[
        { id:'nebulaWard', kind:'main', name:'성운 방벽', mp:10, cd:9,
          desc:'청록빛 성운의 보호막을 두른다. 최대 HP 35%의 피해를 흡수한다. (7초 지속)',
          short:'청록빛 보호막 · 피해 흡수 (7초)' },
        { id:'lifeWheel', kind:'auto', name:'생명의 바퀴', mp:0, cd:14,
          desc:'다섯 겹의 생명 바퀴가 주위를 돌며 6초간 HP를 재생하고 이동 속도를 20% 높인다.',
          short:'자동 발동 · HP 재생 + 이동속도 +20% (6초)' },
      ],
      contractBase: 45,
      taunt: '온기를 느끼는군요, <b class="hl">계약자</b>. 저는 <b class="hl">부에르</b>. 다섯 개의 바퀴가 자네 곁을 돌며 <b class="hl">생명</b>을 지켜 드리지요.',
      contractLine: '계약의 바퀴가 돌기 시작했어요. <b class="hl">자연의 가호</b>가 자네 걸음마다 함께할 것입니다.',
    },
    29: {
      id:'astaroth', portrait:'assets/portraits/astaroth.jpg', sprite:'astaroth',
      role:'공작 · 고위 귀족 여성형', epithet:'비밀의 대공작',
      passive:{ name:'비밀의 대공작', desc:'계약 성공률 +15%, 치명타율 +12%.' },
      skills:[
        { id:'twilightGrimoire', kind:'main', name:'황혼의 비전', mp:12, cd:9,
          desc:'황혼빛 비전이 퍼져 넓은 범위에 암흑 피해를 입히고, 닿은 적을 1.6초간 매혹(행동 불가)한다.',
          short:'광역 매혹 + 암흑 피해' },
        { id:'fateGaze', kind:'auto', name:'운명의 시선', mp:0, cd:10,
          desc:'가장 가까운 적의 약점을 꿰뚫어 보며 6초간 받는 피해를 25% 증가시킨다.',
          short:'자동 발동 · 약점 폭로 (받는 피해 +25%, 6초)' },
      ],
      contractBase: 30,
      taunt: '눈을 들어보세요, <b class="hl">계약자</b>. 저는 <b class="hl">아스타로트</b>. 운명의 실타래가 자네 쪽으로… 아름답게 감기고 있군요.',
      contractLine: '후후, <b class="hl">계약</b> 성립이네요. 이제 자네의 운명은 제가 직접 엮어 드리겠어요.',
    },
    50: {
      id:'furcas', portrait:'assets/portraits/furcas.jpg', sprite:'furcas',
      role:'기사 · 백마의 노기사', epithet:'불굴의 논리',
      passive:{ name:'불굴의 논리', desc:'치명타 피해 +25%. (치명타 피해 175%)' },
      skills:[
        { id:'pierceCharge', kind:'main', name:'관통 돌진', mp:7, cd:4,
          desc:'전방으로 창을 앞세워 직선 돌진하며, 경로의 모든 적을 관통해 피해를 입히고 0.6초간 기절시킨다.',
          short:'직선 창격 돌진 · 경로 관통 + 기절' },
        { id:'honorDuel', kind:'auto', name:'명예의 결투', mp:0, cd:12,
          desc:'가장 가까운 적에게 방어력을 무시하는 강타를 꽂는다. 우두머리·정예에게는 피해가 50% 커진다.',
          short:'자동 발동 · 방어 무시 강타 (정예 특효)' },
      ],
      contractBase: 35,
      taunt: '허리를 곧게 펴라, 젊은이. 나는 <b class="hl">푸르카스</b>. 72악마 중 유일한 <b class="hl">기사</b>다. 창을 맞아 보겠는가?',
      contractLine: '…좋다. <b class="hl">계약</b>을 받아들이지. 이 창은 이제 자네의 <b class="hl">논리</b>를 향할 것이다.',
    },
  };

  function floorFor(n, rank) {
    if (KITS[n]) return 1;
    const map = { king:5, duke:4, prince:3, marquis:3, earl:2, president:2, knight:3 };
    return map[rank] || 2;
  }
  const ZONES = {
    5: '1층 · 잿빛 회랑', 10: '1층 · 무너진 제단', 50: '1층 · 무너진 제단', 29: '1층 · 봉인 감옥', 1: '1층 · 봉인 왕좌',
  };

  const DEMONS = RAW.map(r => {
    const [n, en, ko, rank, legions, element, form, formLabel, female, lore] = r;
    const fl = floorFor(n, rank);
    return {
      n, en, ko, rank, rankInfo: RANKS[rank], legions, element, form, formLabel,
      female: !!female, lore, floor: fl, floorInfo: FLOORS[fl],
      zone: ZONES[n] || FLOORS[fl].name,
      playable: !!KITS[n], kit: KITS[n] || null,
    };
  });

  // sanity: rank totals
  const rankCounts = {};
  DEMONS.forEach(d => rankCounts[d.rank] = (rankCounts[d.rank] || 0) + 1);

  // ============ ITEMS ============
  const ITEMS = {
    potion:     { name:'회복약', icon:'✚', desc:'HP를 45 회복한다. (약학의 총재 보유 시 +20%)', price:25, consume:true },
    manapotion: { name:'마력수', icon:'✦', desc:'MP를 25 회복한다.', price:30, consume:true },
    charm:      { name:'봉인의 부적', icon:'⛧', desc:'계약 시도에 공물로 바치면 성공률 +20%.', price:60 },
    parchment:  { name:'찢어진 양피지', icon:'▤', desc:'여관의 오래된 약속에 필요한 조각. 악마들이 드물게 떨어뜨린다.', price:0 },
    shard:      { name:'봉인 파편', icon:'◆', desc:'던전의 봉인에서 떨어진 파편. 상점에서 15G에 팔 수 있다.', price:15, sell:15 },
  };

  const EQUIP = {
    weapon: [
      { id:'w0', name:'낡은 철검', atk:0, crit:0, price:0, effectName:'기본기', effect:'3연타 공격 — 마지막 타격에 적을 밀쳐낸다.' },
      { id:'w1', name:'단단한 철검', atk:6, crit:0, price:140, effectName:'강타', effect:'3연타 마지막 타격의 피해 +30%.' },
      { id:'w2', name:'성수 봉인검', atk:11, crit:5, price:360, effectName:'봉인의 일격', effect:'치명타 명중 시 12의 신성 추가 피해.' },
    ],
    armor: [
      { id:'a0', name:'낡은 여행자 복', def:0, hp:0, price:0, effectName:'가벼움', effect:'기본 복장 — 추가 효과 없음.' },
      { id:'a1', name:'가죽 갑옷', def:3, hp:15, price:100, effectName:'질긴 가죽', effect:'HP +15, 방어력 +12% 감소 경감.' },
      { id:'a2', name:'사슬 갑옷', def:6, hp:35, price:280, effectName:'사슬의 엮임', effect:'HP +35, 방어력 +6, 받는 피해 5% 감소.' },
      { id:'a3', name:'봉인 기사 판금', def:10, hp:60, price:520, effectName:'불굴의 판금', effect:'HP +60, 방어력 +10, 받는 피해 12% 감소.' },
    ],
  };
  function equipById(id) {
    for (const k of ['weapon','armor']) for (const e of EQUIP[k]) if (e.id === id) return Object.assign({ slot:k }, e);
    return null;
  }

  // ============ QUESTS ============
  const QUESTS = [
    { id:'q1', type:'main', title:'첫 계약', giver:'학자 올드린',
      desc:'봉인 던전 1층에서 악마 한 마리와 계약하라. 체력을 35% 이하로 깎거나 쓰러뜨린 뒤 계약을 시도할 수 있다.',
      goal:'악마와 계약 성공', kind:'contract', count:1,
      reward:{ gold:100, charm:1 }, rewardText:'100G · 봉인의 부적 1' },
    { id:'q2', type:'main', title:'공작의 봉인', giver:'학자 올드린',
      desc:'봉인 감옥의 공작 아스타로트를 계약하거나 제압해, 봉인 왕좌로 가는 문을 열어라.',
      goal:'아스타로트 계약 또는 제압', kind:'astaroth', count:1,
      reward:{ gold:200, potion:2 }, rewardText:'200G · 회복약 2' },
    { id:'q3', type:'main', title:'삼두의 왕', giver:'학자 올드린',
      desc:'봉인 왕좌의 바알을 계약하거나 쓰러뜨려 1챕터의 봉인을 완전히 해제하라.',
      goal:'바알 계약 또는 제압', kind:'bael', count:1,
      reward:{ gold:500, title:'삼두의 계약자' }, rewardText:'500G · 칭호 「삼두의 계약자」' },
    { id:'h1', type:'hidden', title:'여관의 오래된 약속', giver:'여관 주인 로웬',
      desc:'던전의 악마들이 지닌 찢어진 양피지 3장을 모아 오라.',
      goal:'찢어진 양피지 3장 수집', kind:'item', item:'parchment', count:3,
      reward:{ gold:80, charm:2 }, rewardText:'80G · 봉인의 부적 2' },
    { id:'h2', type:'hidden', title:'학자의 숨은 지식', giver:'학자 올드린',
      desc:'봉인의 부적을 공물로 바친 계약에 성공하라. 진짜 봉인은 그렇게만 풀린다.',
      goal:'부적 공물 계약 성공 1회', kind:'charmContract', count:1,
      reward:{ gold:120, manapotion:2 }, rewardText:'120G · 마력수 2' },
  ];

  // ============ CODEX MILESTONES ============
  const MILESTONES = [
    { id:'m1', at:1, title:'1종 계약', reward:{ gold:50, charm:1 }, text:'50G · 봉인의 부적 1' },
    { id:'m3', at:3, title:'3종 계약', reward:{ gold:150, potion:2 }, text:'150G · 회복약 2' },
    { id:'m5', at:5, title:'5종 계약', reward:{ gold:500, manapotion:3, title:'삼두의 계약자' }, text:'500G · 마력수 3 · 칭호' },
  ];

  // ============ START ============
  const START_GOLD = 10000000000; // 사용자 요청: 시작 골드 100억 G

  // ============ ENEMIES ============
  const ENEMIES = {
    imp:      { name:'잿빛 임프', sprite:'imp', hp:26, atk:6, speed:72, range:30, exp:9, gold:[4,9], aggro:190, atkCd:1.15, windup:0.32, radius:13 },
    wraith:   { name:'봉인 망령', sprite:'wraith', hp:34, atk:8, speed:42, range:200, exp:13, gold:[6,12], aggro:250, ranged:true, projSpeed:150, atkCd:2.0, windup:0.62, radius:14 },
    guardian: { name:'봉인 파수꾼', sprite:'guardian', hp:72, atk:12, speed:40, range:38, exp:24, gold:[10,18], aggro:170, atkCd:1.5, windup:0.55, radius:15 },
    // named demons (also defined via KITS)
    marbas:   { name:'No.5 마르바스', sprite:'marbas', demon:5, hp:230, atk:10, speed:50, range:70, exp:70, gold:[40,60], aggro:210, ranged:true, projSpeed:135, atkCd:1.8, windup:0.55, radius:24 },
    buer:     { name:'No.10 부에르', sprite:'buer', demon:10, hp:280, atk:11, speed:42, range:210, exp:85, gold:[50,70], aggro:230, ranged:true, projSpeed:140, atkCd:1.9, windup:0.6, radius:26 },
    furcas:   { name:'No.50 푸르카스', sprite:'furcas', demon:50, hp:300, atk:14, speed:58, range:76, exp:100, gold:[60,85], aggro:220, atkCd:1.7, windup:0.55, radius:26 },
    astaroth: { name:'No.29 아스타로트', sprite:'astaroth', demon:29, hp:360, atk:15, speed:54, range:220, exp:140, gold:[90,120], aggro:240, ranged:true, projSpeed:150, atkCd:1.8, windup:0.6, radius:26 },
    bael:     { name:'No.1 바알', sprite:'bael', demon:1, hp:680, atk:20, speed:46, range:88, exp:320, gold:[250,300], aggro:320, atkCd:2.2, windup:0.75, radius:34, boss:true },
  };

  window.GAME_DATA = {
    RANKS, FLOORS, DEMONS, KITS, ITEMS, EQUIP, QUESTS, MILESTONES, ENEMIES, START_GOLD,
    equipById, rankCounts,
  };
})();
