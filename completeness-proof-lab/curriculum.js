window.STUDY_LAB = {
  "id": "completeness-proof-lab",
  "pageTitle": "FOL Completeness · Proof Skeleton Lab",
  "subjectLabel": "HSS105 · COMPLETENESS",
  "sidebarTitle": "Completeness Proof Skeleton",
  "sidebarDescription": "반례를 구성하는 proof skeleton",
  "heroTitle": "Completeness Theorem",
  "heroSubtitle": "Proof Skeleton Lab",
  "description": "목표는 FOL Completeness Theorem을 스스로 증명하는 것. HW7 Q4–Q6와 Week 14의 Truth Lemma에 맞춰 설계했다. 먼저 01에서 보조정리를 호출하는 전체 흐름을 보고, 막힌 지점만 보충한다. 유한한 전제 집합과 sentence, 등호·함수 기호 없는 수업 언어를 대상으로 하며 constant는 가산 무한하다.",
  "roadmap": [
    "01 목표 스켈레톤",
    "02–04 보조 스펙",
    "05–07 Truth Lemma 구현",
    "08 전체 조립"
  ],
  "insight": "Completeness에서는 임의의 open branch가 아니라 completed open branch가 필요하다. 무한 전개 및 공정성의 세부 증명은 02에서 선택적으로 읽는다. 먼저 Lemma의 스펙만 사용해 전체 목표를 이해한다.",
  "lessons": [
    {
      "id": "comp-01-skeleton",
      "title": "목표 증명 Skeleton",
      "stage": "MAIN · 먼저 읽기",
      "goal": "Truth Lemma를 블랙박스로 사용하여 completeness 전체 흐름을 재현한다.",
      "exercise": "**Target.** \\(\\Gamma\\models A\\Rightarrow\\Gamma\\vdash A\\).\n대우에서 다음 빈칸을 채워라.\n(1) \\(\\Gamma\\nvdash A\\) ⇒ 유한한 ______가 없다.\n(2) 공정한 방식으로 ______ tableau를 구성한다.\n(3) 그 안에서 ______ branch를 선택한다.\n(4) 해당 branch로부터 ______ interpretation을 구성한다.\n(5) ______ Lemma를 호출해 초기 signed sentence들이 만족됨을 얻는다.\n(6) 따라서 ______.\n예제 입력: \\(\\Gamma=\\{Pa\\},A=Qa\\). 초기 branch에서 반례를 구성해 보라.",
      "solution": "(1) closed tableau (2) completed (3) completed open (4) induced (5) Truth (6) \\(\\Gamma\\not\\models A\\).\n예제: B={t:Pa,f:Qa}. \\(D=\\mathrm{Const},F(k)=k,F(P)=\\{a\\},F(Q)=\\varnothing\\). Pa는 참이고 Qa는 거짓이다.",
      "theory": "**Contract.** Fair completion: 유한한 closed deduction이 없으면 공정하게 완성된 open branch를 얻을 수 있다 (무한일 수 있음).\n**Contract.** Truth Lemma: completed open B와 induced I를 입력하면 모든 signed sentence를 I가 만족한다.",
      "proof": "공정한 tableau에서 open branch B를 선택한다. induced I를 만들고 Truth Lemma를 적용한다. 초기 signed sentence들은 B에 포함되므로 I가 Γ의 모든 문장을 참, A를 거짓으로 만든다. 대우가 성립한다.",
      "key": "Soundness는 반례를 보존하고 Completeness는 branch에서 반례를 생성한다. 02–07은 막힐 때만 펼친다."
    },
    {
      "id": "comp-02-completion",
      "title": "Completed & Open · Fairness",
      "stage": "HELPER · 무한 전개",
      "goal": "completion의 스펙과 유한 종료의 차이를 이해한다.",
      "exercise": "(a) \\(\\{t:(Pa\\land Qa),f:Pa\\}\\)는 open인가, completed인가?\n(b) 언어의 상수가 \\(a_0,a_1,\\ldots\\)일 때 \\(\\{t:(\\forall x)Px,f:Qa_0\\}\\)를 공정하게 확장하라.\n(c) t:Pa₀만 추가하고 멈추면 completed인가?\n(d) 왜 \\(\\Gamma\\nvdash A\\)에서 completed open branch를 선택할 수 있는가?",
      "solution": "(a) open이지만 incomplete; t-∧를 적용하면 닫힌다.\n(b) t:Pa₀, t:Pa₁, t:Pa₂,…를 계속 추가한다. 모든 aᵢ에 대한 요구가 처리된 무한 branch는 completed open이다.\n(c) 아니다. 다른 상수도 처리해야 한다.\n(d) 유한한 closed proof가 없다는 조건과 공정한 전개를 사용한다.",
      "theory": "**Contract.** Completed open branch는 connective의 필요한 성분, t-∀와 f-∃의 모든 constant instance, f-∀와 t-∃의 적어도 한 witness instance를 포함한다 (fresh rule은 합법적으로 적용).\n공정성: 살아 있는 가지의 모든 적용 의무를 언젠가 처리한다.",
      "proof": "선택 증명 아이디어 (HW7의 완료 가정 보충): countable syntax와 constants를 열거한다. 각 유한 단계에서 아직 열린 가지들의 의무를 공정하게 스케줄하고, closed branch는 멈춘다. 유한 분기 트리에서 모든 가지가 유한하게 닫혔다면 König's Lemma에 의해 트리는 유한하고 closed proof가 된다. 그러한 proof가 없으므로 유한하게 완료된 open branch가 있거나, 공정한 전개에서 무한 open path가 존재한다. 이 path의 모든 의무는 결국 처리되므로 completed이다.",
      "key": "무한 전개 자체는 반례가 아니다. 공정한 completion과 open이 함께 필요하다. 더 깊은 공정성 공부는 기존 Completed Tableau Study Lab에서 보충."
    },
    {
      "id": "comp-03-induced",
      "title": "Induced Interpretation · 모델 만들기",
      "stage": "HELPER · HW7 Q4",
      "goal": "positive atomic sentence에서 interpretation을 추출한다.",
      "exercise": "입력: open branch \\(\\mathcal B=\\{t:Pa,t:Pb,f:Pc,t:Rab,f:Rba\\}\\).\n(1) D와 F(a),F(b),F(c)를 정하라. (2) F(P),F(R)를 정하라. (3) negative sign도 모두 만족하는가?\n(4) D를 branch에 등장한 상수만으로 제한하는 것이 수업의 정의인가?",
      "solution": "\\(D=\\mathrm{Const}, F(k)=k\\) (모든 k).\n\\(F(P)=\\{a,b\\},F(R)=\\{(a,b)\\}\\).\nc는 F(P)에 없고 (b,a)는 F(R)에 없으므로 두 f-sign도 만족한다.\n수업 정의는 branch의 상수만이 아니라 전체 constant 집합을 사용한다.",
      "theory": "**Def. (HW7)** \\(I_{\\mathcal B}=\\langle D,F\\rangle\\), \\(D=\\mathrm{Const}\\), \\(F(a)=a\\).\n\\[\nF(P)=\\{(a_1,\\ldots,a_n):t:Pa_1\\ldots a_n\\in\\mathcal B\\}.\n\\]\n등장하지 않는 predicate는 임의로 적절하게 해석할 수 있다 (예: 공집합).",
      "proof": "원자식의 truth는 해당 tuple의 membership으로 결정된다. t-sign은 정의상 포함된다. f-sign이면 open이므로 대응하는 t-sign이 없고 tuple이 포함되지 않는다. 이것이 Truth Lemma의 base case이다.",
      "key": "일반 interpretation에서는 이름이 같은 값을 가리켜도 된다. 여기서는 반례를 얻기 위해 특별히 identity interpretation을 선택한다."
    },
    {
      "id": "comp-04-naming",
      "title": "Lemma 3 · 이름으로 양화사 검사",
      "stage": "HELPER · 스펙",
      "goal": "모든 domain element가 이름을 갖는 조건을 왜 요구하는지 이해한다.",
      "exercise": "\\(D=\\{1,2,3\\},F(P)=\\{1,2\\}\\). 모든 constant가 1 또는 2만 가리킨다고 하자.\n(1) 모든 Pa가 참인가? (2) \\((\\forall x)Px\\)는 참인가?\n(3) F(c)=3인 c를 확보하면 어떻게 달라지는가?\n(4) induced interpretation에서는 왜 모든 대상을 이름으로 검사할 수 있는가?",
      "solution": "(1) 참 (2) 거짓 (3) Pc가 거짓이므로 실패를 instance로 발견한다. (4) D=Const이고 F(a)=a여서 모든 원소에 이름이 있다.",
      "theory": "**Lemma 3 (HW7).** C가 모든 domain element를 지칭하는 상수 집합이라면\n\\[\nI,s\\models(\\forall x)A\\Leftrightarrow\n\\forall c\\in C,\\ I,s\\models A_x(c)\n\\]\n\\[\nI,s\\models(\\exists x)A\\Leftrightarrow\n\\exists c\\in C,\\ I,s\\models A_x(c).\n\\]\n**Dependency: Lemma 2*.** \\(I,s\\models A_x(c)\\Leftrightarrow I,s[x\\mid F(c)]\\models A\\).",
      "proof": "양화사 semantics에서 모든 d 또는 어떤 d에 대한 modified assignment를 조사한다. 모든 d가 F(c)인 c를 가지므로 d에 대한 양화와 c에 대한 양화가 동치다. 각 경우 Lemma 2*를 사용하여 instance의 satisfaction으로 바꾼다.",
      "key": "Lemma 2*의 예제와 증명은 Soundness Lab 04와 같은 스펙이다. 이름이 없는 대상이 있다면 일반 interpretation에서 instance 검사만으로 전칭을 보일 수 없다."
    },
    {
      "id": "comp-05-degree",
      "title": "Truth Lemma · Degree induction",
      "stage": "IMPLEMENT · HW7 Q4",
      "goal": "왜 일반 structural IH보다 degree IH가 필요한지 이해한다.",
      "exercise": "\\(A=(\\forall x)(Px\\land Qx)\\).\n(1) A와 \\(Px\\land Qx\\), \\(Pa\\land Qa\\)의 degree를 각각 구하라.\n(2) Pa∧Qa는 A의 직접 subformula인가?\n(3) IH가 모든 더 낮은 degree의 sentence에 대해 성립한다고 하면 instance에 적용할 수 있는가?\n(4) 03의 induced interpretation으로 Q4의 원자식 두 sign을 증명하라.",
      "solution": "degree는 2,1,1. Pa∧Qa는 직접 subformula가 아니다. 그러나 degree가 작으므로 IH를 적용할 수 있다.\nQ4: t:P a₁…aₙ이면 tuple이 F(P)에 속한다. f-sign이면 open으로 t-sign이 없으므로 tuple이 F(P)에 속하지 않는다.",
      "theory": "**Degree.** atomic =0; negation, quantifier는 body degree+1; binary는 두 degree의 max+1.\n\\[\nd(A_x(a))=d(A)<d((\\forall x)A).\n\\]\n**IH.** 모든 더 낮은 degree의 sentence C에 대해 t:C는 참이고 f:C는 거짓이다 (해당 sign이 B에 있을 때).",
      "proof": "치환은 free individual symbol만 바꾸므로 logical connective와 quantifier 구조를 바꾸지 않는다. 따라서 degree가 동일하다. 원자식 base case는 induced interpretation 정의와 open을 사용한다. HW7 마지막 각주가 degree induction을 택하는 이유를 설명한다.",
      "key": "IH의 범위를 정확하게 쓰면 치환된 instance를 처리할 수 있다. Well-definedness의 구조 귀납법을 다시 공부할 필요는 없다."
    },
    {
      "id": "comp-06-connectives",
      "title": "Truth Lemma · Connective case",
      "stage": "IMPLEMENT · PL 복습",
      "goal": "completed branch의 성분을 IH와 결합한다.",
      "exercise": "completed open B에 \\(t:(Pa\\land Qa)\\)와 \\(f:(Ra\\land Sa)\\)가 있다고 하자.\n(1) 어떤 signed 성분들이 반드시 B에 있는가?\n(2) IH를 사용해 각각의 compound sentence 진릿값을 증명하라.\n(3) t-∨의 경우는 두 성분이 모두 참이어야 하는가?",
      "solution": "t-∧는 t:Pa와 t:Qa가 모두 있고, f-∧는 f:Ra 또는 f:Sa 중 하나가 해당 branch에 있다. IH로 앞은 참, 뒤는 거짓이다. t-∨는 적어도 하나의 참인 성분이면 충분하다.",
      "theory": "**Contract.** Completed가 보장하는 성분 sign을 선택한다. 각 성분은 더 낮은 degree. IH로 성분의 진릿값을 확보하고 connective semantics로 원래 formula를 만족시킨다.",
      "proof": "t:(B∧C)가 있으면 completion에 의해 t:B,t:C가 있다. IH로 둘 다 참이므로 conjunction이 참. f:(B∧C)는 completion에 의해 f:B 또는 f:C가 있으므로 IH로 적어도 하나가 거짓. conjunction이 거짓. 나머지 connective도 해당 rule과 truth function을 적용한다.",
      "key": "Soundness와 방향을 반대로 혼동하지 말 것. Truth Lemma는 이미 completed인 branch의 성분을 이용해 원래 formula를 검증한다."
    },
    {
      "id": "comp-07-quantifiers",
      "title": "Truth Lemma · Quantifier case",
      "stage": "IMPLEMENT · HW7 Q5",
      "goal": "네 가지 quantifier case를 스펙으로 조립한다.",
      "exercise": "상수를 \\(a_0,a_1,\\ldots\\)로 열거한다. 다음 네 독립적인 completed open branch의 필요한 부분을 생각하자.\n(a) t:∀x Px와 모든 t:Paᵢ.\n(b) f:∀x Qx와 f:Qa₀.\n(c) t:∃x Rx와 t:Ra₁.\n(d) f:∃x Sx와 모든 f:Saᵢ.\n각 경우 induced interpretation에서 quantified sentence의 진릿값을 판정하고, Completion → IH → Lemma 3 순서로 일반화하라.",
      "solution": "(a) F(P)=D이므로 참. (b) a₀가 Q의 counterexample이므로 거짓. (c) a₁이 R의 witness이므로 참. (d) 모든 domain 원소가 S를 만족하지 않으므로 거짓. 각 예에서는 표시되지 않은 positive atom이 없다고 본다.",
      "theory": "**Truth Lemma step.** t-∀는 모든 instance 참, f-∃는 모든 instance 거짓. f-∀는 적어도 하나의 거짓 instance, t-∃는 적어도 하나의 참 instance.\n각 instance는 degree가 더 작다. Lemma 3는 induced I에서 적용 가능하다.",
      "proof": "f-∀ (Q5): f:(∀x)B가 있으면 completion으로 어떤 c에 대해 f:B_x(c)가 있다. \\(d(B_x(c))<d((\\forall x)B)\\)이므로 IH로 \\(I\\not\\models B_x(c)\\). Lemma 3에 의해 \\(I\\not\\models(\\forall x)B\\).\nt-∀: 모든 a에 대해 t:B_x(a), IH로 모두 참, Lemma 3로 전칭 참. t-∃: 어떤 c에 대해 t:B_x(c), IH와 Lemma 3로 존재 참. f-∃: 모든 a에서 f:B_x(a), IH와 Lemma 3로 존재 거짓.",
      "key": "핵심 세 호출: Completion(문법) → IH(작은 degree) → Lemma 3(의미론)."
    },
    {
      "id": "comp-08-assemble",
      "title": "Truth Lemma + Completeness 조립",
      "stage": "TARGET · HW7 Q6",
      "goal": "도움 없이 반례 추출 증명을 완성한다.",
      "exercise": "(1) induced interpretation을 정의하라.\n(2) Truth Lemma를 쓰고 base case와 양화사 네 case를 degree induction으로 증명하라.\n(3) Completeness Theorem의 대우를 증명하라.\n(4) completed open tableau와 유한 closed tableau가 동일 inference에서 공존할 수 없는 이유를 설명하라.",
      "solution": "(1) 03 (2) 05–07 (3) 01–02를 조립한다.\n(4) completed open branch의 induced I는 counterexample이고, closed tableau는 Soundness에 의해 inference가 valid임을 보장한다. 두 결론이 모순된다. Incomplete open tableau는 closed proof와 공존할 수 있다.",
      "theory": "**Truth Lemma.** Completed open B와 induced I에 대해\n\\[\nt:C\\in\\mathcal B\\Rightarrow I\\models C,\\quad\nf:C\\in\\mathcal B\\Rightarrow I\\not\\models C.\n\\]\n**Completeness Theorem.**\n\\[\n\\Gamma\\models A\\Rightarrow\\Gamma\\vdash A.\n\\]",
      "proof": "대우: \\(\\Gamma\\nvdash A\\). 공정하게 completed tableau를 구성하여 open branch B를 취한다. Induced interpretation I를 정의하고 Truth Lemma를 적용한다. B는 초기 signed sentence를 모두 포함한다. 따라서 \\(I\\models\\Gamma\\)이고 \\(I\\not\\models A\\). 반례가 있으므로 \\(\\Gamma\\not\\models A\\). 이는 원하는 정리의 대우다.",
      "key": "완료 기준: 전체 proof 6단계, induced model 정의, IH의 범위, completion과 termination의 차이를 설명할 수 있으면 된다."
    }
  ]
};
