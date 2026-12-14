# Logic — Unified Notation (PL & FOL)

최신 개정: 2026-12-15. 이 문서는 PL/FOL 풀이와 증명에 사용할 개인 표기 규약의 기준이다. 다른 자료의 이전 표기보다 이 문서를 우선한다. 강의 문제에 명시된 표기 또는 정의가 있으면 그 조건을 우선한다.

## 적용 지침

- Connective의 연산은 \(\bar{\neg}_X,\bar{\circ}_X\)로 표기한다. 아래 첨자는 WFF, TV 또는 일반 집합 X이다. 함수의 extension은 \(\bar h,\bar v,\bar s\)로 표기한다.
- PROP, Var, Const, Ind, WFF, Tab처럼 직관적 집합명을 유지한다. Tab은 T만 대문자.
- Object language와 meta-language를 구분한다. Meta-level conjunction은 `\&`, disjunction은 `\mathsf{or}`, negation은 `\mathsf{not}`; implication은 `\Rightarrow`.
- open, closed, completed 등은 자연어로 표현한다. `comp.`는 completed의 영어 약어이다. 별도의 postfix/prefix 성질 predicate를 만들지 않는다. Satisfiability는 필요할 때 존재 명제를 직접 작성한다.
- 수식은 `\(...\)` 또는 `\[...\]`로 렌더링한다. 수식 내부에 한글을 넣지 않는다. 이중 대괄호는 Unicode 또는 `\lbrack\lbrack`과 `\rbrack\rbrack`을 사용한다.
- B는 branch, T는 tableau, u는 individual symbol, t,f는 truth value/sign. 풀이에서는 필요한 정의만 먼저 선언하고 논리적 중간 단계를 생략하지 않는다.

## 1. Meta-language & Object Language

**Object language → Meta-language**
\(\neg\) → \(\mathsf{not}\); \(\land\) → \(\&\); \(\lor\) → \(\mathsf{or}\); \(\supset\) → \(\Rightarrow\); \(\equiv\) → \(\Leftrightarrow\).
양화사는 둘 다 \(\forall,\exists\)를 사용한다. Object language에서는 \((\forall x)A,(\exists x)A\)처럼 formula의 일부이며 meta-language에서는 \(\forall d\in D,\exists I\)처럼 수학적 대상에 대해 양화한다.
**Relations**
\(A=C\): 문법적 동일성. \(A:=C\): 정의.
\(A\supset C\): material implication. \(A\equiv C\): material equivalence.
\(\Gamma\models A\): semantic implication. \(\Gamma\vdash A\): formal deduction.
\(\Rightarrow,\Leftrightarrow\): meta-level implication, equivalence.
\(\mapsto\): 입력-출력 대응. \(\to\): 함수의 정의역-공역 또는 문맥에 따른 transition.
**Natural language abbreviations**
comp. = completed; open = open; closed = closed; satisfiable = satisfiable; interp. = interpretation; asn. = assignment; sent. = sentence; Def. = definition; Thm. = theorem; Pf. = proof; IH = induction hypothesis; w.r.t. = with respect to; s.t. = such that; iff = if and only if.
성질은 자연어로 표현한다. 별도의 postfix predicate를 정의하지 않는다.
Let \(T\in\mathrm{Tab}(\Gamma,A)\) be a comp. open tableau.
Let \(B\in\mathrm{Br}(T)\) be an open branch.
Satisfiability는 \(\exists I\;(I\models B)\) (FOL), \(\exists v\;(v\models B)\) (PL)처럼 직접 작성한다.
**Additional meta-notation**
\(\therefore,\because\): therefore, because. \(\mathcal P(X)\): power set. \(Y^X\): X에서 Y로 가는 모든 함수의 집합.

예를 들어
\[
v\models(A\supset C)\Leftrightarrow
((v\models A)\Rightarrow(v\models C)).
\]
왼쪽은 formula의 평가이고 오른쪽은 두 만족 명제의 관계다. 개인 표기 규약이므로 증명에서 처음 사용할 때 간략히 선언한다.

**핵심:** **수학적 구조는 기호로, 성질은 짧은 자연어로.** Meta-language의 \(\&,\mathsf{or},\mathsf{not}\)은 object connective와 구별한다.

## 2. Syntax 기호 사전 · PL & FOL

