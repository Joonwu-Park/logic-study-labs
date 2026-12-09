// Logic Study Lab — intro + final practice. Preserve course and lesson IDs on updates.
window.STUDY_LAB = {
  id: "logic-final-study-lab",
  pageTitle: "Logic Study Lab",
  subjectLabel: "LOGIC · HSS105",
  sidebarTitle: "일차논리 기말 대비",
  sidebarDescription: "기초 복습 · 의미론 우선 학습 · 기말 유형별 실전 문제",
  heroTitle: "Logic Study Lab",
  heroSubtitle: "First-order Logic · Final Review · Practice",
  description: "기존 인트로 12문제를 보존하고 기말 시험 유형에 맞춘 실전 문제 11개를 보강했습니다. Exercise를 먼저 풀고 Solution과 Pf.를 펼쳐 정의 적용 및 2–1 증명 방식을 확인하세요. 완료 체크는 기본 학습과 실전 문제 각각에 독립적으로 기록됩니다.",
  roadmap: [
    "Language · Translation / Scope / Substitution (30점)",
    "Semantics · Interpretation / Assignment / Satisfaction (우선)",
    "Truth / Model / Logical Implication (정의)",
    "Quantifier Implication / Countermodel (40점 의미론)",
    "Substitution 심화 · 필요할 때 복습",
    "FOL Tableau · 기초 / 다중 양화사 / 반복 전개 / 반례 (30점)",
    "Soundness / Completeness · 추가 학습",
    "기말 모의고사 · 실전 유형 복습"
  ],
  insight: "2025 Final Study Guide 기준 Language 30점, Semantics 40점, Tableau 30점(올해 배점은 미확인). Syntax 및 Tableau 기초를 공부했다면 Assignment와 Extension에서 이어서 Satisfaction, Truth/Model, Logical Implication을 집중 학습하세요. Semantic Substitution의 본격적인 증명은 의미론 기본기를 익힌 뒤로 미룹니다. Soundness/Completeness 증명 자체는 Guide의 독립 출제 유형에 명시되지 않아 후순위입니다.",
  lessons: [
    {
      id:"intro-translation",
      title:"Translation",
      stage:"INTRO · Syntax",
      goal:"영어 문장을 양화사와 이항 관계로 표현하기 · W9A pp. 24–26, W9B pp. 14–21",
      exercise:String.raw`\(Lxy\)를 “x loves y”라고 하자. 다음을 일차논리의 논리식으로 표현하라.
1. Everyone loves someone.
2. Someone is loved by everyone.
3. Everyone loves someone who loves them back.`,
      solution:String.raw`1. 모든 사람이 각자 사랑하는 상대가 적어도 한 명 존재한다.
\[(\forall x)(\exists y)Lxy\]
2. 모두에게 사랑받는 한 사람이 존재한다.
\[(\exists y)(\forall x)Lxy\]
3. 모든 사람에게 서로 사랑하는 상대가 적어도 한 명 존재한다.
\[(\forall x)(\exists y)(Lxy\land Lyx)\]`,
      theory:String.raw`**Def. — Formation rule.** 렉노에서 \(A\)가 wff이고 \(x\)가 변수이면 다음도 wff이다.
\[(\forall x)A,\qquad (\exists x)A\]
이항 연결사를 포함하는 복합식은 \((A\land B)\), \((A\lor B)\), \((A\supset B)\)와 같이 괄호로 묶는다. 양화사 자체에 괄호를 두는 것이 렉노의 표기법이다.`,
      proof:String.raw`3번에서는 먼저 두 사람이 서로 사랑한다는 복합식 \((Lxy\land Lyx)\)를 만든다. 여기에 \((\exists y)\)를 붙여 그러한 상대가 있음을 표현하고, 다시 \((\forall x)\)를 붙여 모든 사람에게 해당 조건을 요구한다.
\[Lxy,\ Lyx,\ (Lxy\land Lyx),\ (\exists y)(Lxy\land Lyx),\ (\forall x)(\exists y)(Lxy\land Lyx)\]
이 순서가 하나의 construction sequence다.`,
      key:String.raw`양화사의 순서가 달라지면 의미가 달라진다. 렉노 표기에서는 \((\forall x)\)처럼 양화사에 괄호를 쓰고, 뒤의 body는 복합식일 때 필요한 괄호를 사용한다. \(Lxy\) 같은 원자식에 추가 괄호를 씌울 필요는 없다.`
    },
    {
      id:"intro-occurrences",
      title:"Free and Bound Occurrences",
      stage:"INTRO · Syntax",
      goal:"같은 변수의 free occurrence와 bound occurrence 구분하기 · W10A pp. 25–30",
      exercise:String.raw`다음 formula에서 변수의 free occurrence를 찾고, sentence인지 판정하라.
\[A=Px\land(\forall x)(Rxy\land Qx)\]`,
      solution:String.raw`• \(Px\)의 \(x\): Free.
• \(Rxy\)와 \(Qx\)의 \(x\): Bound. 모두 \((\forall x)\)의 scope 안에 있다.
• \(Rxy\)의 \(y\): Free. 양화사의 scope 안이지만 그 양화사는 \(x\)를 결속한다.
따라서 \(FV(A)=\{x,y\}\)이고, \(A\)는 open formula이다.`,
      theory:String.raw`**Def.** Quantifier의 scope는 그 양화사 바로 뒤에 오는 최소의 wff이다. 변수 \(x\)의 occurrence가 \(x\)를 결속하는 양화사의 scope 안에 있으면 bound이다. 양화사 자체에 등장하는 변수도 bound로 취급한다. 그 밖의 occurrence는 free이다.
\[A\text{ is a sentence}\Longleftrightarrow FV(A)=\varnothing\]`,
      proof:String.raw`이 예제에서 두 conjunct의 free variable을 따로 계산한다.
\[\begin{aligned}FV(Px)&=\{x\}\\ FV(Rxy\land Qx)&=\{x,y\}\\ FV((\forall x)(Rxy\land Qx))&=\{y\}\\ FV(A)&=\{x\}\cup\{y\}=\{x,y\}.\end{aligned}\]
양화사는 자기 body에 있는 해당 변수의 free occurrence만 결속한다.`,
      key:String.raw`Free/Bound는 변수 이름의 속성이 아니라 **각 occurrence의 속성**이다. 이 구분이 다음 Substitution 문제의 출발점이다.`
    },
    {
      id:"intro-substitution",
      title:"Substitution ★",
      stage:"INTRO · Syntax · 중점",
      goal:"Free occurrence만 상수로 치환하기 · W12B p. 15, W13A p. 7",
      exercise:String.raw`Exercise 2의 formula를 다시 사용한다.
\[A=Px\land(\forall x)(Rxy\land Qx)\]
다음 두 식을 계산하라.
\[A_x(a),\qquad A_y(b)\]`,
      solution:String.raw`첫 번째는 양화사 밖의 \(Px\)만 바뀐다.
\[A_x(a)=Pa\land(\forall x)(Rxy\land Qx)\]
두 번째는 \(Rxy\)의 free occurrence인 \(y\)만 바뀐다.
\[A_y(b)=Px\land(\forall x)(Rxb\land Qx)\]`,
      theory:String.raw`**Def.** \(A_x(a)\)는 formula \(A\)에 등장하는 \(x\)의 모든 free occurrence를 상수 \(a\)로 치환하여 얻은 formula이다.
\[\begin{aligned}[\neg A]_x(a)&=\neg A_x(a)\\{}[A\land B]_x(a)&=A_x(a)\land B_x(a)\\{}[(\forall x)A]_x(a)&=(\forall x)A.\end{aligned}\]`,
      proof:String.raw`연결사는 서로 다른 conjunct의 occurrence를 결속하지 않으므로 각각 따로 치환할 수 있다. 반면 \((\forall x)A\) 안에는 \(x\)의 free occurrence가 없으므로 치환할 위치가 없다.
Sentence \(C\)에는 free occurrence가 하나도 없으므로 \(C_x(a)=C\)이고,
\[[A\land C]_x(a)=A_x(a)\land C.\]`,
      key:String.raw`Bound occurrence는 건드리지 않는다. 먼저 scope를 표시한 뒤 치환하면 실수를 줄일 수 있다. Substitution 자체는 tableaux rule이 아니라 논리식에 대한 Syntax 연산이다.`
    },
    {
      id:"final-translation",
      title:"Translation 실전 — 양방향 번역",
      stage:"FINAL · Language · 24점 유형",
      goal:"제한된 대상, 부정, 다중 양화사, 영어 역번역 · W9B pp. 13–21, Study Guide pp. 6–7",
      exercise:String.raw`Domain은 모든 사람, \(a\)는 Jack, \(Px\)는 “x is a philosopher”, \(Lxy\)는 “x loves y”라고 하자. 다음을 번역하라.
1. Jack loves every philosopher.
2. No philosopher loves Jack.
3. Everyone loves someone who loves them.
4. There is a philosopher whom every philosopher loves.
5. 다음 formula를 자연스러운 영어로 번역하라.
\[(\exists x)(Px\land(\forall y)(Lxy\supset Py))\]`,
      solution:String.raw`1. \[(\forall x)(Px\supset Lax)\]
2. \[(\forall x)(Px\supset\neg Lxa)\]
3. \[(\forall x)(\exists y)(Lxy\land Lyx)\]
4. \[(\exists x)(Px\land(\forall y)(Py\supset Lyx))\]
5. There is a philosopher who loves only philosophers. (그 철학자가 누군가를 사랑해야 한다는 조건은 없다.)`,
      theory:String.raw`대상을 제한하는 보편 명제는 \((\forall x)(Px\supset Qx)\), 존재 명제는 \((\exists x)(Px\land Qx)\)로 표현한다. “Only philosophers”는 사랑하는 대상이 있다면 철학자라는 조건이다.
\[(\forall x)(\exists y)Lxy\]
에서는 각 사람에게 다른 상대가 있어도 되지만,
\[(\exists y)(\forall x)Lxy\]
는 한 상대가 모두에게 사랑받는다는 뜻이다.`,
      proof:String.raw`4번을 역으로 읽어 보자. 먼저 \(x\)라는 철학자가 존재한다. 그 다음 임의의 \(y\)가 철학자라면 \(L y x\)가 성립한다. 따라서 \(x\)는 모든 철학자로부터 사랑받는다. 두 양화사의 순서를 바꾸면 동일한 상대라는 조건이 사라질 수 있다.`,
      key:String.raw`시험에서 명사구의 제한 조건, 양화사 순서, 관계의 인자 방향을 먼저 확인한다. 특히 'only'를 존재 명제로 오해하지 말자.`
    },
    {
      id:"final-scope-substitution",
      title:"Scope & Substitution 실전",
      stage:"FINAL · Language · 6점 유형",
      goal:"중첩 scope, free occurrence, 연속 상수 치환 · W10A pp. 25–28, W13A p. 7",
      exercise:String.raw`다음 formula에 대해 물음에 답하라.
\[A=((\forall x)Rxy\lor(\exists y)(Px\land Ryx))\]
1. 각 변수의 모든 free occurrence를 표시하라.
2. \(A_x(a)\)와 \(A_y(b)\)를 구하라.
3. \((A_x(a))_y(b)\)를 구하고 sentence인지 판정하라.`,
      solution:String.raw`1. \(Rxy\)에서 \(y\), \(Px\)와 \(Ryx\)에서 \(x\)가 free이다. 양화사 자체의 변수는 bound이다.
2. \[A_x(a)=((\forall x)Rxy\lor(\exists y)(Pa\land Rya))\]
\[A_y(b)=((\forall x)Rxb\lor(\exists y)(Px\land Ryx))\]
3. \[(A_x(a))_y(b)=((\forall x)Rxb\lor(\exists y)(Pa\land Rya))\]
Free occurrence가 전혀 없으므로 sentence이다.`,
      theory:String.raw`**Def.** \(A_x(a)\)는 \(A\) 안의 모든 free occurrence of \(x\)를 상수 \(a\)로 바꾼다. Scope는 양화사 바로 뒤의 최소 wff이다. 서로 다른 두 변수의 상수 치환은 순서를 바꾸어도 결과가 같다.`,
      proof:String.raw`첫 번째 disjunct는 \(x\)를 결속하고 \(y\)만 free이다. 두 번째 disjunct는 \(y\)를 결속하며 \(x\)만 free이다. 따라서 두 치환은 서로 겹치지 않는 위치에서 수행된다. 두 상수는 변수의 결속에 영향을 주지 않는다.`,
      key:String.raw`먼저 각 quantifier의 scope를 괄호로 확인하고, 각 occurrence별로 결속 여부를 표시한다. 그 후 치환한다.`
    },
    {
      id:"intro-assignment",
      title:"Assignment와 Extension",
      stage:"INTRO · Semantics",
      goal:"상수 해석, 변수의 할당, 할당 변경 구분하기 · W11B pp. 3–5, 15–17",
      exercise:String.raw`다음이 주어져 있다.
\[D=\{1,2,3\},\quad F(a)=2,\quad s(x)=1,\quad s(y)=3\]
다음을 구하라.
\[\bar s(a),\quad \bar s(x),\quad s[x\mid 2](x),\quad s[x\mid 2](y)\]`,
      solution:String.raw`\[\begin{aligned}\bar s(a)&=F(a)=2\\\bar s(x)&=s(x)=1\\s[x\mid 2](x)&=2\\s[x\mid 2](y)&=3.\end{aligned}\]
Extension은 individual constant까지 값을 구할 수 있게 하는 연산이고, variant는 기존 assignment에서 특정 변수의 값을 바꾸는 연산이다.`,
      theory:String.raw`**Def. — Interpretation과 Assignment.** \(I=\langle D,F\rangle\)에서 \(D\neq\varnothing\)이고, 상수는 \(F(a)\in D\), \(n\)-ary predicate는 \(F(P)\subseteq D^n\)으로 해석한다. Assignment \(s\)는 각 변수에 domain의 값을 할당한다.
\[\bar s(t)=\begin{cases}F(t)&t\text{ is a constant}\\s(t)&t\text{ is a variable}\end{cases}\]
\[s[x\mid d](y)=\begin{cases}d&y=x\\s(y)&y\ne x\end{cases}\]`,
      proof:String.raw`같은 변수에 대한 연속 변경은 마지막 값만 남긴다. 서로 다른 변수에 대한 변경은 순서를 교환할 수 있다.
\[(s[x\mid d])[x\mid e]=s[x\mid e]\]
\[(s[x\mid d])[y\mid e]=(s[y\mid e])[x\mid d],\quad x\ne y.\]
두 assignment를 임의의 변수에 적용해 보면 각각 같은 값을 반환한다.`,
      key:String.raw`상수의 해석은 \(F\), 변수의 값은 \(s\)가 결정한다. Extended assignment에서는 둘을 하나의 표기로 평가한다. Variant는 양화사 만족 여부를 정의할 때 쓰인다.`
    },
    {
      id:"final-assignment-variants",
      title:"Assignment Variant — 함수 등식 증명",
      stage:"FINAL · Semantics · 우선",
      goal:"Assignment extension과 variant를 구분하고 양화사 증명의 배경 정리를 2–1 방식으로 증명 · W11B pp. 15–17",
      exercise:String.raw`\(I=\langle D,F\rangle\), \(D=\{0,1,2\}\), \(F(a)=1\), \(s(x)=0\), \(s(y)=2\)라 하자.
1. \(\bar s(a),\ \bar s(x),\ s[x\mid 2](y)\)를 계산하라.
2. \(x\ne y\)일 때 다음 등식을 증명하라.
\[(s[x\mid d])[y\mid e]=(s[y\mid e])[x\mid d]\]
3. \((s[x\mid d])[x\mid e]=s[x\mid e]\)를 증명하라.`,
      solution:String.raw`1. \[\bar s(a)=1,\quad\bar s(x)=0,\quad s[x\mid 2](y)=2.\]
2. 두 함수에 임의의 변수 \(z\)를 넣었을 때 모두 다음 값을 반환한다.
\[\begin{cases}d&z=x\\e&z=y\\s(z)&z\ne x,\ z\ne y\end{cases}\]
3. 양쪽 모두 \(z=x\)이면 \(e\), 그 외에는 \(s(z)\)를 반환한다. 따라서 두 함수는 같다.`,
      theory:String.raw`**Def.** Assignment는 변수에서 domain으로 가는 함수다. Extension은 상수까지 평가한다.
\[\bar s(t)=\begin{cases}F(t)&t\text{ is a constant}\\s(t)&t\text{ is a variable}\end{cases}\]
\[s[x\mid d](z)=\begin{cases}d&z=x\\s(z)&z\ne x\end{cases}\]
함수의 equality는 모든 입력에서 함수값이 동일함을 의미한다.`,
      proof:String.raw`2번의 2–1 증명. \(d,e\in D\)는 임의로 주어져 있다.
\[\begin{array}{l}
\quad\uparrow\ \text{Let }z\text{ be arbitrary}.\\[4pt]
\qquad\quad\uparrow\ \text{Case }z=x\\
\qquad\qquad\quad(s[x\mid d])[y\mid e](z)=d\\
\qquad\qquad\quad(s[y\mid e])[x\mid d](z)=d\\
\qquad\quad\uparrow\ \text{Case }z=y\\
\qquad\qquad\quad(s[x\mid d])[y\mid e](z)=e\\
\qquad\qquad\quad(s[y\mid e])[x\mid d](z)=e\\
\qquad\quad\uparrow\ \text{Case }z\ne x,\ z\ne y\\
\qquad\qquad\quad\text{Both values are }s(z).\\
\qquad\therefore\ \text{Both functions agree at }z.\\[4pt]
\therefore(s[x\mid d])[y\mid e]=(s[y\mid e])[x\mid d].
\end{array}\]`,
      key:String.raw`서로 다른 변수를 바꾸는 순서는 교환 가능하다. 같은 변수를 두 번 바꾸면 마지막 값이 남는다. 이 두 등식이 Quantifier Implication 증명에서 사용된다.`
    },
    {
      id:"intro-satisfaction",
      title:"Satisfaction",
      stage:"INTRO · Semantics",
      goal:"Atomic formula와 양화사의 만족 여부 계산하기 · W10B pp. 3–8, Final Study Guide pp. 10–11",
      exercise:String.raw`다음 interpretation과 assignment가 주어져 있다.
\[D=\{1,2\},\quad F(P)=\{1\},\quad s(x)=1.\]
다음 formula의 만족 여부를 판정하라.
\[Px,\qquad (\forall x)Px,\qquad (\exists x)Px\]`,
      solution:String.raw`1. \(Px\)는 만족한다. \(s(x)=1\in F(P)\).
2. \((\forall x)Px\)는 만족하지 않는다. \(s[x\mid 2](x)=2\notin F(P)\)이다.
3. \((\exists x)Px\)는 만족한다. \(s[x\mid 1]\)이 \(Px\)를 만족하기 때문이다.`,
      theory:String.raw`**Def. — Satisfaction.**
\[I,s\models Pt_1\cdots t_n\Longleftrightarrow\langle\bar s(t_1),\ldots,\bar s(t_n)\rangle\in F(P)\]
\[I,s\models(\forall x)A\Longleftrightarrow \forall d\in D,\ I,s[x\mid d]\models A\]
\[I,s\models(\exists x)A\Longleftrightarrow \exists d\in D,\ I,s[x\mid d]\models A\]
Sentence는 free variable이 없는 formula이므로, \(I\models A\)는 모든 assignment가 \(A\)를 만족한다는 뜻이다.`,
      proof:String.raw`위 정의를 적용하면 \(x\)의 가능한 값은 1과 2뿐이다. 첫 번째 variant는 \(Px\)를 만족하고 두 번째는 만족하지 않는다. Universal quantifier에는 두 variant가 모두 필요하지만 existential quantifier에는 하나만 필요하다.`,
      key:String.raw`양화사 의미론은 assignment의 variant를 통한 재귀적인 Satisfaction 계산이다. Open formula의 만족에는 \(I,s\), sentence의 참에는 \(I\)를 사용한다.`
    },
    {
      id:"final-satisfaction",
      title:"Satisfaction — 귀납적 정의와 계산",
      stage:"FINAL · Semantics · 우선 · 10점 유형",
      goal:"상수, 이항 predicate, 양화사, 결합식을 동시에 평가 · W10A pp. 20–24, W11B p. 5",
      exercise:String.raw`다음 interpretation과 assignment가 주어져 있다.
\[I=\langle D,F\rangle,\quad D=\{0,1,2\}\]
\[F(a)=1,\quad F(P)=\{0,2\}\]
\[F(R)=\{(0,1),(1,2),(2,2)\}\]
\[s(x)=0,\quad s(y)=2\]
정의를 이용하여 아래 formula의 만족 여부를 판별하라.
1. \(Ray\)
2. \((\exists y)(Rxy\land Py)\)
3. \((\forall x)(\exists y)Rxy\)
4. 만족 관계의 귀납적 정의를 연결사와 양화사 모두에 대해 작성하라.`,
      solution:String.raw`1. \((\bar s(a),\bar s(y))=(1,2)\in F(R)\)이므로 만족한다.
2. \(s(x)=0\)이다. \(Rxy\)를 만족시키는 유일한 \(y\)의 값은 1이지만 \(1\notin F(P)\)이다. 따라서 두 conjunct를 동시에 만족하는 y-variant가 없어 만족하지 않는다.
3. \(x=0,1,2\)일 때 각각 \(y=1,2,2\)를 고를 수 있다. 모든 x-variant에 대해 적절한 y-variant가 있으므로 만족한다.
4. 아래 Def.를 보지 않고 먼저 직접 작성해 보자.`,
      theory:String.raw`**Def. — Inductive definition of satisfaction.** \(I,s\models A\)는 \(A\)가 \(I\)에서 \(s\)에 의해 만족됨을 뜻하는 메타언어 기호이다.
\[I,s\models Pt_1\cdots t_n\Longleftrightarrow\langle\bar s(t_1),\ldots,\bar s(t_n)\rangle\in F(P)\]
\[I,s\models\neg A\Longleftrightarrow I,s\not\models A\]
\[I,s\models(A\land B)\Longleftrightarrow I,s\models A\text{ and }I,s\models B\]
\[I,s\models(A\lor B)\Longleftrightarrow I,s\models A\text{ or }I,s\models B\]
\[I,s\models(A\supset B)\Longleftrightarrow I,s\not\models A\text{ or }I,s\models B\]
\[I,s\models(A\equiv B)\Longleftrightarrow (I,s\models A\Leftrightarrow I,s\models B)\]
\[I,s\models(\forall x)A\Longleftrightarrow\forall d\in D,\ I,s[x\mid d]\models A\]
\[I,s\models(\exists x)A\Longleftrightarrow\exists d\in D,\ I,s[x\mid d]\models A\]`,
      proof:String.raw`3번을 정의로 전개한다.
\[\begin{aligned}
&I,s\models(\forall x)(\exists y)Rxy\\
&\Leftrightarrow \forall d\in D,\ I,s[x\mid d]\models(\exists y)Rxy\\
&\Leftrightarrow \forall d\in D,\exists e\in D,\\
&\qquad I,(s[x\mid d])[y\mid e]\models Rxy\\
&\Leftrightarrow \forall d\in D,\exists e\in D,\ (d,e)\in F(R).
\end{aligned}\]
마지막 조건은 제시된 \(F(R)\)에서 직접 확인된다.`,
      key:String.raw`원자식에서는 extended assignment로 각 individual symbol을 평가한다. 양화사는 기존 domain에서 assignment의 값을 바꾸는 연산이지 domain을 바꾸는 연산이 아니다. 시험에서 정의 전체를 요구하면 모든 formation case를 포함해야 한다.`
    },
    {
      id:"final-truth-model-implication",
      title:"Truth / Model / Logical Implication — 정의 비교",
      stage:"FINAL · Semantics · 우선 · 15점 정의 유형",
      goal:"Sentence의 truth와 일반 formula의 satisfaction, 두 implication 정의 · W10A p. 30, W10B pp. 25–27",
      exercise:String.raw`다음이 주어져 있다.
\[D=\{0,1\},\quad F(P)=\{0\}\]
1. \(s_0(x)=0\), \(s_1(x)=1\)일 때 \(Px\)의 satisfaction을 비교하라.
2. \((\exists x)Px\)는 \(I\)에서 true인가?
3. Sentence와 일반 formula에 대한 logical implication 정의를 각각 작성하라.
4. \(\models(\exists x)Px\)는 성립하는가?`,
      solution:String.raw`1. \(I,s_0\models Px\)이지만 \(I,s_1\not\models Px\)이다.
2. 모든 assignment에서 \(s[x\mid 0]\)이 witness이므로 \((\exists x)Px\)는 \(I\)에서 true이다.
3. 아래 정의를 활용하되 반드시 두 경우를 구분한다.
4. 거짓이다. 다른 interpretation \(J\)에서 \(D=\{0\}\), \(F(P)=\varnothing\)로 잡으면 \((\exists x)Px\)가 거짓이다. 하나의 interpretation에서 참이라고 해서 logically valid인 것은 아니다.`,
      theory:String.raw`**Def. — Truth.** Sentence \(A\)에 대해
\[I\models A\Longleftrightarrow \forall s,\ I,s\models A\]
**Model.** \(I\models\Gamma\)는 sentence 집합 \(\Gamma\)의 모든 원소가 \(I\)에서 true라는 뜻이다.
**Logical implication (sentences).**
\[\Gamma\models A\Longleftrightarrow\forall I,\ (I\models\Gamma\Rightarrow I\models A)\]
**Logical implication (general formulas).** \(I,s\models\Gamma\)는 모든 \(B\in\Gamma\)가 만족됨을 의미한다.
\[\Gamma\models A\Longleftrightarrow\forall I\ \forall s,\ (I,s\models\Gamma\Rightarrow I,s\models A)\]
**Logical validity.** \(\models A\)는 \(\varnothing\models A\)의 약기이다.`,
      proof:String.raw`Sentence는 free variable이 없으므로 satisfaction이 assignment의 선택에 의존하지 않는다(Free Variable Agreement Lemma). 따라서 sentence에 대해 모든 assignment에서 만족된다는 조건과 어느 하나의 assignment에서 만족된다는 조건은 동치이다. 이를 이용하면 일반 formula에 대한 implication 정의에서 sentence에 대한 정의를 얻는다.`,
      key:String.raw`Satisfaction: interpretation + assignment. Truth: sentence에 대한 interpretation. Logical implication: 가능한 모든 interpretation과 assignment에 관한 관계. 세 층위를 구별한다.`
    },
    {
      id:"final-quantifier-implication",
      title:"Logical Implication — 다중 양화사 직접 증명",
      stage:"FINAL · Semantics · 15점 증명 유형",
      goal:"임의의 formula를 satisfaction 정의와 variant 교환법칙으로 증명 · W11B pp. 18–22",
      exercise:String.raw`서로 다른 변수 \(x,y\)와 임의의 wff \(A\)에 대해 다음을 증명하라.
\[(\exists x)(\forall y)A\models(\forall y)(\exists x)A\]
추가: 동일한 방식으로 두 universal quantifier의 순서를 교환할 수 있음을 증명하라.`,
      solution:String.raw`전제를 만족한다면 하나의 \(d\in D\)가 존재하여 모든 \(e\in D\)에 대해
\[I,(s[x\mid d])[y\mid e]\models A\]
가 성립한다. \(x\ne y\)이므로 variant 변경 순서를 교환할 수 있다. 따라서 각 \(e\)에 대해 같은 \(d\)를 witness로 사용하여 \(I,(s[y\mid e])[x\mid d]\models A\)이다.
이는 \(I,s\models(\forall y)(\exists x)A\)의 정의다.
추가 문제에서는 \(\forall d\forall e\)를 \(\forall e\forall d\)로 순서를 바꾸면 된다.`,
      theory:String.raw`**Thm. — Assignment commutation.**
\[(s[x\mid d])[y\mid e]=(s[y\mid e])[x\mid d]\quad(x\ne y)\]
하나의 witness가 모든 대상에 대해 작동하면, 각 대상에 맞는 witness가 존재한다.`,
      proof:String.raw`2–1 Proof Indentation을 사용한다.
\[\begin{array}{l}
\quad\uparrow\ \text{Let }I,s\text{ be arbitrary}.\\[4pt]
\qquad\quad\uparrow\ \text{If }I,s\models(\exists x)(\forall y)A,\\[4pt]
\qquad\qquad\quad\Rightarrow\exists d\in D,\forall e\in D,\\
\qquad\qquad\qquad I,(s[x\mid d])[y\mid e]\models A.\\[4pt]
\qquad\qquad\quad\Rightarrow\exists d\in D,\forall e\in D,\\
\qquad\qquad\qquad I,(s[y\mid e])[x\mid d]\models A.\\[4pt]
\qquad\qquad\quad\Rightarrow\forall e\in D,\exists d\in D,\\
\qquad\qquad\qquad I,(s[y\mid e])[x\mid d]\models A.\\[4pt]
\qquad\qquad\quad\Rightarrow\forall e\in D,\\
\qquad\qquad\qquad I,s[y\mid e]\models(\exists x)A.\\[4pt]
\qquad\qquad\quad\Rightarrow I,s\models(\forall y)(\exists x)A.\\
\qquad\therefore\ I,s\models(\exists x)(\forall y)A\\
\qquad\qquad\Rightarrow I,s\models(\forall y)(\exists x)A.\\[4pt]
\therefore(\exists x)(\forall y)A\models(\forall y)(\exists x)A.
\end{array}\]
두 번째 추론은 assignment commutation, 세 번째는 witness의 재사용으로 정당화된다.`,
      key:String.raw`임의의 interpretation과 assignment → 전제 satisfaction → 양화사 정의 전개 → 필요한 등식/논리적 추론 → 결론 satisfaction. 단순 직관이 아니라 이 구조로 시험 답안을 작성한다.`
    },
    {
      id:"intro-counterexample",
      title:"Logical Implication 반증",
      stage:"INTRO · Semantic Reasoning",
      goal:"양화사 순서가 다른 함의에 대한 Counterexample · W12A pp. 7–9, W11B pp. 21–22",
      exercise:String.raw`다음 logical implication 주장을 반증하라.
\[(\forall x)(\exists y)Rxy\models(\exists y)(\forall x)Rxy\]`,
      solution:String.raw`다음 interpretation을 구성한다.
\[D=\{1,2\},\qquad F(R)=\{(1,1),(2,2)\}.\]
각 객체는 자기 자신과 관계를 가진다. 따라서 어떤 \(x\)를 선택하더라도 \(y=x\)를 고를 수 있다.
\[I\models(\forall x)(\exists y)Rxy\]
하지만 두 객체 모두와 관계를 가지는 공통의 \(y\)는 존재하지 않는다.
\[I\not\models(\exists y)(\forall x)Rxy\]`,
      theory:String.raw`**Def. — Counterexample.** \(\Gamma\not\models A\)를 보이려면 모든 전제를 만족하지만 결론을 만족하지 않는 하나의 interpretation과 assignment를 구성하면 된다. Sentence만 등장하는 경우에는 interpretation 하나로 충분하다.`,
      proof:String.raw`\(y=1\)을 고르면 \(x=2\)에 대해 \((2,1)\notin F(R)\)이고, \(y=2\)를 고르면 \(x=1\)에 대해 \((1,2)\notin F(R)\)이다. 따라서 어느 쪽도 가능한 공통 witness가 아니다. 이 interpretation은 전제를 참으로, 결론을 거짓으로 만들므로 주장을 반증한다.`,
      key:String.raw`\((\forall x)(\exists y)\)에서는 witness가 \(x\)에 따라 달라져도 된다. \((\exists y)(\forall x)\)에서는 동일한 witness가 모든 \(x\)에 대해 작동해야 한다.`
    },
    {
      id:"final-countermodels",
      title:"Countermodel — 열린 식과 양화사 분배",
      stage:"FINAL · Semantics · 15점 반증 유형",
      goal:"두 가지 다른 반례 구조를 직접 구성 · W12A pp. 7–9, Study Guide p. 12",
      exercise:String.raw`다음 주장 각각을 증명하거나 반증하라.
1. \[(\exists x)Px\models Px\]
2. \[(\forall x)(Px\lor Qx)\models((\forall x)Px\lor(\forall x)Qx)\]
3. \[(\forall x)(Px\supset Qx),\ Pa\models Qa\]`,
      solution:String.raw`1. **False.** \(D=\{0,1\},F(P)=\{0\},s(x)=1\). \(s[x\mid 0]\)은 \(Px\)를 만족하지만 \(s\)는 만족하지 않는다. 전제 참, 결론 거짓.
2. **False.** \(D=\{0,1\},F(P)=\{0\},F(Q)=\{1\}\). 각각의 원소는 P 또는 Q를 만족하지만, P나 Q가 domain 전체에 성립하지 않는다. 전제 참, 결론 거짓.
3. **True.** 임의의 \(I,s\)를 잡고 전제들을 만족한다고 가정한다. \(d=F(a)\)인 x-variant에서 \(Px\supset Qx\)가 만족된다. \(Pa\)가 만족되므로 \(F(a)\in F(P)\). 따라서 \(F(a)\in F(Q)\)이며 \(Qa\)도 만족된다.`,
      theory:String.raw`**Def. — Refutation.** 다음 한 쌍의 \(I,s\)를 구성하면 충분하다.
\[I,s\models\Gamma,\qquad I,s\not\models A\]
즉, \(\Gamma\not\models A\)이다. Sentence만 있는 경우 assignment는 임의로 선택할 수 있다.`,
      proof:String.raw`2번에서 전제는 모든 원소가 \(F(P)\cup F(Q)\)에 속한다는 뜻이다. 두 집합의 합집합은 \(D\)지만 각각은 \(D\)의 진부분집합이다. 따라서 전제와 결론의 truth를 따로 검증하면 반례가 완성된다. 명시되지 않은 다른 상수와 predicate는 임의로 적법하게 해석하고 다른 변수 역시 domain의 임의의 값에 할당한다.`,
      key:String.raw`Open formula의 반례에서는 assignment가 특히 중요하다. 여러 전제가 주어지면 반드시 모든 전제의 satisfaction을 확인한 뒤 결론이 거짓임을 보인다.`
    },
    {
      id:"intro-variable-capture",
      title:"Substitution 심화 ★",
      stage:"INTRO · Syntax · 중점",
      goal:"양화사 아래에서 치환하고 Variable Capture 파악하기 · W13A p. 7, Final Study Guide p. 8",
      exercise:String.raw`다음 formula를 생각하자.
\[A=(\forall y)Rxy\]
다음을 계산하라.
\[A_x(a),\qquad A_y(b)\]
만약 상수 대신 변수 \(y\)를 \(x\)의 위치에 단순히 삽입하면 어떤 문제가 생기는가?`,
      solution:String.raw`\[A_x(a)=(\forall y)Ray\]
\[A_y(b)=(\forall y)Rxy\]
두 번째에서 \(y\)는 이미 결속되어 있으므로 바뀌지 않는다.
\(x\)를 \(y\)로 단순히 치환하면 \((\forall y)Ryy\)가 된다. 원래 free였던 자리에 들어간 \(y\)가 bound가 된다.`,
      theory:String.raw`**Def. — Variable Capture.** 치환되어 들어간 free variable이 기존 quantifier에 의해 bound가 되는 현상이다. 일반적인 변수 치환을 의미론과 연결할 때는 capture가 생기지 않아야 한다. 이 예에서 새로운 변수 \(z\)로 bound variable을 먼저 이름 변경하면 다음처럼 capture를 피할 수 있다.
\[(\forall z)Ryz\]`,
      proof:String.raw`상수는 어떤 quantifier도 결속하지 않는다. 따라서 상수 \(a\)를 치환하면 capture가 발생할 수 없다. 하지만 변수 \(y\)로 바꿀 때에는 기존 \((\forall y)\)가 새 occurrence를 결속하게 된다. 위의 이름 변경은 \(z\)가 다른 곳에 등장하지 않는다는 조건 아래 안전하다.`,
      key:String.raw`이번 수업의 양화사 tableaux 규칙은 상수 치환을 사용하므로 capture 걱정 없이 free occurrence만 치환하면 된다. 변수로 치환하는 심화 문제에서는 별도의 주의가 필요하다.`
    },
    {
      id:"intro-semantic-substitution",
      title:"Substitution과 Satisfaction ★",
      stage:"INTRO · Semantics · 중점",
      goal:"논리식 치환과 Assignment 변경의 연결 · W13A pp. 16–19",
      exercise:String.raw`다음을 증명하라.
\[I,s\models Pa\Longleftrightarrow I,s[x\mid F(a)]\models Px\]`,
      solution:String.raw`Atomic formula의 만족 정의를 양쪽에 적용한다.
\[\begin{aligned}I,s\models Pa&\Longleftrightarrow F(a)\in F(P)\\&\Longleftrightarrow s[x\mid F(a)](x)\in F(P)\\&\Longleftrightarrow I,s[x\mid F(a)]\models Px.\end{aligned}\]`,
      theory:String.raw`**Thm. — Substitution Lemma.** 임의의 formula \(A\), 변수 \(x\), 상수 \(a\)에 대해,
\[\boxed{I,s\models A_x(a)\Longleftrightarrow I,s[x\mid F(a)]\models A}\]
렉노의 individual symbol 치환 표기는 다음과 같다.
\[t[x\mid a]=\begin{cases}a&t=x\\t&t\ne x\end{cases}\]
\[\bar s(t[x\mid a])=\overline{s[x\mid F(a)]}(t).\]`,
      proof:String.raw`Formula의 구조에 대한 귀납법이 핵심이다. Atomic formula에서는 모든 individual symbol에 위 등식이 성립하고, 따라서 순서쌍의 predicate membership이 동일하다. 연결사에서는 귀납가정을 각 부분식에 적용한다. 양화사가 \(x\)를 결속하면 치환할 free occurrence가 없고, 양화사가 다른 변수 \(y\)를 결속하면 두 assignment 변경의 순서를 교환할 수 있다. 따라서 quantifier에도 같은 의미론적 동치가 유지된다.`,
      key:String.raw`\(A_x(a)\)는 Syntax를 바꾸고 \(s[x\mid F(a)]\)는 Semantics를 바꾼다. 두 방식에서 formula의 만족 여부는 같다. 이것이 논리적 함의 및 tableaux에서 치환을 이용하는 이유다.`
    },
    {
      id:"final-semantic-substitution",
      title:"Semantic Substitution — atomic case 증명",
      stage:"EXTENSION · Semantics · Quiz 취약점",
      goal:"Individual symbol 치환과 semantic assignment modification의 차이 · W13A/W13B Lemma 2",
      exercise:String.raw`Individual symbol \(t\), 변수 \(x\), 상수 \(a\)에 대해 다음 등식을 증명하라.
\[\bar s(t[x\mid a])=\overline{s[x\mid F(a)]}(t)\]
이를 이용하여 atomic formula \(A=Pt_1\cdots t_n\)에 대해 다음을 증명하라.
\[I,s\models A_x(a)\Longleftrightarrow I,s[x\mid F(a)]\models A\]`,
      solution:String.raw`\(t=x\)일 때 좌변은 \(\bar s(a)=F(a)\), 우변도 \(F(a)\)이다. \(t\ne x\)인 다른 변수라면 두 값은 \(s(t)\)이다. 상수라면 Assignment 변경과 무관하므로 두 값은 \(F(t)\)이다. 모든 individual symbol에서 등식이 성립한다.
Atomic formula는 각 위치의 symbol을 치환한 결과이므로 각 evaluation의 tuple이 동일하다.`,
      theory:String.raw`**Def.** \(t[x\mid a]\)는 individual symbol의 문법적 치환이다.
\[t[x\mid a]=\begin{cases}a&t=x\\t&t\ne x\end{cases}\]
**Thm.** 상수 치환에 대해서는 임의의 formula \(A\)에서
\[I,s\models A_x(a)\Longleftrightarrow I,s[x\mid F(a)]\models A\]
가 성립한다. 일반적인 증명은 structural induction으로 수행한다.`,
      proof:String.raw`\(s'=s[x\mid F(a)]\)라 놓는다.
\[\begin{aligned}
&I,s\models A_x(a)\\
&\Leftrightarrow
\langle\bar s(t_1[x\mid a]),\ldots,\bar s(t_n[x\mid a])\rangle\in F(P)\\
&\Leftrightarrow\langle\bar s'(t_1),\ldots,\bar s'(t_n)\rangle\in F(P)\\
&\Leftrightarrow I,s'\models A.
\end{aligned}\]
일반 공식의 연결사 단계는 각 부분식의 IH를 적용한다. 양화사에서 결속 변수와 치환 변수가 같으면 free occurrence가 없으며, 다르면 variant 교환법칙과 IH를 적용한다. 상수 치환이므로 variable capture는 없다.`,
      key:String.raw`\(a\)는 syntax의 constant, \(F(a)\)는 domain의 원소다. \(s[x\mid a]\)라고 쓰면 일반적으로 type이 맞지 않는다. 이 문제는 Semantic Substitution의 귀납 증명에서 base case를 확실히 만드는 연습이다.`
    },
    {
      id:"intro-implication-proof",
      title:"Logical Implication 증명 ★",
      stage:"INTRO · Semantic Reasoning · 중점",
      goal:"Universal Instantiation을 의미론적 정의로 증명하기 · W10B pp. 25–31",
      exercise:String.raw`다음을 증명하라.
\[(\forall x)A\models A_x(a)\]`,
      solution:String.raw`임의의 interpretation \(I=\langle D,F\rangle\)와 assignment \(s\)를 잡고,
\[I,s\models(\forall x)A\]
라고 가정한다. Universal quantifier의 만족 정의에 의해
\[\forall d\in D,\quad I,s[x\mid d]\models A.\]
특히 \(F(a)\in D\)이므로,
\[I,s[x\mid F(a)]\models A.\]
Substitution Lemma에 의해,
\[I,s\models A_x(a).\]`,
      theory:String.raw`**Def. — Logical Implication.** 일반 wff에 대해 \(\Gamma\models A\)란 모든 interpretation \(I\)와 assignment \(s\)에 대하여 \(\Gamma\)의 모든 formula가 만족되면 \(A\)도 만족됨을 의미한다. Sentence에 한정하면 모든 \(\Gamma\)의 model이 \(A\)의 model이라는 뜻과 같다.`,
      proof:String.raw`위 풀이에서 \(I,s\)는 임의적이다. 전제를 만족시키는 어떤 \(I,s\)를 잡더라도 결론의 만족이 따라왔다. 이는 정확히 Logical Implication의 정의이므로
\[(\forall x)A\models A_x(a)\]
가 성립한다.`,
      key:String.raw`의미론적 증명은 임의의 \(I,s\)를 잡고, 전제를 만족한다고 가정한 후, Satisfaction의 정의와 필요한 Lemma를 사용해 결론의 만족을 보이는 방식이다.`
    },
    {
      id:"intro-fol-tableaux",
      title:"First-order Tableaux ★",
      stage:"INTRO · Deductive System · 중점",
      goal:"네 양화사 규칙과 Fresh Constant 조건 익히기 · W12B pp. 14–18, W13A pp. 5–10",
      exercise:String.raw`다음을 semantic tableaux로 증명하라.
\[(\forall x)(Px\supset Qx),\ (\exists x)Px\vdash(\exists x)Qx\]`,
      solution:String.raw`초기 목록에서 전제에는 t, 결론에는 f를 붙인다.
\[\begin{array}{ll}1.&t:(\forall x)(Px\supset Qx)\\2.&t:(\exists x)Px\\3.&f:(\exists x)Qx\\4.&t:Pa\quad(2)\\5.&t:Pa\supset Qa\quad(1)\\6.&f:Qa\quad(3)\end{array}\]
4번에서 fresh constant \(a\)를 도입한다. 5번은 1번을 \(a\)로 치환하고, 6번은 3번을 같은 \(a\)로 치환한다. 5번의 t-conditional rule로 분기하면,
\[\begin{array}{c}t:Pa\supset Qa\\\swarrow\qquad\searrow\\f:Pa\qquad t:Qa\\\times\ (4)\qquad\times\ (6)\end{array}\]
두 branch가 모두 닫힌다.`,
      theory:String.raw`**Def. — Quantifier Tableaux Rules.** \(a\)는 임의의 상수, \(c\)는 해당 branch에 아직 나오지 않은 fresh constant이다.
\[\begin{array}{c|c}t:(\forall x)A&f:(\forall x)A\\t:A_x(a)&f:A_x(c)\\[4pt]\hline\\[-6pt]t:(\exists x)A&f:(\exists x)A\\t:A_x(c)&f:A_x(a)\end{array}\]
\(t\)-universal과 \(f\)-existential은 서로 다른 상수로 반복 적용할 수 있다.`,
      proof:String.raw`닫힌 branch란 같은 formula가 t와 f로 모두 등장하는 branch다. 왼쪽은 4번의 \(t:Pa\)와 모순이고, 오른쪽은 6번의 \(f:Qa\)와 모순이다. 두 branch가 모두 닫혔으므로 전제로부터 결론까지의 닫힌 tableaux, 즉 deduction이 존재한다.`,
      key:String.raw`Tableaux의 핵심은 witness를 위한 fresh constant와 임의로 선택할 수 있는 상수를 구분하는 것이다. \(A_x(a)\)는 양화사 규칙이 요구하는 치환이며 별도의 tableaux rule이 아니다.`
    },
    {
      id:"final-tableau-multiple-quantifiers",
      title:"Tableaux 실전 — 다중 양화사",
      stage:"FINAL · Deductive System · 10점 유형",
      goal:"Fresh constant, 다중 양화사 치환, conditional 분기 · W12B pp. 14–17",
      exercise:String.raw`다음 추론에 대한 closed tableau를 작성하라.
\[\begin{aligned}
&(\forall x)(\exists y)Rxy,\\
&(\forall x)(\forall y)(Rxy\supset Py)\\
&\vdash(\exists y)Py
\end{aligned}\]`,
      solution:String.raw`Initial list와 전개 순서:
\[\begin{array}{rl}
1.&t:(\forall x)(\exists y)Rxy\\
2.&t:(\forall x)(\forall y)(Rxy\supset Py)\\
3.&f:(\exists y)Py\\
4.&t:(\exists y)Ray\quad(1)\\
5.&t:Rab\quad(4)\\
6.&t:(\forall y)(Ray\supset Py)\quad(2)\\
7.&t:Rab\supset Pb\quad(6)\\
8.&f:Pb\quad(3)
\end{array}\]
5번에서 b는 fresh constant다. 7번의 t-conditional rule을 적용한다.
\[\begin{array}{c}
t:Rab\supset Pb\\
\swarrow\qquad\searrow\\
f:Rab\qquad t:Pb\\
\times\ (5)\qquad\times\ (8)
\end{array}\]
두 가지가 모두 닫혔다.`,
      theory:String.raw`\[\begin{array}{c|c}
t:(\forall x)A&f:(\forall x)A\\
t:A_x(a)&f:A_x(c)\\[3pt]\hline
t:(\exists x)A&f:(\exists x)A\\
t:A_x(c)&f:A_x(a)
\end{array}\]
\(a\)는 임의의 상수, \(c\)는 branch에 아직 등장하지 않는 상수이다.`,
      proof:String.raw`1번에서 임의의 a를 골라 \(x\)-instance를 얻고, existential rule로 fresh witness b를 도입한다. 2번은 두 양화사에 a와 b를 차례로 사용한다. 3번의 f-existential에 b를 사용해서 \(f:Pb\)를 얻는다. 마지막 conditional의 각 branch는 기존 formula와 conjugate를 이루므로 closed tableau이다.`,
      key:String.raw`양화사가 여러 개인 경우 한 번에 전부 없애지 말고 한 단계씩 치환한다. 이미 나온 witness를 any-constant 규칙에서 재사용하는 것이 핵심이다.`
    },
    {
      id:"final-tableau-repeated",
      title:"Tableaux 실전 — 동일 양화사 반복 전개",
      stage:"FINAL · Deductive System · 10점 유형",
      goal:"하나의 universal formula를 서로 다른 상수로 반복 전개하고 두 분기를 닫기",
      exercise:String.raw`다음 추론의 closed tableau를 작성하라.
\[\begin{aligned}
&(\forall x)(Px\supset Qx),\ (\exists x)Px,\ (\exists x)\neg Qx\\
&\vdash((\exists x)Qx\land(\exists x)\neg Px)
\end{aligned}\]
하나의 universal formula를 적어도 두 상수로 전개해야 하는 이유를 설명하라.`,
      solution:String.raw`공통 initial list:
\[\begin{array}{rl}
1.&t:(\forall x)(Px\supset Qx)\\
2.&t:(\exists x)Px\\
3.&t:(\exists x)\neg Qx\\
4.&f:((\exists x)Qx\land(\exists x)\neg Px)\\
5.&t:Pa\quad(2)\\
6.&t:\neg Qb\quad(3)\\
7.&f:Qb\quad(6)\\
8.&t:Pa\supset Qa\quad(1)\\
9.&t:Pb\supset Qb\quad(1)
\end{array}\]
a와 b는 각각 도입 시 fresh이고 서로 다른 상수다. 4번의 f-conjunction으로 두 branch를 만든다.
왼쪽: \(f:(\exists x)Qx\)에서 \(f:Qa\)를 얻고, 8번을 분기한다.
\[\begin{array}{c}
t:Pa\supset Qa\\
\swarrow\qquad\searrow\\
f:Pa\qquad t:Qa\\
\times\ (5)\qquad\times\ (f:Qa)
\end{array}\]
오른쪽: \(f:(\exists x)\neg Px\)에서 \(f:\neg Pb\), 이어서 \(t:Pb\)를 얻고 9번을 분기한다.
\[\begin{array}{c}
t:Pb\supset Qb\\
\swarrow\qquad\searrow\\
f:Pb\qquad t:Qb\\
\times\ (t:Pb)\qquad\times\ (7)
\end{array}\]
네 leaf가 모두 닫힌다.`,
      theory:String.raw`t-universal과 f-existential은 필요한 상수를 선택하여 반복 적용할 수 있다. f-conjunction은 왼쪽의 f-conjunct와 오른쪽의 f-conjunct로 분기한다. 각 branch는 독립적으로 전개하되 공통 조상에서 얻은 모든 signed sentence를 포함한다.`,
      proof:String.raw`왼쪽 branch는 a가 Q라는 사실을, 오른쪽 branch는 b가 P가 아니라는 사실을 유도하는 문제이다. 1번을 a로 치환한 formula만으로는 b에 대한 관계를 알 수 없고, b로만 치환하면 a에 관한 관계를 알 수 없다. 따라서 필요한 instance들을 새로 생성한다. 이미 닫힌 네 branch는 더 전개할 필요가 없다.`,
      key:String.raw`반복 가능한 quantifier rule을 한 번 사용했다고 완료 표시하면 안 된다. 서로 다른 witness가 등장하면 동일 universal premise를 다시 사용해야 할 수 있다.`
    },
    {
      id:"final-tableau-countermodel",
      title:"Tableaux 실전 — 열린 가지와 반례",
      stage:"FINAL · Deductive System · 10점 유형",
      goal:"잘못된 양화사 교환에 대한 tableau 및 검증된 유한 countermodel · W12B/W14A",
      exercise:String.raw`다음 inference의 타당성을 tableau로 검토하라.
\[(\forall x)(Px\lor Qx)\vdash((\forall x)Px\lor(\forall x)Qx)\]
닫힌 tableau가 없다면 열린 가지를 바탕으로 반례 interpretation을 제시하라.`,
      solution:String.raw`\[\begin{array}{rl}
1.&t:(\forall x)(Px\lor Qx)\\
2.&f:((\forall x)Px\lor(\forall x)Qx)\\
3.&f:(\forall x)Px\quad(2)\\
4.&f:(\forall x)Qx\quad(2)\\
5.&f:Pa\quad(3)\\
6.&f:Qb\quad(4)\\
7.&t:Pa\lor Qa\quad(1)\\
8.&t:Pb\lor Qb\quad(1)
\end{array}\]
a,b는 각각 fresh. 7번의 왼쪽 \(t:Pa\)는 5번과 닫히고 오른쪽 \(t:Qa\)는 열린다. 그 가지에 8번을 적용하면 왼쪽 \(t:Pb\)는 열려 있고 오른쪽 \(t:Qb\)는 6번과 닫힌다. 남은 가지에 \(f:Pa,t:Qa,t:Pb,f:Qb\)가 있다.
\[D=\{0,1\},\ F(a)=0,\ F(b)=1\]
\[F(P)=\{1\},\ F(Q)=\{0\}\]
전제는 참이고 두 universal formula는 모두 거짓이므로 결론은 거짓이다. 그러므로 soundness에 의해 closed tableau는 존재하지 않는다.`,
      theory:String.raw`열린 branch는 아직 모순이 없다는 뜻일 뿐, 그것만으로 invalid를 증명하지는 못한다. 완전 전개된 open branch의 induced interpretation은 Truth Lemma의 적용 대상이다. 이번 문제에서는 별도의 유한 countermodel을 구성하여 직접 검증한다.`,
      proof:String.raw`원소 0은 Q를 만족하고 1은 P를 만족한다. 모든 원소가 적어도 하나를 만족하여 전제가 참이다. 그러나 0은 P가 아니고 1은 Q가 아니므로 두 universal formula는 모두 거짓이다. 따라서 결론의 disjunction은 거짓이다. 다른 상수의 해석은 domain의 임의의 값으로 정해도 된다.`,
      key:String.raw`닫힘에 실패한 유한 tableau를 무조건 반례로 읽지 않는다. 얻은 atomic 정보를 바탕으로 모델을 제시하고 원래 전제와 결론을 직접 평가한다.`
    },
    {
      id:"intro-soundness",
      title:"Soundness의 핵심",
      stage:"INTRO · Metatheory",
      goal:"Fresh Constant 조건이 필요한 이유 찾아보기 · W13B pp. 12–15",
      exercise:String.raw`다음 추론은 타당하지 않다.
\[(\exists x)Px\models Pa\]
그런데 누군가 다음 tableaux를 작성했다. 무엇이 잘못되었는가?
\[\begin{array}{l}t:(\exists x)Px\\f:Pa\\t:Pa\\\times\end{array}\]`,
      solution:String.raw`이미 \(f:Pa\)에 상수 \(a\)가 등장했으므로 \(a\)는 fresh constant가 아니다. 올바른 t-existential rule 적용은 새로운 상수 \(b\)를 사용하는 것이다.
\[t:Pb\]
그러면 모순이 발생하지 않는다. 실제로 \(D=\{1,2\}\), \(F(a)=1\), \(F(P)=\{2\}\)인 interpretation은 전제를 참, 결론을 거짓으로 만든다.`,
      theory:String.raw`**Thm. — Soundness.** 유한한 sentence 집합 \(\Gamma\)와 sentence \(A\)에 대하여,
\[\boxed{\Gamma\vdash A\Rightarrow\Gamma\models A}\]
**Lemma.** Satisfiable branch에 tableaux rule을 적용했을 때 적어도 하나의 확장 branch는 satisfiable하다.`,
      proof:String.raw`Existential formula가 참이면 domain에 witness가 존재한다. 새로운 상수 \(c\)의 해석을 그 witness로 정해도 이미 branch에 등장하는 sentence들의 의미는 바뀌지 않는다. 기존 상수를 재사용하면 기존 의미와 충돌할 수 있으므로 fresh 조건이 필요하다. Soundness Lemma를 반복 적용하면, satisfiable한 초기 목록으로부터 모든 branch가 닫힐 수 없다. 따라서 닫힌 tableaux가 존재하면 반례 interpretation이 존재하지 않는다.`,
      key:String.raw`증명 시스템이 허용한 deduction은 실제로 타당해야 한다. Fresh Constant 조건은 이 성질을 보장하는 데 필수적이다.`
    },
    {
      id:"intro-completeness",
      title:"Completeness의 핵심",
      stage:"INTRO · Metatheory",
      goal:"Open Branch에서 반례 Interpretation 구성하기 · W14A pp. 7–10",
      exercise:String.raw`다음 완료된 open branch가 주어져 있다고 하자. 이를 만족하는 interpretation을 구성하라.
\[\begin{array}{l}t:Pa\\f:Pb\\t:Qab\\f:Qba\end{array}\]`,
      solution:String.raw`이 단순한 branch는 다음 유한모델로 만족시킬 수 있다.
\[D=\{1,2\},\qquad F(a)=1,\quad F(b)=2\]
\[F(P)=\{1\},\qquad F(Q)=\{(1,2)\}\]
\(Pa,Qab\)는 참이고 \(Pb,Qba\)는 거짓이다. 다른 상수 및 predicate는 적절히 해석하면 된다.`,
      theory:String.raw`**Thm. — Completeness.** 유한한 sentence 집합 \(\Gamma\)와 sentence \(A\)에 대하여,
\[\boxed{\Gamma\models A\Rightarrow\Gamma\vdash A}\]
렉노의 일반적인 induced interpretation에서는 모든 상수의 집합을 domain으로 사용하고, 각 상수는 자기 자신을 가리킨다. Predicate의 해석은 완료된 open branch에서 참으로 등장하는 원자식이 결정한다.`,
      proof:String.raw`증명 전략은 대우이다. \(\Gamma\nvdash A\)이면 완료된 tableaux에서 open branch를 고를 수 있다. 이 branch로부터 interpretation을 구성하고 Truth Lemma를 적용하면, t로 표시된 전제는 모두 참이고 f로 표시된 결론은 거짓이다. 따라서 \(\Gamma\not\models A\). 이는 Completeness Theorem의 대우이다. 일반적인 양화사 경우는 심화 단원에서 Truth Lemma와 함께 다룬다.`,
      key:String.raw`Soundness와 Completeness를 합치면, 의미론적 타당성과 형식적 증명 가능성이 일치한다.
\[\boxed{\Gamma\vdash A\Longleftrightarrow\Gamma\models A}\]
단, 완료되지 않은 open branch만으로는 일반적으로 반례 모델을 얻었다고 결론낼 수 없다.`
    }
  ]
};
