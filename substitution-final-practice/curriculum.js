// Substitution final practice. Keep IDs stable.
window.STUDY_LAB = {
  id: "fol-substitution-final-practice",
  pageTitle: "Substitution Final Practice",
  subjectLabel: "FOL · FINAL PRACTICE",
  sidebarTitle: "Substitution 최종 연습문제",
  sidebarDescription: "Implication 이후 · 심화 증명",
  heroTitle: "Substitution Final Practice",
  heroSubtitle: "치환에서 Logical Implication으로",
  description: "Substitution 기초, Interpretation, Assignment, Satisfaction, Logical Implication을 학습한 뒤 풀어보는 최종 증명 문제집입니다. 기초 계산은 생략하고 관계식 증명, 구조적 귀납법, 양화사와 capture 문제에 집중합니다.",
  roadmap: ["Symbol lemma", "Atomic / Connective", "Quantifier", "Instantiation", "Capture", "종합"],
  insight: "기호 치환과 assignment 변경을 연결하는 정리를 증명한 뒤 이를 logical implication의 증명과 반례에 적용합니다.",
  lessons: [
    {
      id: "symbol-substitution-identity",
      title: "Individual symbol 관계식 증명",
      stage: "증명 1",
      goal: "Syntax와 semantics를 연결하는 기본 등식을 직접 증명한다.",
      exercise: String.raw`임의의 interpretation \(I=\langle D,F\rangle\), assignment \(s\), individual symbol \(t\), 변수 \(x\), 상수 \(a\)에 대하여 다음을 증명하시오.
\[\boxed{\bar{s}(t[x\mid a])=\overline{s[x\mid F(a)]}(t)}\]
추가 문제: \(s[x\mid a]\)라고 쓰는 것이 일반적으로 왜 부정확한가?`,
      solution: String.raw`\(s'=s[x\mid F(a)]\)로 두면 목표는 \(\bar{s}(t[x\mid a])=\bar{s}'(t)\)이다.
\(t=x\)인 경우는 양변이 \(F(a)\)이고, \(t\ne x\)인 경우는 양변이 \(\bar{s}(t)\)이다.
상수 기호 \(a\)와 그 기호가 가리키는 domain element \(F(a)\)는 구별해야 한다.`,
      theory: String.raw`**Def. Individual symbol substitution and assignment extension.**
\[t[x\mid a]=\begin{cases}a&t=x\\t&t\ne x\end{cases}\qquad
\bar{s}(t)=\begin{cases}F(t)&t\in\mathrm{Const}\\s(t)&t\in\mathrm{Var}\end{cases}\]
**Def. Assignment modification.**
\[s[x\mid d](v)=\begin{cases}d&v=x\\s(v)&v\ne x\end{cases}\quad(d\in D)\]
출처: Week 10A, p. 23; Week 13A, p. 16.`,
      proof: String.raw`**Case 1.** \(t=x\).
\[\begin{aligned}
\bar{s}(x[x\mid a])&=\bar{s}(a)=F(a)\\
\bar{s}'(x)&=s'(x)=F(a)
\end{aligned}\]
**Case 2.** \(t\ne x\).
치환 대상이 아니므로 \(t[x\mid a]=t\). 만약 \(t\)가 상수이면 \(\bar{s}'(t)=F(t)=\bar{s}(t)\). 만약 \(t\)가 다른 변수이면 \(s'(t)=s(t)\)이므로 역시 \(\bar{s}'(t)=\bar{s}(t)\).
따라서 모든 경우에
\[\bar{s}(t[x\mid a])=\overline{s[x\mid F(a)]}(t)\]
이다. \(\square\)`,
      key: String.raw`왼쪽은 기호를 먼저 바꾸고 값을 읽으며, 오른쪽은 assignment의 값을 먼저 바꾸고 원래 기호의 값을 읽는다. 이 등식은 Semantic Substitution Theorem의 atomic case를 위한 보조정리이다.`
    },
    {
      id: "semantic-substitution-atomic-connective",
      title: "Semantic Substitution — atomic과 connective",
      stage: "증명 2",
      goal: "Individual symbol 등식에서 formula 수준의 정리를 도출한다.",
      exercise: String.raw`모든 quantifier-free formula \(A\)에 대해 다음을 증명하시오.
\[\boxed{I,s\models A_x(a)\Longleftrightarrow I,s[x\mid F(a)]\models A}\]
(1) 임의의 atomic formula \(A=Pt_1\cdots t_n\)에 대해 증명하시오.
(2) Negation과 conjunction의 경우에 induction hypothesis를 적용하시오.
(3) \(F(a)=F(b)\)라면 \(A_x(a)\)와 \(A_x(b)\)의 satisfaction 결과가 같음을 보이시오.`,
      solution: String.raw`\(s'=s[x\mid F(a)]\)라고 두자. Atomic formula는 각 argument의 값이 같은지를 확인하면 된다. Composite formula는 각 구성 formula의 satisfaction이 같다는 induction hypothesis를 사용한다.
(3)은 두 상수의 denotation이 같아 변경된 assignment가 같다는 사실을 이용한다.`,
      theory: String.raw`**Thm. Semantic Substitution (constant).**
\[I,s\models A_x(a)\iff I,s[x\mid F(a)]\models A\]
렉노 Week 13A, pp. 16–19에서 사용하는 관계. 이 단원에서는 base case 및 truth-functional connective를 증명하고, 다음 단원에서 양화사를 다룬다.`,
      proof: String.raw`**Base case.** \(A=Pt_1\cdots t_n\). Atomic satisfaction의 정의와 Exercise 1을 적용하면
\[\begin{aligned}
I,s\models A_x(a)
&\iff (\bar{s}(t_1[x\mid a]),\ldots,\bar{s}(t_n[x\mid a]))\in F(P)\\
&\iff (\bar{s}'(t_1),\ldots,\bar{s}'(t_n))\in F(P)\\
&\iff I,s'\models A.
\end{aligned}\]
**Negation case.** Induction hypothesis를 세 번째 줄에 사용한다.
\[\begin{aligned}
I,s\models[\neg B]_x(a)&\iff I,s\models\neg B_x(a)\\
&\iff I,s\not\models B_x(a)\\
&\iff I,s'\not\models B\\
&\iff I,s'\models\neg B.
\end{aligned}\]
**Conjunction case.**
\[\begin{aligned}
I,s\models[B\land C]_x(a)
&\iff I,s\models B_x(a)\text{ and }I,s\models C_x(a)\\
&\iff I,s'\models B\text{ and }I,s'\models C\\
&\iff I,s'\models B\land C.
\end{aligned}\]
Disjunction과 conditional도 같은 방식으로 각 constituent의 truth value가 보존됨을 이용한다.
**(3) Corollary.** 두 상수의 해석이 같으므로 \(s[x\mid F(a)]=s[x\mid F(b)]\).
\[\begin{aligned}
I,s\models A_x(a)&\iff I,s[x\mid F(a)]\models A\\
&\iff I,s[x\mid F(b)]\models A\\
&\iff I,s\models A_x(b).
\end{aligned}\]
이 corollary는 양화사까지 확장하면 Week 13A의 Lemma 2를 얻는다. \(\square\)`,
      key: String.raw`Symbol-level equality → atomic satisfaction → formula의 구조적 induction. 기호 치환 자체는 syntax이지만, 이 정리는 그 치환의 만족 여부를 semantics로 환원한다.`
    },
    {
      id: "semantic-substitution-quantifiers",
      title: "Semantic Substitution — quantifier 증명",
      stage: "증명 3",
      goal: "양화사 case에서 치환과 assignment 변경이 어떻게 교환되는지 증명한다.",
      exercise: String.raw`앞 단원의 induction hypothesis를 사용하여 다음 정리를 quantifier가 포함된 formula로 확장하시오.
\[I,s\models A_x(a)\iff I,s[x\mid F(a)]\models A\]
(1) \(A=(\forall y)B\)일 때 \(y=x\)인 경우와 \(y\ne x\)인 경우를 나누어 증명하시오.
(2) \(A=(\exists y)B\)인 경우도 증명하시오.
(3) 서로 다른 변수에 대한 assignment modification이 왜 교환 가능한지 설명하시오.`,
      solution: String.raw`\(y=x\)이면 \(x\)의 모든 occurrence가 해당 양화사에 의해 보호된다. 또한 quantifier가 \(x\) 값을 다시 정하므로 기존 assignment의 \(x\) 값은 무관하다.
\(y\ne x\)이면 양화사 안으로 substitution을 내려보낸다. 서로 다른 변수에 대한 assignment 변경은 순서를 바꿀 수 있다.
각각 universal은 모든 \(d\), existential은 어떤 \(d\)에 대해 induction hypothesis를 적용한다.`,
      theory: String.raw`**Assignment update laws.** 임의의 \(d,e\in D\)에 대해
\[s[x\mid e][x\mid d]=s[x\mid d]\]
\[s[y\mid d][x\mid e]=s[x\mid e][y\mid d]\quad(x\ne y)\]
**Quantifier satisfaction.**
\[I,s\models(\forall y)B\iff\forall d\in D,\ I,s[y\mid d]\models B\]
\[I,s\models(\exists y)B\iff\exists d\in D,\ I,s[y\mid d]\models B\]
참고: Week 13A, p. 18의 induction에서 같은 구조가 나타난다.`,
      proof: String.raw`\(e=F(a)\), \(s'=s[x\mid e]\)라 하자.
**(1a) Universal, y=x.** \([(\forall x)B]_x(a)=(\forall x)B\). 모든 \(d\in D\)에 대해 \(s'[x\mid d]=s[x\mid d]\)이므로
\[\begin{aligned}
I,s\models(\forall x)B
&\iff \forall d\in D,\ I,s[x\mid d]\models B\\
&\iff \forall d\in D,\ I,s'[x\mid d]\models B\\
&\iff I,s'\models(\forall x)B.
\end{aligned}\]
**(1b) Universal, y≠x.** \([(\forall y)B]_x(a)=(\forall y)B_x(a)\).
\[\begin{aligned}
&I,s\models(\forall y)B_x(a)\\
&\iff \forall d\in D,\ I,s[y\mid d]\models B_x(a)\\
&\iff \forall d\in D,\ I,s[y\mid d][x\mid e]\models B\\
&\iff \forall d\in D,\ I,s[x\mid e][y\mid d]\models B\\
&\iff I,s'\models(\forall y)B.
\end{aligned}\]
두 번째 동치는 induction hypothesis, 세 번째 동치는 update 교환 법칙이다.
**(2a) Existential, y=x.** 같은 overwrite law와 치환 정의를 적용한다.
\[\begin{aligned}
I,s\models(\exists x)B
&\iff\exists d\in D,\ I,s[x\mid d]\models B\\
&\iff\exists d\in D,\ I,s'[x\mid d]\models B\\
&\iff I,s'\models(\exists x)B.
\end{aligned}\]
**(2b) Existential, y≠x.**
\[\begin{aligned}
&I,s\models(\exists y)B_x(a)\\
&\iff\exists d\in D,\ I,s[y\mid d]\models B_x(a)\\
&\iff\exists d\in D,\ I,s[y\mid d][x\mid e]\models B\\
&\iff\exists d\in D,\ I,s'[y\mid d]\models B\\
&\iff I,s'\models(\exists y)B.
\end{aligned}\]
**(3)** 모든 변수 \(v\)에 대해 두 assignment의 값을 비교하면 \(v=x\)이면 \(e\), \(v=y\)이면 \(d\), 그 외에는 \(s(v)\)이다. 따라서 두 assignment가 같다. 앞의 atomic 및 connective case와 종합하여 정리가 성립한다. \(\square\)`,
      key: String.raw`같은 변수를 두 번 갱신하면 마지막 갱신이 이기고, 서로 다른 변수를 갱신하면 순서를 바꿔도 된다. 이 두 성질이 quantifier case의 핵심이다.`
    },
    {
      id: "universal-instantiation-proof",
      title: "Universal Instantiation 직접 증명",
      stage: "응용 1",
      goal: "Logical implication 정의에서 상수 및 변수 치환의 타당성을 도출한다.",
      exercise: String.raw`다음을 logical implication의 정의를 이용하여 증명하시오.
\[\begin{aligned}
(1)\;&(\forall x)Pxy\models Pay\\
(2)\;&(\forall x)Pxy\models Pyy\\
(3)\;&Pyy\models(\exists x)Pxy
\end{aligned}\]
상수 치환과 변수 치환에서 assignment에 대입하는 domain element는 각각 무엇인가?`,
      solution: String.raw`(1) 임의의 \(I,s\)에서 전제를 가정하고 \(d=F(a)\)로 선택한다.
(2) \(d=s(y)\)로 선택한다. \(Pxy\)는 atomic formula이므로 variable capture가 없다.
(3) \(s(y)\)를 existential quantifier의 witness로 사용한다.`,
      theory: String.raw`**Thm. Universal Instantiation.**
\[(\forall x)A\models A_x(a)\]
상수 \(a\)에 대해서 항상 성립한다.
변수 \(y\)에 대해서는 \(y\)가 \(A\)에서 \(x\)에 대한 free-for substitution, 즉 자유로운 \(x\) 자리에 삽입되는 \(y\)가 capture되지 않는 경우에
\[(\forall x)A\models A_x(y)\]
가 성립한다.
**Variable semantic substitution (free-for case).**
\[I,s\models A_x(y)\iff I,s[x\mid s(y)]\models A\]
이 변수 버전은 수업의 상수 치환 정리를 확장한 보충 개념이다.`,
      proof: String.raw`**(1)** 임의의 \(I,s\)가 \((\forall x)Pxy\)를 만족한다고 하자. 모든 \(d\in D\)에서 \(I,s[x\mid d]\models Pxy\). 특히 \(d=F(a)\)를 선택하면
\[I,s[x\mid F(a)]\models Pxy\]
Semantic Substitution에 의해 \(I,s\models Pay\)이다.
**(2)** 같은 전제에서 \(d=s(y)\)를 선택한다.
\[I,s[x\mid s(y)]\models Pxy\]
Satisfaction의 정의에 의해
\[(s(y),s(y))\in F(P)\]
이므로 \(I,s\models Pyy\).
**(3)** \(I,s\models Pyy\)이면 위 ordered pair가 \(F(P)\)에 속한다. \(d=s(y)\)라 하면 \(I,s[x\mid d]\models Pxy\)이므로 \(I,s\models(\exists x)Pxy\).
세 경우 모두 임의의 \(I,s\)에서 성립하므로 각 implication이 성립한다. \(\square\)`,
      key: String.raw`Universal instantiation은 universal quantifier의 모든 domain element 중 하나를 고르는 일이다. 상수 기호의 denotation은 \(F(a)\), free variable의 denotation은 \(s(y)\)이다. 상수로의 치환은 항상 안전하다.`
    },
    {
      id: "variable-capture-counterexample-alpha",
      title: "Variable capture — 반례와 alpha-renaming",
      stage: "응용 2",
      goal: "잘못된 변수 치환으로 발생한 invalid implication을 반증하고 올바른 결론을 증명한다.",
      exercise: String.raw`다음 logical implication 중 어느 것이 성립하는가? 하나는 반례를 구성하고, 다른 하나는 증명하시오.
\[\begin{aligned}
(1)\;&(\forall x)(\exists y)Pxy\models(\exists y)Pyy\\
(2)\;&(\forall x)(\exists y)Pxy\models(\exists z)Pyz
\end{aligned}\]
단, \(z\)는 새로운 변수이다. 두 결론의 차이를 변수 치환의 관점에서 설명하시오.`,
      solution: String.raw`(1) 거짓. \(D=\{1,2\}\), \(F(P)=\{(1,2),(2,1)\}\)이면 전제는 참이지만 자기 자신과 관계가 성립하는 원소는 없다.
(2) 참. 내부 양화 변수의 이름을 \(y\)에서 \(z\)로 변경하고, \(x\)를 자유 변수 \(y\)로 치환한다.
\[\begin{aligned}
&(\forall x)(\exists y)Pxy\\
&\equiv(\forall x)(\exists z)Pxz\\
&\models(\exists z)Pyz
\end{aligned}\]`,
      theory: String.raw`**Def. Variable capture.** Free occurrence를 새 변수로 대체했을 때 삽입된 변수가 주변 양화사에 의해 bound되는 현상.
**Alpha-renaming.** 지정된 양화사와 그것에 의해 bound된 occurrence의 이름을 fresh variable로 일관되게 변경하는 것은 satisfaction을 보존한다.
변수 치환은 free occurrence만 대상으로 한다. Bound occurrence를 임의로 치환하는 것과 alpha-renaming은 다른 연산이다.`,
      proof: String.raw`**(1) Counterexample.** 위 interpretation에서 1에 대해서는 2, 2에 대해서는 1을 existential witness로 선택할 수 있다. 따라서 전제는 참이다. 반면 \((1,1),(2,2)\notin F(P)\)이므로 \((\exists y)Pyy\)는 거짓이다.
**(2) Semantic proof.** 임의의 \(I,s\)에서 전제를 가정하자. Universal quantifier의 정의에 의해 \(x\)의 값을 \(s(y)\)로 선택할 수 있다. 그러면 어떤 \(d\in D\)가 있어
\[I,s[x\mid s(y)][y\mid d]\models Pxy\]
이다. 여기서 우변 assignment에서 \(x\)의 값은 원래의 \(s(y)\), \(y\)의 값은 \(d\)이다. 따라서
\[(s(y),d)\in F(P)\]
이다. 새 변수 \(z\)에 \(d\)를 할당하면
\[I,s[z\mid d]\models Pyz\]
이므로 \(I,s\models(\exists z)Pyz\). 임의의 \(I,s\)에서 성립하므로 (2)는 참이다.
**치환 관점의 증명.** 먼저
\[(\exists y)Pxy\equiv(\exists z)Pxz\]
로 바꾼다. 양쪽 모두 어떤 원소 \(d\)에 대하여 \((s(x),d)\in F(P)\)인 것을 의미하므로 동치이다.
이제 \([ (\exists z)Pxz ]_x(y)=(\exists z)Pyz\)에는 capture가 없으므로 universal instantiation을 적용할 수 있다. \(\square\)`,
      key: String.raw`어려운 것은 bound occurrence 자체를 치환하는 것이 아니다. 원래 free인 위치에 삽입되는 변수가 새로 bound되는 경우가 문제다. 이름 변경은 양화사에 의해 bound된 occurrence의 이름만 함께 바꾸어야 한다. 이 수업의 상수 치환에는 이 위험이 없다.`
    },
    {
      id: "final-implication-mixed-exam",
      title: "최종 시험 — Claim 증명 또는 반증",
      stage: "종합 시험",
      goal: "치환, quantifier semantics, capture를 스스로 구분하여 증명 전략을 선택한다.",
      exercise: String.raw`다음 네 claim을 각각 증명하거나 반증하시오. 증명에는 임의의 interpretation과 assignment를 사용하고, 반증에는 구체적인 counterexample을 제시하시오.
\[\begin{aligned}
(1)\;&(\forall x)(\forall z)Pxz\models(\forall z)Pyz\\[4pt]
(2)\;&(\forall x)(\exists y)Pxy\models(\exists y)Pay\\[4pt]
(3)\;&(\forall x)(\exists y)Pxy\models(\exists x)Pxx\\[4pt]
(4)\;&(\forall x)(\forall y)Pxy\models(\forall z)Pyz
\end{aligned}\]
(4)는 alpha-renaming 및 universal instantiation을 사용한 증명도 작성하시오.`,
      solution: String.raw`**정답:** (1) 참, (2) 참, (3) 거짓, (4) 참.
(1) \(x\)를 \(y\)로 치환해도 capture가 없다.
(2) 상수 \(a\)를 넣으므로 안전하다.
(3) 1과 2 사이의 양방향 관계만 존재하는 두 원소 domain을 사용한다.
(4) 내부의 양화 변수 \(y\)를 fresh variable \(z\)로 변경한 후 \(x\)를 \(y\)로 치환한다.`,
      theory: String.raw`**Logical implication.** 모든 interpretation 및 assignment에서 전제가 만족되면 결론도 만족됨을 증명한다. Invalidity는 반례 하나로 충분하다.
**Substitution checklist.**
(1) 무엇이 free occurrence인지 확인.
(2) 상수 치환인지 변수 치환인지 확인.
(3) 변수 치환이라면 capture 여부 확인.
(4) 필요하면 alpha-renaming을 먼저 적용.
(5) Universal instantiation 또는 만족 관계의 정의를 사용.`,
      proof: String.raw`**(1)** 임의의 \(I,s\)에서 전제가 참이면 모든 \(d,e\in D\)에 대해 \((d,e)\in F(P)\). 특히 \(d=s(y)\)를 선택하면 모든 \(e\in D\)에 대해 \((s(y),e)\in F(P)\). 따라서 \(I,s\models(\forall z)Pyz\).
**(2)** 전제로부터 \(d=F(a)\)에 대해 어떤 \(e\in D\)가 있어 \((F(a),e)\in F(P)\)이다. 따라서 \(I,s\models(\exists y)Pay\). Universal instantiation으로도 직접 얻을 수 있다.
**(3)** 반례:
\[D=\{1,2\},\quad F(P)=\{(1,2),(2,1)\}.\]
각 원소에 대해 다른 원소가 witness이므로 전제는 참이다. 자기 자신과 관계를 맺는 원소는 존재하지 않으므로 결론은 거짓이다.
**(4)** 전제를 가정하면 모든 \(d,e\in D\)에 대해 \((d,e)\in F(P)\). \(d=s(y)\)로 선택하면 모든 \(e\in D\)에서 \((s(y),e)\in F(P)\). 따라서 \(I,s\models(\forall z)Pyz\).
또는 alpha-renaming으로
\[(\forall x)(\forall y)Pxy\equiv(\forall x)(\forall z)Pxz\]
를 얻는다. 그 후 capture가 없는 치환을 적용한다.
\[[(\forall z)Pxz]_x(y)=(\forall z)Pyz\]
따라서 universal instantiation에 의해 원하는 implication이 성립한다. \(\square\)`,
      key: String.raw`증명 가능한 claim은 임의의 \(I,s\)에서 witness 또는 모든 원소에 대한 조건을 이용한다. 거짓인 claim은 capture로 의미가 달라지는지 확인한 뒤 작은 domain의 관계를 설계하여 반증한다.`
    }
  ]
};

