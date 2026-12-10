window.STUDY_LAB = {
  "id": "soundness-proof-lab",
  "pageTitle": "FOL Soundness · Proof Skeleton Lab",
  "subjectLabel": "HSS105 · SOUNDNESS",
  "sidebarTitle": "Soundness Proof Skeleton",
  "sidebarDescription": "전체 증명 먼저 · Lemma는 스펙과 예제로 이해",
  "heroTitle": "Soundness Theorem",
  "heroSubtitle": "Proof Skeleton Lab",
  "description": "목표는 FOL Soundness Theorem을 스스로 증명하는 것. 먼저 01의 증명 골격을 완성하고, 막힌 보조정리만 찾아 공부한다. HW7 Q1–Q3 및 Week 12–13의 signed tableau (유한한 전제 집합과 sentence, 등호·함수 기호 없는 수업 언어)를 기준으로 구성했다. 각 단원 Exercise는 예제 입출력 또는 빈칸, Solution은 trace, Def./Thm.은 호출 가능한 스펙, Pf.는 접어 둔 증명이다.",
  "roadmap": [
    "01 목표 스켈레톤",
    "02–04 보조 스펙",
    "05–07 Rule 구현",
    "08 전체 조립"
  ],
  "insight": "01부터 시작. Lemma를 호출할 때 필요한 가정과 결론만 정확히 알면 내부 증명을 당장 할 필요는 없다. 5분 이상 막히면 메모에 단원 ID와 막힌 줄을 남긴다. Well-definedness의 증명은 선택 사항이다.",
  "lessons": [
    {
      "id": "sound-01-skeleton",
      "title": "목표 증명 Skeleton",
      "stage": "MAIN · 먼저 읽기",
      "goal": "Soundness Lemma를 블랙박스로 호출해 전체 증명을 완성한다.",
      "exercise": "**Target.** \\(\\Gamma\\vdash A\\Rightarrow\\Gamma\\models A\\).\n대우로 증명하라. 다음 골격의 빈칸을 채워라.\n(1) \\(\\Gamma\\not\\models A\\) ⇒ ______ (counterexample)\n(2) \\(\\mathcal B_0=\\operatorname{Init}(\\Gamma,A)\\) ⇒ ______\n(3) 임의의 유한 tableau 전개를 따라 ______가 유지된다. 어떤 Lemma를 호출하는가?\n(4) 만족 가능한 branch는 ______이다.\n(5) 모든 유한 tableau가 ______이므로 \\(\\Gamma\\nvdash A\\).\n예제 입력: \\(\\Gamma=\\{(\\exists x)Px\\}, A=Pa\\).\n\\(D=\\{1,2\\}, F(P)=\\{2\\}, F(a)=1\\). 초기 branch를 쓰고 왜 닫힐 수 없는지 예상하라.",
      "solution": "입력 해석 I는 전제를 참, 결론을 거짓으로 만든다.\n\\[\n\\operatorname{Init}(\\Gamma,A)=\\{t:(\\exists x)Px,f:Pa\\}\n\\]\n(1) 반례 I 존재. (2) 초기 branch를 I가 만족. (3) Soundness Lemma로 적어도 하나의 satisfiable branch 존재가 보존. (4) open. (5) open.\n예: fresh c를 추가할 때 F(c)를 2로 정하면 t:Pc가 참이고 f:Pa도 유지된다.",
      "theory": "**Contract.** Soundness Lemma: 한 branch를 만족하는 I와 합법적인 한 번의 rule application이 입력이면, 확장된 가지 중 하나와 이를 만족하는 I'가 존재한다.\n**Contract.** Satisfiable branch is open: \\(\\exists I\\,I\\models\\mathcal B\\Rightarrow\\mathcal B\\text{ is open}\\).\n**Def.** \\(\\Gamma\\vdash A\\) iff 유한한 closed tableau가 존재한다.",
      "proof": "전개 횟수에 대한 귀납법. 초기 tableau는 counterexample로 만족된다. 어떤 단계에 만족 가능한 가지가 있다고 하자. 그 가지가 아닌 곳을 전개하면 그대로 남고, 그 가지를 전개하면 Soundness Lemma로 만족 가능한 자식 가지를 얻는다. 따라서 모든 유한 전개에 open branch가 있다. closed tableau는 존재하지 않는다. 대우로 결론.",
      "key": "지금은 이 골격을 재현하는 것이 목표. 02–07은 호출한 보조정리를 이해하거나 직접 증명해야 할 때 방문한다. Completion이나 Truth Lemma는 사용하지 않는다."
    },
    {
      "id": "sound-02-open",
      "title": "Satisfiable Branch is Open",
      "stage": "HELPER · 사용법만",
      "goal": "진릿값의 유일성이 왜 충돌 검사를 대신하는지 설명한다.",
      "exercise": "입력: \\(\\mathcal B=\\{t:Pa,f:Qb,t:(Pa\\land Qc)\\}\\), \\(I\\models\\mathcal B\\).\n(1) I의 구체적인 D,F를 몰라도 open이라고 할 수 있는가?\n(2) f:Pa도 포함한다면 무엇이 모순인가?\n(3) \\(\\{t:(Pa\\land Qa),f:Pa\\}\\)는 open인가? satisfiable인가?",
      "solution": "(1) 가능. (2) 고정된 I에서 같은 sentence Pa가 참이면서 거짓일 수 없다.\n(3) 아직 동일 formula에 반대 sign이 없으므로 open이지만 unsatisfiable이다. t-∧를 적용하면 닫힌다.",
      "theory": "**Contract.** 입력: 하나의 I가 branch 전체를 만족. 출력: 그 branch는 open.\n\\[\nI\\models\\mathcal B\\Rightarrow\n\\nexists C\\,(t:C\\in\\mathcal B\\land f:C\\in\\mathcal B)\n\\]\nWell-defined semantics: 고정된 I와 s에서 각 formula에는 유일한 진릿값이 대응한다. Sentence는 free variable이 없으므로 s와 무관하다.",
      "proof": "닫혔다면 t:C와 f:C가 함께 있다. 그런데 같은 I가 두 sign을 모두 만족하므로 C가 참이면서 거짓이어야 한다. 모순. 진릿값의 존재성과 유일성은 재귀적 semantics로 이미 정당화되었다고 사용한다.",
      "key": "Open의 역은 성립하지 않는다. Well-definedness 내부의 unique readability, degree recursion은 지금 증명하지 않는다."
    },
    {
      "id": "sound-03-agreement",
      "title": "Lemma 1 · Interpretation Agreement",
      "stage": "HELPER · HW7 Q2",
      "goal": "fresh constant의 해석을 바꾸어도 기존 branch가 유지되는 이유를 사용한다.",
      "exercise": "입력: \\(D=\\{1,2\\}, F(P)=\\{1\\}, F(a)=F(c)=1\\).\n\\[\n\\mathcal B=\\{t:Pa,f:(\\forall x)Px\\}\n\\]\nF'(c)=2로만 변경한다. (1) Pa와 전칭식의 진릿값은 변하는가? (2) Pc의 진릿값은? (3) a를 2로 변경하면?",
      "solution": "Pa는 참, 전칭식은 거짓으로 유지된다. Pc만 참에서 거짓으로 변경된다. a를 바꾸면 기존 t:Pa가 깨진다.",
      "theory": "**Lemma 1 (HW7).** 같은 D에서 I₁,I₂가 A에 등장하는 모든 constant와 predicate를 동일하게 해석하고, s₁,s₂가 A의 모든 free variable에서 일치하면\n\\[\nI_1,s_1\\models A\\Leftrightarrow I_2,s_2\\models A.\n\\]\nFresh c는 현재 branch 어디에도 등장하지 않는 constant 기호다. 새로운 domain element일 필요가 없다.",
      "proof": "선택 증명: degree에 대한 귀납법. Atomic case는 해당 항의 해석 및 predicate가 동일하다. 연결사는 IH. 양화사에서 두 assignment의 x를 동일한 d로 변경하면 몸체의 모든 free variable에서 일치하므로 IH를 적용한다. 모든 d 또는 어떤 d에 대한 조건이 동일하다.",
      "key": "Soundness에서는 이 정리를 이용해 I'가 기존 branch 전체를 만족한다는 첫 번째 의무를 처리한다."
    },
    {
      "id": "sound-04-substitution",
      "title": "Lemma 2* · Semantic Substitution",
      "stage": "HELPER · HW7",
      "goal": "문법적 치환과 의미론적 assignment 변경을 서로 연결한다.",
      "exercise": "입력: \\(D=\\{1,2\\},F(a)=2,F(P)=\\{2\\},F(Q)=\\{1,2\\},s(x)=1\\).\n\\(A=Px\\land Qx\\).\n(1) \\(A_x(a)\\)를 구하라. (2) \\(I,s\\models A_x(a)\\)인가?\n(3) \\(I,s[x\\mid F(a)]\\models A\\)인가? (4) bound x도 바꾸어야 하는가?",
      "solution": "\\(A_x(a)=Pa\\land Qa\\)이고 참이다. s에서 x의 값만 2로 바꾸면 원래 A도 참이다. bound occurrence는 바꾸지 않는다.",
      "theory": "**Lemma 2* (HW7).** 임의의 formula A, interpretation I, assignment s, constant a에 대해\n\\[\nI,s\\models A_x(a)\\Leftrightarrow I,s[x\\mid F(a)]\\models A.\n\\]",
      "proof": "선택 증명: degree induction. 원자식에서 각 term의 치환 후 denotation과 수정 assignment에서의 원래 denotation이 같다. 연결사는 IH. 양화사가 x를 bind하면 해당 부분의 치환은 하지 않고 x-variant 집합도 동일하다. 다른 변수 y를 bind하면 x와 y에 대한 assignment 갱신은 교환 가능하므로 모든 d 또는 어떤 d에 대해 IH를 적용한다.",
      "key": "Rule이 추가하는 것은 sentence A_x(c). 의미론이 제공하는 것은 witness에서 몸체 A의 satisfaction. 이 간격을 Lemma 2*가 연결한다."
    },
    {
      "id": "sound-05-connectives",
      "title": "Connective rules · HW7 Q1",
      "stage": "IMPLEMENT · 두 분기",
      "goal": "t-∧와 f-∧에서 같은 I가 유지되는 이유를 증명한다.",
      "exercise": "(a) 입력 \\(\\mathcal B=\\{t:(Pa\\land Qa),f:Ra\\}\\), \\(D=\\{1\\},F(a)=1,F(P)=F(Q)=D,F(R)=\\varnothing\\). t-∧를 적용하고 출력 I'와 B'를 구하라.\n(b) 입력 \\(\\mathcal B=\\{f:(Pa\\land Qa),t:Pa\\}\\), \\(F(P)=D,F(Q)=\\varnothing\\). f-∧의 두 branch 중 I가 만족하는 것을 찾아라.\n(c) 왜 모든 branch를 만족할 필요가 없는가?",
      "solution": "(a) B에 t:Pa,t:Qa를 추가. I'=I. (b) f:Qa 쪽은 만족, f:Pa 쪽은 닫힘. (c) 한 가지라도 만족 가능하면 tableau는 closed가 아니다.",
      "theory": "**Contract.** t: (A∧B) → 같은 가지에 t:A,t:B. f: (A∧B) → f:A 또는 f:B의 두 가지.\n\\[\nI\\models\\mathcal B\\Rightarrow\\exists\\mathcal B'\\, I\\models\\mathcal B'\n\\]",
      "proof": "t-∧: I가 conjunction을 참으로 만들면 두 conjunct가 모두 참이다. f-∧: 적어도 하나의 conjunct가 거짓이므로 해당 branch를 선택한다. 기존 signed sentence들은 동일한 I에서 모두 참이다. 두 경우 I'=I로 충분하다. 다른 PL rule도 truth-functional semantics로 같은 방법을 쓴다.",
      "key": "기존 것과 새 조건을 동일한 I가 동시에 만족하면 충돌 검사는 필요 없다. HW7 Q1."
    },
    {
      "id": "sound-06-any",
      "title": "Any Constant Rules · t∀, f∃",
      "stage": "IMPLEMENT · I 유지",
      "goal": "두 전칭적 조건에 대해 아무 constant를 써도 안전함을 증명한다.",
      "exercise": "입력: \\(D=\\{1,2\\},F(P)=D,F(Q)=\\varnothing,F(a)=1,F(b)=2\\).\n\\[\n\\mathcal B=\\{t:(\\forall x)Px,f:(\\exists x)Qx\\}\n\\]\n(1) t-∀를 a로, f-∃를 b로 적용하고 새 signed sentence를 써라.\n(2) I를 바꿔야 하는가? (3) 임의의 몸체 A로 일반화하라.",
      "solution": "추가되는 식은 t:Pa, f:Qb. 모든 domain element가 P를 만족하고 Q를 만족하는 대상은 없으므로 같은 I가 확장된 branch를 만족한다.",
      "theory": "**Rule.** \\(t:(\\forall x)A\\to t:A_x(a)\\), \\(f:(\\exists x)A\\to f:A_x(a)\\).\na는 임의의 constant. I'=I.\n사용할 도구는 quantifier semantics와 Lemma 2*이다.",
      "proof": "t-∀에서 모든 d에 대해 \\(I,s[x\\mid d]\\models A\\). 특히 d=F(a). Lemma 2*로 \\(I,s\\models A_x(a)\\). f-∃에서는 모든 d에 대해 불만족이므로 동일한 논리로 \\(I,s\\not\\models A_x(a)\\). 기존 branch는 I에서 그대로 만족된다.",
      "key": "아무 이름을 사용해도 되는 이유: 모든 대상에 대한 정보를 이미 갖고 있기 때문이다."
    },
    {
      "id": "sound-07-fresh",
      "title": "Fresh Constant Rules · t∃, f∀",
      "stage": "IMPLEMENT · HW7 Q2–Q3",
      "goal": "witness에 이름을 붙여 기존 조건과 새 조건을 동시에 만족시킨다.",
      "exercise": "입력: \\(D=\\{1,2\\},F(P)=F(Q)=\\{2\\},F(a)=1,F(c)=1,F(d)=2\\).\n\\[\n\\mathcal B=\\{t:(\\exists x)Px,f:Pa,f:(\\forall x)Qx\\}\n\\]\n(1) fresh c로 t-∃를 적용하고 F₁(c)를 구하라. (2) fresh d로 f-∀를 적용하고 F₂(d)를 구하라.\n(3) domain, predicates, a, c, d의 값이 각각 어떻게 변했는가?\n(4) c 대신 a를 사용하면 어떤 문제가 생기는가?",
      "solution": "t:Pc를 추가하고 F₁(c)=2로 변경. f:Qd를 추가하고 F₂(d)=1로 변경. D와 P,Q,a는 불변이며 이후 c도 유지된다. a를 t-∃에 쓰면 t:Pa와 f:Pa가 함께 생겨 잘못 닫힌다.",
      "theory": "**Contract.** \\(t:(\\exists x)A\\to t:A_x(c)\\), \\(f:(\\forall x)A\\to f:A_x(c)\\). c는 현재 가지에 없는 fresh constant.\n\\(I'=\\langle D,F'\\rangle\\): witness d에 대해 F'(c)=d, 다른 해석은 동일.\n증명 의무: (i) I'가 기존 B를 만족 (ii) I'가 새 signed sentence를 만족.",
      "proof": "f-∀ (HW7 Q2–Q3): A를 만족하지 않는 witness d를 선택한다. F'(c)=d로 변경한다. c는 B의 어떤 formula에도 없으므로 Lemma 1로 기존 B의 모든 sign이 유지된다 (Q2). c는 몸체 A에도 없으므로 \\(I',s[x\\mid d]\\not\\models A\\). Lemma 2*로 \\(I',s\\not\\models A_x(c)\\); sentence이므로 f:A_x(c)가 I'에서 참이다 (Q3). t-∃도 같은 방법으로 만족하는 witness를 고르면 된다.",
      "key": "Fresh는 이름에 대한 문법적 조건. 대상은 기존 domain의 원소이며 새로운 값일 필요가 없다. I'는 B의 모든 조건을 만족한다."
    },
    {
      "id": "sound-08-assemble",
      "title": "Soundness Lemma + Theorem 조립",
      "stage": "TARGET · 복습 시험",
      "goal": "힌트 없이 전체 증명과 rule case 분류를 작성한다.",
      "exercise": "(1) Soundness Lemma의 정확한 가정과 결론을 쓰고 ∧의 두 경우 및 네 quantifier rule을 증명하라.\n(2) Lemma 1과 2*를 호출한 위치를 표시하라.\n(3) Soundness Theorem을 대우와 전개 횟수 induction으로 증명하라.\n(4) 왜 completed tableau가 필요 없는가?",
      "solution": "∧의 두 경우와 t-∀, f-∃에서는 동일한 I. t-∃, f-∀에서는 fresh constant만 witness로 수정한 I'. 각 경우 확장된 가지 하나가 만족 가능하다. 05–07의 증명을 조립한다.\n반례에서 출발하여 유한 전개마다 만족 가능한 가지를 하나 보존하고 02로 open을 얻는다. 01의 골격을 완성한다.",
      "theory": "**Soundness Lemma.** 합법적 한 번의 tableau rule은 branch satisfiability를 보존한다.\n**Soundness Theorem.**\n\\[\n\\Gamma\\vdash A\\Rightarrow\\Gamma\\models A.\n\\]",
      "proof": "전체 proof는 01의 induction과 05–07의 case analysis를 합친 것이다. 그 가지가 아닌 곳을 전개하는 경우도 induction step에 명시한다. 만족 가능한 가지의 존재와 closed tableau의 정의가 모순되므로 유한한 closed proof가 없다.",
      "key": "완료 기준: 스켈레톤 5단계, rule별 I/I' 선택, fresh case의 두 증명 의무를 자료 없이 설명할 수 있으면 된다."
    }
  ]
};