**공통 Syntax**
\(L_0,L_1\): PL, FOL language. \(\mathrm{Sym}\): symbol 집합. \(E=\mathrm{Sym}^*\): expression 집합.
\(\mathrm{Atom},\mathrm{WFF},\mathrm{Sent}\): atomic formula, well-formed formula, sentence 집합.
\[
\mathrm{Atom}\subseteq\mathrm{WFF}\subseteq E,\quad
\mathrm{Sent}\subseteq\mathrm{WFF}.
\]
\(A,C,X,Y\): formula. \(\Gamma,\Sigma\): formula 집합.
**PL**
\(\mathrm{PROP}\): 전체 propositional variable 집합.
\[
\mathrm{PROP}=\{P_0,P_1,\ldots\},\quad \mathrm{Atom}=\mathrm{PROP}.
\]
\(S\subseteq\mathrm{PROP}\): 부분집합. \(\bar S\): S로부터 생성되는 WFF의 집합.
\[
S=\mathrm{PROP}\Rightarrow\bar S=\mathrm{WFF}.
\]
PL에는 free individual variable이 없으므로 여기서는 \(\mathrm{Sent}=\mathrm{WFF}\)로 취급한다.
**FOL (등호·함수 기호 없는 수업 언어)**
\(\mathrm{Var}\): variables (x,y,z). \(\mathrm{Const}\): constants (a,b,c). \(\mathrm{Ind}\): individual symbols (u,u_i).
\[
\mathrm{Ind}=\mathrm{Var}\cup\mathrm{Const}.
\]
\(\mathrm{Pred}_n\): n-place predicates. \(\mathrm{Pred}=\bigcup_{n\ge1}\mathrm{Pred}_n\). \(\mathrm{Quant}=\{\forall,\exists\}\).
\[
\mathrm{Atom}=\bigcup_{n\ge1}
\{Pu_1\ldots u_n\mid P\in\mathrm{Pred}_n,\
u_1,\ldots,u_n\in\mathrm{Ind}\}.
\]
\[
\mathrm{Sent}=\{A\in\mathrm{WFF}\mid\mathrm{FV}(A)=\varnothing\}.
\]
\(\mathrm{FV}(A),\mathrm{BV}(A)\): free/bound occurrence를 갖는 변수 집합. 같은 변수가 두 집합에 속할 수 있다.
\(\mathrm{Const}(A),\mathrm{Pred}(A)\): A에 등장하는 constant, predicate 집합.

Atomic formula는 WFF 생성의 기저다. Sentence 여부는 atomic 여부와 달리 free occurrence로 결정된다. Px는 atomic이지만 sentence가 아니고, \((\forall x)Px\)는 sentence이지만 atomic이 아니다.
PL에서 \(\bar S\)는 S를 포함하고 허용된 connective에 대해 닫힌 최소 formula 집합이다.

**핵심:** PROP은 전체 집합, S는 부분집합. Ind는 individual symbol 집합 전용이며 개별 기호는 u를 사용한다. B는 branch 전용으로 남긴다.

## 3. Unary / Binary Operations · Recursion

**Connective sets**
\[
\mathrm{Conn}_1=\{\neg\},\quad
\mathrm{Conn}_2=\{\land,\lor,\supset,\equiv\}
\]
\[
\mathrm{Conn}=\mathrm{Conn}_1\cup\mathrm{Conn}_2,\quad
\circ\in\mathrm{Conn}_2.
\]
**General operations**
Connective 위의 bar는 해당 집합 X 위에 지정된 연산을 뜻한다. X만으로 연산이 자동으로 정해지는 것은 아니며 recursion theorem에서는 이 연산들을 가정한다. 함수 위의 bar는 extension을 뜻한다.
\[
\bar{\neg}_X:X\to X,\quad
\bar{\circ}_X:X^2\to X.
\]
**Syntax constructors**
\[
\bar{\neg}_{\mathrm{WFF}}:\mathrm{WFF}\to\mathrm{WFF},\quad
\bar{\circ}_{\mathrm{WFF}}:\mathrm{WFF}^2\to\mathrm{WFF}.
\]
\[
\bar{\neg}_{\mathrm{WFF}}(A):=\neg A
\]
\[
\bar{\circ}_{\mathrm{WFF}}(A,C):=(A\circ C).
\]
이전 \(\varepsilon_{\neg},\varepsilon_\circ\)에 해당한다.
**Semantic operations**
\[
\bar{\neg}_{\mathrm{TV}}:\mathrm{TV}\to\mathrm{TV},\quad
\bar{\circ}_{\mathrm{TV}}:\mathrm{TV}^2\to\mathrm{TV}.
\]
예: \(\bar{\neg}_{\mathrm{TV}}(t)=f\), \(\bar{\land}_{\mathrm{TV}}(t,f)=f\).
이전 \(g_{\neg},g_\circ\)에 해당한다.
**PL Recursion Theorem**
집합 X, \(h:\mathrm{PROP}\to X\) 및 위 unary/binary operations가 주어지면 유일한 \(\bar h:\mathrm{WFF}\to X\)가 존재하여
\[
\bar h(P)=h(P)
\]
\[
\bar h(\neg A)=\bar{\neg}_X(\bar h(A))
\]
\[
\bar h(A\circ C)=\bar{\circ}_X(\bar h(A),\bar h(C)).
\]
Construction sequence는 \(\langle A_1,\ldots,A_n\rangle\)로 나타낸다.

