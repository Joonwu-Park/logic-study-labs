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
      "solution": "**1. 완성된 Proof Skeleton**\n목표는 \\(\\Gamma\\vdash A\\Rightarrow\\Gamma\\models A\\)이다. 대우를 증명한다.\n(1) \\(\\Gamma\\not\\models A\\)라고 가정한다. Logical implication의 정의에 의해 counterexample I가 존재한다.\n\\[\nI\\models\\Gamma,\\qquad I\\not\\models A.\n\\]\n(2) 초기 branch를 다음과 같이 정의한다.\n\\[\n\\mathcal B_0=\\{t:C\\mid C\\in\\Gamma\\}\\cup\\{f:A\\}.\n\\]\nI는 모든 전제를 참, 결론을 거짓으로 만들므로 \\(I\\models\\mathcal B_0\\)이다.\n(3) 초기 tableau에서 적어도 하나의 satisfiable branch가 존재한다. 이제 임의의 유한 tableau 전개에 대해 rule 적용 횟수로 귀납한다. 만족 가능한 branch가 아닌 곳에 rule을 적용하면 그 branch가 그대로 남는다. 만족 가능한 branch에 적용하면 Soundness Lemma에 의해 적어도 하나의 확장된 branch가 만족 가능하다. 따라서 모든 유한 tableau에는 satisfiable branch가 존재한다.\n(4) Satisfiable Branch is Open을 호출하면 그 branch는 open이다. 하나의 interpretation이 같은 sentence를 참이면서 거짓으로 만들 수 없기 때문이다.\n(5) 따라서 모든 유한 tableau는 open이고, closed tableau가 존재하지 않는다. Deduction의 정의에 의해 \\(\\Gamma\\nvdash A\\)이다.\n\\[\n\\Gamma\\not\\models A\\Rightarrow\\Gamma\\nvdash A.\n\\]\n대우를 취하면 목표인 Soundness Theorem을 얻는다.\n\\[\n\\boxed{\\Gamma\\vdash A\\Rightarrow\\Gamma\\models A.}\n\\]\n**2. 구체적인 입력을 넣어 실행하기**\n\\[\n\\Gamma=\\{(\\exists x)Px\\},\\quad A=Pa\n\\]\n\\[\nD=\\{1,2\\},\\quad F(P)=\\{2\\},\\quad F(a)=1.\n\\]\n2는 P를 만족하므로 \\(I\\models(\\exists x)Px\\)이다. 그러나 a가 가리키는 1은 P를 만족하지 않으므로 \\(I\\not\\models Pa\\)이다.\n\\[\n\\mathcal B_0=\\{t:(\\exists x)Px,f:Pa\\}.\n\\]\n따라서 I는 초기 branch를 만족한다.\nt-∃ rule을 fresh constant c에 적용하면\n\\[\n\\mathcal B_1=\\mathcal B_0\\cup\\{t:Pc\\}.\n\\]\nI'는 D, P, a의 해석을 유지하고 \\(F'(c)=2\\)로 정한 해석이다. c는 기존 branch에 없으므로 기존 두 sign이 유지되고, 새 식 Pc도 참이다.\n\\[\nI'\\models\\mathcal B_1.\n\\]\n따라서 이 branch는 open이다. 같은 방식으로 어떠한 유한 rule 전개에서도 적어도 하나의 만족 가능한 branch가 남는다. 이것이 추상적 Soundness Lemma의 실제 입출력이다.",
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
      "solution": "**(1) 해석의 구체적인 값을 몰라도 open임을 보일 수 있다.**\n입력은\n\\[\n\\mathcal B=\\{t:Pa,f:Qb,t:(Pa\\land Qc)\\}\n\\]\n이고 \\(I\\models\\mathcal B\\)라고 가정했다. Signed formula의 satisfaction 정의를 적용하면\n\\[\nI\\models Pa,\\quad I\\not\\models Qb,\n\\quad I\\models Pa\\land Qc.\n\\]\n일반적으로 branch가 closed라면 어떤 sentence C에 대해 t:C와 f:C가 모두 존재한다. 하지만 하나의 I가 이 둘을 모두 만족하면 \\(I\\models C\\)와 \\(I\\not\\models C\\)가 동시에 성립한다. 고정된 I에서 sentence의 truth는 유일하므로 불가능하다. 따라서 B는 open이다.\n**(2) f:Pa가 추가된다면**\n새 branch는\n\\[\n\\mathcal B'=\\mathcal B\\cup\\{f:Pa\\}.\n\\]\nI가 B'를 만족한다고 가정하면 t:Pa로부터 \\(I\\models Pa\\), f:Pa로부터 \\(I\\not\\models Pa\\)를 얻는다. 이는 모순이다. 다른 해석을 선택해도 같은 문제가 발생하므로 B'는 unsatisfiable이며 closed이다.\n**(3) 역방향은 성립하지 않는다.**\n\\[\n\\mathcal C=\\{t:(Pa\\land Qa),f:Pa\\}.\n\\]\n현재 동일 formula에 반대 sign이 없으므로 C는 open이다. 그러나 만족하는 I가 있다고 가정하면 conjunction semantics에서 \\(I\\models Pa\\)를 얻고, f:Pa에서 \\(I\\not\\models Pa\\)를 얻는다. 따라서 C는 unsatisfiable이다.\n실제로 t-∧ rule을 적용하면\n\\[\n\\mathcal C'=\\mathcal C\\cup\\{t:Pa,t:Qa\\}\n\\]\n이고 t:Pa와 f:Pa가 충돌하여 닫힌다.\n결론: satisfiable이면 반드시 open이지만, incomplete open branch가 반드시 satisfiable인 것은 아니다. Well-definedness의 내부 증명은 여기서 호출하지 않아도 된다.",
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
      "solution": "**입력 해석과 수정된 해석**\n\\[\nD=\\{1,2\\},\\quad F(P)=\\{1\\},\\quad F(a)=F(c)=1.\n\\]\nI'는 같은 D에서 \\(F'(c)=2\\)만 변경한 해석이다.\n**(1) 기존 branch의 두 formula**\nPa의 진릿값은 a의 해석과 P의 해석으로 결정된다.\n\\[\nF(a)=F'(a)=1\\in F(P)=F'(P).\n\\]\n따라서 \\(I\\models Pa\\)이고 \\(I'\\models Pa\\)이다.\n전칭식 \\((\\forall x)Px\\)는 모든 d가 P를 만족하는지 검사한다. 두 해석 모두 \\(2\\notin F(P)\\)이므로\n\\[\nI\\not\\models(\\forall x)Px,\\quad I'\\not\\models(\\forall x)Px.\n\\]\n결과적으로\n\\[\nI\\models\\mathcal B,\\qquad I'\\models\\mathcal B.\n\\]\n**(2) Pc의 변화**\n수정 전에는 \\(F(c)=1\\in F(P)\\)이므로 \\(I\\models Pc\\).\n수정 후에는 \\(F'(c)=2\\notin F'(P)\\)이므로 \\(I'\\not\\models Pc\\).\n이는 Lemma 1과 모순되지 않는다. Pc에는 변경된 constant c가 실제로 등장하므로 Lemma 1의 가정이 성립하지 않는다.\n**(3) a를 2로 바꾸는 경우**\n이제 Pa에 실제로 등장하는 a를 변경하면 \\(2\\notin F(P)\\)이므로 Pa가 거짓이 된다. 기존 t:Pa를 보존할 수 없다.\n**일반화: Lemma 1 호출**\nfresh c는 기존 branch의 어느 formula에도 등장하지 않는다. 따라서 c의 해석만 변경하면 기존 formula가 사용하는 모든 constant와 predicate에 대해 두 해석이 일치한다. 동일한 assignment를 사용하면 free variable에 대해서도 일치한다. Lemma 1에 의해 모든 기존 signed sentence의 진릿값이 보존된다. 이것이 fresh rule의 첫 번째 증명 의무를 해결한다.",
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
      "solution": "**(1) Syntactic substitution**\n\\[\nA=Px\\land Qx,\\qquad A_x(a)=Pa\\land Qa.\n\\]\n두 x는 모두 free occurrence이므로 둘 다 constant a로 치환한다.\n**(2) 치환한 식을 원래 assignment에서 평가한다.**\n원래 s(x)는 1이지만 Pa와 Qa에는 변수가 없다. constant a의 해석은 F(a)=2이다.\n\\[\n2\\in F(P)=\\{2\\},\\qquad\n2\\in F(Q)=\\{1,2\\}.\n\\]\n따라서 \\(I,s\\models Pa\\)이고 \\(I,s\\models Qa\\)이다. Conjunction semantics에 의해\n\\[\nI,s\\models A_x(a).\n\\]\n**(3) 원래 식을 변경한 assignment에서 평가한다.**\n\\[\ns'=s[x\\mid F(a)]=s[x\\mid 2].\n\\]\n이제 s'(x)=2이므로 Px와 Qx 모두 참이다.\n\\[\nI,s'\\models Px\\land Qx.\n\\]\n따라서 실제 입력에서 Lemma 2*의 양쪽이 모두 참임을 확인했다.\n\\[\nI,s\\models A_x(a)\n\\Leftrightarrow I,s[x\\mid F(a)]\\models A.\n\\]\n참고로 원래 s에서는 s(x)=1이고 \\(1\\notin F(P)\\)이므로 \\(I,s\\not\\models A\\)이다. 즉 치환 전후에 동일한 assignment를 사용하면 일반적으로 동치가 아니다.\n**(4) bound occurrence는 치환하지 않는다.**\n예를 들어 \\(B=Px\\land(\\forall x)Qx\\)라면\n\\[\nB_x(a)=Pa\\land(\\forall x)Qx.\n\\]\n전칭식 안의 x는 해당 quantifier가 독립적으로 값을 정하므로 바꾸지 않는다.\n**사용처:** 양화사의 semantics가 제공한 witness d와 \\(F(c)=d\\)를 이용하면, modified assignment에서 몸체가 참 또는 거짓이라는 사실을 tableau에 추가할 sentence \\(A_x(c)\\)의 truth로 옮길 수 있다.",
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
      "solution": "**(a) t-∧의 입력과 출력**\n\\[\n\\mathcal B=\\{t:(Pa\\land Qa),f:Ra\\}.\n\\]\nD={1}, F(a)=1, F(P)=F(Q)=D, F(R)=공집합이다. 따라서 Pa와 Qa는 참이고 Ra는 거짓이다. I는 B를 만족한다.\nt-∧ rule을 적용하면 하나의 확장된 branch를 얻는다.\n\\[\n\\mathcal B'=\\mathcal B\\cup\\{t:Pa,t:Qa\\}.\n\\]\n두 새 signed sentence가 모두 I에서 만족되고 기존 sign도 변하지 않으므로\n\\[\nI'=I,\\qquad I'\\models\\mathcal B'.\n\\]\n**(b) f-∧의 입력과 출력**\n\\[\n\\mathcal C=\\{f:(Pa\\land Qa),t:Pa\\}.\n\\]\nF(P)=D, F(Q)=공집합이므로 Pa는 참, Qa는 거짓이고 Pa∧Qa는 거짓이다. 따라서 \\(I\\models\\mathcal C\\)이다.\nf-∧를 적용하면 다음 두 가지가 생긴다.\n\\[\n\\mathcal C_1=\\mathcal C\\cup\\{f:Pa\\},\n\\]\n\\[\n\\mathcal C_2=\\mathcal C\\cup\\{f:Qa\\}.\n\\]\n첫 번째 branch는 기존 t:Pa와 새 f:Pa가 충돌하므로 닫힌다. 두 번째 branch에서는 Qa가 거짓이므로 I가 새 sign을 만족한다.\n\\[\nI\\not\\models\\mathcal C_1,\\quad I\\models\\mathcal C_2.\n\\]\n출력은 \\((\\mathcal C_2,I)\\)이다.\n**(c) 왜 한 branch만 필요한가?**\nSoundness Lemma의 결론은 모든 확장된 branch가 만족 가능하다는 것이 아니라 적어도 하나가 만족 가능하다는 것이다. 하나의 open branch라도 있으면 tableau 전체는 closed가 될 수 없다.\n**일반 증명**\nt:(B∧C)가 I에서 만족되면 \\(I\\models B\\)와 \\(I\\models C\\)이다. 따라서 같은 I가 두 t-sign이 추가된 가지를 만족한다.\nf:(B∧C)가 만족되면 \\(I\\not\\models B\\) 또는 \\(I\\not\\models C\\)이다. 해당 f-sign을 추가한 가지를 선택하면 같은 I가 그 가지를 만족한다. 이로써 두 rule에서 satisfiability가 보존된다.",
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
      "solution": "**(1) 실제 rule application**\n\\[\n\\mathcal B=\\{t:(\\forall x)Px,f:(\\exists x)Qx\\}.\n\\]\nD={1,2}, F(P)=D이므로 모든 대상이 P를 만족한다. F(Q)=공집합이므로 Q를 만족하는 대상은 없다. 따라서 I가 B를 만족한다.\nt-∀를 a로 적용한다.\n\\[\n(Px)_x(a)=Pa,\\quad\n\\mathcal B_1=\\mathcal B\\cup\\{t:Pa\\}.\n\\]\nF(a)=1이고 \\(1\\in F(P)\\)이므로 I가 B₁을 만족한다.\nf-∃를 b로 적용한다.\n\\[\n(Qx)_x(b)=Qb,\\quad\n\\mathcal B_2=\\mathcal B_1\\cup\\{f:Qb\\}.\n\\]\nF(b)=2이고 \\(2\\notin F(Q)\\)이므로 I가 B₂도 만족한다.\n**(2) interpretation의 변화**\n\\[\nI\\models\\mathcal B,\\quad I\\models\\mathcal B_1,\\quad I\\models\\mathcal B_2.\n\\]\n두 번의 rule application에서 D, F를 변경할 필요가 없다. 이미 모든 대상에 대해 참 또는 거짓이라는 정보를 갖고 있기 때문이다.\n**(3) 임의의 몸체 A로 일반화**\nCase t-∀. B에 t:(∀x)A가 있고 \\(I\\models\\mathcal B\\)라고 하자. 임의의 assignment s에 대해 양화사 semantics로\n\\[\n\\forall d\\in D,\\ I,s[x\\mid d]\\models A.\n\\]\n상수 a를 임의로 선택하면 F(a)도 D의 원소이므로\n\\[\nI,s[x\\mid F(a)]\\models A.\n\\]\nLemma 2*에 의해 \\(I,s\\models A_x(a)\\)이다. 따라서 같은 I가 새 t-sign과 기존 B를 만족한다.\nCase f-∃. B에 f:(∃x)A가 있으면\n\\[\n\\forall d\\in D,\\ I,s[x\\mid d]\\not\\models A.\n\\]\n특히 d=F(a)를 대입하고 Lemma 2*를 사용하면 \\(I,s\\not\\models A_x(a)\\)이다. 따라서 같은 I가 새 f-sign이 추가된 branch를 만족한다. 두 경우 instance는 sentence이므로 assignment와 무관하다.",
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
      "solution": "**입력 상태**\n\\[\n\\mathcal B_0=\\{t:(\\exists x)Px,f:Pa,f:(\\forall x)Qx\\}.\n\\]\nD={1,2}, F(P)=F(Q)={2}, F(a)=F(c)=1, F(d)=2이다. P를 만족하는 대상은 2이고 Q를 만족하지 않는 대상은 1이다. 따라서 I₀는 세 signed sentence를 모두 만족한다.\n**(1) t-∃: 참인 witness에 이름 붙이기**\nt-∃ rule에 fresh c를 쓰면\n\\[\n\\mathcal B_1=\\mathcal B_0\\cup\\{t:Pc\\}.\n\\]\n기존 해석에서는 F(c)=1이라 Pc가 거짓이다. 하지만 witness 2를 선택해 c의 해석만 수정하면 된다.\n\\[\nI_1=\\langle D,F_1\\rangle,\\qquad F_1(c)=2.\n\\]\nc가 B₀에 없으므로 Lemma 1에 의해 I₁은 기존 B₀를 만족한다. 새 Pc도 \\(2\\in F_1(P)\\)이므로 참이다. 따라서 \\(I_1\\models\\mathcal B_1\\)이다.\n**(2) f-∀: 거짓인 witness에 이름 붙이기**\n이번에는 fresh d를 사용한다.\n\\[\n\\mathcal B_2=\\mathcal B_1\\cup\\{f:Qd\\}.\n\\]\nQ가 거짓인 witness는 1이다. d의 해석만 \\(F_2(d)=1\\)로 수정한다. d는 B₁에 없으므로 Lemma 1에 의해 기존 signed sentence들이 보존된다. \\(1\\notin F_2(Q)\\)이므로 새 f:Qd도 만족된다.\n\\[\nI_2\\models\\mathcal B_2.\n\\]\n**(3) 상태 변화 추적**\n\\[\n\\begin{array}{c|ccc}\n &F_0&F_1&F_2\\\\ \\hline\na&1&1&1\\\\\nc&1&2&2\\\\\nd&2&2&1\n\\end{array}\n\\]\nD와 P,Q의 해석은 모두 그대로 유지된다. 한 번 c를 branch에 추가한 후에는 이후 fresh rule이 c의 해석을 다시 바꾸지 않는다.\n**(4) fresh가 아닌 a를 사용하면**\n잘못된 t-∃ rule로 t:Pa를 추가하면 이미 있는 f:Pa와 충돌한다. F(a)를 2로 바꾸어도 기존 f:Pa를 잃는다. 원래 branch는 만족 가능했으나 확장된 branch는 closed가 된다. 따라서 freshness 조건이 필수적이다.\n**일반 proof trace**\nt-∃에서는 A를 만족하는 witness e, f-∀에서는 A를 만족하지 않는 witness e를 선택한다. fresh c에 대해 F'(c)=e로 정의한다.\n첫째, c가 기존 B에 없으므로 Lemma 1로 \\(I'\\models\\mathcal B\\).\n둘째, c는 몸체 A에도 없으므로 witness assignment에서 A의 기존 satisfaction 또는 non-satisfaction도 Lemma 1로 유지된다. Lemma 2*로 이를 \\(A_x(c)\\)의 truth 또는 falsity로 바꾼다.\n따라서 I'가 기존 B와 새 sign을 동시에 만족한다.",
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
      "solution": "**Part 1. Soundness Lemma — 완성된 증명**\n유한한 sentence branch B와 해석 I에 대해 \\(I\\models\\mathcal B\\)라고 하자. B에 합법적인 tableau rule을 한 번 적용하면, 확장된 branch 중 적어도 하나 B'와 해석 I'가 존재하여 \\(I'\\models\\mathcal B'\\)이다.\n이하 X,Y는 sentence, quantifier의 몸체는 C, s는 임의의 assignment이다.\n**Case 1. t-∧**\nt:(X∧Y)가 B에 있으면 X,Y가 모두 I에서 참이다. 따라서 \\(\\mathcal B'=\\mathcal B\\cup\\{t:X,t:Y\\}\\)를 I가 만족한다.\n**Case 2. f-∧**\nf:(X∧Y)가 있으면 X 또는 Y가 I에서 거짓이다. X가 거짓이면 \\(\\mathcal B\\cup\\{f:X\\}\\), Y가 거짓이면 \\(\\mathcal B\\cup\\{f:Y\\}\\)를 선택한다. 해당 가지를 I가 만족한다.\n나머지 connective도 동일한 truth-functional 방식이다. t-¬는 f:X, f-¬는 t:X를 추가한다. t-∨에서는 참인 성분을 선택하고 f-∨에서는 두 거짓 성분을 추가한다. t-⊃에서는 f:X 또는 t:Y 중 만족되는 쪽을 선택하고, f-⊃에서는 t:X와 f:Y를 추가한다. ↔를 원시 연결사로 사용한다면 t-↔는 두 성분의 sign이 같은 쪽, f-↔는 sign이 다른 쪽을 택한다. 이 모든 경우 I'=I이다.\n**Case 3. t-∀**\nt:(∀x)C가 B에 있으면 모든 e∈D에 대해 \\(I,s[x\\mid e]\\models C\\)이다. 임의의 constant a에 대해 e=F(a)를 대입한다. Lemma 2*에 의해\n\\[\nI,s\\models C_x(a).\n\\]\n따라서 같은 I가 \\(\\mathcal B\\cup\\{t:C_x(a)\\}\\)를 만족한다.\n**Case 4. f-∃**\nf:(∃x)C가 있으면 모든 e∈D에 대해 \\(I,s[x\\mid e]\\not\\models C\\)이다. e=F(a)를 대입하고 Lemma 2*를 사용하면\n\\[\nI,s\\not\\models C_x(a).\n\\]\n따라서 같은 I가 \\(\\mathcal B\\cup\\{f:C_x(a)\\}\\)를 만족한다.\n**Case 5. t-∃**\nt:(∃x)C가 있으면 어떤 e∈D에 대해 \\(I,s[x\\mid e]\\models C\\)이다. fresh constant c를 선택하고 \\(I'=\\langle D,F'\\rangle\\)를 구성한다.\n\\[\nF'(c)=e,\\quad F'|_{\\mathrm{Const}\\setminus\\{c\\}}=F|_{\\mathrm{Const}\\setminus\\{c\\}}.\n\\]\n모든 predicate 해석도 그대로 둔다.\n기존 branch: c가 B에 없으므로 Lemma 1로 \\(I'\\models\\mathcal B\\).\n새 formula: c가 C에도 없으므로 Lemma 1로 \\(I',s[x\\mid e]\\models C\\).\nLemma 2*로\n\\[\nI',s\\models C_x(c).\n\\]\n따라서 \\(I'\\models\\mathcal B\\cup\\{t:C_x(c)\\}\\)이다.\n**Case 6. f-∀**\nf:(∀x)C가 있으면 어떤 e∈D에 대해 \\(I,s[x\\mid e]\\not\\models C\\)이다. fresh c의 해석만 F'(c)=e로 변경한다.\nLemma 1로 기존 B의 모든 sign이 보존되어 \\(I'\\models\\mathcal B\\)이다. 또한 C에는 c가 없으므로 \\(I',s[x\\mid e]\\not\\models C\\).\nLemma 2*에 의해 \\(I',s\\not\\models C_x(c)\\). 따라서\n\\[\nI'\\models\\mathcal B\\cup\\{f:C_x(c)\\}.\n\\]\n양화사 rule의 모든 instance는 sentence이다. 이상의 각 case에서 적어도 하나의 확장된 branch가 만족 가능하므로 Soundness Lemma가 성립한다.\n**Part 2. Soundness Theorem — 완성된 증명**\n\\[\n\\Gamma\\vdash A\\Rightarrow\\Gamma\\models A.\n\\]\n대우로 증명한다. \\(\\Gamma\\not\\models A\\)라고 하자. 어떤 I₀가 Γ를 만족하고 A를 만족하지 않는다. 따라서 초기 branch\n\\[\n\\mathcal B_0=\\{t:C\\mid C\\in\\Gamma\\}\\cup\\{f:A\\}\n\\]\n를 I₀가 만족한다.\n임의의 유한 tableau 전개에 대해 rule 적용 횟수로 귀납하여 적어도 하나의 satisfiable branch가 존재함을 보인다.\nBase: 전개 0회인 초기 tableau의 유일한 branch는 만족 가능하다.\nStep: 현재 만족 가능한 branch B를 선택한다. 다른 branch에 rule을 적용하면 B가 남는다. B에 rule을 적용하면 Soundness Lemma가 만족 가능한 확장 B'의 존재를 보장한다. 따라서 invariant가 유지된다.\n그러므로 임의의 유한 tableau에는 satisfiable branch가 있다. Satisfiable Branch is Open에 의해 해당 branch에는 t:C와 f:C가 동시에 있을 수 없다. 즉 모든 유한 tableau에 open branch가 존재한다.\n따라서 closed tableau가 존재하지 않아 \\(\\Gamma\\nvdash A\\)이다. 대우를 취하면 Soundness Theorem이 성립한다.\n\\[\n\\boxed{\\Gamma\\vdash A\\Rightarrow\\Gamma\\models A.}\n\\]\n**Part 3. Completion이 필요 없는 이유**\nSoundness는 유한한 closed deduction이 존재할 수 없음을 보이는 정리다. 임의의 유한 전개에 만족 가능한 branch가 남는다는 사실만으로 충분하다. 모든 formula와 constant instance를 전개할 필요는 없다. Completion은 반대로 open branch에서 모델을 구성하는 Completeness 쪽에서 사용된다.",
      "theory": "**Soundness Lemma.** 합법적 한 번의 tableau rule은 branch satisfiability를 보존한다.\n**Soundness Theorem.**\n\\[\n\\Gamma\\vdash A\\Rightarrow\\Gamma\\models A.\n\\]",
      "proof": "전체 proof는 01의 induction과 05–07의 case analysis를 합친 것이다. 그 가지가 아닌 곳을 전개하는 경우도 induction step에 명시한다. 만족 가능한 가지의 존재와 closed tableau의 정의가 모순되므로 유한한 closed proof가 없다.",
      "key": "완료 기준: 스켈레톤 5단계, rule별 I/I' 선택, fresh case의 두 증명 의무를 자료 없이 설명할 수 있으면 된다."
    }
  ]
};
