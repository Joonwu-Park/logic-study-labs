window.STUDY_LAB = {
  id: "logic-notation-satisfaction",
  pageTitle: "Logic Notation & Satisfaction Study Lab",
  subjectLabel: "LOGIC · FINAL",
  sidebarTitle: "기호와 Satisfaction",
  sidebarDescription: "정의와 증명에 필요한 통일 표기",
  heroTitle: "Notation & Satisfaction",
  heroSubtitle: "일차논리 기말고사 · 정의 및 기호 정리",
  description: "강의노트의 표기를 존중하면서 이 채팅에서 확정한 약어와 만족 관계의 정의를 한곳에서 복습한다. 각 단원의 Def. / Thm.은 바로 찾아볼 수 있고, 짧은 연습문제로 정의를 확인한다.",
  roadmap: ["Syntax 기호", "Assignment & 원자식", "논리 연결사", "양화사와 x-variant", "Truth & Implication", "Tableau & Deduction"],
  insight: "변수는 Var, 상수는 Const, 문장은 Sent, 해석은 Int, assignment는 Asn(I). x-variant 전체는 s[x|D], tableau의 모임은 Tab(Γ,A). 강의에서 쓰는 연결사와 증명에서 쓰는 메타언어 기호를 구분한다.",
  lessons: [
    {
      id: "syntax-symbols",
      title: "Syntax 기호 사전",
      stage: "Notation",
      goal: "기호를 한 문자로 억지로 줄이지 않고, 종류에 맞게 약어로 통일한다.",
      exercise: String.raw`다음 식을 보고 각각의 변수, 상수, 개별 기호, predicate, free variable을 확인하라.
\[
A=(\forall x)(Pxa\supset Qy)
\]
\(A\)는 WFF인가? Sentence인가? \(Pxa\)는 atomic formula인가?`,
      solution: String.raw`\(x,y\in\mathrm{Var}\), \(a\in\mathrm{Const}\), \(P\in\mathrm{Pred}_2\), \(Q\in\mathrm{Pred}_1\).
등장하는 individual symbols는 \(x,y,a\)이다. \(\mathrm{FV}(A)=\{y\}\), \(\mathrm{BV}(A)=\{x\}\), \(\mathrm{Const}(A)=\{a\}\), \(\mathrm{Pred}(A)=\{P,Q\}\).
\(A\in\mathrm{WFF}\)이지만 \(A\notin\mathrm{Sent}\)이다. \(Pxa\in\mathrm{Atom}\)이다.`,
      theory: String.raw`**기호 사전 — Syntax**
\(L_1\) : First-order language (강의에서 다루는 언어).
\(\mathrm{Var}\) : individual variables. 원소 \(x,y,z\).
\(\mathrm{Const}\) : individual constants. 원소 \(a,b,c\).
\(\mathrm{Ind}\) : individual symbols. 원소 \(t,t_1,t_2,\ldots\).
\(\mathrm{Pred}_n\) : 모든 n-place predicates. 원소 \(P,Q,R\).
\(\mathrm{Atom}\) : atomic formulas.
\(\mathrm{WFF}\) : 모든 well-formed formulas. 원소 \(A,B,C\).
\(\mathrm{Sent}\) : sentences (closed formulas).
\(\mathrm{FV}(A)\), \(\mathrm{BV}(A)\) : 각각 free / bound occurrence를 갖는 변수의 집합. 같은 변수가 두 집합에 속할 수도 있다.
\(\mathrm{Const}(A)\), \(\mathrm{Pred}(A)\) : 각각 A에 등장하는 상수와 predicate의 집합.
\[
\mathrm{Ind}=\mathrm{Var}\cup\mathrm{Const}
\]
\[
\mathrm{Atom}\subseteq\mathrm{WFF}
\]
\[
\mathrm{Sent}=\{A\in\mathrm{WFF}:\mathrm{FV}(A)=\varnothing\}
\]
이 약어들은 강의 용어를 기반으로 도입한 개인 필기 표기다. 시험에서 처음 사용할 때 정의하면 된다.`,
      proof: String.raw`위 포함 관계는 정의에서 바로 나온다. Atomic formula는 WFF 형성 규칙의 기저이며, sentence는 free occurrence가 없는 WFF이다.
강의노트: 25SW9A, p.24–26; 25SW10B의 free/bound variable 및 sentence 설명.`,
      key: String.raw`**Var / Const / Ind / Pred / Atom / WFF / Sent.** Calligraphic 문자를 사용하지 않는다. 개별 formula는 A, B, C로 두고, 집합만 명시적인 약어로 쓰자.`
    },
    {
      id: "atomic-satisfaction",
      title: "Assignment Extension과 원자식 Satisfaction",
      stage: "Semantics",
      goal: "Pxy, Pay, Pxb, Pab가 모두 하나의 Satisfaction 정의에서 나옴을 이해한다.",
      exercise: String.raw`다음 interpretation과 assignment에서 각 식의 만족 여부를 판정하라.
\[
\begin{gathered}
I=\langle D,F\rangle,\quad D=\{1,2\},\\
F(a)=1,\quad F(b)=2,\\
s(x)=2,\quad s(y)=2,\\
F(P)=\{\langle1,2\rangle,\langle2,1\rangle\}.
\end{gathered}
\]
(i) \(Pxy\), (ii) \(Pay\), (iii) \(Pxb\), (iv) \(Pab\).`,
      solution: String.raw`(i) \(s(x)=2\), \(s(y)=2\)이므로 \(\langle2,2\rangle\notin F(P)\). 만족하지 않는다.
(ii) \(F(a)=1\), \(s(y)=2\)이므로 \(\langle1,2\rangle\in F(P)\). 만족한다.
(iii) \(\langle s(x),F(b)\rangle=\langle2,2\rangle\notin F(P)\). 만족하지 않는다.
(iv) \(\langle F(a),F(b)\rangle=\langle1,2\rangle\in F(P)\). 만족한다.`,
      theory: String.raw`**기호 사전 — Interpretation & Assignment**
\(\mathrm{Int}\) : 고정된 언어 \(L_1\)의 모든 interpretations의 모임. 엄밀히는 모든 domain을 허용하면 proper class일 수 있어 약식 표기다.
\(I=\langle D,F\rangle\) : interpretation. \(D\ne\varnothing\)는 domain이고 \(F\)는 interpretation function이다.
\(F(a)\in D\) : 상수의 해석. \(F(P)\subseteq D^n\) : n-place predicate의 해석.
\(s\in\mathrm{Asn}(I)\) : assignment.
\[
\mathrm{Asn}(I):=\{s:s\colon\mathrm{Var}\to D\}
\]
**Def. Assignment extension.** 고정된 I에서 \(\bar s:\mathrm{Ind}\to D\).
\[
\bar s(t)=
\begin{cases}
s(t)&t\in\mathrm{Var},\\
F(t)&t\in\mathrm{Const}.
\end{cases}
\]
**Def. Atomic Satisfaction.**
\[
s\models_I Pt_1,\ldots,t_n
\Leftrightarrow
\langle\bar s(t_1),\ldots,\bar s(t_n)\rangle\in F(P).
\]
\(s\models_I A\)는 A가 I에서 s에 의해 만족된다는 뜻이다. 강의노트의 서술식 정의를 간결하게 기호화한 것이다.`,
      proof: String.raw`**정의 적용**
\[
\begin{aligned}
s\models_I Pxy&\Leftrightarrow\langle s(x),s(y)\rangle\in F(P),\\
s\models_I Pay&\Leftrightarrow\langle F(a),s(y)\rangle\in F(P),\\
s\models_I Pxb&\Leftrightarrow\langle s(x),F(b)\rangle\in F(P),\\
s\models_I Pab&\Leftrightarrow\langle F(a),F(b)\rangle\in F(P).
\end{aligned}
\]
네 가지가 각각 새로운 정의인 것이 아니라 assignment extension과 atomic satisfaction을 합성한 결과다. 여러 interpretation을 비교할 때는 \(\bar s^{I}\)처럼 I에 대한 의존성을 명시해도 좋다.
출처: 25SW11B p.3–5; 25SW10B p.3, 6–7.`,
      key: String.raw`변수의 값은 s, 상수의 값은 F, predicate relation은 F(P)에서 가져온다. **\(\bar s\)가 변수와 상수의 의미를 통합한다.**`
    },
    {
      id: "connective-satisfaction",
      title: "논리 연결사의 재귀적 Satisfaction",
      stage: "Semantics",
      goal: "원자식의 만족 여부를 기반으로 복합 논리식을 평가한다.",
      exercise: String.raw`\(s\models_I A\), \(s\not\models_I C\)라고 하자. 다음의 만족 여부를 판정하라.
\[
\neg A,\quad A\land C,\quad A\lor C,\quad A\supset C,\quad A\equiv C
\]
\(\supset\)와 \(\Rightarrow\), \(\equiv\)와 \(\Leftrightarrow\)는 어떤 점에서 다른가?`,
      solution: String.raw`순서대로 거짓, 거짓, 참, 거짓, 거짓이다.
앞의 두 연결사 \(\supset,\equiv\)는 강의의 object language에서 WFF를 구성하는 기호다. 뒤의 \(\Rightarrow,\Leftrightarrow\)는 증명에서 두 수학적 주장 사이의 함의와 동치를 나타낸다.`,
      theory: String.raw`**Def. Satisfaction of Compound Formulas.** 고정된 \(I,s\)에 대해 재귀적으로 정의한다.
\[
s\models_I\neg A\Leftrightarrow s\not\models_I A
\]
\[
s\models_I(A\land C)
\Leftrightarrow
(s\models_I A\;\land\;s\models_I C)
\]
\[
s\models_I(A\lor C)
\Leftrightarrow
(s\models_I A\;\lor\;s\models_I C)
\]
\[
s\models_I(A\supset C)
\Leftrightarrow
(s\not\models_I A\;\lor\;s\models_I C)
\]
\[
s\models_I(A\equiv C)
\Leftrightarrow
(s\models_I A\Leftrightarrow s\models_I C)
\]
강의에서는 material implication에 \(\supset\), material equivalence에 \(\equiv\)를 사용한다. 증명 중의 메타언어적 연결과 혼동하지 않도록 \(\Rightarrow,\Leftrightarrow\)를 사용한다.`,
      proof: String.raw`예를 들어 \(s\models_I (A\supset C)\)가 거짓인 경우는 \(s\models_I A\)이고 \(s\not\models_I C\)일 때뿐이다.
\[
s\not\models_I(A\supset C)
\Leftrightarrow
(s\models_I A\land s\not\models_I C)
\]
이것은 물질조건문의 정의이고, logical implication \(A\models C\)와는 다르다. 후자는 모든 interpretation과 assignment에서 성립해야 한다.
출처: 25SW10B p.7; 25SW9A p.24–25.`,
      key: String.raw`Satisfaction은 원자식에서 출발한 재귀적 평가다. **\(A\supset C\)는 formula, \(A\models C\)는 semantic relation, \(\Rightarrow\)는 증명에 쓰는 함의**다.`
    },
    {
      id: "variants-quantifiers",
      title: "x-variants와 양화사 Satisfaction",
      stage: "Semantics",
      goal: "확정한 s[x|D] 표기로 전칭·존재 양화사의 만족 조건을 간결하게 표현한다.",
      exercise: String.raw`\(D=\{1,2\}\), \(s(x)=2,s(y)=2\)이고 \(F(P)=\{\langle1,2\rangle,\langle2,1\rangle\}\)라 하자.
\(s[x\mid D]\)를 구하고 다음 두 식의 만족 여부를 확인하라.
\[
(\forall x)Pxy,\qquad (\exists x)Pxy.
\]`,
      solution: String.raw`\[
s[x\mid D]=\{s[x\mid1],s[x\mid2]\}.
\]
\(s[x\mid1]\)에서는 \(\langle1,2\rangle\in F(P)\)이므로 Pxy가 만족된다.
\(s[x\mid2]\)에서는 \(\langle2,2\rangle\notin F(P)\)이므로 Pxy가 만족되지 않는다.
따라서 \(s\not\models_I(\forall x)Pxy\)이고, \(s\models_I(\exists x)Pxy\)이다.`,
      theory: String.raw`**Def. Assignment modification.**
\[
s[x\mid d](y)=
\begin{cases}
d&y=x,\\
s(y)&y\ne x,
\end{cases}
\qquad d\in D.
\]
\(s[x\mid d]\)는 하나의 assignment이다.
**Def. Set of x-variants.** 이번 채팅에서 확정한 표기:
\[
\boxed{s[x\mid D]:=\{s[x\mid d]:d\in D\}}
\]
이것은 assignment들의 집합이며, 원래 s도 포함한다. \(\mathrm{Var}\)는 variables만 뜻하게 유지한다.
**Def. Quantifier Satisfaction.**
\[
\begin{aligned}
s\models_I(\forall x)A
&\Leftrightarrow
\forall s'\in s[x\mid D],\ s'\models_I A,\\
s\models_I(\exists x)A
&\Leftrightarrow
\exists s'\in s[x\mid D],\ s'\models_I A.
\end{aligned}
\]
같은 의미로 s[x|d]를 직접 사용해도 된다.
\[
s\models_I(\forall x)A
\Leftrightarrow \forall d\in D,\ s[x\mid d]\models_I A
\]
\[
s\models_I(\exists x)A
\Leftrightarrow \exists d\in D,\ s[x\mid d]\models_I A
\]
**Substitution 관련 표기**
\(A_x(a)\) : A의 free x occurrence를 상수 a로 치환한 formula.
\(t[x\mid a]\) : individual symbol t에서 x를 a로 치환.
\(s[x\mid F(a)]\) : 상수의 해석값으로 assignment를 수정.
Semantic Substitution Lemma (HW7 Lemma 2*):
\[
s\models_I A_x(a)
\Leftrightarrow
s[x\mid F(a)]\models_I A.
\]`,
      proof: String.raw`양화사 정의에서 x에 할당 가능한 모든 값은 D의 원소이다. x 이외의 변수의 값은 변화시키지 않는다. 따라서 모든 x-variant의 집합은 정확히 s[x|D]이다.
상수 치환 정리의 원자식 예시에서 \(A=Pxy\), \(x\ne y\), \(a\in\mathrm{Const}\)라 하자.
\[
\begin{aligned}
s\models_I Pay
&\Leftrightarrow\langle F(a),s(y)\rangle\in F(P)\\
&\Leftrightarrow s[x\mid F(a)]\models_I Pxy.
\end{aligned}
\]
일반 formula에서는 structural induction으로 확장한다. 위 예시는 기저 경우다.
참고: 25SW11B p.5, 15; HW7 Lemma 2*.`,
      key: String.raw`**\(s[x\mid d]\)는 한 개, \(s[x\mid D]\)는 전부.** 상수 a와 그 의미 F(a)를 구분하므로 s[x|a] 대신 s[x|F(a)]를 쓴다.`
    },
    {
      id: "truth-logical-implication",
      title: "Truth, Satisfaction, Logical Implication의 구분",
      stage: "Semantics",
      goal: "formula의 만족, sentence의 참, 모든 해석에 대한 논리적 함의를 서로 구별한다.",
      exercise: String.raw`\(D=\{1,2\}\), \(F(P)=\{1\}\)인 I에서 \(s(x)=1\), \(s'(x)=2\)라고 하자.
\(Px\)의 만족 여부는 s에 따라 달라지는가? \((\exists x)Px\)의 truth는 assignment와 무관한가?
그리고 \(\Gamma\models A\)의 일반적인 정의를 약속한 기호로 작성하라.`,
      solution: String.raw`\(s\models_I Px\), \(s'\not\models_I Px\)이므로 free variable이 있으면 만족 여부가 달라질 수 있다.
\(s[x\mid1]\)에서 Px가 만족되므로 모든 assignment가 \((\exists x)Px\)를 만족한다. 이 sentence는 I에서 참이다.
\[
\Gamma\models A\Leftrightarrow
\forall I\in\mathrm{Int}\ \forall s\in\mathrm{Asn}(I),
(s\models_I\Gamma\Rightarrow s\models_I A).
\]`,
      theory: String.raw`**기호 사전 — Semantic relations**
\(\Gamma\subseteq\mathrm{WFF}\) : premises.
\(s\models_I A\) : formula satisfaction.
\(s\models_I\Gamma\) : 모든 premise를 같은 assignment가 만족.
\[
s\models_I\Gamma
\Leftrightarrow\forall C\in\Gamma,\ s\models_I C
\]
\(I\models A\) : sentence A의 truth.
\[
I\models A\Leftrightarrow
\forall s\in\mathrm{Asn}(I),\ s\models_I A,
\qquad A\in\mathrm{Sent}.
\]
\(I\models\Gamma\) : 모든 sentence premise가 I에서 참.
\(\Gamma\models A\) : logical implication (일반 formula).
\[
\Gamma\models A\Leftrightarrow
\forall I\in\mathrm{Int}\ \forall s\in\mathrm{Asn}(I),
(s\models_I\Gamma\Rightarrow s\models_I A).
\]
**Sentence에 대한 특수한 형태**: \(\Gamma\subseteq\mathrm{Sent}\), \(A\in\mathrm{Sent}\)이면
\[
\Gamma\models A\Leftrightarrow
\forall I\in\mathrm{Int},
(I\models\Gamma\Rightarrow I\models A).
\]
\(\models A\) : logical validity, 즉 \(\varnothing\models A\).
\(\Gamma\not\models A\) : logical non-implication.
\[
\Gamma\not\models A\Leftrightarrow
\exists I\in\mathrm{Int}\ \exists s\in\mathrm{Asn}(I),
(s\models_I\Gamma\land s\not\models_I A)
\]
\(\mathrm{Sat}(\Gamma)\) : Satisfiability.
\[
\mathrm{Sat}(\Gamma)\Leftrightarrow
\exists I\in\mathrm{Int}\ \exists s\in\mathrm{Asn}(I),\ s\models_I\Gamma.
\]
\(\models(A\equiv C)\) : logical equivalence. 별도의 메타언어적 동치 기호로 \(\equiv\)를 재사용하지 않는다.`,
      proof: String.raw`Sentence는 free variable이 없으므로 interpretation을 고정하면 어느 assignment를 골라도 만족 여부가 같다 (강의의 free-variable coincidence 성질). 따라서 sentence의 truth는 모든 assignment에 의한 만족과 어떤 assignment에 의한 만족이 동치다.
\[
I\models A\Leftrightarrow
\exists s\in\mathrm{Asn}(I),\ s\models_I A
\qquad(A\in\mathrm{Sent}).
\]
같은 이유로 sentence에 대한 logical implication 정의에서 assignment를 생략할 수 있다. 그러나 open formula의 경우에는 일반적으로 생략할 수 없다.
참고: 25SW10B의 Truth / Logical Implication 정의 및 HW7의 introduction.`,
      key: String.raw`**Satisfaction → Truth → Logical implication.** Truth 표기는 이 강의에서 sentence에 사용한다. 일반 WFF에 대한 logical implication은 반드시 같은 assignment로 premise와 conclusion을 비교한다.`
    },
    {
      id: "tableau-notation",
      title: "Tableau · Deduction · Soundness 기호 사전",
      stage: "Deductive system",
      goal: "T, B, Tab, Br 및 signed sentence를 구분하고 강의의 Soundness와 Completeness 표현을 읽는다.",
      exercise: String.raw`\(\Gamma=\{Pa\}\), \(A=Pa\)라 하자. 추론을 검사하는 tableau의 initial list를 만들고 닫혔는지 확인하라.
그다음 \(\Gamma\vdash A\)와 \(\Gamma\nvdash A\)를 Tab과 Br을 이용하여 표현하라.`,
      solution: String.raw`initial list에는 \(t:Pa\)와 \(f:Pa\)가 함께 들어간다. 이것만으로 하나의 branch가 닫히며 전체 tableau도 closed이다.
\[
\Gamma\vdash A\Leftrightarrow
\exists T\in\mathrm{Tab}(\Gamma,A),\ \mathrm{Closed}(T).
\]
\[
\begin{aligned}
\Gamma\nvdash A\Leftrightarrow&
\forall T\in\mathrm{Tab}(\Gamma,A),\\
&\exists B\in\mathrm{Br}(T),\ \mathrm{Open}(B).
\end{aligned}
\]`,
      theory: String.raw`**기호 사전 — Tableau**
\(T\) : tableau. \(B\) : branch.
\(\mathrm{Tab}(\Gamma,A)\) : Γ에서 A를 추론하는 tableaux의 모임. 대문자 T, 소문자 ab.
\(\mathrm{Br}(T)\) : T의 모든 maximal branches.
\(t:C,f:C\) : signed sentences.
\(\mathrm{Closed}(B)\), \(\mathrm{Open}(B)\) : branch의 닫힘과 열림.
\(\mathrm{Closed}(T)\), \(\mathrm{Comp}(T)\) : closed tableau와 completed tableau.
\(\mathrm{Sat}(B)\) : satisfiable branch.
\(\mathrm{Ext}_r(B)\) : rule r을 적용해 얻는 branch extensions.
\(I_B\) : B가 유도하는 interpretation.
\(\Gamma\vdash A\) : formal deducibility. \(\vdash A\) : provability.
**Def. Closed branch & closed tableau.**
\[
\mathrm{Closed}(B)\Leftrightarrow
\exists C\in\mathrm{Sent},\ ((t:C)\in B\land(f:C)\in B)
\]
\[
\mathrm{Open}(B)\Leftrightarrow\neg\mathrm{Closed}(B)
\]
\[
\mathrm{Closed}(T)\Leftrightarrow
\forall B\in\mathrm{Br}(T),\ \mathrm{Closed}(B).
\]
**Def. Signed sentence truth & satisfiability.**
\[
I\models(t:C)\Leftrightarrow I\models C
\]
\[
I\models(f:C)\Leftrightarrow I\not\models C
\]
\[
I\models B\Leftrightarrow\forall \sigma\in B,\ I\models\sigma
\]
\[
\mathrm{Sat}(B)\Leftrightarrow\exists I\in\mathrm{Int},\ I\models B.
\]
**Def. Formal deduction.**
\[
\Gamma\vdash A\Leftrightarrow
\exists T\in\mathrm{Tab}(\Gamma,A),\ \mathrm{Closed}(T).
\]
**Thm. Soundness & Completeness** (강의의 sentence 범위에서).
\[
\underbrace{\Gamma\vdash A\Rightarrow\Gamma\models A}_{\text{Soundness}}
\]
\[
\underbrace{\Gamma\models A\Rightarrow\Gamma\vdash A}_{\text{Completeness}}
\]`,
      proof: String.raw`**Soundness Lemma**의 표현:
\[
\mathrm{Sat}(B)\Rightarrow
\exists B'\in\mathrm{Ext}_r(B),\ \mathrm{Sat}(B').
\]
여기서 r은 B에 적용 가능한 tableau rule이다. 만족 가능한 branch에서 출발하면 적어도 하나의 extension은 만족 가능하다.
**Truth Lemma**: completed tableau T와 open branch B에 대해 B가 유도하는 interpretation \(I_B\)를 선택하면
\[
(t:C)\in B\Rightarrow I_B\models C,
\qquad
(f:C)\in B\Rightarrow I_B\not\models C.
\]
따라서 completed tableau의 open branch에서 countermodel을 얻을 수 있다. 단순히 open이라는 조건만으로는 충분하지 않다.
참고: 25FW12B p.14–17, 25FW13B p.13–15, 25FW14A p.8–10 및 HW7.`,
      key: String.raw`**기호 충돌 방지**: (1) B를 branch로 사용 중이면 formula는 A,C로 쓴다. (2) t는 individual symbol이지만 t:C의 t는 true sign이다. (3) Const는 상수의 전체 집합, Const(C)는 특정 formula에 등장하는 상수. (4) F는 interpretation function이고 f:C의 f는 false sign이다. (5) \(\equiv\)는 formula의 연결사, \(\Leftrightarrow\)는 증명의 동치. (6) 새 기호는 시험에서 최초 사용 시 간단히 정의한다.`
    }
  ]
};