Unique readability가 constructor를 유일하게 결정한다. 각 compound formula의 값은 더 작은 degree를 가진 subformula들의 값에서 결정한다. Degree별 부분 함수를 구성하여 합치면 존재성을, 두 확장에 대한 귀납법으로 유일성을 얻는다. Boolean extension은 X=TV인 경우다.

**핵심:** Connective 위의 bar는 대응 연산이고 아래 첨자는 연산의 대상 집합이다. Syntax와 semantic 연산을 혼동하지 않는다.

## 4. Formula Structure · Degree

\(\deg(A)\): formula의 degree. \(\mathrm{Sub}(A)\): A 자신을 포함한 subformula 집합. \(\mathrm{At}(A)\): 등장하는 atomic formula 집합.
\[
\deg:\mathrm{WFF}\to\mathbb N_0
\]
\[
\deg(U)=0\quad(U\in\mathrm{Atom})
\]
\[
\deg(\neg A)=1+\deg(A)
\]
\[
\deg(A\circ C)=1+\max\{\deg(A),\deg(C)\}
\]
FOL에서는
\[
\deg((\forall x)A)=\deg((\exists x)A)=1+\deg(A).
\]
\[
C\prec A\Leftrightarrow C\in\mathrm{Sub}(A)\setminus\{A\}
\]
\[
C\prec A\Rightarrow\deg(C)<\deg(A).
\]
Degree는 이 노트에서 syntax tree의 높이로 정한다.

모든 constructor는 immediate subformula의 degree보다 큰 값을 갖는다. 따라서 진릿값 정의에서 subformula만 참조할 때 dependency의 rank가 감소한다. FOL의 constant substitution은 connective와 quantifier 구조를 바꾸지 않으므로 \(\deg(A_x(a))=\deg(A)\).

**핵심:** Truth Lemma에서는 치환 instance까지 처리하기 위해 모든 낮은 degree의 sentence에 대한 strong induction을 사용한다.

## 5. PL · Truth Assignment & Boolean Extension

