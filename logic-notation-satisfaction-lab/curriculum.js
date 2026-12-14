window.STUDY_LAB = {
  "id": "logic-notation-satisfaction",
  "pageTitle": "Logic · Unified Notation (PL & FOL)",
  "subjectLabel": "LOGIC · PL & FOL",
  "sidebarTitle": "PL · FOL 통합 기호",
  "sidebarDescription": "최신 개인 표기 규약 · 정의와 증명 사전",
  "heroTitle": "Logic — Unified Notation",
  "heroSubtitle": "PL & FOL · 최신 통합 기호 · 2026-12-15",
  "description": "PL과 FOL의 최신 개인 표기 사전. PROP, Var, Const, Tab처럼 직관적인 집합 이름, object language와 meta-language의 구분, connective bar 연산 표기를 사용한다. Open, closed, completed 등의 성질은 자연어로 표현하고 satisfiability는 필요한 존재 명제를 직접 쓴다. 강의노트 공식 표기와 개인 약어는 구분한다.",
  "roadmap": [
    "Meta-language",
    "Syntax · PL & FOL",
    "Connective Bar · Recursion",
    "Semantics · Substitution",
    "Tableau · Properties",
    "Soundness · Completeness"
  ],
  "insight": "B는 branch, T는 tableau, u는 individual symbol, t,f는 sign과 truth value. 전체 명제변수는 PROP, S는 부분집합이다. comp.는 completed의 자연어 약어이며 별도의 성질 기호는 도입하지 않는다. 이전 Asn(I), s⊨ᵢ A, s[x|D]도 호환 표기로 유지한다.",
  "lessons": [
    {
      "id": "meta-language",
      "title": "Meta-language & Object Language",
      "stage": "NOTATION",
      "goal": "논리식 자체와 논리식에 대한 주장에 서로 다른 기호를 사용한다.",
      "exercise": "다음 식의 object-level connective와 meta-level connective를 구분하라.\n\\[\nv\\models(A\\land C)\\Leftrightarrow\n(v\\models A)\\ \\&\\ (v\\models C).\n\\]\nCompleted open tableau T를 자연어로 선언하고, FOL branch B가 satisfiable이라는 명제를 존재 양화사로 표현하라.",
      "solution": "왼쪽의 \\(\\land\\)는 WFF를 생성하는 object-level conjunction이다. 오른쪽의 \\(\\&\\)는 두 수학적 주장이 모두 성립한다는 meta-level conjunction이다. \\(\\Leftrightarrow\\)는 두 주장 사이의 동치다.\nLet \\(T\\) be a comp. open tableau.\nB가 satisfiable이라는 명제는 \\(\\exists I\\;(I\\models B)\\)이다.",
      "theory": "**Object language → Meta-language**\n\\(\\neg\\) → \\(\\mathsf{not}\\); \\(\\land\\) → \\(\\&\\); \\(\\lor\\) → \\(\\mathsf{or}\\); \\(\\supset\\) → \\(\\Rightarrow\\); \\(\\equiv\\) → \\(\\Leftrightarrow\\).\n양화사는 둘 다 \\(\\forall,\\exists\\)를 사용한다. Object language에서는 \\((\\forall x)A,(\\exists x)A\\)처럼 formula의 일부이며 meta-language에서는 \\(\\forall d\\in D,\\exists I\\)처럼 수학적 대상에 대해 양화한다.\n**Relations**\n\\(A=C\\): 문법적 동일성. \\(A:=C\\): 정의.\n\\(A\\supset C\\): material implication. \\(A\\equiv C\\): material equivalence.\n\\(\\Gamma\\models A\\): semantic implication. \\(\\Gamma\\vdash A\\): formal deduction.\n\\(\\Rightarrow,\\Leftrightarrow\\): meta-level implication, equivalence.\n\\(\\mapsto\\): 입력-출력 대응. \\(\\to\\): 함수의 정의역-공역 또는 문맥에 따른 transition.\n**Natural language abbreviations**\ncomp. = completed; open = open; closed = closed; satisfiable = satisfiable; interp. = interpretation; asn. = assignment; sent. = sentence; Def. = definition; Thm. = theorem; Pf. = proof; IH = induction hypothesis; w.r.t. = with respect to; s.t. = such that; iff = if and only if.\n성질은 자연어로 표현한다. 별도의 postfix predicate를 정의하지 않는다.\nLet \\(T\\in\\mathrm{Tab}(\\Gamma,A)\\) be a comp. open tableau.\nLet \\(B\\in\\mathrm{Br}(T)\\) be an open branch.\nSatisfiability는 \\(\\exists I\\;(I\\models B)\\) (FOL), \\(\\exists v\\;(v\\models B)\\) (PL)처럼 직접 작성한다.\n**Additional meta-notation**\n\\(\\therefore,\\because\\): therefore, because. \\(\\mathcal P(X)\\): power set. \\(Y^X\\): X에서 Y로 가는 모든 함수의 집합.",
      "proof": "예를 들어\n\\[\nv\\models(A\\supset C)\\Leftrightarrow\n((v\\models A)\\Rightarrow(v\\models C)).\n\\]\n왼쪽은 formula의 평가이고 오른쪽은 두 만족 명제의 관계다. 개인 표기 규약이므로 증명에서 처음 사용할 때 간략히 선언한다.",
      "key": "**수학적 구조는 기호로, 성질은 짧은 자연어로.** Meta-language의 \\(\\&,\\mathsf{or},\\mathsf{not}\\)은 object connective와 구별한다."
    },
    {
      "id": "syntax-symbols",
      "title": "Syntax 기호 사전 · PL & FOL",
      "stage": "NOTATION",
      "goal": "전체 집합은 직관적인 약어로, 부분집합은 별도 문자로 나타낸다.",
      "exercise": "다음 formula의 variable, constant, predicate, free variable을 구하라.\n\\[\nA=(\\forall x)(Pxa\\supset Qy).\n\\]\nPL에서 \\(S=\\{P,Q\\}\\)일 때 \\(P\\land Q\\)와 \\(R\\)이 \\(\\bar S\\)에 속하는지도 확인하라.",
      "solution": "FOL: \\(x,y\\in\\mathrm{Var}\\), \\(a\\in\\mathrm{Const}\\), \\(P\\in\\mathrm{Pred}_2\\), \\(Q\\in\\mathrm{Pred}_1\\). 등장하는 individual symbols는 x,y,a이다.\n\\[\n\\mathrm{FV}(A)=\\{y\\},\\quad\\mathrm{BV}(A)=\\{x\\}.\n\\]\n\\(\\mathrm{Const}(A)=\\{a\\}\\), \\(\\mathrm{Pred}(A)=\\{P,Q\\}\\). A는 WFF이지만 sentence는 아니다. Pxa는 atomic formula이다.\nPL: \\(P\\land Q\\in\\bar S\\), \\(R\\notin\\bar S\\) (R이 S에 없다면).",
      "theory": "**공통 Syntax**\n\\(L_0,L_1\\): PL, FOL language. \\(\\mathrm{Sym}\\): symbol 집합. \\(E=\\mathrm{Sym}^*\\): expression 집합.\n\\(\\mathrm{Atom},\\mathrm{WFF},\\mathrm{Sent}\\): atomic formula, well-formed formula, sentence 집합.\n\\[\n\\mathrm{Atom}\\subseteq\\mathrm{WFF}\\subseteq E,\\quad\n\\mathrm{Sent}\\subseteq\\mathrm{WFF}.\n\\]\n\\(A,C,X,Y\\): formula. \\(\\Gamma,\\Sigma\\): formula 집합.\n**PL**\n\\(\\mathrm{PROP}\\): 전체 propositional variable 집합.\n\\[\n\\mathrm{PROP}=\\{P_0,P_1,\\ldots\\},\\quad \\mathrm{Atom}=\\mathrm{PROP}.\n\\]\n\\(S\\subseteq\\mathrm{PROP}\\): 부분집합. \\(\\bar S\\): S로부터 생성되는 WFF의 집합.\n\\[\nS=\\mathrm{PROP}\\Rightarrow\\bar S=\\mathrm{WFF}.\n\\]\nPL에는 free individual variable이 없으므로 여기서는 \\(\\mathrm{Sent}=\\mathrm{WFF}\\)로 취급한다.\n**FOL (등호·함수 기호 없는 수업 언어)**\n\\(\\mathrm{Var}\\): variables (x,y,z). \\(\\mathrm{Const}\\): constants (a,b,c). \\(\\mathrm{Ind}\\): individual symbols (u,u_i).\n\\[\n\\mathrm{Ind}=\\mathrm{Var}\\cup\\mathrm{Const}.\n\\]\n\\(\\mathrm{Pred}_n\\): n-place predicates. \\(\\mathrm{Pred}=\\bigcup_{n\\ge1}\\mathrm{Pred}_n\\). \\(\\mathrm{Quant}=\\{\\forall,\\exists\\}\\).\n\\[\n\\mathrm{Atom}=\\bigcup_{n\\ge1}\n\\{Pu_1\\ldots u_n\\mid P\\in\\mathrm{Pred}_n,\\\nu_1,\\ldots,u_n\\in\\mathrm{Ind}\\}.\n\\]\n\\[\n\\mathrm{Sent}=\\{A\\in\\mathrm{WFF}\\mid\\mathrm{FV}(A)=\\varnothing\\}.\n\\]\n\\(\\mathrm{FV}(A),\\mathrm{BV}(A)\\): free/bound occurrence를 갖는 변수 집합. 같은 변수가 두 집합에 속할 수 있다.\n\\(\\mathrm{Const}(A),\\mathrm{Pred}(A)\\): A에 등장하는 constant, predicate 집합.",
      "proof": "Atomic formula는 WFF 생성의 기저다. Sentence 여부는 atomic 여부와 달리 free occurrence로 결정된다. Px는 atomic이지만 sentence가 아니고, \\((\\forall x)Px\\)는 sentence이지만 atomic이 아니다.\nPL에서 \\(\\bar S\\)는 S를 포함하고 허용된 connective에 대해 닫힌 최소 formula 집합이다.",
      "key": "PROP은 전체 집합, S는 부분집합. Ind는 individual symbol 집합 전용이며 개별 기호는 u를 사용한다. B는 branch 전용으로 남긴다."
    },
    {
      "id": "operations-recursion",
      "title": "Unary / Binary Operations · Recursion",
      "stage": "NOTATION",
      "goal": "Syntax constructor와 semantic truth function을 동일한 구조로 표현한다.",
      "exercise": "\\(\\bar{\\land}_{\\mathrm{WFF}}(P,Q)\\)와 \\(\\bar{\\land}_{\\mathrm{TV}}(t,f)\\)의 출력을 구하라. 두 함수의 정의역과 공역을 비교하라.",
      "solution": "첫 함수의 입력은 formula 두 개이며 출력은 WFF \\(P\\land Q\\)이다. 두 번째 함수의 입력은 truth value 두 개이며 출력은 f이다.\n\\[\n\\bar{\\land}_{\\mathrm{WFF}}:\\mathrm{WFF}^2\\to\\mathrm{WFF}\n\\]\n\\[\n\\bar{\\land}_{\\mathrm{TV}}:\\mathrm{TV}^2\\to\\mathrm{TV}.\n\\]",
      "theory": "**Connective sets**\n\\[\n\\mathrm{Conn}_1=\\{\\neg\\},\\quad\n\\mathrm{Conn}_2=\\{\\land,\\lor,\\supset,\\equiv\\}\n\\]\n\\[\n\\mathrm{Conn}=\\mathrm{Conn}_1\\cup\\mathrm{Conn}_2,\\quad\n\\circ\\in\\mathrm{Conn}_2.\n\\]\n**General operations**\nConnective 위의 bar는 해당 집합 X 위에 지정된 연산을 뜻한다. X만으로 연산이 자동으로 정해지는 것은 아니며 recursion theorem에서는 이 연산들을 가정한다. 함수 위의 bar는 extension을 뜻한다.\n\\[\n\\bar{\\neg}_X:X\\to X,\\quad\n\\bar{\\circ}_X:X^2\\to X.\n\\]\n**Syntax constructors**\n\\[\n\\bar{\\neg}_{\\mathrm{WFF}}:\\mathrm{WFF}\\to\\mathrm{WFF},\\quad\n\\bar{\\circ}_{\\mathrm{WFF}}:\\mathrm{WFF}^2\\to\\mathrm{WFF}.\n\\]\n\\[\n\\bar{\\neg}_{\\mathrm{WFF}}(A):=\\neg A\n\\]\n\\[\n\\bar{\\circ}_{\\mathrm{WFF}}(A,C):=(A\\circ C).\n\\]\n이전 \\(\\varepsilon_{\\neg},\\varepsilon_\\circ\\)에 해당한다.\n**Semantic operations**\n\\[\n\\bar{\\neg}_{\\mathrm{TV}}:\\mathrm{TV}\\to\\mathrm{TV},\\quad\n\\bar{\\circ}_{\\mathrm{TV}}:\\mathrm{TV}^2\\to\\mathrm{TV}.\n\\]\n예: \\(\\bar{\\neg}_{\\mathrm{TV}}(t)=f\\), \\(\\bar{\\land}_{\\mathrm{TV}}(t,f)=f\\).\n이전 \\(g_{\\neg},g_\\circ\\)에 해당한다.\n**PL Recursion Theorem**\n집합 X, \\(h:\\mathrm{PROP}\\to X\\) 및 위 unary/binary operations가 주어지면 유일한 \\(\\bar h:\\mathrm{WFF}\\to X\\)가 존재하여\n\\[\n\\bar h(P)=h(P)\n\\]\n\\[\n\\bar h(\\neg A)=\\bar{\\neg}_X(\\bar h(A))\n\\]\n\\[\n\\bar h(A\\circ C)=\\bar{\\circ}_X(\\bar h(A),\\bar h(C)).\n\\]\nConstruction sequence는 \\(\\langle A_1,\\ldots,A_n\\rangle\\)로 나타낸다.",
      "proof": "Unique readability가 constructor를 유일하게 결정한다. 각 compound formula의 값은 더 작은 degree를 가진 subformula들의 값에서 결정한다. Degree별 부분 함수를 구성하여 합치면 존재성을, 두 확장에 대한 귀납법으로 유일성을 얻는다. Boolean extension은 X=TV인 경우다.",
      "key": "Connective 위의 bar는 대응 연산이고 아래 첨자는 연산의 대상 집합이다. Syntax와 semantic 연산을 혼동하지 않는다."
    },
    {
      "id": "formula-structure",
      "title": "Formula Structure · Degree",
      "stage": "NOTATION",
      "goal": "재귀 정의와 Truth Lemma에 사용할 구조적 기호를 정리한다.",
      "exercise": "\\(A=(\\forall x)(Px\\land\\neg Qx)\\)에서 degree, proper subformula, free variable을 구하라. \\(A\\)의 몸체를 \\(a\\)로 치환한 instance의 degree도 구하라.",
      "solution": "Px,Qx의 degree는 0, \\(\\neg Qx\\)는 1, \\(Px\\land\\neg Qx\\)는 2, A는 3이다. 몸체와 그 부분식들은 A의 proper subformula이다. \\(\\mathrm{FV}(A)=\\varnothing\\). 몸체의 instance \\(Pa\\land\\neg Qa\\)는 degree 2이다. 이 instance는 A의 직접 subformula는 아니지만 degree가 더 작다.",
      "theory": "\\(\\deg(A)\\): formula의 degree. \\(\\mathrm{Sub}(A)\\): A 자신을 포함한 subformula 집합. \\(\\mathrm{At}(A)\\): 등장하는 atomic formula 집합.\n\\[\n\\deg:\\mathrm{WFF}\\to\\mathbb N_0\n\\]\n\\[\n\\deg(U)=0\\quad(U\\in\\mathrm{Atom})\n\\]\n\\[\n\\deg(\\neg A)=1+\\deg(A)\n\\]\n\\[\n\\deg(A\\circ C)=1+\\max\\{\\deg(A),\\deg(C)\\}\n\\]\nFOL에서는\n\\[\n\\deg((\\forall x)A)=\\deg((\\exists x)A)=1+\\deg(A).\n\\]\n\\[\nC\\prec A\\Leftrightarrow C\\in\\mathrm{Sub}(A)\\setminus\\{A\\}\n\\]\n\\[\nC\\prec A\\Rightarrow\\deg(C)<\\deg(A).\n\\]\nDegree는 이 노트에서 syntax tree의 높이로 정한다.",
      "proof": "모든 constructor는 immediate subformula의 degree보다 큰 값을 갖는다. 따라서 진릿값 정의에서 subformula만 참조할 때 dependency의 rank가 감소한다. FOL의 constant substitution은 connective와 quantifier 구조를 바꾸지 않으므로 \\(\\deg(A_x(a))=\\deg(A)\\).",
      "key": "Truth Lemma에서는 치환 instance까지 처리하기 위해 모든 낮은 degree의 sentence에 대한 strong induction을 사용한다."
    },
    {
      "id": "pl-semantics",
      "title": "PL · Truth Assignment & Boolean Extension",
      "stage": "SEMANTICS",
      "goal": "v와 그 유일한 extension을 구분하고 PL 표기를 복원한다.",
      "exercise": "\\(v(P)=t,v(Q)=f\\)라 하자. \\(\\bar v(P\\land Q)\\), \\(\\bar v(\\neg Q)\\), \\(\\bar v((P\\land Q)\\lor\\neg Q)\\)를 계산하라.",
      "solution": "\\(\\bar v(P)=t,\\bar v(Q)=f\\)에서 시작한다. \\(\\bar{\\land}_{\\mathrm{TV}}(t,f)=f\\), \\(\\bar{\\neg}_{\\mathrm{TV}}(f)=t\\)이다. 따라서 최종 disjunction은 \\(\\bar{\\lor}_{\\mathrm{TV}}(f,t)=t\\)이다.",
      "theory": "**Truth value와 assignment**\n\\[\n\\mathrm{TV}=\\{t,f\\},\\quad\nv:\\mathrm{PROP}\\to\\mathrm{TV}\n\\]\n\\[\n\\mathrm{Val}=\\mathrm{TV}^{\\mathrm{PROP}}\n\\]\n\\[\n\\bar v:\\mathrm{WFF}\\to\\mathrm{TV},\\quad\n\\bar v|_{\\mathrm{PROP}}=v.\n\\]\n부분 언어에서는 \\(v:S\\to\\mathrm{TV}\\), \\(\\bar v:\\bar S\\to\\mathrm{TV}\\).\n\\[\n\\bar v(\\neg A)=\\bar{\\neg}_{\\mathrm{TV}}(\\bar v(A))\n\\]\n\\[\n\\bar v(A\\circ C)=\\bar{\\circ}_{\\mathrm{TV}}(\\bar v(A),\\bar v(C)).\n\\]\n\\[\n\\lbrack\\lbrack A\\rbrack\\rbrack_v:=\\bar v(A).\n\\]\n**PL substitution**\n\\[\n\\theta:\\mathrm{PROP}\\to\\mathrm{WFF},\\quad\nA^\\theta:=\\bar\\theta(A).\n\\]\n\\(\\bar\\theta\\)는 syntax constructor를 보존하는 substitution extension이다. \\(v'(P):=\\bar v(\\theta(P))\\)이면\n\\[\n\\overline{v'}(A)=\\bar v(A^\\theta).\n\\]\n기존 동시 치환 표기 [A]와 같은 역할이다.",
      "proof": "Boolean extension의 존재성과 유일성은 Recursion Theorem의 특수한 경우다. Substitution Theorem은 atomic case에서 v'의 정의를 적용하고 compound case에서 동일한 truth function과 IH를 사용한다.",
      "key": "v는 atomic input, \\(\\bar v\\)는 모든 WFF의 값. Induced assignment는 \\(v_B\\)로 쓴다."
    },
    {
      "id": "atomic-satisfaction",
      "title": "FOL · Interpretation, Assignment & Atomic Satisfaction",
      "stage": "SEMANTICS",
      "goal": "상수, 변수, predicate 해석을 통합해 원자식을 평가한다.",
      "exercise": "\\(D=\\{1,2\\}\\), \\(F(a)=1,F(b)=2,s(x)=s(y)=2\\), \\(F(P)=\\{(1,2),(2,1)\\}\\)이다. \\(Pxy,Pay,Pxb,Pab\\)의 satisfaction을 각각 계산하라.",
      "solution": "Pxy: (2,2)는 F(P)에 속하지 않아 거짓. Pay: (1,2)는 속하므로 참. Pxb: (2,2)는 속하지 않아 거짓. Pab: (1,2)는 속하므로 참이다. 모두 동일한 assignment extension과 membership 정의를 사용한다.",
      "theory": "**Interpretation**\n\\[\nI=\\langle D,F\\rangle,\\quad D\\ne\\varnothing.\n\\]\n\\[\nF|_{\\mathrm{Const}}:\\mathrm{Const}\\to D,\\quad\nF|_{\\mathrm{Pred}_n}:\\mathrm{Pred}_n\\to\\mathcal P(D^n).\n\\]\n\\(\\mathrm{Int}_D\\): 고정된 domain D의 interpretation 집합. \\(\\mathrm{Int}\\): 모든 interpretation의 모임을 나타내는 약식 표기 (일반적으로 proper class).\n**Assignment**\n\\[\ns:\\mathrm{Var}\\to D,\\quad\n\\mathrm{Ass}_D=D^{\\mathrm{Var}}.\n\\]\n기존 \\(\\mathrm{Asn}(I)=\\mathrm{Ass}_D\\)도 호환 표기로 사용 가능하다.\n\\[\n\\bar s:\\mathrm{Ind}\\to D,\\quad\n\\bar s(u)=\\begin{cases}s(u)&u\\in\\mathrm{Var}\\\\\nF(u)&u\\in\\mathrm{Const}.\\end{cases}\n\\]\nInterpretation이 여러 개라면 \\(\\bar s^I\\)처럼 의존성을 표시할 수 있다.\n**Atomic Satisfaction**\n\\[\nI,s\\models Pu_1\\ldots u_n\n\\Leftrightarrow\n(\\bar s(u_1),\\ldots,\\bar s(u_n))\\in F(P).\n\\]\n기본 표기는 \\(I,s\\models A\\). 기존 \\(s\\models_I A\\)는 같은 뜻이다.\n**Formula evaluation**\n\\[\n\\lbrack\\lbrack\\cdot\\rbrack\\rbrack_{I,s}:\\mathrm{WFF}\\to\\mathrm{TV}\n\\]\n\\[\nI,s\\models A\\Leftrightarrow\n\\lbrack\\lbrack A\\rbrack\\rbrack_{I,s}=t.\n\\]",
      "proof": "예를 들어 \\(I,s\\models Pay\\)는 \\((F(a),s(y))\\in F(P)\\)와 동치다. 변수 값은 s, 상수 값과 predicate relation은 F에서 읽는다. 해석과 assignment를 고정하면 membership은 유일한 truth value를 결정한다.",
      "key": "\\(\\bar s\\)는 individual symbol의 값 함수이며, formula truth function과는 다르다."
    },
    {
      "id": "connective-satisfaction",
      "title": "Connective Satisfaction · Meta-language 적용",
      "stage": "SEMANTICS",
      "goal": "복합식의 재귀 정의를 최신 메타언어 표기로 읽는다.",
      "exercise": "\\(I,s\\models A\\), \\(I,s\\not\\models C\\)이다. \\(\\neg A,A\\land C,A\\lor C,A\\supset C,A\\equiv C\\)의 truth value를 구하라.",
      "solution": "순서대로 f,f,t,f,f이다. A가 참이고 C가 거짓이므로 conjunction은 거짓이고 disjunction은 참이다. Implication의 유일한 거짓 경우가 바로 이 경우이며, 두 truth value가 다르므로 equivalence도 거짓이다.",
      "theory": "**FOL connective semantics**\n\\[\nI,s\\models\\neg A\\Leftrightarrow I,s\\not\\models A\n\\]\n\\[\nI,s\\models(A\\land C)\\Leftrightarrow\n(I,s\\models A)\\ \\&\\ (I,s\\models C)\n\\]\n\\[\nI,s\\models(A\\lor C)\\Leftrightarrow\n(I,s\\models A)\\ \\mathsf{or}\\ (I,s\\models C)\n\\]\n\\[\nI,s\\models(A\\supset C)\\Leftrightarrow\n(I,s\\not\\models A)\\ \\mathsf{or}\\ (I,s\\models C)\n\\]\n\\[\nI,s\\models(A\\equiv C)\\Leftrightarrow\n((I,s\\models A)\\Leftrightarrow(I,s\\models C)).\n\\]\nPL에서는 I,s 대신 v를 사용한다. Truth-value function은 \\(\\bar{\\neg}_{\\mathrm{TV}},\\bar{\\circ}_{\\mathrm{TV}}\\)로 표현한다.",
      "proof": "\\[\nI,s\\not\\models(A\\supset C)\\Leftrightarrow\n(I,s\\models A)\\ \\&\\ (I,s\\not\\models C).\n\\]\nMaterial implication은 하나의 formula를 평가한 결과다. Semantic implication은 모든 interpretation과 assignment에 대해 성립하는 관계이므로 구분한다.",
      "key": "Object connective는 그대로, meta conjunction/disjunction은 \\(\\&,\\mathsf{or}\\)로 쓴다."
    },
    {
      "id": "variants-quantifiers",
      "title": "x-variants · Quantifiers · Substitution & Update",
      "stage": "SEMANTICS",
      "goal": "문법적 치환, assignment 수정, interpretation 수정을 분리한다.",
      "exercise": "\\(D=\\{1,2\\}\\), \\(F(P)=\\{(1,2),(2,1)\\}\\), \\(s(x)=s(y)=2\\), \\(F(a)=1\\)이다.\n\\(s[x\\mid D]\\)를 구하고 \\((\\forall x)Pxy,(\\exists x)Pxy,(Pxy)_x(a)\\)를 평가하라.",
      "solution": "\\[\ns[x\\mid D]=\\{s[x\\mid1],s[x\\mid2]\\}.\n\\]\nx=1에서는 (1,2)가 F(P)에 속하고 x=2에서는 (2,2)가 속하지 않는다. 따라서 전칭식은 거짓, 존재식은 참이다.\n\\((Pxy)_x(a)=Pay\\)이고 (F(a),s(y))=(1,2)이므로 참이다. \\(I,s[x\\mid F(a)]\\models Pxy\\)도 참이다.",
      "theory": "**Assignment update**\n\\[\ns[x\\mid d](y)=\\begin{cases}d&y=x\\\\s(y)&y\\ne x\\end{cases},\n\\quad d\\in D.\n\\]\n**x-variants (기존 표기 유지)**\n\\[\ns[x\\mid D]:=\\{s[x\\mid d]\\mid d\\in D\\}.\n\\]\n원래 s도 이 집합에 속한다.\n**Quantifier satisfaction**\n\\[\nI,s\\models(\\forall x)A\\Leftrightarrow\n\\forall s'\\in s[x\\mid D],\\ I,s'\\models A\n\\]\n\\[\nI,s\\models(\\exists x)A\\Leftrightarrow\n\\exists s'\\in s[x\\mid D],\\ I,s'\\models A.\n\\]\n동치로 \\(\\forall d\\in D,\\ I,s[x\\mid d]\\models A\\) 또는 \\(\\exists d\\in D,\\ I,s[x\\mid d]\\models A\\).\n**Syntactic substitution**\n\\[\nu[x\\mid a]=\\begin{cases}a&u=x\\\\u&u\\ne x.\\end{cases}\n\\]\n\\(A_x(a)\\): A의 모든 free x occurrence를 constant a로 치환. Bound occurrence는 유지한다.\n**Interpretation update**\n\\[\nI[c\\mid d]:=\\langle D,F'\\rangle\n\\]\n\\[\nF'(k)=\\begin{cases}d&k=c\\\\F(k)&k\\ne c.\\end{cases}\n\\]\n여기서 k는 constant 또는 predicate symbol, c는 constant, d는 D의 원소이다.\n**Lemma 2* (Semantic Substitution)**\n\\[\nI,s\\models A_x(a)\\Leftrightarrow\nI,s[x\\mid F(a)]\\models A.\n\\]",
      "proof": "예제에서 Pay의 만족은 \\((F(a),s(y))\\in F(P)\\)와 동치이며 이는 수정된 assignment에서 Pxy가 만족됨과 같다. 일반적인 constant substitution은 formula의 degree에 대한 귀납법으로 정당화한다. Fresh constant의 해석 변경은 변수의 assignment를 바꾸는 연산이 아니다.",
      "key": "\\(s[x\\mid d]\\): 하나의 assignment. \\(s[x\\mid D]\\): variant 집합. \\(A_x(a)\\): formula. \\(I[c\\mid d]\\): interpretation."
    },
    {
      "id": "truth-logical-implication",
      "title": "Truth · Satisfaction · Implication",
      "stage": "SEMANTICS",
      "goal": "PL과 FOL의 만족, 진리, 논리적 함의, 반례를 통일한다.",
      "exercise": "\\(D=\\{1,2\\},F(P)=\\{1\\}\\)에서 \\(s(x)=1,s'(x)=2\\)라 하자. Px와 \\((\\exists x)Px\\)가 assignment에 의존하는지 확인하고, \\(\\Gamma\\not\\models A\\)의 PL·FOL 정의를 작성하라.",
      "solution": "Px는 s에서 참이고 s'에서 거짓이다. 반면 \\((\\exists x)Px\\)는 1을 witness로 하므로 모든 assignment에서 참이다.\nPL의 counterexample은 v이며 일반 FOL의 counterexample은 (I,s)이다. Sentence inference에서는 s를 생략할 수 있다.",
      "theory": "**PL**\n\\[\nv\\models A\\Leftrightarrow\\bar v(A)=t,\\qquad\nv\\not\\models A\\Leftrightarrow\\bar v(A)=f.\n\\]\n\\[\nv\\models\\Gamma\\Leftrightarrow\n\\forall C\\in\\Gamma,\\ v\\models C.\n\\]\n\\[\n\\Gamma\\models A\\Leftrightarrow\n\\forall v\\in\\mathrm{Val},\\\n(v\\models\\Gamma\\Rightarrow v\\models A).\n\\]\n\\[\n\\Gamma\\not\\models A\\Leftrightarrow\n\\exists v\\in\\mathrm{Val},\\\n((v\\models\\Gamma)\\ \\&\\ (v\\not\\models A)).\n\\]\n**FOL**\n\\[\nI,s\\models\\Gamma\\Leftrightarrow\n\\forall C\\in\\Gamma,\\ I,s\\models C.\n\\]\n\\[\nI\\models A\\Leftrightarrow\n\\forall s\\in\\mathrm{Ass}_D,\\ I,s\\models A\n\\quad(A\\in\\mathrm{Sent}).\n\\]\n\\[\n\\lbrack\\lbrack\\cdot\\rbrack\\rbrack_I:\\mathrm{Sent}\\to\\mathrm{TV}.\n\\]\n\\[\nI\\models A\\Leftrightarrow\n\\lbrack\\lbrack A\\rbrack\\rbrack_I=t.\n\\]\n\\[\nI\\models\\Gamma\\Leftrightarrow\n\\forall C\\in\\Gamma,\\ I\\models C\n\\quad(\\Gamma\\subseteq\\mathrm{Sent}).\n\\]\n일반 FOL implication (D는 I의 domain):\n\\[\n\\Gamma\\models A\\Leftrightarrow\n\\forall I\\ \\forall s\\in\\mathrm{Ass}_D,\\\n(I,s\\models\\Gamma\\Rightarrow I,s\\models A).\n\\]\n\\[\n\\Gamma\\not\\models A\\Leftrightarrow\n\\exists I\\ \\exists s\\in\\mathrm{Ass}_D,\\\n((I,s\\models\\Gamma)\\ \\&\\ (I,s\\not\\models A)).\n\\]\nSentence 특수형:\n\\[\n\\Gamma\\models A\\Leftrightarrow\n\\forall I\\,(I\\models\\Gamma\\Rightarrow I\\models A)\n\\]\n\\[\n\\Gamma\\not\\models A\\Leftrightarrow\n\\exists I\\,((I\\models\\Gamma)\\ \\&\\ (I\\not\\models A)).\n\\]\nFormula 집합의 satisfiability는 별도 기호를 정의하지 않는다. PL에서는 \\(\\exists v\\in\\mathrm{Val}\\;(v\\models\\Gamma)\\), 일반 FOL에서는 \\(\\exists I\\ \\exists s\\in\\mathrm{Ass}_D\\;(I,s\\models\\Gamma)\\), sentence 집합에서는 \\(\\exists I\\;(I\\models\\Gamma)\\)를 직접 쓴다.\n\\(\\models A\\Leftrightarrow\\varnothing\\models A\\).\nLogical equivalence는 \\(A\\models C\\ \\&\\ C\\models A\\) 또는 \\(\\models(A\\equiv C)\\).",
      "proof": "Free-variable agreement에 의해 sentence의 truth는 assignment에 무관하다. D가 비어 있지 않아 assignment가 존재하므로\n\\[\nI\\models A\\Leftrightarrow\n\\exists s\\in\\mathrm{Ass}_D,\\ I,s\\models A\n\\quad(A\\in\\mathrm{Sent}).\n\\]\nOpen formula의 logical implication에서는 premise와 conclusion을 반드시 같은 assignment로 비교한다.",
      "key": "PL은 v, FOL은 (I,s), FOL sentence는 I만 사용한다."
    },
    {
      "id": "tableau-notation",
      "title": "Signed Formula · Branch · Tableau · Deduction",
      "stage": "DEDUCTIVE SYSTEM",
      "goal": "SF, SS, Tab, Br, Init, Ext의 타입과 역할을 구별한다.",
      "exercise": "\\(\\Gamma=\\{Pa\\},A=Pa\\)의 초기 branch를 구성하라. 별도로 \\(B=\\{f:(Pa\\land Qa)\\}\\)에 f-∧ rule을 적용한 확장 집합을 구하라.",
      "solution": "첫 inference의 초기 branch는 \\(\\{t:Pa,f:Pa\\}\\)로 닫혀 있다. 초기 tableau 하나만으로 \\(\\Gamma\\vdash A\\)이다.\n두 번째 입력에서는\n\\[\n\\mathrm{Ext}_r(B)=\n\\{B\\cup\\{f:Pa\\},B\\cup\\{f:Qa\\}\\}.\n\\]\n이는 두 branch의 집합이다. 각 branch는 원래 B의 내용을 포함한다.",
      "theory": "**기본 집합**\n\\[\n\\mathrm{Sign}=\\{t,f\\},\\quad\n\\mathrm{SF}=\\mathrm{Sign}\\times\\mathrm{WFF}\n\\]\n\\[\n\\mathrm{SS}=\\mathrm{Sign}\\times\\mathrm{Sent}.\n\\]\n\\(\\sigma:A:=(\\sigma,A)\\), \\(\\sigma\\in\\mathrm{Sign}\\). PL에서는 SS=SF.\n\\[\n\\mathrm{conj}(t:A)=f:A,\\quad\n\\mathrm{conj}(f:A)=t:A.\n\\]\n\\(\\mathrm{conj}:\\mathrm{SF}\\to\\mathrm{SF}\\), \\(\\mathrm{conj}(\\mathrm{conj}(U))=U\\).\n**Branch and tableau**\nB: branch의 signed formula 내용. PL에서 \\(B\\subseteq\\mathrm{SF}\\), FOL sentence tableau에서 \\(B\\subseteq\\mathrm{SS}\\).\nT: tableau. \\(\\mathrm{Tab}\\): tableau 집합. \\(\\mathrm{Br}(T)\\): T의 maximal branch들의 내용 집합.\n\\[\nT\\in\\mathrm{Tab},\\quad B\\in\\mathrm{Br}(T).\n\\]\n\\[\n\\mathrm{Br}(T)\\subseteq\\mathcal P(\\mathrm{SF})\n\\]\nFOL sentence의 경우 SF 대신 SS를 사용한다. 실제 branch는 tree의 경로이고, 여기서는 그 signed formula 내용으로 나타낸다. 모든 부분집합이 합법적 branch인 것은 아니다.\n**Initial branch**\n\\[\n\\mathrm{Init}(\\Gamma,A)=\\{t:C\\mid C\\in\\Gamma\\}\\cup\\{f:A\\}\n\\]\n\\[\n\\mathrm{Br}(T_0)=\\{\\mathrm{Init}(\\Gamma,A)\\}.\n\\]\n**Rule application**\n\\(\\mathrm{Rule}\\): rule 종류 집합. r: 대상 branch/formula, 사용할 constant를 포함한 구체적 합법 rule application.\n\\[\n\\mathrm{Ext}_r(B)=\\{B_1,\\ldots,B_k\\},\\quad B\\subseteq B_i.\n\\]\n\\[\nB\\xrightarrow{r}B'\\Leftrightarrow B'\\in\\mathrm{Ext}_r(B).\n\\]\n\\(T\\xrightarrow{r}T'\\): 한 번의 tableau extension. \\(T\\xrightarrow{*}T'\\): 0회 이상의 유한 extension.\n\\(\\alpha,\\beta\\): non-branching, branching. \\(\\gamma,\\delta\\): any-constant, fresh-constant.\n\\(\\mathrm{Tab}(\\Gamma,A)\\): Init에서 합법적 전개로 얻는 tableaux (FOL에서는 무한 전개의 극한도 고려).\n\\[\n\\mathrm{Tab}_{\\mathrm{fin}}(\\Gamma,A)=\n\\{T\\in\\mathrm{Tab}\\mid T_0\\xrightarrow{*}T\\}.\n\\]\n**Deduction** (유한 전제 집합)\n\\[\n\\Gamma\\vdash A\\Leftrightarrow\n\\exists T\\in\\mathrm{Tab}_{\\mathrm{fin}}(\\Gamma,A),\\\nT\\text{ is closed}.\n\\]\n\\[\n\\Gamma\\nvdash A\\Leftrightarrow\n\\forall T\\in\\mathrm{Tab}_{\\mathrm{fin}}(\\Gamma,A),\\\nT\\text{ is open}.\n\\]\n\\(\\vdash A\\Leftrightarrow\\varnothing\\vdash A\\).",
      "proof": "Br(T)는 branch를 선택하는 데 사용하고 Ext_r(B)는 특정 branch에 한 번의 rule을 적용한 결과를 선택하는 데 사용한다. 동일한 내용의 경로가 여러 개 있을 수 있으므로 전개 위치를 엄밀히 구분할 때는 원래 tree의 경로를 사용한다.",
      "key": "**Tab은 T만 대문자.** Br(T)와 Ext_r(B)의 결과는 여러 branch의 집합이다."
    },
    {
      "id": "tableau-judgments",
      "title": "Branch & Tableau Properties · Satisfaction · Completion",
      "stage": "DEDUCTIVE SYSTEM",
      "goal": "sat, open, closed, comp를 branch와 tableau에 일관되게 사용한다.",
      "exercise": "\\(B=\\{t:(Pa\\land Qa),f:Pa\\}\\)는 open인가, satisfiable인가, completed인가? t-∧를 적용한 결과도 판정하라.",
      "solution": "현재 동일한 formula에 반대 sign이 없으므로 open이다. 하지만 conjunction이 참이면 Pa가 참이어야 하는데 f:Pa도 있으므로 B는 unsatisfiable이다. t:Pa와 t:Qa가 아직 없으므로 incomplete이다. t-∧를 적용하면 t:Pa가 추가되어 닫힌다.",
      "theory": "**Signed formula satisfaction**\n\\[\nv\\models\\sigma:A\\Leftrightarrow \\bar v(A)=\\sigma\n\\]\n\\[\nI\\models\\sigma:A\\Leftrightarrow\n\\lbrack\\lbrack A\\rbrack\\rbrack_I=\\sigma.\n\\]\nFOL branch는 signed sentence로 구성된다.\n**Branch satisfaction**\n\\[\nv\\models B\\Leftrightarrow\\forall U\\in B,\\ v\\models U\n\\]\n\\[\nI\\models B\\Leftrightarrow\\forall U\\in B,\\ I\\models U.\n\\]\n**Satisfiable branch**\nPL: \\(\\exists v\\in\\mathrm{Val}\\;(v\\models B)\\).\nFOL: \\(\\exists I\\;(I\\models B)\\).\n**Closed branch**\nB is closed iff\n\\[\n\\exists A\\,((t:A\\in B)\\ \\&\\ (f:A\\in B)).\n\\]\n동치로 \\(\\exists U\\in B,\\ \\mathrm{conj}(U)\\in B\\).\n**Open branch**\nB is open iff\n\\[\n\\nexists U\\in B,\\ \\mathrm{conj}(U)\\in B.\n\\]\n**Completed branch**\nB is comp. iff 모든 해당 saturation 조건이 성립한다.\nPropositional rules: 예를 들어\n\\[\nt:(A\\land C)\\in B\\Rightarrow\\{t:A,t:C\\}\\subseteq B\n\\]\n\\[\nf:(A\\land C)\\in B\\Rightarrow(f:A\\in B)\\ \\mathsf{or}\\ (f:C\\in B).\n\\]\nFOL quantifier rules:\n\\[\nt:(\\forall x)A\\in B\\Rightarrow\n\\forall a\\in\\mathrm{Const},\\ t:A_x(a)\\in B\n\\]\n\\[\nf:(\\exists x)A\\in B\\Rightarrow\n\\forall a\\in\\mathrm{Const},\\ f:A_x(a)\\in B\n\\]\n\\[\nt:(\\exists x)A\\in B\\Rightarrow\n\\exists c\\in\\mathrm{Const},\\ t:A_x(c)\\in B\n\\]\n\\[\nf:(\\forall x)A\\in B\\Rightarrow\n\\exists c\\in\\mathrm{Const},\\ f:A_x(c)\\in B.\n\\]\nDelta rule을 적용할 때는 fresh constant를 사용한다. 이미 completed인 branch의 saturation 조건은 witness instance의 존재를 요구한다.\n**Tableau properties**\nT is closed iff every branch is closed.\nT is open iff at least one branch is open.\nT is comp. iff every branch is closed or completed.\nT is satisfiable iff\n\\[\n\\exists B\\in\\mathrm{Br}(T)\\ \\exists v\\;(v\\models B)\n\\quad\\text{(PL)}\n\\]\n\\[\n\\exists B\\in\\mathrm{Br}(T)\\ \\exists I\\;(I\\models B)\n\\quad\\text{(FOL)}.\n\\]\n위 성질들은 별도의 predicate 기호로 약속하지 않는다.",
      "proof": "만약 B에 t:A와 f:A가 함께 있다면 같은 sentence/formula의 truth value가 t와 f이어야 하므로 semantics의 well-definedness에 모순된다. 따라서\n\\[\n\\exists v\\;(v\\models B)\\Rightarrow B\\text{ is open}\n\\]\n\\[\n\\exists I\\;(I\\models B)\\Rightarrow B\\text{ is open}.\n\\]\n역은 일반적으로 성립하지 않는다. Completion을 더하면 Truth Lemma로 역방향을 얻는다.",
      "key": "Satisfiability는 의미론적 성질, openness/closure/completion은 tableau의 문법적 성질이다."
    },
    {
      "id": "induced-and-lemmas",
      "title": "Induced Objects · Helper Lemmas",
      "stage": "PROOF NOTATION",
      "goal": "보조정리를 호출하기 위한 스펙과 induced model의 정의를 정리한다.",
      "exercise": "PL에서 \\(B=\\{t:P,f:Q\\}\\)의 induced assignment를 구하라. FOL에서 \\(B=\\{t:Pa,f:Pb,t:Rab\\}\\)의 induced interpretation을 구성하라.",
      "solution": "PL: \\(v_B(P)=t,v_B(Q)=f\\), 나머지는 f로 정한다.\nFOL: \\(D_B=\\mathrm{Const}\\), \\(F_B(k)=k\\). \\(F_B(P)=\\{a\\},F_B(R)=\\{(a,b)\\}\\). 나머지 predicate는 공집합이다. 따라서 Pa와 Rab는 참이고 Pb는 거짓이다.",
      "theory": "**PL induced assignment** (B open)\n\\[\nv_B:\\mathrm{PROP}\\to\\mathrm{TV},\\quad\nv_B(P)=\\begin{cases}t&t:P\\in B\\\\f&\\mathsf{otherwise}.\\end{cases}\n\\]\n\\(\\bar v_B:\\mathrm{WFF}\\to\\mathrm{TV}\\).\n**FOL induced interpretation**\n\\[\nI_B=\\langle D_B,F_B\\rangle,\\quad\nD_B=\\mathrm{Const},\\quad F_B(a)=a.\n\\]\n\\[\nF_B(P)=\\{(a_1,\\ldots,a_n)\\mid\nt:Pa_1\\ldots a_n\\in B\\}.\n\\]\n**Lemma 1 — Interpretation Agreement**\n동일 D에서 formula에 등장하는 constant/predicate 해석 및 free variable assignment가 일치하면\n\\[\nI,s\\models A\\Leftrightarrow I',s'\\models A.\n\\]\n\\[\n\\mathrm{Const}(B)=\\bigcup_{\\sigma:A\\in B}\\mathrm{Const}(A).\n\\]\nFresh c 조건: \\(c\\notin\\mathrm{Const}(B)\\).\n\\[\nc\\notin\\mathrm{Const}(B)\\Rightarrow\n(I\\models B\\Leftrightarrow I[c\\mid d]\\models B)\n\\quad(d\\in D).\n\\]\n**Lemma 2***\n\\[\nI,s\\models A_x(a)\\Leftrightarrow\nI,s[x\\mid F(a)]\\models A.\n\\]\n**Lemma 3**\n상수 집합 C가 D의 모든 원소를 지칭할 때:\n\\[\n\\forall d\\in D,\\ \\exists c\\in C,\\ F(c)=d.\n\\]\n\\[\nI,s\\models(\\forall x)A\\Leftrightarrow\n\\forall c\\in C,\\ I,s\\models A_x(c)\n\\]\n\\[\nI,s\\models(\\exists x)A\\Leftrightarrow\n\\exists c\\in C,\\ I,s\\models A_x(c).\n\\]",
      "proof": "Lemma 1은 기존 조건 보존, Lemma 2*는 witness assignment와 syntactic instance 연결, Lemma 3은 모든 대상에 이름이 있을 때 constant instance와 양화사의 연결이다. Induced interpretation에서는 F_B가 identity이므로 Lemma 3의 이름 조건이 자동으로 성립한다.",
      "key": "Ind는 Individual symbols에만 쓰고, induced 객체는 아래 첨자 B로 구분한다."
    },
    {
      "id": "theorem-notation",
      "title": "Soundness & Completeness · 핵심 증명 스펙",
      "stage": "PROOF NOTATION",
      "goal": "통일 표기로 PL과 FOL의 주요 정리를 짧게 작성한다.",
      "exercise": "Soundness Lemma의 PL/FOL 차이를 쓰고, Soundness와 Completeness의 대우 증명 골격을 작성하라.",
      "solution": "PL은 같은 v로 확장 branch 중 하나를 만족한다. FOL은 fresh constant를 witness에 대응시키기 위해 I'가 필요할 수 있다.\nSoundness: counterexample → 초기 tableau에 만족 가능한 branch 존재 → 유한 전개에서 그 존재 보존 → open → closed proof 없음.\nCompleteness: closed proof 없음 → completed open branch 확보 → induced object 구성 → Truth Lemma → counterexample.",
      "theory": "**Satisfiable Branch is Open**\n\\[\n\\exists v\\;(v\\models B)\\Rightarrow B\\text{ is open}\n\\quad\\text{(PL)}\n\\]\n\\[\n\\exists I\\;(I\\models B)\\Rightarrow B\\text{ is open}\n\\quad\\text{(FOL)}.\n\\]\n**Soundness Lemma**\nLet \\(r\\) be a legal rule application to \\(B\\).\nPL:\n\\[\nv\\models B\\Rightarrow\n\\exists B'\\in\\mathrm{Ext}_r(B),\\ v\\models B'.\n\\]\nFOL:\n\\[\nI\\models B\\Rightarrow\n\\exists B'\\in\\mathrm{Ext}_r(B)\\\n\\exists I'\\,(I'\\models B').\n\\]\n**Tableau preservation (FOL)**\nLet \\(T\\xrightarrow{*}T'\\).\n\\[\n\\begin{aligned}\n&\\exists B\\in\\mathrm{Br}(T)\\ \\exists I\\;(I\\models B)\\\\\n&\\Rightarrow\\exists B'\\in\\mathrm{Br}(T')\\\n\\exists I'\\;(I'\\models B').\n\\end{aligned}\n\\]\nPL에서는 I 대신 v를 사용한다.\n**Truth Lemma**\nLet \\(B\\) be a comp. open branch.\nPL: \\(v_B\\models B\\).\nFOL: \\(I_B\\models B\\).\n**Soundness Theorem**\n\\[\n\\Gamma\\vdash A\\Rightarrow\\Gamma\\models A.\n\\]\n**Completeness Theorem**\n\\[\n\\Gamma\\models A\\Rightarrow\\Gamma\\vdash A.\n\\]",
      "proof": "**Soundness skeleton (FOL)**\n\\[\n\\Gamma\\not\\models A\\Rightarrow\n\\exists I_0\\;(I_0\\models\\mathrm{Init}(\\Gamma,A)).\n\\]\n\\[\n\\Rightarrow\n\\forall T\\in\\mathrm{Tab}_{\\mathrm{fin}}(\\Gamma,A),\\\n\\exists B\\in\\mathrm{Br}(T)\\ \\exists I\\;(I\\models B)\n\\]\n\\[\n\\Rightarrow\n\\forall T\\in\\mathrm{Tab}_{\\mathrm{fin}}(\\Gamma,A),\\\nT\\text{ is open}\n\\Rightarrow\\Gamma\\nvdash A.\n\\]\nSoundness Lemma와 전개 횟수 induction을 사용한다. Completion은 필요 없다.\n**Completeness skeleton (FOL)**\nAssume \\(\\Gamma\\nvdash A\\).\nLet \\(T\\in\\mathrm{Tab}(\\Gamma,A)\\) be a comp. tableau. Fair completion에 의해 이러한 T가 존재하며, closed proof가 없으므로 T는 open이다. FOL의 무한 tableau에서는 모든 branch가 closed라면 유한하게 닫힌 prefix가 존재한다는 finitely branching tree 성질도 사용한다.\nLet \\(B\\in\\mathrm{Br}(T)\\) be an open branch. T가 completed이므로 B도 completed이다.\nBy Truth Lemma,\n\\[\nI_B\\models B\\Rightarrow I_B\\models\\mathrm{Init}(\\Gamma,A)\n\\]\n\\[\n\\Rightarrow (I_B\\models\\Gamma)\\ \\&\\ (I_B\\not\\models A)\n\\Rightarrow\\Gamma\\not\\models A.\n\\]\nPL에서는 유한한 completion과 \\(v_B\\)를 사용한다. 두 증명 모두 대우를 이용한다.",
      "key": "Soundness는 만족 가능성을 보존하고, Completeness는 completed open branch에서 모델을 구성한다. FOL 증명은 수업의 sentence tableau 범위다."
    },
    {
      "id": "cheat-sheet",
      "title": "최종 Cheat Sheet · 충돌 방지 규약",
      "stage": "REFERENCE",
      "goal": "다른 증명 채팅에서도 동일한 기호를 사용할 수 있게 핵심 목록을 제공한다.",
      "exercise": "다음 표기들을 각각 적절한 대상과 연결하라: PROP, Ind, \\(\\bar S\\), \\(B\\), \\(T\\), \\(v_B\\), \\(I_B\\), \\(\\bar s\\), \\(\\mathrm{Tab}\\), comp..",
      "solution": "PROP: 전체 명제변수. Ind: individual symbols. \\(\\bar S\\): S가 생성하는 formula 집합. B: branch, T: tableau, v_B: induced truth assignment, I_B: induced interpretation, \\(\\bar s\\): individual assignment extension, Tab: tableau 집합, comp.: completed의 자연어 약어.",
      "theory": "**Meta-language**\n\\[\n\\mathsf{not},\\ \\&,\\ \\mathsf{or},\\\n\\Rightarrow,\\ \\Leftrightarrow,\\ \\forall,\\ \\exists,\\ :=\n\\]\n**Language**\n\\[\nL_0,L_1,\\mathrm{Sym},E,\\mathrm{PROP},S,\\bar S\n\\]\n\\[\n\\mathrm{Atom},\\mathrm{WFF},\\mathrm{Sent},\\\n\\mathrm{Var},\\mathrm{Const},\\mathrm{Ind},\\mathrm{Pred}_n\n\\]\n\\[\n\\mathrm{Conn}_1,\\mathrm{Conn}_2,\\mathrm{Quant},\\\n\\deg(A),\\mathrm{Sub}(A),\\mathrm{At}(A)\n\\]\n\\[\n\\mathrm{FV}(A),\\mathrm{BV}(A),\\mathrm{Const}(A),\\mathrm{Pred}(A)\n\\]\n**Operations**\n\\[\n\\bar{\\neg}_X,\\bar{\\circ}_X,\\\n\\bar{\\neg}_{\\mathrm{WFF}},\\bar{\\circ}_{\\mathrm{WFF}}\n\\]\n\\[\n\\bar{\\neg}_{\\mathrm{TV}},\\bar{\\circ}_{\\mathrm{TV}},\\\nh,\\bar h\n\\]\n**Semantics**\n\\[\n\\mathrm{TV},v,\\bar v,\\mathrm{Val},I,D,F,s,\\bar s\n\\]\n\\[\n\\mathrm{Int}_D,\\mathrm{Ass}_D,\\quad\nv\\models A,\\ I,s\\models A,\\ I\\models A\n\\]\n**Substitution & update**\n\\[\nu[x\\mid a],A_x(a),A^\\theta,\\\ns[x\\mid d],s[x\\mid D],I[c\\mid d]\n\\]\n**Deductive system**\n\\[\n\\mathrm{Sign},\\mathrm{SF},\\mathrm{SS},B,T,\\mathrm{Tab},\\mathrm{Br}(T)\n\\]\n\\[\n\\mathrm{Init}(\\Gamma,A),\\mathrm{Tab}(\\Gamma,A),\\\n\\mathrm{Tab}_{\\mathrm{fin}}(\\Gamma,A)\n\\]\n\\[\n\\mathrm{conj},\\mathrm{Ext}_r(B),\\\nB\\xrightarrow{r}B',T\\xrightarrow{r}T',T\\xrightarrow{*}T'\n\\]\n**Natural language & induced objects**\ncomp. = completed. open, closed, satisfiable은 자연어로 표현한다. 별도의 성질 기호를 도입하지 않는다.\n\\[\nv_B,\\bar v_B,I_B\n\\]\n\\[\n\\Gamma\\models A,\\Gamma\\not\\models A,\\\n\\Gamma\\vdash A,\\Gamma\\nvdash A\n\\]",
      "proof": "**사용 규약**\nS는 PROP의 부분집합, B는 branch, A,C,X,Y는 일반 formula, T는 tableau, u는 individual symbol, t,f는 truth values/signs, v는 PL assignment, s는 FOL assignment, h는 일반 recursion function, I는 interpretation, Ind는 individual symbol 집합 전용이다.\nPL과 FOL을 동시에 다룰 때는 \\(\\mathrm{WFF}_0,\\mathrm{WFF}_1,\\mathrm{Tab}_0,\\mathrm{Tab}_1\\)처럼 language index를 붙인다.\n기존 \\(\\mathrm{Asn}(I)=\\mathrm{Ass}_D\\), \\(s\\models_I A\\)와 \\(I,s\\models A\\)는 호환 표기이며, 앞으로 후자를 기본으로 한다.\nconnective bar, 자연어 약어, meta operators는 개인 필기 규약이다. 강의 공식 기호와 구별하고 시험에서 최초 사용 시 정의한다.",
      "key": "최신 버전 기준: PROP, Tab, connective bar, meta-level &, or, not. 성질은 자연어, satisfiability는 존재 명제. 기존 x-variant 표기는 유지한다."
    }
  ]
};
