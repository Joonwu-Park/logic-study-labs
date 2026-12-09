// Content for the Core 8 child Study Lab.
window.STUDY_LAB = {
  "id": "completed-tableau-study-lab",
  "pageTitle": "Completed Tableau & Induced Interpretation Study Lab",
  "subjectLabel": "HSS105 · LOGIC",
  "sidebarTitle": "Completed Tableau",
  "sidebarDescription": "Truth Lemma를 위한 보충 학습",
  "heroTitle": "Completed Tableau",
  "heroSubtitle": "& Induced Interpretation",
  "description": "열린 가지를 완성하고, 그 가지에서 해석을 만드는 연습을 한다. 공정한 전개가 모든 양화사 규칙을 충족하는 이유까지 확인한 뒤 Core 8 문제 7의 Truth Lemma로 돌아간다.",
  "roadmap": [
    "열린 가지와 완료 조건",
    "원자문에서 해석 구성",
    "공정한 전개",
    "완성된 태블로의 존재"
  ],
  "insight": "Core 8의 문제 6–8을 잇는 보충 Lab이다. 문제 1–2에서 가지와 해석을, 문제 3–7에서 전개와 존재성을 연습한다.",
  "lessons": [
    {
      "id": "01-completed",
      "stage": "Completed Tableau / Branch",
      "title": "Open과 Completed 구별",
      "goal": "PL 복습과 FOL 완료 조건 구분",
      "exercise": String.raw`**(a)** 다음 PL tableau를 완료하고 열린 가지의 induced truth assignment를 구하라.
\[t:(P\lor Q),\quad f:P,\quad t:(Q\supset R)\]
**(b)** 다음 FOL tableau를 완료하고 유한하게 끝나는지 판단하라.
\[t:(\exists x)Px,\quad f:(\forall x)Px\]
**(c)** 위 (b)에 \(t:(\forall x)Qx\)를 추가하면 어떻게 달라지는가?`,
      "solution": String.raw`**(a)** 첫 번째 식에서 \(t:P\) 가지는 닫힌다. \(t:Q\) 가지에서 조건문을 전개하면 \(f:Q\) 가지는 닫히고 \(t:R\) 가지가 열린다. 원자식은 \(f:P,t:Q,t:R\)이다.
\[v_B(P)=f,\quad v_B(Q)=t,\quad v_B(R)=t\]
**(b)** 서로 다른 fresh 상수로 \(t:Pa_0,f:Pa_1\)을 추가한다. 두 witness 조건이 충족되고 충돌이 없으므로 유한 completed open branch다.
**(c)** 모든 \(a_i\)에 대해 \(t:Qa_i\)가 필요하므로 이 가지는 무한하게 완료된다. 단지 현재까지 충돌이 없다는 사실만으로 완료라고 할 수 없다.`,
      "theory": String.raw`**Def.** Closed branch는 어떤 식 A의 양쪽 부호를 모두 포함하는 가지다. Open은 closed가 아닌 가지다. Completed open branch는 모든 규칙의 결과가 필요한 만큼 존재하는 가지다.
유형 · 규칙 · 완료 조건
Boolean · 연결사 · 규칙에 맞는 결과
Delta · \(t:\exists, f:\forall\) · witness/counterexample instance 하나
Gamma · \(t:\forall, f:\exists\) · 모든 언어 상수에 대한 instance
Completed tableau는 모든 maximal branch가 닫히거나 완료된 열린 가지인 tableau다.`,
      "proof": String.raw`(b)의 각 Delta 전개는 witness 하나를 제공한다. (c)는 \(C=Const=\{a_0,a_1,\ldots\}\) 전체에 대해 Gamma 조건을 만족해야 하므로 어떤 유한 prefix도 충분하지 않다. 이 조건은 유한 시간 종료 조건과 다르다.`,
      "key": String.raw`Open은 일관성, Completed는 복합식 평가에 충분한 전개를 담당한다. PL 복습에서 FOL의 차이는 반복 규칙이다.`
    },
    {
      "id": "02-induced",
      "stage": "Induced Interpretation / Atomic sentences",
      "title": "Induced Interpretation과 원자문",
      "goal": "원자문만으로 해석을 구성하고 복합문을 확인",
      "exercise": String.raw`다음 초기 리스트를 completed open branch로 전개하라.
\[t:(\exists x)(Px\land Rax),\quad f:(\forall x)Px\]
(a) positive/negative signed atomic sentence를 구분하라.
(b) \(I_B=\langle D,F\rangle\)를 구성하라.
(c) 첫 문장이 참이고 두 번째 문장이 거짓임을 직접 확인하라.`,
      "solution": String.raw`fresh \(b,c\)를 차례로 선택한다.
\[\begin{array}{ll}1.&t:(\exists x)(Px\land Rax)\\2.&f:(\forall x)Px\\3.&t:(Pb\land Rab)\\4.&t:Pb\\5.&t:Rab\\6.&f:Pc\end{array}\]
(a) positive는 \(t:Pb,t:Rab\), negative는 \(f:Pc\)다. \(Px\)는 atomic formula이지만 sentence는 아니고, \(\neg Pc\)는 sentence이지만 atomic은 아니다. Positive는 여기서 t 부호를 의미한다.
(b) \(D=C\), 모든 \(k\in C\)에 대해 \(F(k)=k\).
\[F(P)=\{b\},\quad F(R)=\{(a,b)\}\]
(c) b가 첫 문장의 witness이고 c가 두 번째 전칭문의 counterexample이다.
\[I_B\models(\exists x)(Px\land Rax)\]
\[I_B\not\models(\forall x)Px\]`,
      "theory": String.raw`**Def. Induced Interpretation** (W14A p.8): 열린 가지 B에 대해
\[D=C,\quad F(c)=c\;(c\in C)\]
\[F(P)=\{(c_1,\ldots,c_n)\in C^n:t:Pc_1\cdots c_n\in B\}\]
B에 전혀 등장하지 않는 predicate의 해석은 적절한 부분집합으로 임의 지정한다.
**Lemma 3 (statement)**. \(C'\subseteq Const\)이고 \(F(C')=D\)이면,
\[I,s\models(\forall x)A\Leftrightarrow\forall c\in C',\ I,s\models A_x(c)\]
\[I,s\models(\exists x)A\Leftrightarrow\exists c\in C',\ I,s\models A_x(c)\]
모든 대상에 이름이 있으므로 대상을 검사하는 대신 이름의 instance를 검사할 수 있다. (W13B p.10)`,
      "proof": String.raw`B에 등장하는 predicate P의 원자문에 대해서는 \(F(c)=c\)와 predicate의 정의로
\[I_B\models Pc_1\cdots c_n\Leftrightarrow t:Pc_1\cdots c_n\in B\]
이다. \(f:Pc_1\cdots c_n\in B\)이면 open 조건으로 같은 원자문의 t 부호는 없으므로 그 tuple이 extension에 속하지 않는다. 복합식의 일반적인 경우는 다음 학습 목표인 Truth Lemma에서 증명한다.`,
      "key": String.raw`D는 branch에 등장한 상수만의 집합이 아니라 언어 전체 C다. D를 등장 상수로 제한하는 다른 방식은 완료 조건도 함께 바꿔야 한다. Induced Interpretation 자체에는 completed 조건이 필요하지 않지만 Truth Lemma에는 필요하다.`
    },
    {
      "id": "03-double-gamma",
      "stage": "Fair Expansion / Countability / Gamma",
      "title": "중첩된 Gamma: 왜 a₀부터 aₙ까지?",
      "goal": "뒤늦게 등장한 식과 이전 상수의 조합을 빠뜨리지 않기",
      "exercise": String.raw`\[t:(\forall x)(\forall y)Rxy\]
Stage 0, 1, 2의 추가 결과를 쓰고, 각 Stage에서 상수 \(a_n\) 하나만 대입하면 누락되는 원자문을 찾으시오. Stage 시작 시점의 Gamma 식만 처리한다.`,
      "solution": String.raw`\(G_i=t:(\forall y)Ra_iy\)라고 하자.
0 · \(G_0\) · —
1 · \(G_1\) · \(t:Ra_0a_0,t:Ra_0a_1\)
2 · \(G_2\) · \(t:Ra_0a_2,t:Ra_1a_0,t:Ra_1a_1,t:Ra_1a_2\)
Stage n이 끝나면 \(i<n,j\le n\)인 모든 \(t:Ra_ia_j\)를 얻는다. 단계별 표에서 늦게 생긴 행이 이전 열부터 채워지는 것을 확인할 수 있다.
매번 \(a_n\)만 대입하면 \(G_0\)가 Stage 1부터 처리되므로 \(t:Ra_0a_0\)는 영원히 빠진다. 일반적으로 \(j\le i\)인 결과가 누락된다.`,
      "theory": String.raw`**Def. Fairness**: 끝까지 열려 있는 가지에서 필요한 규칙 적용을 무한히 미루지 않는 성질이다.
\(C_n=\{a_0,\ldots,a_n\}\)으로 놓으면
\[C_n\subseteq C_{n+1},\quad \bigcup_{n\ge0} C_n=C\]
모든 유한 tuple의 집합 \(C^k\)는 가산이다. 하지만 가산성만으로 공정한 순서가 자동 보장되는 것은 아니다. Assignment 전체의 집합은 가산일 필요도 없다.`,
      "proof": String.raw`\(G_i\)는 Stage i에서 생성되고 다음 Stage부터 처리된다. 임의의 \((i,j)\)에 대해
\[n=\max(i+1,j)\]
이면 \(G_i\)가 snapshot에 있고 \(a_j\in C_n\)이다. 따라서 그때까지 해당 원자문이 확보된다. 대각선 열거도 가능한 다른 공정한 방법이다.`,
      "key": String.raw`상수 하나씩만 고정해 처리하는 것이 아니라, 새로 발견된 식에 이전 상수도 대입한다. 이미 확보한 결과는 건너뛴다.`
    },
    {
      "id": "04-nested",
      "stage": "Fair Expansion / Nested quantifiers",
      "title": "∀∃와 ∃∀: 무한 branch 구성",
      "goal": "Gamma와 Delta가 새 작업을 생성하는 구조 확인",
      "exercise": String.raw`다음 두 signed sentence를 각각 별도의 tableau에서 완료하라.
\[t:(\forall x)(\exists y)Rxy\]
\[t:(\exists y)(\forall x)Rxy\]
각각의 무한 가지를 집합으로 나타내고 유도된 관계를 구하라. 이 Lab에서 상수의 첨자에 쓰는 자연수는 0부터 시작한다.`,
      "solution": String.raw`**(a) 전칭 → 존재.** Stage 0에 \(t:(\exists y)Ra_0y\)를 만든다. 다음 Stage에서 fresh \(a_1\)을 사용하고, Gamma에 \(a_1\)을 대입한다. 이를 반복한다.
\[\begin{array}{ll}0:&t:(\exists y)Ra_0y\\1:&t:Ra_0a_1,\ t:(\exists y)Ra_1y\\2:&t:Ra_1a_2,\ t:(\exists y)Ra_2y\\\vdots&\end{array}\]
\[\begin{aligned}B={}&\{t:(\forall x)(\exists y)Rxy\}\\&\cup\{t:(\exists y)Ra_iy:i\in\mathbb N\}\\&\cup\{t:Ra_ia_{i+1}:i\in\mathbb N\}\end{aligned}\]
\[F(R)=\{(a_i,a_{i+1}):i\in\mathbb N\}\]
**(b) 존재 → 전칭.** 먼저 \(t:(\forall x)Rxa_0\)를 만들고 모든 \(a_i\)에 대해 \(t:Ra_ia_0\)를 추가한다.
\[\begin{aligned}B'={}&\{t:(\exists y)(\forall x)Rxy,\ t:(\forall x)Rxa_0\}\\&\cup\{t:Ra_ia_0:i\in\mathbb N\}\end{aligned}\]
\[F'(R)=C\times\{a_0\}\]
두 경우 모두 \(D=C,F(a_i)=a_i\)다. 첫 관계는 각각 다음 원소를 witness로, 두 번째는 \(a_0\)을 공통 witness로 삼는다.`,
      "theory": String.raw`**Def.** 무한 branch는 유한 prefix들의 합집합으로 정의한다.
\[B=\bigcup_{n=0}^{\infty}B_n\]
Gamma와 Delta는 각각 다른 완료 조건을 가지며 서로 새로운 Formula를 생성할 수 있다. \(f:(\exists x)(\forall y)Rxy\)의 전개 구조도 (a)와 같다. 바깥쪽은 Gamma, 안쪽은 Delta다.`,
      "proof": String.raw`(a)는 각 \(a_i\)에 대한 존재문과 그 witness가 B에 포함되므로 completed이고, (b)는 공통 witness에 대해 모든 instance가 포함되므로 completed이다. 양쪽 모두 f 부호가 없으므로 open이다. 무한히 전개한다는 것은 마지막 단계까지 실제 실행한다는 뜻이 아니다. 무한한 집합을 정의한다는 뜻이다.`,
      "key": String.raw`무한 tableau가 무한 모델만 존재함을 뜻하지는 않는다. 두 문장 모두 한 원소 모형에서도 참일 수 있다.`
    },
    {
      "id": "05-fresh",
      "stage": "Delta / Fresh existence / Soundness connection",
      "title": "Fresh constant 충돌 방지",
      "goal": "여러 witness와 중첩 양화사에서 상수 관리",
      "exercise": String.raw`**(a)** \(t:(\exists x)Px,\ t:(\exists x)\neg Px\)를 전개하라. 두 witness에 같은 상수를 써도 되는가?
**(b)** 다음 두 문장의 Stage 0~2를 전개하라. Delta를 먼저, Gamma를 나중에 처리하며 각 단계에서 새로 처리할 식의 목록을 고정한다. Delta는 R 쪽부터 처리하고, 매 적용 시 현재 가지에 없는 상수 중 최소 번호를 고른다. Gamma에는 이전 문제와 같은 상수 열거를 사용한다.
\[t:(\forall x)(\exists y)Rxy,\quad t:(\forall x)(\exists y)Sxy\]
**(c)** \(t:(\forall x)(\exists y)(\forall z)(\exists w)Txyzw\)의 첫 \(x=a_0\) instance에서 \(z=a_0,a_1\)의 witness를 확보하라. 이 작업 이외의 전개는 잠시 보류한다.
**(d)** 이미 주어진 해석에서 \(D=\{1,2,3\},F(P)=\{3\},F(a_0)=1\)이고 \(t:(\exists x)Px\)만 있는 경우, fresh \(a_0\)을 어떻게 정당화하는가?`,
      "solution": String.raw`**(a)** \(t:Pa_0,t:\neg Pa_1,f:Pa_1\). 같은 branch의 두 번째 Delta에는 이미 등장한 \(a_0\)을 사용할 수 없다. 잘못 사용하면 거짓 모순이 발생한다.
**(b)** Stage 0에는 \(t:(\exists y)Ra_0y,t:(\exists y)Sa_0y\)를 추가한다.
1 · \(t:Ra_0a_1,t:Sa_0a_2\) · \(t:(\exists y)Ra_1y,t:(\exists y)Sa_1y\)
2 · \(t:Ra_1a_3,t:Sa_1a_4\) · \(t:(\exists y)Ra_2y,t:(\exists y)Sa_2y\)
R, S 순서를 고정하면 일반적으로 \(F(R)=\{(a_i,a_{2i+1}):i\in\mathbb N\}\), \(F(S)=\{(a_i,a_{2i+2}):i\in\mathbb N\}\)가 된다. 같은 단계라도 fresh 검사에는 **매번 최신 branch**를 사용한다.
**(c)** \(x=a_0\)을 대입한 다음 \(y=a_1\)을 fresh로 지정한다. 그러면
\[t:(\forall z)(\exists w)Ta_0a_1zw\]
를 얻는다. 두 z instance를 순차 전개하면
\[t:Ta_0a_1a_0a_2,\quad t:Ta_0a_1a_1a_3\]
이다. 두 결과는 같은 가지에 추가된다. 이는 전체 fair 전개의 일부이지 completed branch가 아니다.
**(d)** 기존 해석에서 \(Pa_0\)는 거짓이다. 새로운 해석 \(I'=\langle D,F'\rangle\)에서 \(F'(a_0)=3\)으로 바꾸고 나머지는 유지한다. fresh이므로 기존 가지에 있는 식의 truth를 바꾸지 않는다. Lemma 1(관련 기호만 영향을 줌) 및 상수 치환 정리가 이를 정당화한다.`,
      "theory": String.raw`**Def. Fresh**: 현재 가지에 지금까지 등장하지 않은 상수 (W12B p.15). \(C_B=\{c\in C:c\text{ occurs in }B\}\)라 할 때
\[c\in C\setminus C_B\]
**Lemma. Fresh Constant Existence.** 유한한 초기 리스트에서 유한 번 전개한 모든 가지에는 fresh constant가 존재한다.
일반 해석에서 다른 상수는 같은 대상을 지시할 수 있다. Induced Interpretation의 \(F(c)=c\)는 특별한 구성이다. Gamma는 fresh 여부에 관계없이 임의의 상수를 사용한다.`,
      "proof": String.raw`유한 Stage에서의 모든 식은 길이가 유한하고 개수도 유한하다. 따라서 \(|C_B|\)는 유한하다. 반면 \(|C|=\aleph_0\)이다.
\[C\setminus C_B\ne\varnothing\]
따라서 Delta를 적용할 때마다 fresh를 선택할 수 있다. 최소 번호 선택은 알고리즘을 결정적으로 만드는 선택일 뿐 필수 규칙은 아니다. 치환할 자유 변수가 없으면 결과가 선택한 상수를 포함하지 않을 수도 있으므로 항상 실제 occurrence를 기준으로 검사한다.`,
      "key": String.raw`Delta는 현재 가지의 freshness로, Gamma는 전체 상수의 공정한 열거로 실행 가능성을 확보한다. 두 종류가 서로 새 formula를 만들므로 완전히 독립인 것은 아니다.`
    },
    {
      "id": "06-branches",
      "stage": "Fair Expansion / Branching / PL saturation",
      "title": "Boolean saturation과 여러 Branch",
      "goal": "분기 후 작업 계승과 가지별 fresh 검사",
      "exercise": String.raw`**(a)** \(t:((Pa\land Qa)\lor Ra)\)의 Boolean 규칙을 한 Stage에서 끝까지 적용하라.
**(b)** \(t:((\exists x)Px\lor(\exists x)Qx)\)의 양쪽 가지에서 같은 fresh \(a_0\)을 사용해도 되는가?
**(c)** 다음 초기 리스트를 완료하라.
\[t:(Pa_0\lor Qa_0),\quad t:(\forall x)\neg Px\]
분기, 닫힘, 남은 가지의 Gamma 처리를 설명하라.`,
      "solution": String.raw`**(a)** 왼쪽에는 \(t:(Pa\land Qa)\)를 추가한 뒤 \(t:Pa,t:Qa\)를 같은 가지에 넣는다. 오른쪽에는 \(t:Ra\)만 추가한다. Boolean saturation은 각 결과의 degree가 감소하므로 유한하게 끝난다.
**(b)** 가능하다. fresh 조건은 전체 tableau가 아니라 현재 branch에서 검사한다. 왼쪽은 \(t:Pa_0\), 오른쪽은 \(t:Qa_0\)를 얻는다. 공통 prefix에 등장한 상수는 양쪽 모두에서 이미 사용된 상수다.
**(c)** 두 가지에 전칭문이 공통으로 남는다.
**왼쪽 가지.** \(t:Pa_0\)를 얻는다. 전칭문에 \(a_0\)를 대입하면 \(t:\neg Pa_0\)가 나오고, 이를 분해해 \(f:Pa_0\)를 얻으므로 가지가 닫힌다.
**오른쪽 가지.** \(t:Qa_0\)를 얻는다. 전칭문을 차례로 대입하면 \(t:\neg Pa_0, f:Pa_0, t:\neg Pa_1, f:Pa_1,\ldots\)가 추가되고 열린 상태로 남는다.
오른쪽에는 모든 i에 대해 \(t:\neg Pa_i,f:Pa_i\)가 필요하다. 왼쪽은 닫히자마자 중단한다. 오른쪽으로부터 유도된 해석은 \(F(P)=\varnothing,F(Q)=\{a_0\}\)이다.`,
      "theory": String.raw`**Boolean saturation**: 현재 가지들의 미충족 Boolean 규칙을 모두 처리한다. 분기 후에도 ancestor의 미처리 작업은 열린 자손 가지에서 처리해야 한다. Delta의 fresh 선택은 각각의 현재 가지를 기준으로 한다.
Boolean 규칙만 끝까지 적용하는 것은 허용된다. Gamma까지 아무 제한 없이 끝내려 하면 무한 작업 때문에 다른 Phase가 미뤄질 수 있다.`,
      "proof": String.raw`유한 초기 식 목록에서 Boolean 규칙의 각 결과는 원래 식보다 degree가 작다. 한 식에서 나오는 Boolean decomposition의 깊이 및 분기 수는 유한하다. 같은 작업을 반복하지 않고 새로 생성된 Boolean 식만 처리하므로 한 Phase는 유한하게 종료된다. 닫힌 가지를 더 전개할 필요는 없다.`,
      "key": String.raw`모든 열린 가지가 처리 대상이다. 단계 내에서 분기하면 상속된 작업을 자손 가지에 계승한다. 양화사 instance의 추가는 Boolean 분기와 달리 같은 가지에 이루어진다.`
    },
    {
      "id": "07-existence",
      "stage": "Completeness / Existence / Fairness / König",
      "title": "Completed Tableau 존재성과 König’s Lemma",
      "goal": "예제에서 일반 알고리즘을 복원하고 존재성 증명",
      "exercise": String.raw`**(a)** Stage 100에 처음 등장한 \(t:(\forall x)Px\)의 \(Pa_3,Pa_{100},Pa_{200}\) instance는 늦어도 언제 확보되는가? 이후에도 해당 가지가 열려 있다고 가정하라.
**(b)** 앞 문제의 조건을 이용하여 임의의 유한 초기 리스트에서 completed tableau를 구성하는 알고리즘을 작성하라. 각 Stage가 유한하게 실행되는 이유와 Fairness를 설명하라.
**(c)** \(\Gamma\not\vdash A\)일 때 completed open branch가 존재하는 이유를 설명하라. 무한한 경우 König’s Lemma를 적용해 보라.`,
      "solution": String.raw`**(a)** 늦어도 Stage 101, 101, 200이다. 일반적으로 Stage k에서 등장한 Gamma 식에 대한 \(a_i\) instance는 늦어도
\[n=\max(k+1,i)\]
에서 확보된다 (해당 가지가 계속 열려 있을 때). 아래 순서에서는 Gamma 단계 전에 등장한 식을 같은 Stage에 처리할 수도 있다.
**(b)** 다음은 우리가 공부한 알고리즘이다.
**1 · Boolean saturation**현재 열린 가지의 Boolean 규칙을 모두 처리하고 닫힌 가지는 중단한다.
**2 · Delta expansion**Phase 시작 시점의 미충족 Delta 식만 처리한다. 매번 최신 가지에서 fresh를 선택한다.
**3 · Gamma expansion**Phase 시작 시점의 모든 Gamma 식에 a₀,…,aₙ을 각각 대입한다. 이미 존재하는 결과는 생략한다.
**4 · Next stage**다음 Stage로 이동한다. 새 식은 이후 Phase 또는 다음 Stage에서 처리하고, 분기한 경우 작업을 열린 자손에 계승한다.
각 Phase는 유한 작업으로 끝나며, 늦게 등장한 식도 결국 처리된다. 결과 tableau를 유한 단계들의 합집합으로 정의한다.
\[T=\bigcup_{n=0}^{\infty}T_n\]
**(c)** T가 유한하다면 모든 가지가 닫힌 경우 deduction이 되므로 가정과 모순이다. 따라서 열린 가지가 있다. T가 무한하다면 유한 분기 트리이므로 König’s Lemma로 무한 경로가 존재한다. 닫힌 가지는 더 이상 확장하지 않으므로 무한 경로는 open이며, Fairness로 completed이다.`,
      "theory": String.raw`**Thm. Existence of Completed Tableau.** 유한한 초기 signed sentence 리스트에서 출발하는 completed tableau가 존재한다.
**König’s Lemma.** 모든 노드의 자식 수가 유한한 무한 rooted tree에는 무한 경로가 존재한다. 유한 분기 가정이 없으면 root에 무한히 많은 leaf만 연결한 트리가 반례다.
**Cor.** 유한한 sentence 집합 \(\Gamma\)와 sentence \(A\)에 대해 \(\Gamma\not\vdash A\)이면 추론의 completed open branch가 존재한다.`,
      "proof": String.raw`**존재성:** 각 Stage 시작 시점에는 유한한 tableau가 있다. Boolean saturation은 degree 감소로 유한하고, Delta는 유한한 snapshot 및 무한 상수 집합에 의해 가능하며, Gamma는 유한한 snapshot과 \(C_n\)의 유한성으로 종료한다. 따라서 모든 유한 Stage를 귀납적으로 구성할 수 있다. 더 이상 할 작업이 없다면 이후 Stage는 그대로 둔다.
**완료성:** 최종 열린 가지에 나타나는 식은 어떤 유한 Stage k에서 등장한다. Boolean과 Delta의 필요 결과는 늦어도 다음 Stage에서 확보된다. Gamma의 임의의 \(a_i\) instance는 Stage \(\max(k+1,i)\)까지 확보된다. 열린 자손 가지에도 작업을 계승하므로 모든 maximal open branch가 완료 조건을 만족한다.
**König 증명:** root의 유한한 자식 중 적어도 하나의 subtree에 무한히 많은 노드가 있다. 그 자식을 선택하고 반복한다. 이렇게 무한 경로를 얻는다. 닫힌 가지를 즉시 중단하는 tableau에서는 무한 경로가 open이다.
**복귀 목표:** 다음에는 이미 구성한 \(I_B\)에 대해 Truth Lemma를 증명한다.
\[t:A\in B\Rightarrow I_B\models A\]
\[f:A\in B\Rightarrow I_B\not\models A\]
이후 Completeness의 대우 증명에 적용한다. (W14A p.9–10)`,
      "key": String.raw`강의 노트 p.10에서는 completed tableau의 선택과 open branch의 존재를 짧게 서술한다. 이 알고리즘과 König 논증은 채팅에서 그 부분을 엄밀하게 보충한 것이다. 종료 알고리즘과 존재성 증명을 혼동하지 않는다.`
    }
  ]
};