**Truth value와 assignment**
\[
\mathrm{TV}=\{t,f\},\quad
v:\mathrm{PROP}\to\mathrm{TV}
\]
\[
\mathrm{Val}=\mathrm{TV}^{\mathrm{PROP}}
\]
\[
\bar v:\mathrm{WFF}\to\mathrm{TV},\quad
\bar v|_{\mathrm{PROP}}=v.
\]
부분 언어에서는 \(v:S\to\mathrm{TV}\), \(\bar v:\bar S\to\mathrm{TV}\).
\[
\bar v(\neg A)=\bar{\neg}_{\mathrm{TV}}(\bar v(A))
\]
\[
\bar v(A\circ C)=\bar{\circ}_{\mathrm{TV}}(\bar v(A),\bar v(C)).
\]
\[
\lbrack\lbrack A\rbrack\rbrack_v:=\bar v(A).
\]
**PL substitution**
\[
\theta:\mathrm{PROP}\to\mathrm{WFF},\quad
A^\theta:=\bar\theta(A).
\]
\(\bar\theta\)는 syntax constructor를 보존하는 substitution extension이다. \(v'(P):=\bar v(\theta(P))\)이면
\[
\overline{v'}(A)=\bar v(A^\theta).
\]
기존 동시 치환 표기 [A]와 같은 역할이다.

Boolean extension의 존재성과 유일성은 Recursion Theorem의 특수한 경우다. Substitution Theorem은 atomic case에서 v'의 정의를 적용하고 compound case에서 동일한 truth function과 IH를 사용한다.

**핵심:** v는 atomic input, \(\bar v\)는 모든 WFF의 값. Induced assignment는 \(v_B\)로 쓴다.

## 6. FOL · Interpretation, Assignment & Atomic Satisfaction

**Interpretation**
\[
I=\langle D,F\rangle,\quad D\ne\varnothing.
\]
\[
F|_{\mathrm{Const}}:\mathrm{Const}\to D,\quad
F|_{\mathrm{Pred}_n}:\mathrm{Pred}_n\to\mathcal P(D^n).
\]
\(\mathrm{Int}_D\): 고정된 domain D의 interpretation 집합. \(\mathrm{Int}\): 모든 interpretation의 모임을 나타내는 약식 표기 (일반적으로 proper class).
**Assignment**
\[
s:\mathrm{Var}\to D,\quad
\mathrm{Ass}_D=D^{\mathrm{Var}}.
\]
기존 \(\mathrm{Asn}(I)=\mathrm{Ass}_D\)도 호환 표기로 사용 가능하다.
\[
\bar s:\mathrm{Ind}\to D,\quad
\bar s(u)=\begin{cases}s(u)&u\in\mathrm{Var}\\
F(u)&u\in\mathrm{Const}.\end{cases}
\]
Interpretation이 여러 개라면 \(\bar s^I\)처럼 의존성을 표시할 수 있다.
**Atomic Satisfaction**
\[
I,s\models Pu_1\ldots u_n
\Leftrightarrow
(\bar s(u_1),\ldots,\bar s(u_n))\in F(P).
\]
기본 표기는 \(I,s\models A\). 기존 \(s\models_I A\)는 같은 뜻이다.
**Formula evaluation**
\[
\lbrack\lbrack\cdot\rbrack\rbrack_{I,s}:\mathrm{WFF}\to\mathrm{TV}
\]
\[
I,s\models A\Leftrightarrow
\lbrack\lbrack A\rbrack\rbrack_{I,s}=t.
\]

예를 들어 \(I,s\models Pay\)는 \((F(a),s(y))\in F(P)\)와 동치다. 변수 값은 s, 상수 값과 predicate relation은 F에서 읽는다. 해석과 assignment를 고정하면 membership은 유일한 truth value를 결정한다.

**핵심:** \(\bar s\)는 individual symbol의 값 함수이며, formula truth function과는 다르다.

## 7. Connective Satisfaction · Meta-language 적용

**FOL connective semantics**
\[
I,s\models\neg A\Leftrightarrow I,s\not\models A
\]
\[
I,s\models(A\land C)\Leftrightarrow
(I,s\models A)\ \&\ (I,s\models C)
\]
\[
I,s\models(A\lor C)\Leftrightarrow
(I,s\models A)\ \mathsf{or}\ (I,s\models C)
\]
\[
I,s\models(A\supset C)\Leftrightarrow
(I,s\not\models A)\ \mathsf{or}\ (I,s\models C)
\]
\[
I,s\models(A\equiv C)\Leftrightarrow
((I,s\models A)\Leftrightarrow(I,s\models C)).
\]
PL에서는 I,s 대신 v를 사용한다. Truth-value function은 \(\bar{\neg}_{\mathrm{TV}},\bar{\circ}_{\mathrm{TV}}\)로 표현한다.

\[
I,s\not\models(A\supset C)\Leftrightarrow
(I,s\models A)\ \&\ (I,s\not\models C).
\]
Material implication은 하나의 formula를 평가한 결과다. Semantic implication은 모든 interpretation과 assignment에 대해 성립하는 관계이므로 구분한다.

**핵심:** Object connective는 그대로, meta conjunction/disjunction은 \(\&,\mathsf{or}\)로 쓴다.

## 8. x-variants · Quantifiers · Substitution & Update

**Assignment update**
\[
s[x\mid d](y)=\begin{cases}d&y=x\\s(y)&y\ne x\end{cases},
\quad d\in D.
\]
**x-variants (기존 표기 유지)**
\[
s[x\mid D]:=\{s[x\mid d]\mid d\in D\}.
\]
원래 s도 이 집합에 속한다.
**Quantifier satisfaction**
\[
I,s\models(\forall x)A\Leftrightarrow
\forall s'\in s[x\mid D],\ I,s'\models A
\]
\[
I,s\models(\exists x)A\Leftrightarrow
\exists s'\in s[x\mid D],\ I,s'\models A.
\]
동치로 \(\forall d\in D,\ I,s[x\mid d]\models A\) 또는 \(\exists d\in D,\ I,s[x\mid d]\models A\).
**Syntactic substitution**
\[
u[x\mid a]=\begin{cases}a&u=x\\u&u\ne x.\end{cases}
\]
\(A_x(a)\): A의 모든 free x occurrence를 constant a로 치환. Bound occurrence는 유지한다.
**Interpretation update**
\[
I[c\mid d]:=\langle D,F'\rangle
\]
\[
F'(k)=\begin{cases}d&k=c\\F(k)&k\ne c.\end{cases}
\]
여기서 k는 constant 또는 predicate symbol, c는 constant, d는 D의 원소이다.
**Lemma 2* (Semantic Substitution)**
\[
I,s\models A_x(a)\Leftrightarrow
I,s[x\mid F(a)]\models A.
\]

예제에서 Pay의 만족은 \((F(a),s(y))\in F(P)\)와 동치이며 이는 수정된 assignment에서 Pxy가 만족됨과 같다. 일반적인 constant substitution은 formula의 degree에 대한 귀납법으로 정당화한다. Fresh constant의 해석 변경은 변수의 assignment를 바꾸는 연산이 아니다.

**핵심:** \(s[x\mid d]\): 하나의 assignment. \(s[x\mid D]\): variant 집합. \(A_x(a)\): formula. \(I[c\mid d]\): interpretation.

## 9. Truth · Satisfaction · Implication

**PL**
\[
v\models A\Leftrightarrow\bar v(A)=t,\qquad
v\not\models A\Leftrightarrow\bar v(A)=f.
\]
\[
v\models\Gamma\Leftrightarrow
\forall C\in\Gamma,\ v\models C.
\]
\[
\Gamma\models A\Leftrightarrow
\forall v\in\mathrm{Val},\
(v\models\Gamma\Rightarrow v\models A).
\]
\[
\Gamma\not\models A\Leftrightarrow
\exists v\in\mathrm{Val},\
((v\models\Gamma)\ \&\ (v\not\models A)).
\]
**FOL**
\[
I,s\models\Gamma\Leftrightarrow
\forall C\in\Gamma,\ I,s\models C.
\]
\[
I\models A\Leftrightarrow
\forall s\in\mathrm{Ass}_D,\ I,s\models A
\quad(A\in\mathrm{Sent}).
\]
\[
\lbrack\lbrack\cdot\rbrack\rbrack_I:\mathrm{Sent}\to\mathrm{TV}.
\]
\[
I\models A\Leftrightarrow
\lbrack\lbrack A\rbrack\rbrack_I=t.
\]
\[
I\models\Gamma\Leftrightarrow
\forall C\in\Gamma,\ I\models C
\quad(\Gamma\subseteq\mathrm{Sent}).
\]
일반 FOL implication (D는 I의 domain):
\[
\Gamma\models A\Leftrightarrow
\forall I\ \forall s\in\mathrm{Ass}_D,\
(I,s\models\Gamma\Rightarrow I,s\models A).
\]
\[
\Gamma\not\models A\Leftrightarrow
\exists I\ \exists s\in\mathrm{Ass}_D,\
((I,s\models\Gamma)\ \&\ (I,s\not\models A)).
\]
Sentence 특수형:
\[
\Gamma\models A\Leftrightarrow
\forall I\,(I\models\Gamma\Rightarrow I\models A)
\]
\[
\Gamma\not\models A\Leftrightarrow
\exists I\,((I\models\Gamma)\ \&\ (I\not\models A)).
\]
Formula 집합의 satisfiability는 별도 기호를 정의하지 않는다. PL에서는 \(\exists v\in\mathrm{Val}\;(v\models\Gamma)\), 일반 FOL에서는 \(\exists I\ \exists s\in\mathrm{Ass}_D\;(I,s\models\Gamma)\), sentence 집합에서는 \(\exists I\;(I\models\Gamma)\)를 직접 쓴다.
\(\models A\Leftrightarrow\varnothing\models A\).
Logical equivalence는 \(A\models C\ \&\ C\models A\) 또는 \(\models(A\equiv C)\).

Free-variable agreement에 의해 sentence의 truth는 assignment에 무관하다. D가 비어 있지 않아 assignment가 존재하므로
\[
I\models A\Leftrightarrow
\exists s\in\mathrm{Ass}_D,\ I,s\models A
\quad(A\in\mathrm{Sent}).
\]
Open formula의 logical implication에서는 premise와 conclusion을 반드시 같은 assignment로 비교한다.

**핵심:** PL은 v, FOL은 (I,s), FOL sentence는 I만 사용한다.

## 10. Signed Formula · Branch · Tableau · Deduction

**기본 집합**
\[
\mathrm{Sign}=\{t,f\},\quad
\mathrm{SF}=\mathrm{Sign}\times\mathrm{WFF}
\]
\[
\mathrm{SS}=\mathrm{Sign}\times\mathrm{Sent}.
\]
\(\sigma:A:=(\sigma,A)\), \(\sigma\in\mathrm{Sign}\). PL에서는 SS=SF.
\[
\mathrm{conj}(t:A)=f:A,\quad
\mathrm{conj}(f:A)=t:A.
\]
\(\mathrm{conj}:\mathrm{SF}\to\mathrm{SF}\), \(\mathrm{conj}(\mathrm{conj}(U))=U\).
**Branch and tableau**
B: branch의 signed formula 내용. PL에서 \(B\subseteq\mathrm{SF}\), FOL sentence tableau에서 \(B\subseteq\mathrm{SS}\).
T: tableau. \(\mathrm{Tab}\): tableau 집합. \(\mathrm{Br}(T)\): T의 maximal branch들의 내용 집합.
\[
T\in\mathrm{Tab},\quad B\in\mathrm{Br}(T).
\]
\[
\mathrm{Br}(T)\subseteq\mathcal P(\mathrm{SF})
\]
FOL sentence의 경우 SF 대신 SS를 사용한다. 실제 branch는 tree의 경로이고, 여기서는 그 signed formula 내용으로 나타낸다. 모든 부분집합이 합법적 branch인 것은 아니다.
**Initial branch**
\[
\mathrm{Init}(\Gamma,A)=\{t:C\mid C\in\Gamma\}\cup\{f:A\}
\]
\[
\mathrm{Br}(T_0)=\{\mathrm{Init}(\Gamma,A)\}.
\]
**Rule application**
\(\mathrm{Rule}\): rule 종류 집합. r: 대상 branch/formula, 사용할 constant를 포함한 구체적 합법 rule application.
\[
\mathrm{Ext}_r(B)=\{B_1,\ldots,B_k\},\quad B\subseteq B_i.
\]
\[
B\xrightarrow{r}B'\Leftrightarrow B'\in\mathrm{Ext}_r(B).
\]
\(T\xrightarrow{r}T'\): 한 번의 tableau extension. \(T\xrightarrow{*}T'\): 0회 이상의 유한 extension.
\(\alpha,\beta\): non-branching, branching. \(\gamma,\delta\): any-constant, fresh-constant.
\(\mathrm{Tab}(\Gamma,A)\): Init에서 합법적 전개로 얻는 tableaux (FOL에서는 무한 전개의 극한도 고려).
\[
\mathrm{Tab}_{\mathrm{fin}}(\Gamma,A)=
\{T\in\mathrm{Tab}\mid T_0\xrightarrow{*}T\}.
\]
**Deduction** (유한 전제 집합)
\[
\Gamma\vdash A\Leftrightarrow
\exists T\in\mathrm{Tab}_{\mathrm{fin}}(\Gamma,A),\
T\text{ is closed}.
\]
\[
\Gamma\nvdash A\Leftrightarrow
\forall T\in\mathrm{Tab}_{\mathrm{fin}}(\Gamma,A),\
T\text{ is open}.
\]
\(\vdash A\Leftrightarrow\varnothing\vdash A\).

Br(T)는 branch를 선택하는 데 사용하고 Ext_r(B)는 특정 branch에 한 번의 rule을 적용한 결과를 선택하는 데 사용한다. 동일한 내용의 경로가 여러 개 있을 수 있으므로 전개 위치를 엄밀히 구분할 때는 원래 tree의 경로를 사용한다.

**핵심:** **Tab은 T만 대문자.** Br(T)와 Ext_r(B)의 결과는 여러 branch의 집합이다.

## 11. Branch & Tableau Properties · Satisfaction · Completion

**Signed formula satisfaction**
\[
v\models\sigma:A\Leftrightarrow \bar v(A)=\sigma
\]
\[
I\models\sigma:A\Leftrightarrow
\lbrack\lbrack A\rbrack\rbrack_I=\sigma.
\]
FOL branch는 signed sentence로 구성된다.
**Branch satisfaction**
\[
v\models B\Leftrightarrow\forall U\in B,\ v\models U
\]
\[
I\models B\Leftrightarrow\forall U\in B,\ I\models U.
\]
**Satisfiable branch**
PL: \(\exists v\in\mathrm{Val}\;(v\models B)\).
FOL: \(\exists I\;(I\models B)\).
**Closed branch**
B is closed iff
\[
\exists A\,((t:A\in B)\ \&\ (f:A\in B)).
\]
동치로 \(\exists U\in B,\ \mathrm{conj}(U)\in B\).
**Open branch**
B is open iff
\[
\nexists U\in B,\ \mathrm{conj}(U)\in B.
\]
**Completed branch**
B is comp. iff 모든 해당 saturation 조건이 성립한다.
Propositional rules: 예를 들어
\[
t:(A\land C)\in B\Rightarrow\{t:A,t:C\}\subseteq B
\]
\[
f:(A\land C)\in B\Rightarrow(f:A\in B)\ \mathsf{or}\ (f:C\in B).
\]
FOL quantifier rules:
\[
t:(\forall x)A\in B\Rightarrow
\forall a\in\mathrm{Const},\ t:A_x(a)\in B
\]
\[
f:(\exists x)A\in B\Rightarrow
\forall a\in\mathrm{Const},\ f:A_x(a)\in B
\]
\[
t:(\exists x)A\in B\Rightarrow
\exists c\in\mathrm{Const},\ t:A_x(c)\in B
\]
\[
f:(\forall x)A\in B\Rightarrow
\exists c\in\mathrm{Const},\ f:A_x(c)\in B.
\]
Delta rule을 적용할 때는 fresh constant를 사용한다. 이미 completed인 branch의 saturation 조건은 witness instance의 존재를 요구한다.
**Tableau properties**
T is closed iff every branch is closed.
T is open iff at least one branch is open.
T is comp. iff every branch is closed or completed.
T is satisfiable iff
\[
\exists B\in\mathrm{Br}(T)\ \exists v\;(v\models B)
\quad\text{(PL)}
\]
\[
\exists B\in\mathrm{Br}(T)\ \exists I\;(I\models B)
\quad\text{(FOL)}.
\]
위 성질들은 별도의 predicate 기호로 약속하지 않는다.

만약 B에 t:A와 f:A가 함께 있다면 같은 sentence/formula의 truth value가 t와 f이어야 하므로 semantics의 well-definedness에 모순된다. 따라서
\[
\exists v\;(v\models B)\Rightarrow B\text{ is open}
\]
\[
\exists I\;(I\models B)\Rightarrow B\text{ is open}.
\]
역은 일반적으로 성립하지 않는다. Completion을 더하면 Truth Lemma로 역방향을 얻는다.

**핵심:** Satisfiability는 의미론적 성질, openness/closure/completion은 tableau의 문법적 성질이다.

## 12. Induced Objects · Helper Lemmas

**PL induced assignment** (B open)
\[
v_B:\mathrm{PROP}\to\mathrm{TV},\quad
v_B(P)=\begin{cases}t&t:P\in B\\f&\mathsf{otherwise}.\end{cases}
\]
\(\bar v_B:\mathrm{WFF}\to\mathrm{TV}\).
**FOL induced interpretation**
\[
I_B=\langle D_B,F_B\rangle,\quad
D_B=\mathrm{Const},\quad F_B(a)=a.
\]
\[
F_B(P)=\{(a_1,\ldots,a_n)\mid
t:Pa_1\ldots a_n\in B\}.
\]
**Lemma 1 — Interpretation Agreement**
동일 D에서 formula에 등장하는 constant/predicate 해석 및 free variable assignment가 일치하면
\[
I,s\models A\Leftrightarrow I',s'\models A.
\]
\[
\mathrm{Const}(B)=\bigcup_{\sigma:A\in B}\mathrm{Const}(A).
\]
Fresh c 조건: \(c\notin\mathrm{Const}(B)\).
\[
c\notin\mathrm{Const}(B)\Rightarrow
(I\models B\Leftrightarrow I[c\mid d]\models B)
\quad(d\in D).
\]
**Lemma 2***
\[
I,s\models A_x(a)\Leftrightarrow
I,s[x\mid F(a)]\models A.
\]
**Lemma 3**
상수 집합 C가 D의 모든 원소를 지칭할 때:
\[
\forall d\in D,\ \exists c\in C,\ F(c)=d.
\]
\[
I,s\models(\forall x)A\Leftrightarrow
\forall c\in C,\ I,s\models A_x(c)
\]
\[
I,s\models(\exists x)A\Leftrightarrow
\exists c\in C,\ I,s\models A_x(c).
\]

Lemma 1은 기존 조건 보존, Lemma 2*는 witness assignment와 syntactic instance 연결, Lemma 3은 모든 대상에 이름이 있을 때 constant instance와 양화사의 연결이다. Induced interpretation에서는 F_B가 identity이므로 Lemma 3의 이름 조건이 자동으로 성립한다.

**핵심:** Ind는 Individual symbols에만 쓰고, induced 객체는 아래 첨자 B로 구분한다.

## 13. Soundness & Completeness · 핵심 증명 스펙

**Satisfiable Branch is Open**
\[
\exists v\;(v\models B)\Rightarrow B\text{ is open}
\quad\text{(PL)}
\]
\[
\exists I\;(I\models B)\Rightarrow B\text{ is open}
\quad\text{(FOL)}.
\]
**Soundness Lemma**
Let \(r\) be a legal rule application to \(B\).
PL:
\[
v\models B\Rightarrow
\exists B'\in\mathrm{Ext}_r(B),\ v\models B'.
\]
FOL:
\[
I\models B\Rightarrow
\exists B'\in\mathrm{Ext}_r(B)\
\exists I'\,(I'\models B').
\]
**Tableau preservation (FOL)**
Let \(T\xrightarrow{*}T'\).
\[
\begin{aligned}
&\exists B\in\mathrm{Br}(T)\ \exists I\;(I\models B)\\
&\Rightarrow\exists B'\in\mathrm{Br}(T')\
\exists I'\;(I'\models B').
\end{aligned}
\]
PL에서는 I 대신 v를 사용한다.
**Truth Lemma**
Let \(B\) be a comp. open branch.
PL: \(v_B\models B\).
FOL: \(I_B\models B\).
**Soundness Theorem**
\[
\Gamma\vdash A\Rightarrow\Gamma\models A.
\]
**Completeness Theorem**
\[
\Gamma\models A\Rightarrow\Gamma\vdash A.
\]

**Soundness skeleton (FOL)**
\[
\Gamma\not\models A\Rightarrow
\exists I_0\;(I_0\models\mathrm{Init}(\Gamma,A)).
\]
\[
\Rightarrow
\forall T\in\mathrm{Tab}_{\mathrm{fin}}(\Gamma,A),\
\exists B\in\mathrm{Br}(T)\ \exists I\;(I\models B)
\]
\[
\Rightarrow
\forall T\in\mathrm{Tab}_{\mathrm{fin}}(\Gamma,A),\
T\text{ is open}
\Rightarrow\Gamma\nvdash A.
\]
Soundness Lemma와 전개 횟수 induction을 사용한다. Completion은 필요 없다.
**Completeness skeleton (FOL)**
Assume \(\Gamma\nvdash A\).
Let \(T\in\mathrm{Tab}(\Gamma,A)\) be a comp. tableau. Fair completion에 의해 이러한 T가 존재하며, closed proof가 없으므로 T는 open이다. FOL의 무한 tableau에서는 모든 branch가 closed라면 유한하게 닫힌 prefix가 존재한다는 finitely branching tree 성질도 사용한다.
Let \(B\in\mathrm{Br}(T)\) be an open branch. T가 completed이므로 B도 completed이다.
By Truth Lemma,
\[
I_B\models B\Rightarrow I_B\models\mathrm{Init}(\Gamma,A)
\]
\[
\Rightarrow (I_B\models\Gamma)\ \&\ (I_B\not\models A)
\Rightarrow\Gamma\not\models A.
\]
PL에서는 유한한 completion과 \(v_B\)를 사용한다. 두 증명 모두 대우를 이용한다.

**핵심:** Soundness는 만족 가능성을 보존하고, Completeness는 completed open branch에서 모델을 구성한다. FOL 증명은 수업의 sentence tableau 범위다.

## 14. 최종 Cheat Sheet · 충돌 방지 규약

**Meta-language**
\[
\mathsf{not},\ \&,\ \mathsf{or},\
\Rightarrow,\ \Leftrightarrow,\ \forall,\ \exists,\ :=
\]
**Language**
\[
L_0,L_1,\mathrm{Sym},E,\mathrm{PROP},S,\bar S
\]
\[
\mathrm{Atom},\mathrm{WFF},\mathrm{Sent},\
\mathrm{Var},\mathrm{Const},\mathrm{Ind},\mathrm{Pred}_n
\]
\[
\mathrm{Conn}_1,\mathrm{Conn}_2,\mathrm{Quant},\
\deg(A),\mathrm{Sub}(A),\mathrm{At}(A)
\]
\[
\mathrm{FV}(A),\mathrm{BV}(A),\mathrm{Const}(A),\mathrm{Pred}(A)
\]
**Operations**
\[
\bar{\neg}_X,\bar{\circ}_X,\
\bar{\neg}_{\mathrm{WFF}},\bar{\circ}_{\mathrm{WFF}}
\]
\[
\bar{\neg}_{\mathrm{TV}},\bar{\circ}_{\mathrm{TV}},\
h,\bar h
\]
**Semantics**
\[
\mathrm{TV},v,\bar v,\mathrm{Val},I,D,F,s,\bar s
\]
\[
\mathrm{Int}_D,\mathrm{Ass}_D,\quad
v\models A,\ I,s\models A,\ I\models A
\]
**Substitution & update**
\[
u[x\mid a],A_x(a),A^\theta,\
s[x\mid d],s[x\mid D],I[c\mid d]
\]
**Deductive system**
\[
\mathrm{Sign},\mathrm{SF},\mathrm{SS},B,T,\mathrm{Tab},\mathrm{Br}(T)
\]
\[
\mathrm{Init}(\Gamma,A),\mathrm{Tab}(\Gamma,A),\
\mathrm{Tab}_{\mathrm{fin}}(\Gamma,A)
\]
\[
\mathrm{conj},\mathrm{Ext}_r(B),\
B\xrightarrow{r}B',T\xrightarrow{r}T',T\xrightarrow{*}T'
\]
**Natural language & induced objects**
comp. = completed. open, closed, satisfiable은 자연어로 표현한다. 별도의 성질 기호를 도입하지 않는다.
\[
v_B,\bar v_B,I_B
\]
\[
\Gamma\models A,\Gamma\not\models A,\
\Gamma\vdash A,\Gamma\nvdash A
\]

**사용 규약**
S는 PROP의 부분집합, B는 branch, A,C,X,Y는 일반 formula, T는 tableau, u는 individual symbol, t,f는 truth values/signs, v는 PL assignment, s는 FOL assignment, h는 일반 recursion function, I는 interpretation, Ind는 individual symbol 집합 전용이다.
PL과 FOL을 동시에 다룰 때는 \(\mathrm{WFF}_0,\mathrm{WFF}_1,\mathrm{Tab}_0,\mathrm{Tab}_1\)처럼 language index를 붙인다.
기존 \(\mathrm{Asn}(I)=\mathrm{Ass}_D\), \(s\models_I A\)와 \(I,s\models A\)는 호환 표기이며, 앞으로 후자를 기본으로 한다.
connective bar, 자연어 약어, meta operators는 개인 필기 규약이다. 강의 공식 기호와 구별하고 시험에서 최초 사용 시 정의한다.

**핵심:** 최신 버전 기준: PROP, Tab, connective bar, meta-level &, or, not. 성질은 자연어, satisfiability는 존재 명제. 기존 x-variant 표기는 유지한다.
