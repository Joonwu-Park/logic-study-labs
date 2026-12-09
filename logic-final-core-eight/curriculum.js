window.STUDY_LAB = {
  id: "logic-final-core-eight",
  pageTitle: "Logic Final — Core 8 Study Lab",
  subjectLabel: "HSS105 · FINAL",
  sidebarTitle: "논리학 기말 핵심 8문제",
  sidebarDescription: "핵심 문제로 실력을 점검하고 부족한 배경지식만 보충",
  heroTitle: "Logic Final · Core 8",
  heroSubtitle: "기말 대비 첫 번째 Study Lab",
  description: "처음부터 모든 이론을 공부하지 말고, 아래 핵심 문제를 먼저 풀어보세요. 막힌 문항의 번호와 정확히 막힌 지점을 기록하고, 그 부분만 별도의 배경지식 Study Lab에서 연습한 뒤 돌아오세요. 2025 Final Review와 Week 9–14 강의 자료, 2026 HW7을 기준으로 구성했습니다. 이미 연습한 영어 번역은 이번 Lab에서 제외했습니다.",
  roadmap: ["01–02 치환·의미론", "03 논리적 함의", "04 Tableau", "05–06 두 Lemma", "07 Truth Lemma", "08 핵심 정리"],
  insight: "모든 문제를 완벽하게 풀어야 다음으로 넘어가는 것은 아닙니다. 5분 이상 막히면 메모하고 다음 문제로 이동해도 됩니다. 마지막 두 문제는 앞 문제들의 결과를 사용합니다.",
  lessons: [
    {
      id: "core-01-substitution",
      title: "Free occurrence와 Substitution",
      stage: "기초 · W9–11",
      goal: "치환을 실제로 계산하고, 어떤 경우에 양화사의 스코프가 치환을 막는지 설명하기.",
      exercise: String.raw`다음 식에서 x와 y의 free occurrence를 찾아라.
\[
A=(\forall x)(Pxy\to(\exists y)Qxy)\land Rxy
\]
(1) \(A_x(a)\), \(A_y(b)\)를 각각 계산하라. a와 b는 상수이다.
(2) 모든 문장 C와 이항 연결사 ∗에 대하여 다음 식을 증명하라.
\[
[A*C]_x(a)=A_x(a)*C
\]
(3) \(A_x(a)\)에서 새로운 자유 변수가 생길 수 있는가?`,
      solution: String.raw`(1) 첫 번째 부분에서 Pxy의 y만 자유이고, Qxy의 두 변수는 모두 속박된다. 마지막 Rxy의 x와 y는 자유이다.
\[
A_x(a)=(\forall x)(Pxy\to(\exists y)Qxy)\land Ray
\]
\[
A_y(b)=(\forall x)(Pxb\to(\exists y)Qxy)\land Rxb
\]
(2) 치환은 이항 연결사의 각 부분식에 독립적으로 적용된다. C는 문장이므로 자유로운 x가 없다. 따라서 \(C_x(a)=C\).
(3) 아니다. 상수 a를 삽입할 뿐이므로 새로운 자유 변수는 생기지 않는다.`,
      theory: String.raw`**Def.** 양화사의 scope는 그 직후의 가장 작은 완전한 논리식이다. 변수 x의 occurrence가 x에 대한 양화사의 scope 안에 있으면 bound, 아니면 free이다.
**Def.** \(A_x(a)\)는 A의 모든 자유로운 x를 상수 a로 치환한 식이다. 문장(sentence)은 자유 변수가 없는 논리식이다.
**Thm.** 상수 치환은 연결사를 보존한다.
\[
[A*C]_x(a)=A_x(a)*C_x(a)
\]`,
      proof: String.raw`A*C에서 자유로운 x의 occurrence는 A 또는 C에서 자유로운 x의 occurrence와 정확히 일치한다. 따라서 양쪽 부분식에 각각 치환하는 것과 전체 식에 치환하는 것은 같다. C가 문장이면 \(C_x(a)=C\)이므로 원하는 등식이 따른다.`,
      key: String.raw`막혔다면: Scope, free/bound occurrence → 치환의 재귀적 정의. 상수 치환과 변수 치환의 capture 문제를 혼동하지 말 것. 이 문제는 상수 치환만 다룬다.`
    },
    {
      id: "core-02-satisfaction",
      title: "Satisfaction과 Truth",
      stage: "의미론 · W10–11",
      goal: "해석 I와 할당 s를 구분하고, 재귀적 정의로 직접 참·거짓을 판정하기.",
      exercise: String.raw`해석 \(I=\langle D,F\rangle\)와 할당 s가 다음과 같다.
\[
D=\{0,1\},\quad F(a)=0
\]
\[
F(P)=\{0\},\quad F(R)=\{(0,1),(1,0)\}
\]
\[
s(x)=0,\quad s(y)=1
\]
다음 세 식의 satisfaction 여부를 정의에서 출발해 판정하라.
\[
A=Rxy\land Px
\]
\[
B=(\forall x)(Px\to Rxy)
\]
\[
C=(\forall x)(\exists y)Rxy
\]
추가: s(y)를 0으로 바꾸면 B의 결과는? A, B, C 중 어떤 식에 대해 I에서의 truth를 문장에 대한 정의로 이야기할 수 있는가?
마지막으로 satisfaction의 양화사 두 가지 재귀 정의를 써라.`,
      solution: String.raw`(1) A는 참이다. \((s(x),s(y))=(0,1)\in F(R)\)이고 \(s(x)=0\in F(P)\)이다.
(2) B는 참이다. x=0이면 P0과 R01이 참이고, x=1이면 P1이 거짓이므로 조건문이 참이다. 모든 x-variant가 만족한다.
(3) C는 참이다. x=0에 대해서 y=1, x=1에 대해서 y=0을 택하면 Rxy가 성립한다.
s(y)=0이면 B의 x=0인 경우 P0은 참이나 R00은 거짓이다. 그러므로 B는 만족되지 않는다.
A와 B에는 자유 변수가 있으며, C만 문장이므로 C의 truth는 할당과 무관하게 정의된다.`,
      theory: String.raw`**Def.** \(s[x\mid d]\)는 x에 d를 할당하고 나머지 변수에는 s와 같은 값을 주는 x-variant이다. 상수 a는 항상 F(a)로 해석한다.
\[
I,s\models P(t_1,\dots,t_n)
\Leftrightarrow (\bar{s}(t_1),\dots,\bar{s}(t_n))\in F(P)
\]
여기서 \(\bar{s}\)는 s를 상수까지 확장한 할당이다.
\[
I,s\models\forall x A\Leftrightarrow
\forall d\in D,\ I,s[x\mid d]\models A
\]
\[
I,s\models\exists x A\Leftrightarrow
\exists d\in D,\ I,s[x\mid d]\models A
\]
**Def.** 문장 A의 truth: 모든 할당이 A를 만족할 때 \(I\models A\). 자유 변수가 없다면 어느 한 할당의 만족으로도 충분하다.`,
      proof: String.raw`**핵심 보조정리(Assignment invariance).** 같은 해석에서 두 할당이 A의 모든 자유 변수에 대해 일치하면 A의 만족 여부는 같다.
구조 귀납법을 사용한다. 원자식은 각 항의 값이 같고, 연결사의 경우는 부분식에 귀납가정을 적용한다. 양화사 \(\forall x B\)에서 두 할당을 각각 x에 동일한 d로 바꾸면 B의 모든 자유 변수에서 일치한다. 모든 d에서 귀납가정이 성립하므로 전체 만족 여부가 같다. 존재양화사도 같은 방식이다.
문장에는 자유 변수가 없으므로 모든 할당 쌍에 대해 이 정리가 적용된다.`,
      key: String.raw`막혔다면: Interpretation, assignment extension, variant, satisfaction의 재귀 정의. 특히 양화사가 바꾸는 것은 I가 아니라 s이다.`
    },
    {
      id: "core-03-implication",
      title: "Logical Implication: 증명과 반례",
      stage: "의미론 · W10–12",
      goal: "유효한 함의를 임의의 해석에서 증명하고, 잘못된 함의를 구체적인 반례로 반박하기.",
      exercise: String.raw`다음 두 함의의 성립 여부를 판단하고 증명 또는 반증하라. Tableau는 사용하지 않는다.
\[
\{(\forall x)(Px\to Qx),(\exists x)Px\}
\models (\exists x)Qx
\]
\[
(\forall x)(\exists y)Rxy\models (\exists y)(\forall x)Rxy
\]
두 번째 함의가 성립하지 않는다면 가능한 작은 유한 도메인에서 전체 해석을 구성하라.
추가: 열린 식의 함의와 문장의 함의 정의는 어떻게 다른가?`,
      solution: String.raw`(1) 성립한다. 임의의 해석 I에서 두 전제가 참이라고 하자. 존재 전제에 의해 어떤 d에서 P가 성립한다. 전칭 전제는 같은 d에서도 \(P\to Q\)가 참임을 보장하므로 d에서 Q가 성립한다. 즉 \(\exists x Qx\)는 참이다.
(2) 성립하지 않는다. 다음 해석을 택하자.
\[
D=\{0,1\},\quad F(R)=\{(0,0),(1,1)\}
\]
다른 상수는 모두 0에 대응시키고, 나머지 술어는 공집합으로 해석해도 된다. 전제는 각 x에 대해 y=x가 있으므로 참이다.
결론은 y=0일 때 x=1에서 실패하며, y=1일 때 x=0에서 실패한다. 따라서 거짓이다.`,
      theory: String.raw`**Def.** 임의의 논리식 집합 Γ에 대해
\[
\Gamma\models A\Leftrightarrow
\forall I,s\,(I,s\models\Gamma\Rightarrow I,s\models A)
\]
여기서 \(I,s\models\Gamma\)는 모든 \(B\in\Gamma\)가 만족됨을 뜻한다.
문장에만 한정하면 truth를 사용한다.
\[
\Gamma\models A\Leftrightarrow
\forall I\,(I\models\Gamma\Rightarrow I\models A)
\]`,
      proof: String.raw`함의가 실패한다는 것은 정의를 부정한 결과이다.
\[
\Gamma\not\models A\Leftrightarrow
\exists I,s\,(I,s\models\Gamma\land I,s\not\models A)
\]
모든 해석을 확인해서 참을 보이는 대신, 반증할 때는 단 하나의 반례면 충분하다. 열린 식에는 반드시 할당도 함께 제시해야 한다. 문장은 만족 여부가 할당에 독립적이다.`,
      key: String.raw`막혔다면: 두 양화사의 순서, 임의의 해석에 대한 증명, 반례를 만들기 위한 도메인·술어 해석 선택.`
    },
    {
      id: "core-04-tableau",
      title: "Tableau: 양화사 재적용과 분기",
      stage: "증명 시스템 · W12–13",
      goal: "fresh constant 조건과 전칭 규칙 재적용을 써서 실제 closed tableau 만들기.",
      exercise: String.raw`다음 추론에 대해 signed tableau를 작성하여 유효성을 판정하라.
\[
\{(\forall x)(Px\to Qx),\ (\forall x)(Qx\to Rx),\ (\exists x)Px\}\vdash (\exists x)Rx
\]
초기 리스트를 쓰고, 각 확장에 어떤 규칙을 적용했는지 표시하라. 모든 분기의 닫힘을 확인하라.
추가: \(t:\forall x\exists y\,Rxy\)에서 하나의 전칭 인스턴스와 하나의 존재 인스턴스만 만든 후 멈추면 completed tableau인가? 이유는?`,
      solution: String.raw`**초기 리스트**
\[
\begin{array}{ll}
1.&t:(\forall x)(Px\to Qx)\\
2.&t:(\forall x)(Qx\to Rx)\\
3.&t:(\exists x)Px\\
4.&f:(\exists x)Rx
\end{array}
\]
3에 t-∃를 적용하고 fresh c를 택한다. 이로써 5. t:Pc를 얻는다.
1, 2, 4에는 c로 각각 t-∀, t-∀, f-∃를 적용한다.
\[
\begin{array}{ll}
6.&t:(Pc\to Qc)\\
7.&t:(Qc\to Rc)\\
8.&f:Rc
\end{array}
\]
6을 분기한다. 왼쪽 f:Pc는 5와 충돌해 닫힌다. 오른쪽 t:Qc에서 7을 다시 분기한다.
\[
\begin{array}{c}
t:(Pc\to Qc),\ t:(Qc\to Rc)\\
\swarrow\qquad\searrow\\
f:Pc\,\times\qquad t:Qc\\
\qquad\qquad\swarrow\quad\searrow\\
\qquad\quad f:Qc\,\times\quad t:Rc\,\times
\end{array}
\]
나머지 분기는 t:Qc 또는 8과 충돌한다. 모든 분기가 닫히므로 추론은 deducible이다.
추가: 아니다. 존재 규칙이 도입한 새 상수와 다른 모든 상수에 대해서도 전칭 규칙을 적용해야 한다.`,
      theory: String.raw`**Tableau rules.** a는 임의의 상수, c는 현재 분기에 등장하지 않는 fresh constant.
\[
\begin{array}{c|c}
t:(\forall x)A & f:(\forall x)A \\
t:A_x(a) & f:A_x(c)\\[4pt]
t:(\exists x)A & f:(\exists x)A\\
t:A_x(c)& f:A_x(a)
\end{array}
\]
t-조건문은 \(f:A\) 또는 \(t:B\)로 분기한다. f-조건문은 \(t:A,f:B\)를 같은 분기에 추가한다.
**Def.** 분기는 어떤 식에 대해 t:A와 f:A가 모두 있으면 closed이다. 모든 분기가 닫힌 tableau는 closed tableau이다.
Completed open branch에서는 필요한 모든 규칙이 충족되어야 한다. 특히 t-∀와 f-∃는 모든 상수에 대한 인스턴스가 필요하다.`,
      proof: String.raw`초기 리스트는 전제들이 참이고 결론이 거짓이라는 가정이다. 각 tableau 규칙은 적어도 한 분기가 그 가정을 만족할 가능성을 보존한다(문제 5에서 증명). 닫힌 분기는 같은 식이 동시에 참이고 거짓이어야 하므로 만족될 수 없다.
모든 분기가 닫혔으므로 해당 추론의 반례는 존재할 수 없다.`,
      key: String.raw`막혔다면: signed formula, 분기/비분기 규칙, fresh constant, closed vs completed. t-∀와 f-∃는 한 번만 펼치는 규칙이 아니다.`
    },
    {
      id: "core-05-soundness-lemma",
      title: "Soundness Lemma: Fresh constant",
      stage: "증명 · HW7 Q1–3",
      goal: "한 번의 tableau 규칙이 satisfiability를 보존함을 엄밀하게 증명하기.",
      exercise: String.raw`분기 B의 모든 signed sentence가 해석 I에서 참이라고 가정하자.
(1) t-∧, f-∧ 규칙을 한 번 적용했을 때 적어도 한 확장 분기가 같은 I에서 참임을 보여라.
(2) f-∀ 규칙에 의해 \(f:(\forall x)A\)에서 \(f:A_x(c)\)를 추가한다고 하자. c가 fresh일 때, 새 해석 I'를 어떻게 정의해야 하는가?
(3) 다음을 각각 증명하라. (i) B의 기존 식은 모두 I'에서 참이다. (ii) 새로 추가된 signed sentence는 I'에서 참이다.
(4) 왜 임의의 기존 상수를 c로 쓰면 안 되는가? 반례 하나를 들어라.`,
      solution: String.raw`(1) t-∧이면 두 conjunct가 모두 참이고, f-∧이면 적어도 한 conjunct가 거짓이다. 각각 같은 I에서 확장이 만족된다.
(2) \(I=\langle D,F\rangle\)에서 \(\forall x A\)가 거짓이므로 어떤 \(d\in D\)에서 \(I,s[x\mid d]\not\models A\)이다.
\[
I'=\langle D,F'\rangle,\quad F'(c)=d
\]
다른 상수와 모든 술어 해석은 F와 동일하게 둔다.
(3) c는 B 어디에도 등장하지 않으므로 기존 식은 해석 변화에 영향을 받지 않는다(Lemma 1). A에도 c가 없으므로 I'에서도 \(s[x\mid d]\)가 A를 만족하지 않는다. Lemma 2*를 적용하면 I'에서 \(A_x(c)\)가 거짓이다.
(4) B가 \(t:Pa, f:\forall x Px\)를 포함하자. \(D=\{0,1\},F(a)=0,F(P)=\{0\}\)이면 B는 만족된다. 그런데 기존 a를 f-∀에 재사용하면 f:Pa가 추가되어 모순이다.`,
      theory: String.raw`**Lemma 1 (Coincidence).** 두 해석은 같은 도메인을 갖고 A에 나타나는 상수·술어의 해석에서 일치하며 두 할당이 A의 자유 변수에서 일치한다면 A의 만족 여부도 일치한다.
**Lemma 2* (Constant substitution).**
\[
I,s\models A_x(a)\Leftrightarrow I,s[x\mid F(a)]\models A
\]
**Soundness Lemma.** 만족 가능한 분기에 tableau 규칙을 한 번 적용하면 적어도 하나의 확장 분기도 만족 가능하다. 확장 분기를 만족하는 해석은 원래 해석과 같을 필요가 없다.`,
      proof: String.raw`(1) t-∧와 f-∧는 Solution의 연결사 의미론으로 성립한다. 다른 명제 연결사도 같은 방식으로 처리한다.
(2) t-∀: 모든 d에서 A가 만족되므로 특히 \(d=F(a)\)에서도 만족된다. Lemma 2*로 \(A_x(a)\)가 참이다. I를 바꿀 필요 없다. f-∃ 역시 모든 d에서 A가 만족되지 않으므로 I를 유지한다.
(3) f-∀: Solution의 fresh constant 재해석과 Lemma 1·2*로 기존 식과 새 식 모두 보존된다. t-∃도 대칭적으로, A가 참이 되는 witness d를 fresh c의 해석으로 지정한다.
모든 규칙에서 적어도 한 만족 가능한 확장을 찾았으므로 보조정리가 성립한다.`,
      key: String.raw`막혔다면: Lemma 1의 구조 귀납법, Lemma 2*의 치환 정리, fresh 상수의 의미. 이 세 가지 중 막힌 것만 하위 Lab으로 만든다.`
    },
    {
      id: "core-06-induced-model",
      title: "Induced Interpretation과 Lemma 3",
      stage: "증명 · W14 / HW7 Q4",
      goal: "open branch의 원자식에서 모델을 구성하고, 상수 인스턴스로 양화사를 판정하기.",
      exercise: String.raw`어떤 completed open branch B의 원자 signed sentence가 다음과 같고, 그 외의 양의 원자식은 없다고 하자.
\[
t:Pa,\quad f:Pb,\quad t:Rab,\quad f:Rba
\]
(1) 강의 노트의 induced interpretation I를 구성하고, 위 네 signed sentence의 truth를 확인하라. 도메인은 언어의 전체 상수 집합이다.
(2) I에서 \(\exists x Px\)와 \(\forall x Px\)의 truth를 판정하라.
(3) 일반적인 해석에서 모든 도메인 원소가 적어도 하나의 상수로 이름 붙여져 있다면, 다음 등식에 해당하는 동치 두 개를 증명하라.
\[
I,s\models\forall x A\Leftrightarrow
\forall c\in C,\ I,s\models A_x(c)
\]
\[
I,s\models\exists x A\Leftrightarrow
\exists c\in C,\ I,s\models A_x(c)
\]
(4) 이름 없는 도메인 원소가 있을 때 첫 동치가 실패하는 예를 구성하라.`,
      solution: String.raw`(1) \(D=C\)이고 임의의 상수 c는 자기 자신을 가리킨다.
\[
F(c)=c,\quad F(P)=\{a\},\quad F(R)=\{(a,b)\}
\]
따라서 Pa와 Rab는 참, Pb와 Rba는 거짓이다.
(2) a가 P의 witness이므로 존재 문장은 참이다. b가 P의 반례이므로 전칭 문장은 거짓이다.
(3) Lemma 2*로 각각의 인스턴스와 d=F(c)를 대입한 할당의 만족 여부를 연결한다. 모든 d에 대응하는 c가 존재하므로 모든/어떤 d에 대한 양화와 모든/어떤 c에 대한 양화가 동치이다.
(4) \(D=\{0,1\}\), 모든 상수의 해석은 0, \(F(P)=\{0\}\)이라 하자. 모든 Pc는 참이지만 \(\forall x Px\)는 거짓이다.`,
      theory: String.raw`**Def.** B가 open branch일 때 induced interpretation은 다음과 같다.
\[
D=C,\quad F(c)=c
\]
\[
F(P)=\{(a_1,\ldots,a_n):t:Pa_1\ldots a_n\in B\}
\]
나타나지 않은 술어는 임의로(예: 공집합) 해석한다.
**Lemma 3.** \(F(C)=D\)이면 전칭은 모든 상수 인스턴스의 satisfaction과, 존재는 어떤 상수 인스턴스의 satisfaction과 동치이다.`,
      proof: String.raw`전칭의 정방향: 모든 d에 대해 \(I,s[x\mid d]\models A\)이므로 각 c의 F(c)에 대해서도 성립한다. Lemma 2*로 모든 \(A_x(c)\)가 만족된다.
역방향: 임의의 \(d\in D\)를 택한다. 가정에 의해 \(F(c)=d\)인 c가 있다. \(I,s\models A_x(c)\)이고 Lemma 2*에 의해 \(I,s[x\mid d]\models A\)이다. d는 임의이므로 전칭이 만족된다.
존재의 정방향은 witness d의 이름 c를 택하면 되고, 역방향은 만족된 c의 값 F(c)를 witness로 택하면 된다.`,
      key: String.raw`막혔다면: 원자 술어의 해석을 집합으로 정의하는 방법, Lemma 2*와 Lemma 3의 관계. Induced model에서 모든 원소에 상수 이름이 있는 이유에 주목한다.`
    },
    {
      id: "core-07-truth-lemma",
      title: "Truth Lemma: Degree Induction",
      stage: "증명 · HW7 Q4–5",
      goal: "원자식과 양화사에 대해 Truth Lemma의 두 방향을 degree induction으로 보이기.",
      exercise: String.raw`T를 completed tableau, B를 T의 open branch, I를 B에서 유도된 해석이라 하자. 문장 A에 대하여 다음을 증명한다.
\[
t:A\in B\Rightarrow I\models A
\]
\[
f:A\in B\Rightarrow I\not\models A
\]
(1) 원자식인 base case에서 두 경우를 모두 증명하라.
(2) \(t:(\forall x)A\in B\)인 경우를 증명하라.
(3) \(f:(\forall x)A\in B\)인 경우를 증명하라.
(4) t-∃, f-∃도 같은 방식으로 증명할 때 어떤 branch 조건을 사용하는가?
(5) 단순히 immediate subformula에 대한 귀납가정을 사용하는 것보다 degree induction이 필요한 이유는?`,
      solution: String.raw`(1) Induced interpretation의 정의에 의해 t:Pa₁…aₙ이 있으면 튜플이 F(P)에 속한다. f가 있으면 open 조건으로 해당 t가 없으며, 튜플은 F(P)에 속하지 않는다.
(2) B가 completed이므로 모든 상수 a에 대해 \(t:A_x(a)\in B\). 인스턴스의 degree는 전칭식보다 작으므로 귀납가정으로 모든 인스턴스가 참이다. Lemma 3에 의해 \(\forall x A\)가 참이다.
(3) completed 조건으로 어떤 상수 c에 대해 \(f:A_x(c)\in B\). 귀납가정으로 이 인스턴스는 거짓이다. Lemma 3의 전칭 동치에 의해 전칭식은 거짓이다.
(4) t-∃는 어떤 참인 인스턴스, f-∃는 모든 거짓인 인스턴스가 B에 등장한다. 귀납가정과 Lemma 3로 결론이 따른다.
(5) \(A_x(a)\)는 전체 전칭식의 직접 부분식 A와 다를 수 있다. 하지만 degree는 A와 같으므로 더 작은 degree의 모든 식에 대한 귀납가정을 사용할 수 있다.`,
      theory: String.raw`**Def.** 논리식의 degree는 다음과 같이 재귀적으로 정한다.
\[
d(P\vec t)=0,\quad d(\neg A)=d(A)+1
\]
\[
d(A*B)=\max(d(A),d(B))+1
\]
\[
d(Qx A)=d(A)+1\quad (Q\in\{\forall,\exists\})
\]
상수 치환은 연결사와 양화사의 구조를 바꾸지 않으므로 \(d(A_x(a))=d(A)\)이다.
**Truth Lemma.** completed open branch에서 유도한 해석은 그 분기에 나타난 모든 signed sentence를 참으로 만든다.`,
      proof: String.raw`**전략:** degree n 미만의 모든 식에 대해 두 명제가 성립한다는 강한 귀납가정을 사용한다.
Base case와 네 양화사 경우는 Solution에서 증명했다.
연결사의 예로 t-∧는 두 참인 부분식이 B에 존재하므로 귀납가정으로 둘 다 참이다. f-∧는 적어도 한 거짓인 부분식이 B에 존재하므로 귀납가정으로 하나가 거짓이고 conjunction 전체가 거짓이다.
t-¬는 부호가 반대인 부분식이 B에 있으므로 귀납가정으로 원래 식의 참이 확인된다. f-¬도 대칭적이다. 다른 이항 연결사도 해당 분기 규칙이 요구하는 부분식의 truth를 재귀적 의미론에 대입하면 성립한다.
양화사 인스턴스는 항상 원래 양화사 식보다 degree가 작으므로 귀납가정을 적용할 수 있다. 모든 생성 규칙을 다루었으므로 정리가 성립한다.`,
      key: String.raw`막혔다면: degree와 강한 귀납법 → completed branch의 정확한 의미 → Lemma 3. Open은 일관성, completed는 필요한 확장 규칙의 충족을 담당한다.`
    },
    {
      id: "core-08-main-theorems",
      title: "Soundness & Completeness",
      stage: "종합 · W14 / HW7 Q6",
      goal: "두 정리의 방향과 대우를 구별하고, 개별 Lemma가 전체 정리에서 어떻게 쓰이는지 설명하기.",
      exercise: String.raw`Γ는 유한한 문장 집합, A는 문장이다.
(1) Soundness와 Completeness를 \(\vdash\), \(\models\)를 사용하여 각각 써라.
(2) Soundness Lemma를 사용하여 Soundness Theorem을 대우 증명하라.
(3) Truth Lemma를 사용하여 Completeness Theorem을 대우 증명하라.
(4) 완성된 tableau의 open branch에서 얻은 모델이 원래 추론의 counterexample인 이유를 설명하라.
(5) FOL의 Completeness Theorem이 성립하면 모든 추론에 대해 유한 시간 내에 유효/무효 판정이 끝난다는 주장이 맞는가?`,
      solution: String.raw`(1) Soundness: \(\Gamma\vdash A\Rightarrow\Gamma\models A\). Completeness: \(\Gamma\models A\Rightarrow\Gamma\vdash A\).
(2) \(\Gamma\not\models A\)이면 반례 해석이 초기 리스트를 만족한다. Soundness Lemma로 유한한 tableau를 확장할 때마다 적어도 하나의 만족 가능한 분기를 유지한다. 따라서 모든 분기가 닫힌 tableau는 만들 수 없고 \(\Gamma\not\vdash A\)이다.
(3) \(\Gamma\not\vdash A\)라 하자. 모든 필요한 규칙을 공정하게 적용하여 completed tableau를 생각한다. 유한하게 닫히지 않으므로 적어도 하나의 open branch B가 존재한다. 그 branch에서 모델을 유도하고 Truth Lemma를 적용한다. 모든 전제가 참이고 A가 거짓인 해석을 얻으므로 \(\Gamma\not\models A\).
(4) 초기 리스트의 signed sentences는 모든 분기에 남는다. Truth Lemma는 이 리스트의 truth도 보장한다.
(5) 아니다. 유효한 추론에는 유한한 closed tableau가 존재하지만, 무효한 추론의 공정한 tableau 전개가 무한할 수 있다. Completeness는 satisfiability를 결정하는 알고리즘의 종료까지 보장하지 않는다.`,
      theory: String.raw`**Thm. — Soundness**
\[
\Gamma\vdash A\Rightarrow\Gamma\models A
\]
**Thm. — Completeness**
\[
\Gamma\models A\Rightarrow\Gamma\vdash A
\]
**정확한 연결.** Tableau calculus의 추론 가능성과 의미론적 귀결이 일치한다. FOL에서 completed tableau는 무한할 수도 있으며, 이것은 괴델의 산술 이론에 관한 불완전성 결과와 다른 명제이다.`,
      proof: String.raw`**Soundness의 증명 구조**
\[
\Gamma\not\models A\Rightarrow
\text{initial list satisfiable}
\]
Soundness Lemma에 의해 유한한 전개 과정에서 만족 가능한 분기가 적어도 하나 남는다. 닫힌 분기는 만족 불가능하기 때문에 closed tableau가 없다.
\[
\therefore\ \Gamma\not\vdash A.
\]
**Completeness의 증명 구조**
\[
\Gamma\not\vdash A\Rightarrow
\text{no finite closed tableau}
\]
공정한 규칙 적용으로 completed tableau를 잡는다. 유한 분기 트리에 무한한 전개가 있으면 König's lemma로 무한 경로를 얻는다. 공정성 때문에 그 경로는 completed open branch이다. 전개가 유한하면 닫히지 않은 분기를 직접 택한다.
B의 induced interpretation I에 Truth Lemma를 적용한다.
\[
I\models\Gamma,\quad I\not\models A
\]
따라서 \(\Gamma\not\models A\). 두 대우 증명을 마쳤다.`,
      key: String.raw`막혔다면: 대우 증명 → Soundness Lemma → induced interpretation → Truth Lemma → fair tableau completion. 두 정리를 단순히 외우는 것이 아니라 각 보조정리의 역할을 자기 말로 설명하는 것이 목표이다.`
    }
  ]
};
