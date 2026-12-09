// Course content, rebuilt from worked FOL exercises and the supplied final-review outline.
// Keep the course ID and lesson IDs stable in future revisions.
const R = String.raw;
const lesson = (id, title, stage, goal, exercise, solution, theory, proof, key) => ({id,title,stage,goal,exercise,solution,theory,proof,key});
const review = '01 · 복습 — 풀이한 유형';
const sem = '02 · Semantics — 남은 정의와 보조정리';
const tab = '03 · Deductive System';
const thm = '04 · Soundness & Completeness';
window.STUDY_LAB = {
  id: 'logic-final-practice-lab',
  pageTitle: 'Logic Final Practice Study Lab',
  subjectLabel: 'LOGIC · FINAL PRACTICE',
  sidebarTitle: 'Completeness까지의 학습 로드맵',
  sidebarDescription: '01–11 기존 풀이 · 12–26 강의 의존성 순서',
  heroTitle: 'Logic Final Practice Study Lab',
  heroSubtitle: 'Language → Semantics → Deductive System → Completeness',
  description: '01–11은 기존에 푼 문제를 그대로 유지합니다. 12–26은 구체적인 상황을 먼저 풀고, 풀이에서 발견한 아이디어를 일반적인 정의·정리 및 증명으로 확장합니다. Language 및 기초 Semantics/Tableau는 이미 연습했으므로 다시 풀지 않습니다. 12–17은 의미론의 정확한 정의와 Lemma 1–3 및 함의, 18–19는 연역 시스템의 deduction과 completed Tableau, 20–22는 Soundness, 23–26은 induced interpretation, Truth Lemma, Completeness 증명입니다. 모의고사 대신 강의 노트의 의존성을 따라 정리의 증명 능력을 완성합니다.',
  roadmap: ['01–11 기존 풀이','12–17 Semantics','18–19 Deductive System','20–22 Soundness','23–26 Completeness'],
  insight: '12번부터 시작. Exercise를 먼저 해결하고 Solution에서 패턴을 찾은 뒤 Def. / Thm.과 Pf.를 차례로 펼쳐 보세요. 2025 Final Study Guide의 직접 시험 유형(정의·논리적 함의·Tableau)은 12·17·18번으로 확보하고, 13–16의 보조정리가 21 및 25번의 증명을 연결합니다. 특히 Week 13의 Lemma 1/2/3과 Week 14의 Truth Lemma를 빠뜨리지 않습니다. 기존 완료 기록과 메모는 동일한 ID와 브라우저에 보존됩니다.',
  lessons: [
    lesson('review-love-translation','양화사 번역: loves',''+review,'PDF p.1 Ex.1과 p.3 번역 복습 · 양화사 순서와 관계의 방향',R`모든 사람을 논의 영역으로 두고 \(Lxy\)는 x가 y를 사랑한다는 뜻이다.
1. Everyone loves someone.
2. Someone is loved by everyone.
3. Everyone loves someone who loves them back.
4. \(Px\): x는 학생, \(a\): Jack일 때, Every student is loved by Jack. No student loves Jack.
5. 다음 두 식의 의미 차이를 설명하라. PDF p.3 Ex.1 마지막에 나온 두 후보를 비교한다.
\[(\exists x)(Px\land(\forall y)(Py\supset Lyx))\]
\[(\exists x)(Px\land(\forall y)(Lxy\supset Py))\]`,R`1. \((\forall x)(\exists y)Lxy\)
2. \((\exists x)(\forall y)Lyx\)
3. \((\forall x)(\exists y)(Lxy\land Lyx)\)
4. \((\forall x)(Px\supset Lax)\), \(\neg(\exists x)(Px\land Lxa)\).
5. 첫 식은 모든 학생이 사랑하는 학생이 있다는 뜻. 둘째 식은 사랑하는 대상이 모두 학생인 학생이 있다는 뜻(아무도 사랑하지 않아도 참일 수 있음). 서로 다른 의미다. 원래 영어 문장이 보이지 않으므로 어느 후보가 문제의 정답인지는 판정하지 않는다.
원소 x를 먼저 정하는지, 한 사람을 골라 모든 사람에게 적용하는지 비교한다.`,R`\((\forall x)A\)는 모든 x, \((\exists x)A\)는 어떤 x를 뜻한다. 제한된 모든 대상은 보통 조건문, 제한된 존재 대상은 보통 논리곱으로 번역한다.`,R`문장 3에서 상대 y는 x마다 달라질 수 있지만, 두 관계의 y는 같은 사람이다. 따라서 존재양화사 하나의 scope 안에 두 관계를 함께 넣어야 한다.`,R`순서: 누가 누구에게 작용하는지 → 양화사 순서 → 제한 조건. 원문 문장이 PDF에 없으므로 식이 자연스럽게 표현하는 영어 문장으로 복원했다.`),
    lesson('review-free-occurrences','Scope와 자유·속박 occurrence',review,'PDF p.1 Ex.2 및 scope 표기 복습',R`각 변수 occurrence를 자유/속박으로 나누고 자유변수 집합과 sentence 여부를 구하라.
\[A=Px\land(\forall x)(Rxy\land Qx)\]
\[B=((\forall x)Px\supset Qx),\quad C=(\forall x)(\exists y)Rxy\]
\[E=((\forall x)Rxy\lor(\exists y)(Px\land Ryx))\]
추가 문법 점검: P,Q는 unary, R은 binary. \(Px, Rxa, Pxy, \neg Rxy, (\forall x)Px, (\forall x)(Px), (\forall x)(Px\supset Qx), (\forall x)Px\supset Qx\) 중 강의의 엄밀한 wff가 아닌 식을 찾아 수정하라.`,R`A: 첫 Px의 x와 Rxy의 y는 자유, Rxy의 x와 Qx의 x는 속박. \(FV(A)=\{x,y\}\). Open formula.
B: Px의 x만 속박, Qx의 x는 자유. \(FV(B)=\{x\}\).
C: 두 argument occurrence 모두 속박. \(FV(C)=\varnothing\), sentence.
E: 첫 Rxy의 y, Px의 x, Ryx의 x가 자유. 두 양화사 안의 해당 변수는 속박. \(FV(E)=\{x,y\}\).
문법: Pxy는 P의 arity 위반, (∀x)(Px)는 atomic Px에 불필요한 괄호, 마지막은 binary connective의 최외곽 괄호가 생략된 식이다. 각각 의도에 맞게 Px 또는 Rxy, (∀x)Px, ((∀x)Px⊃Qx)로 고친다. 다른 식은 wff.`,R`양화사의 scope는 해당 양화사 직후의 가장 작은 formula. 변수 occurrence가 같은 이름의 양화사의 scope에 들어가면 bound, 그렇지 않으면 free. Sentence는 자유 occurrence가 없는 well-formed formula. 강의의 엄밀한 생성 규칙: atomic, \(\neg A\), \((A\land B),(A\lor B),(A\supset B),(A\equiv B)\), \((\forall x)A,(\exists x)A\). 편의상 생략한 최외곽 괄호는 문법 문제에서 복원한다.`,R`\[FV((\forall x)A)=FV(A)\setminus\{x\}\]
\[FV(A\land B)=FV(A)\cup FV(B)\]
existential과 다른 binary connective에도 동일한 집합 규칙을 적용한다.`,R`변수의 이름이 같다고 모두 속박되는 것이 아니다. 각 occurrence의 위치를 확인한다.`),
    lesson('review-constant-substitution','상수 치환 연습',review,'PDF p.1 Ex.3 및 p.3 Ex.2 복습 · 자유 occurrence만 치환',R`\[A=Px\land(\forall x)(Rxy\land Qx)\]
\(A_x(a), A_y(b)\)를 계산하라.
\[B=((\forall x)Rxy\lor(\exists y)(Px\land Ryx))\]
\(B_x(a),B_y(b),[B_x(a)]_y(b)\)를 계산하고 마지막 식이 sentence인지 판단하라.`,R`\[A_x(a)=Pa\land(\forall x)(Rxy\land Qx)\]
\[A_y(b)=Px\land(\forall x)(Rxb\land Qx)\]
\[B_x(a)=((\forall x)Rxy\lor(\exists y)(Pa\land Rya))\]
\[B_y(b)=((\forall x)Rxb\lor(\exists y)(Px\land Ryx))\]
\[[B_x(a)]_y(b)=((\forall x)Rxb\lor(\exists y)(Pa\land Rya))\]
마지막 식은 자유변수 없음, sentence.`,R`\(A_x(a)\)는 A 속의 x의 모든 자유 occurrence에 상수 a를 대입한 결과이다.`,R`구문트리를 따라 내려가다가 x를 속박하는 양화사를 만나면 그 scope에서는 x 치환을 중단한다. 다른 변수의 양화사는 통과한다. 상수는 양화사로 속박되지 않는다.`,R`자유변수 집합을 먼저 구하면 치환할 위치와 치환 후 sentence 여부를 신속하게 검산할 수 있다.`),
    lesson('review-substitution-laws','치환의 재귀 규칙과 sentence',review,'PDF p.1 하단 및 p.2 Ex.4 복습',R`상수 a, sentence C, 임의의 formula A,B, 서로 다른 변수 x,y에 대해 아래를 전개하라.
\[[\neg A]_x(a),\quad[A\land B]_x(a)\]
\[[(\forall x)A]_x(a),\quad[(\forall y)A]_x(a)\]
\[[A\lor C]_x(a),\quad[C\supset A]_x(a)\]`,R`\[[\neg A]_x(a)=\neg A_x(a)\]
\[[A\land B]_x(a)=A_x(a)\land B_x(a)\]
\[[(\forall x)A]_x(a)=(\forall x)A\]
\[[(\forall y)A]_x(a)=(\forall y)A_x(a)\quad(x\ne y)\]
\[[A\lor C]_x(a)=A_x(a)\lor C\]
\[[C\supset A]_x(a)=C\supset A_x(a)\]`,R`구문적 치환은 formula의 생성 규칙을 따라 정의된다. Sentence C이면 \(C_x(a)=C\). 이 성질은 모든 binary connective에 적용된다.`,R`C에 x의 자유 occurrence가 없으므로 아무 것도 치환되지 않는다. 따라서 예를 들어 \([A\lor C]_x(a)=A_x(a)\lor C_x(a)=A_x(a)\lor C\). 양화사 변수와 치환 변수의 일치 여부를 분기하여 나머지도 증명한다.`,R`복합식의 구조를 보존하되, 치환이 중단되는 곳을 정확히 지정한다.`),
    lesson('review-tableau-quantifier-rules','양화사 Tableau 규칙 4개',review,'PDF p.2 Ex.5 복습 · 임의 상수 vs fresh 상수',R`다음 signed formula 각각에 한 번의 양화사 규칙을 적용하라.
\[t:(\forall x)(Px\land Qx)\]
\[t:(\exists x)(Px\land Qx)\]
\[f:(\forall x)(Px\supset Qx)\]
\[f:(\exists x)(Px\land Qx)\]
\[t:(\forall x)(Px\lor(\exists x)Qx)\]`,R`1. \(t:Pa\land Qa\), 임의의 상수 a.
2. \(t:Pc\land Qc\), branch에서 fresh 상수 c.
3. \(f:Pc\supset Qc\), fresh c.
4. \(f:Pa\land Qa\), 임의의 상수 a.
5. \(t:Pa\lor(\exists x)Qx\), 임의의 a. 안쪽 x는 속박되어 치환되지 않는다.`,R`재사용 가능한 gamma 규칙: \(t:(\forall x)A\), \(f:(\exists x)A\). 새 상수 도입 delta 규칙: \(t:(\exists x)A\), \(f:(\forall x)A\).`,R`gamma는 모든 가능한 대상을 다루므로 기존 상수에도 적용 가능하다. delta는 알려지지 않은 witness를 이름 붙이는 규칙이므로 기존 상수에 무조건 대응시키면 만족 가능성을 잃을 수 있다.`,R`새 상수 도입 이후 기존 gamma를 다시 적용해야 할 수 있다. 22번에서 집중 연습한다.`),
    lesson('review-tableau-sentence-disjunction','Sentence를 포함한 분배 Tableau',review,'PDF p.2 Ex.6 복습 · C가 sentence일 때',R`C가 sentence라고 가정하고 다음을 closed Tableau로 증명하라.
\[(\forall x)(A\lor C)\vdash(\forall x)A\lor C\]`,R`\[\begin{array}{ll}1.&t:(\forall x)(A\lor C)\\2.&f:((\forall x)A\lor C)\\ &\quad f:(\forall x)A\\ &\quad f:C\\ &\quad f:A_x(c)\quad(c\text{ fresh})\\ &\quad t:A_x(c)\lor C\\ &\qquad\begin{array}{c|c}t:A_x(c)&t:C\\\times&\times\end{array}\end{array}\]
왼쪽 branch는 f:A의 c-instance, 오른쪽 branch는 f:C와 모순이다.`,R`거짓인 disjunction은 두 disjunct 모두 거짓이다. 참인 disjunction은 두 branch로 분기한다. Sentence C는 \(C_x(c)=C\).`,R`2에서 f:universal이므로 fresh c를 얻는다. 1을 같은 c에 instantiate하면 치환의 재귀 규칙과 C의 sentence 성질로 \(t:A_x(c)\lor C\)가 된다. 두 branch를 닫으면 deduction이다.`,R`C가 sentence라는 가정이 치환을 없애준다. 열린 formula로 바꾸면 일반적으로 성립하지 않는다.`),
    lesson('review-term-substitution','Individual symbol과 값의 치환 보조정리',review,'PDF p.2 왼쪽 및 p.3 Ex.1 복습 · term-level equality',R`\(F(a)=2,F(b)=3,s(x)=1,s(y)=4\)라고 하자. t가 x,y,b일 때 \(\bar{s}(t[x|a])\)와 \(\overline{s[x|F(a)]}(t)\)를 각각 구하고 일반 등식을 증명하라.`,R`x: 두 값 모두 2. y: 두 값 모두 4. b: 두 값 모두 3.
\[\bar{s}(t[x|a])=\overline{s[x|F(a)]}(t)\]`,R`\[t[x|a]=\begin{cases}a&t=x\\t&t\ne x\end{cases}\]
\[\bar{s}(t)=\begin{cases}s(t)&t\in Var\\F(t)&t\in Const\end{cases}\]
\[s[x|d](v)=\begin{cases}d&v=x\\s(v)&v\ne x\end{cases}\]`,R`Case 1: t=x이면 왼쪽은 \(F(a)\), 오른쪽은 \(s[x|F(a)](x)=F(a)\).
Case 2: t가 x와 다른 변수면 양쪽 모두 \(s(t)\). Case 3: t가 상수면 양쪽 모두 \(F(t)\).`,R`구문에서 x를 a로 치환하는 것과 의미론에서 x의 값을 F(a)로 바꾸는 것이 같은 결과를 준다.`),
    lesson('review-atomic-substitution','Atomic formula의 semantic substitution',review,'PDF p.2 오른쪽 및 p.3 Ex.2 복습',R`\(D=\{1,2,3\}, F(a)=2,F(P)=\{2,3\},s(x)=1\).
\(I,s\models Px\), \(I,s\models[Px]_x(a)\), \(I,s[x|2]\models Px\)의 참거짓을 각각 판단하라.
그리고 \(A=Pxy\) (P는 binary)인 경우 semantic substitution lemma를 증명하라.`,R`순서대로 false, true, true. 첫 식은 \(1\notin F(P)\), 두 번째는 \(F(a)=2\in F(P)\), 세 번째는 수정된 x의 값 2가 F(P)에 속한다.
\[I,s\models Pay\iff (F(a),s(y))\in F(P)\]
\[\iff I,s[x|F(a)]\models Pxy\quad(x\ne y)\]`,R`\[I,s\models Pt_1\cdots t_n\iff (\bar{s}(t_1),\ldots,\bar{s}(t_n))\in F(P)\]
\[I,s\models A_x(a)\iff I,s[x|F(a)]\models A\]`,R`일반 atomic A에 대해 각 argument에 07번의 term lemma를 적용하면 튜플이 일치한다. 따라서 F(P)에 속하는지 여부도 일치한다. 복합식으로 확장하려면 구조적 귀납이 필요하다.`,R`치환 보조정리의 atomic case는 이미 연습했다. 일반 양화사 case는 16번에서 완성한다.`),
    lesson('review-model-satisfaction','모형에서 만족관계 계산',review,'PDF p.3–4 Ex.3 복습 · witness 표와 반례',R`\[D=\{0,1,2\},\ F(a)=1,\ F(P)=\{0,2\}\]
\[F(R)=\{(0,1),(1,2),(2,2)\}\]
\[s(x)=0,\ s(y)=2\]
다음 각각의 만족 여부를 정의로 보이라.
1. \(Ray\)
2. \((\exists y)(Rxy\land Py)\)
3. \((\forall x)(\exists y)Rxy\)`,R`1. \((F(a),s(y))=(1,2)\in F(R)\), 참.
2. \((0,d)\in F(R)\)이려면 d=1이지만 \(1\notin F(P)\). 거짓.
3. 각 x의 값에 대해 관계에 속하는 y를 택한다.
\[\begin{array}{c|ccc}d&0&1&2\\e_d&1&2&2\end{array}\]
모든 d에 witness가 있으므로 참.`,R`\[I,s\models(\exists x)A\iff\exists d\in D\ I,s[x|d]\models A\]
\[I,s\models(\forall x)A\iff\forall d\in D\ I,s[x|d]\models A\]`,R`3번은 \(\forall d\in D\ \exists e\in D\ (d,e)\in F(R)\)와 동치이다. 2번은 동일한 d가 Rxy 및 Py 조건을 동시에 만족해야 하므로 존재하지 않는다.`,R`존재양화사에는 witness 하나, 전칭에는 모든 대상의 확인, 전칭-존재에는 각 대상별 witness 표.`),
    lesson('review-quantifier-implication','양화사 순서: 함의와 반례',review,'PDF p.4 Ex.4–5 복습 · 고정 witness와 diagonal countermodel',R`서로 다른 변수 x,y에 대하여 다음을 증명 또는 반증하라.
\[(\exists x)(\forall y)A\models(\forall y)(\exists x)A\]
\[(\forall y)(\exists x)Rxy\models(\exists x)(\forall y)Rxy\]`,R`1. 임의의 I,s. 전제에서 어떤 d가 있어 모든 e에 대해 \(I,s[x|d][y|e]\models A\). x≠y라서 두 수정 순서를 교환할 수 있다. 모든 e에 동일한 d를 witness로 택하면 결론.
2. 반례: \(D=\{0,1\}, F(R)=\{(0,0),(1,1)\}\). y=0에는 x=0, y=1에는 x=1. 그러나 어떤 x도 모든 y에 대한 Rxy를 만족하지 않는다. 임의의 s에서 전제 참, 결론 거짓.`,R`\[s[x|d][y|e]=s[y|e][x|d]\quad(x\ne y)\]
\[\exists d\ \forall e\ \Phi(d,e)\Rightarrow\forall e\ \exists d\ \Phi(d,e)\]`,R`반례에는 전제의 모든 양화 조건을 만족시키는 확인과 결론 실패의 확인이 모두 필요하다. 대각 관계에서 전자는 자기 자신을 witness로 삼고, 후자는 나머지 하나를 반례로 삼는다.`,R`하나의 고정 witness를 모든 대상에 재사용하는 방향은 성립한다. 거꾸로는 각 대상의 witness가 다를 수 있다.`),
    lesson('review-tableau-existential-chain','두 전제의 Tableau 증명',review,'PDF p.4 Ex.6 복습 · witness 전파와 분기 닫기',R`다음 추론을 Tableau로 증명하라.
\[(\forall x)(\exists y)Rxy,\ (\forall x)(\forall y)(Rxy\supset Py)\vdash(\exists y)Py\]`,R`\[\begin{array}{ll}1.&t:(\forall x)(\exists y)Rxy\\2.&t:(\forall x)(\forall y)(Rxy\supset Py)\\3.&f:(\exists y)Py\\ &\quad t:(\exists y)Ray\\ &\quad t:Rab\quad(b\text{ fresh})\\ &\quad t:(\forall y)(Ray\supset Py)\\ &\quad t:(Rab\supset Pb)\\ &\quad f:Pb\\ &\qquad\begin{array}{c|c}f:Rab&t:Pb\\\times&\times\end{array}\end{array}\]
a는 임의 상수이고 b는 new witness. implication 분기 양쪽이 닫힌다.`,R`\(t:(B\supset C)\)는 \(f:B\) 또는 \(t:C\)로 분기. \(f:(\exists y)Py\)는 임의 상수 b에 \(f:Pb\)를 준다.`,R`전제 1에서 Rab를 확보하고 전제 2를 a,b에 instantiate하면 Pb를 강제한다. 결론을 부정한 식을 b에 적용해 f:Pb를 얻었으므로 모순.`,R`이제 기초 closed Tableau는 통과한 유형이다. 새 witness가 나올 때마다 gamma 적용을 확인하며 21–24번으로 확장한다.`),
    lesson('patch-truth-consequence','[START] Truth · Model · Logical Implication',sem,'Week 10B pp.13,25–27 · 이미 배운 만족관계에서 출발하여 두 함의 정의의 차이를 발견한다.',R`**Exercise A — Assignment가 필요한 순간.** 앞서 익힌 satisfaction 계산을 이용하자. \(D=\{0,1\}, F(P)=\{0\},F(a)=0\)인 해석 I에서 두 assignment s₀,s₁은 각각 x에 0,1을 할당한다.
1. \(Px\), \(Pa\), \((\exists x)Px\), \((\forall x)Px\)의 만족 여부를 두 assignment에서 비교하라. 어떤 식의 참·거짓을 I만으로 결정할 수 있는가?
2. 한 해석에서 전제가 만족되는 모든 assignment마다 결론도 만족되어야 한다고 하자. 다음 두 추론은 그런 성질을 갖는가?
\[Pa\land Px\models Px,\qquad Px\models(\forall x)Px\]
3. 두 번째 추론의 전제와 결론을 각각 'I의 모든 assignment에서 참'인지로 판정하면 어떤 차이가 생길까?
4. 이 관찰에서 Sentence와 일반 Formula의 함의를 어떻게 정의하는 것이 자연스러운지 제안하라. 마지막으로 해석, assignment, extension, variant, satisfaction의 정확한 정의를 노트 없이 작성해 보자.`,R`1. 비교표:
\[\begin{array}{c|cc}&s_0&s_1\\Px&T&F\\Pa&T&T\\(\exists x)Px&T&T\\(\forall x)Px&F&F\end{array}\]
Pa와 양화문은 free variable이 없는 sentence이므로 어느 assignment를 쓰든 같지만, Px는 x의 값에 따라 달라진다.
2. 첫 추론은 임의의 I,s에서 conjunction이 만족되면 우측 conjunct도 만족되므로 성립한다. 둘째는 위 I,s₀에서 전제만 참이므로 성립하지 않는다.
3. I에서 모든 assignment가 Px를 만족한다는 말 자체가 전칭문이 참이라는 말과 같다. 따라서 모든 I에 대해 전제가 그런 의미로 참이면 결론도 참이다. 이 비교법은 앞에서 만든 반례를 놓친다!
4. 일반 Formula에서는 **같은 I와 같은 s**에서 전제가 참인 경우만 비교해야 한다. Sentence에서는 s가 불필요하므로 전제를 참으로 만드는 해석만 비교한다. 이것이 Truth와 Model을 도입하는 동기다.`,R`**Def. Semantics (시험용 복습).** Interpretation \(I=\langle D,F\rangle\), \(D\ne\varnothing\). F는 상수를 D의 원소, n-place predicate를 \(D^n\)의 부분집합에 대응시킨다.
\[S_I=\{s\mid s:Var\to D\}\]
\[S_x(s)=\{s'\in S_I\mid\forall y\in Var\setminus\{x\},\ s'(y)=s(y)\}\]
\[\bar s(t)=\begin{cases}s(t)&t\in Var\\F(t)&t\in Const\end{cases}\]
\[I,s\models Pt_1\cdots t_n\iff (\bar s(t_1),\ldots,\bar s(t_n))\in F(P)\]
Negation: A가 만족되지 않음. Conjunction: 둘 다 만족. Disjunction: 적어도 하나 만족. Conditional: A를 만족하지 않거나 B를 만족. Equivalence: 두 만족 여부가 동일하다.
\[I,s\models(\forall x)A\iff\forall s'\in S_x(s),\ I,s'\models A\]
\[I,s\models(\exists x)A\iff\exists s'\in S_x(s),\ I,s'\models A\]
**Def. Truth & Model.** Sentence C는 모든 assignment에서 만족될 때 I에서 true이다. 그때 I를 C의 model이라고 한다.
\[I\models C\iff\forall s\in S_I,\ I,s\models C\]
\[I\models\Gamma\iff\forall C\in\Gamma,\ I\models C\]
**Def. Logical Implication (general).** 임의의 WFF 집합 Γ와 WFF A에 대해
\[\Gamma\models A\iff\forall I\ \forall s\in S_I\big((\forall C\in\Gamma,\ I,s\models C)\Rightarrow I,s\models A\big)\]
**Thm. Sentence의 경우.** Γ와 A가 모두 sentence이면 위 정의는 다음과 동치이다.
\[\Gamma\models A\iff\forall I\,(I\models\Gamma\Rightarrow I\models A)\]
강의는 후자를 먼저 정의한 뒤 일반화했다. 여기서는 일반 정의에서 특수한 경우를 도출한다. Logical validity는 빈 전제의 함의 \(\varnothing\models A\)이다.`,R`증명 전략: Sentence의 satisfaction이 s와 무관하다는 성질(13번 Lemma 1의 특수 경우)을 사용해 두 정의를 연결한다.
(⇒) 일반 함의를 가정하고 I가 Γ의 model이라고 하자. 모든 s에서 Γ가 만족되므로 모든 s에서 A도 만족된다. 따라서 I는 A의 model이다.
(⇐) 모델을 통한 함의를 가정하고 임의의 I,s에서 Γ의 모든 sentence가 만족된다고 하자. Sentence는 assignment 독립적이므로 Γ의 각 식은 모든 assignment에서 만족된다. 즉 I가 Γ의 model이므로 A도 I에서 참이며 특히 s에서 만족된다. 따라서 일반 함의가 성립한다.
Assignment 독립성은 아직 정의가 아니라 다음 단원에서 증명할 정리다.`,R`Truth와 Model은 assignment를 생략해 '전제를 참으로 만드는 세계'라는 직관을 표현한다. Open Formula를 모든 assignment에서 참이라는 의미로 평가하는 것도 가능하지만, 그것만으로 일반 함의를 정의하면 정보를 잃는다. 12번의 정확한 정의는 13번의 불변성 및 이후 Soundness·Completeness에 연결된다.`),
    lesson('sem-coincidence-lemma','관련된 값만 바꾸지 않으면 무엇이 보존될까?',sem,'Week 13A–13B · Lemma 1과 Sentence의 assignment 독립성, fresh constant의 근거',R`**Exercise A — 무관한 정보 변경.**
\[A=(\forall x)(Rxy\supset Pa)\]
\[D=\{0,1\},\ F(R)=\{(0,0)\},\ F(P)=\{1\},\ F(a)=0\]
첫 assignment에서 s(x)=0,s(y)=1이라고 하자.
1. A의 진릿값을 구하라. x의 초기값을 1로 바꿔 보면? 사용하지 않는 상수 c의 해석만 0에서 1로 바꿔 보면?
2. 반면 s(y)=0으로 바꾸면? 원래 s(y)=1로 돌린 뒤 R에 (1,1)을 추가하면?
3. 각 변경에 대해 무엇이 실제로 계산에 참여했는지 표시하라. 두 해석에서 어떤 정보만 같으면 A의 만족 여부가 같다고 예측할 수 있을까?
4. \(C=(\exists y)A\)로 닫힌 식을 만들면 assignment에서 무엇을 비교해야 할까?`,R`1. y=1이면 두 d에서 (d,1)이 R에 속하지 않으므로 모든 조건문이 참이다. A는 참이다. x는 전칭양화사가 덮어쓰므로 초기값을 바꿔도 그대로 참이다. c는 식에 없으므로 F(c)를 바꾸어도 계산에 참여하지 않는다.
2. y=0이면 d=0에서 Rxy가 참이지만 Pa가 거짓이므로 A는 거짓이다. (1,1)을 R에 추가해도 y=1,d=1에서 조건문이 실패한다.
3. 이 식의 실제 정보는 R,P,a에 대한 해석과 y의 assignment이다. x의 초기값과 c는 불필요하다. 밑의 두 식의 만족 여부를 비교하면, x만 같은 d로 덮어썼을 때 관련 정보가 일치한다.
\[I_1,s_1[x|d]\models Rxy\supset Pa\]
\[\iff I_2,s_2[x|d]\models Rxy\supset Pa\]
4. C에는 자유변수가 없다. 바깥의 y까지 양화사가 값을 덮어쓰므로 초기 assignment는 전혀 필요 없다. 이 불변성을 모든 식에 일반화해 보자.`,R`**Lemma 1 (Coincidence).** 같은 domain D를 갖는 해석 \(I_1,I_2\)에서 A에 등장하는 모든 constants와 predicates의 해석이 동일하고, 두 assignments가 A의 모든 자유변수에서 일치하면,
\[I_1,s_1\models A\iff I_2,s_2\models A.\]
**Corollaries.** 한 해석에서 sentence의 만족 여부는 assignment에 독립적이다. 따라서 모든 s에서 만족되는 것과 어떤 s에서 만족되는 것이 동치이다(D는 비어 있지 않다). A에 등장하지 않는 상수의 해석만 바꾸면 A의 satisfaction은 보존된다.`,R`전략: Formula의 구조적 귀납. 실제 계산에 필요한 정보가 부분식에도 전달되는지 확인한다.
Atomic: 모든 변수 occurrence가 자유이므로 두 extended assignments에서 모든 individual symbol의 값이 같다. predicate extension도 같아 tuple membership이 동일하다.
Negation: 부분식의 만족 여부가 같다는 IH를 부정한다. Binary connective: 두 부분식의 자유변수와 parameters는 전체 식의 것에 포함되므로 두 IH가 적용되고 각 truth condition이 보존된다.
Universal: \(A=(\forall x)B\)라 두자. 임의 d∈D에 대해 두 assignment에서 x를 d로 변경한다. B의 자유변수 중 x는 둘 다 d이고 x가 아닌 변수는 A에서도 자유이므로 기존부터 일치한다. B의 parameters는 A와 동일하다. 따라서 IH를 적용한다.
\[\begin{aligned}I_1,s_1\models(\forall x)B&\iff\forall d\in D\ I_1,s_1[x|d]\models B\\&\iff\forall d\in D\ I_2,s_2[x|d]\models B\\&\iff I_2,s_2\models(\forall x)B.\end{aligned}\]
Existential도 같은 IH를 적용하여 위 사슬의 ∀d를 ∃d로 바꾼다. 모든 생성 경우가 완료되었다.
Corollaries: FV(C)=∅이면 어떤 두 assignment도 조건을 자동으로 만족한다. 새 상수 c가 식에 없다면 F(c)를 바꿔도 Lemma 1의 parameter 일치 가정은 그대로 충족된다.`,R`양화사에 묶인 x의 초기 할당은 덮어쓰고, 등장하지 않는 상수는 읽지 않는다. 이 두 이유가 sentence truth와 delta rule의 fresh constant 보존을 동시에 설명한다.`),
    lesson('sem-substitution-induction','상수 치환과 값 변경은 왜 같은 결과를 낼까?',sem,'07–08번 원자식 기반 → 복합식의 semantic substitution (HW7 Lemma 2*)',R`\[D=\{0,1\},\ F(a)=1,\ F(P)=\{1\},\ F(R)=\{(0,1),(1,1)\}\]
s(x)=0,s(y)=0이라 하자.
1. \(A=(\forall y)(Ryx\land Px)\)에 대해 구문적 치환 \(A_x(a)\)를 구하고 I,s에서 만족 여부를 구하라.
2. 원래 A를 \(s[x|F(a)]\)에서 평가한 결과와 비교하라. y에 0 또는 1을 할당할 때 x 변경과 y 변경의 순서가 영향을 주는가?
3. 대신 \(B=(\forall x)Px\)라면? \(B_x(a)\)와 변경된 assignment에서의 B를 비교하라. 왜 이 경우에는 치환과 x 덮어쓰기가 서로 다른 방식으로 처리되는가?
4. y를 묶는 양화사가 ∃로 바뀌거나 conjunction이 negation으로 바뀌어도 같은 아이디어를 적용할 수 있을까?`,R`1. \(A_x(a)=(\forall y)(Rya\land Pa)\). y=0,1에서 각각 (0,1),(1,1)이 R에 포함된다. Pa도 참이므로 양쪽 instance 모두 참이다.
2. x를 1로 변경하면 A 안의 x가 모두 1로 평가된다. y를 d로 바꾸면 (d,1)을 검사하고 Px도 참이다. 변경 순서는 서로 다른 변수라 무관하다.
\[s[y|d][x|1]=s[x|1][y|d]\]
3. B의 x는 bound이므로 \(B_x(a)=B\). 원래 B를 계산할 때도 모든 d를 x에 대입하므로 이전에 x에 1을 넣은 효과는 사라진다.
\[s[x|1][x|d]=s[x|d]\]
B는 d=0에서 Px가 거짓이므로 두 방법 모두 거짓이다.
4. ∃에서는 같은 결과를 내는 d 중 witness 하나를 선택하면 된다. negation에서는 하위 식의 두 평가 결과가 같다면 부정한 결과도 같다. 원자식의 결과(08번)를 복합식의 모든 생성 경우로 전달하면 될 것 같다.`,R`**Thm. Semantic Substitution (HW7 Lemma 2*).** 임의의 formula A, 상수 a, 변수 x에 대해
\[I,s\models A_x(a)\iff I,s[x|F(a)]\models A\]
상수 치환은 x의 free occurrence만 바꾼다. 서로 다른 변수의 assignment 변경은 교환되고 같은 변수의 연속 변경에서는 마지막 값만 남는다.
\[s[x|d][y|e]=s[y|e][x|d]\quad(x\ne y)\]
\[s[x|d][x|e]=s[x|e]\]`,R`전략: 07–08번의 atomic case를 base로 하여 formula의 구조적 귀납을 진행한다. Negation은 부분식에 대한 동치 양변을 부정한다. Binary connective는 두 하위 식의 평가 결과가 같으므로 전체 connective의 결과도 같다.
Universal case 1: \(A=(\forall x)B\). 구문적으로 Aₓ(a)=A. 의미론에서 \(s[x|F(a)][x|d]=s[x|d]\)이므로 양쪽의 모든 d에 대한 만족 조건이 같다.
Universal case 2: \(A=(\forall y)B\), x≠y. 다른 변수를 묶기 때문에 치환이 body로 들어간다.
\[\begin{aligned}I,s\models[(\forall y)B]_x(a)&\iff\forall d\in D\ I,s[y|d]\models B_x(a)\\&\iff\forall d\in D\ I,s[y|d][x|F(a)]\models B\\&\iff\forall d\in D\ I,s[x|F(a)][y|d]\models B\\&\iff I,s[x|F(a)]\models(\forall y)B.\end{aligned}\]
둘째 동치는 B에 대한 IH, 셋째는 서로 다른 변수 변경의 가환성이다.
Existential: y=x이면 같은 덮어쓰기 등식으로 동일한 존재 조건을 얻는다. y≠x이면 위 사슬의 모든 ∀d를 ∃d로 바꿔 같은 witness를 사용한다. 따라서 모든 formula에 성립한다.`,R`원자식은 값이 같아서, connective는 하위 식의 truth가 같아서, quantifier는 assignment 변경의 법칙 때문에 성립한다. 15–16번은 이 정리의 응용이며 21번에서 witness를 상수로 바꾸는 데 필수다.`),
    lesson('sem-codenotation-lemma','서로 다른 이름, 같은 대상',sem,'Week 13B · Lemma 2의 동기와 semantic substitution의 직접 응용',R`\[D=\{0,1\},\ F(a)=F(b)=1,\ F(c)=0,\ F(P)=\{1\}\]
1. \(A=Px\land(\exists y)P y\)에 대해 \(A_x(a),A_x(b),A_x(c)\)를 구하고 참·거짓을 비교하라.
2. F(P)를 D로 바꾸면 세 식의 truth는 어떻게 변하는가? 서로 다른 값을 지시하는 상수라면 모든 formula가 반드시 구분할까?
3. a와 b의 철자만 다르고 같은 대상을 가리킬 때, 왜 어떤 더 복잡한 formula에서도 차이가 생기지 않는지 14번 정리의 관점에서 설명하라.`,R`1. Pa∧∃yPy와 Pb∧∃yPy는 모두 참이다. Pc∧∃yPy는 첫 conjunct가 거짓이라 거짓이다. a,b는 다른 기호이나 F에서 같은 원소에 대응한다.
2. F(P)=D이면 세 식 모두 참이다. 서로 다른 대상도 특정 predicate가 구별하지 못할 수 있다.
3. 14번을 사용하면 a를 넣는 평가와 b를 넣는 평가는 모두 x의 값을 1로 변경한 원래 A의 평가로 돌아간다. 따라서 formula의 구조나 크기와 무관하게 두 결과는 동일하다.`,R`**Lemma 2 (Co-denotation).** 임의의 A, x, s에 대해 두 상수 a,b가 같은 대상을 지시하면
\[F(a)=F(b)\Rightarrow\big(I,s\models A_x(a)\iff I,s\models A_x(b)\big).\]
서로 다른 constants의 denotation이 서로 달라야 한다는 조건은 없다.`,R`14번 정리를 양쪽에 한 번씩 사용한다.
\[\begin{aligned}I,s\models A_x(a)&\iff I,s[x|F(a)]\models A\\&\iff I,s[x|F(b)]\models A\\&\iff I,s\models A_x(b).\end{aligned}\]
중간 동치에서는 가정에 의해 두 assignment 자체가 동일하다. 별도의 구조적 귀납은 필요하지 않다.`,R`구문적인 이름과 의미론적인 대상은 다르다. Semantic substitution 하나를 증명해 두면 이름의 동치성은 곧바로 따라온다.`),
    lesson('sem-naming-lemma','모든 대상에 이름이 있어야 하는 이유',sem,'Week 13B · Lemma 3을 반례로 동기화하고 양화사 instance로 일반화',R`**Exercise A — 이름을 검사하는 것으로 충분할까?**
\[D=\{0,1\},\ C=\{a,b\},\ F(a)=0,\ F(b)=0\]
1. F(P)={0}일 때 Pa,Pb와 (∀x)Px의 truth를 비교하라.
2. F(P)={1}일 때 Pa,Pb와 (∃x)Px의 truth를 비교하라.
3. 이제 F(b)=1로 바꾸고 두 경우를 다시 비교하라. 어떤 차이가 생겼는가?
4. c라는 새 상수가 생겨 F(c)=1이라면 중복된 이름 때문에 비교가 실패할까? 양화사를 상수 instance들만 검사하는 방식으로 바꾸려면 C에 필요한 조건을 말해 보라.`,R`1. 이름 a,b는 모두 0을 지시한다. Pa,Pb가 모두 참이지만 이름 없는 1에서 P가 거짓이므로 전칭문은 거짓이다.
2. Pa,Pb가 둘 다 거짓이지만 이름 없는 1은 P를 만족하여 존재문은 참이다.
3. F(b)=1이면 두 값이 모두 이름을 가진다. 첫 경우는 Pa 참, Pb 거짓이므로 전칭문도 거짓이다. 두 번째 경우는 Pa 거짓, Pb 참이므로 존재문도 참이다. 이제 상수 instance를 검사한 결과와 양화문의 평가가 일치한다.
4. 중복된 이름은 같은 원소를 두 번 검사하게 할 뿐 결과를 바꾸지 않는다. 핵심은 각 d∈D에 대해 적어도 하나의 c∈C가 F(c)=d를 만족하는 것이다. 즉 F의 C에 대한 제한이 D 위로 전사적이어야 한다.`,R`**Lemma 3.** \(C\subseteq Const\)이고 \(\{F(c):c\in C\}=D\)라고 하자. 임의의 I,s,A에 대해
\[I,s\models(\forall x)A\iff\forall c\in C\ I,s\models A_x(c)\]
\[I,s\models(\exists x)A\iff\exists c\in C\ I,s\models A_x(c)\]
모든 대상에 이름이 있다는 가정이 없다면 첫 동치의 역방향과 두 번째 동치의 정방향은 Exercise의 반례처럼 실패할 수 있다.`,R`전략: 양화사 정의의 domain 원소를 그것의 constant 이름으로 바꾸고, 14번의 semantic substitution을 적용한다.
\[\begin{aligned}I,s\models(\forall x)A&\iff\forall d\in D\ I,s[x|d]\models A\\&\iff\forall c\in C\ I,s[x|F(c)]\models A\\&\iff\forall c\in C\ I,s\models A_x(c).\end{aligned}\]
첫 동치는 정의, 두 번째는 이름의 coverage이다. 모든 d의 이름이 존재하고 모든 이름의 지시 대상은 D에 속하므로 양방향이 성립한다. 마지막은 14번이다.
Existential case: 모든 ∀d,∀c를 각각 ∃d,∃c로 바꾼다. d가 witness이면 그 이름 c가 있고, c가 witness이면 F(c)가 D의 witness이다.`,R`상수 이름은 꼭 유일하지 않아도 되지만 모든 대상을 덮어야 한다. 23번에서 domain을 Const로 만들고 F(c)=c로 두는 이유가 바로 이 조건을 자동으로 만족시키기 위해서다.`),
    lesson('sem-implication-conditional','조건문에서 같은 witness를 전달하기',sem,'Week 11–12 · Logical implication의 새로운 증명 및 반례 유형',R`\[D=\{0,1,2\},\ F(P)=\{0,2\},\ F(Q)=\{0,1,2\}\]
1. 모든 대상에서 Px⊃Qx가 성립하는가? ∃xPx가 참이라면 ∃xQx의 witness를 새로 찾지 않고 어떻게 얻는가?
2. 이제 P={0}, Q={2}로 해석하자. ∃xPx와 ∃xQx는 참인가? 모든 대상에서 Px⊃Qx가 성립하는가? 이 사례가 앞 추론의 역방향에 대해 무엇을 말해 주는가?
3. P,Q 대신 임의의 복합식 A,B를 놓고도 동일한 witness 전달 논리가 성립하는지 생각해 보라.`,R`1. 전건 Px가 참인 0,2에서 Qx도 참이다. d=0을 P의 witness로 택했다면 Q의 witness로도 d=0을 그대로 쓸 수 있다. witness가 새로 필요하지 않다.
2. P의 witness는 0, Q의 witness는 2이다. 따라서 (∃x)Px⊃(∃x)Qx는 참이다. 그러나 d=0에서는 P만 참이므로 (∀x)(Px⊃Qx)는 거짓이다. 두 존재문이 참이어도 동일한 대상에서 implication이 성립한다는 보장은 없다.
3. A,B가 복합식이라도 x에 똑같은 d를 부여한 assignment에서 왼쪽과 오른쪽의 satisfaction을 비교할 수 있다. 원자식의 성질을 사용하지 않았다.`,R`**Thm.** 임의의 WFF A,B에 대해
\[(\forall x)(A\supset B)\models((\exists x)A\supset(\exists x)B).\]
역방향은 일반적으로 성립하지 않는다. Logical implication의 반례는 전제는 만족하지만 결론은 만족하지 않는 하나의 I,s이다.`,R`임의 I,s에서 전제가 만족된다고 가정한다. 존재 전건이 만족되지 않으면 결론은 자동으로 만족된다. 그렇지 않으면 어떤 d∈D가 존재해
\[I,s[x|d]\models A\]
이다. 전칭 전제에 같은 d를 적용하면 \(I,s[x|d]\models A\supset B\)이다. 따라서 \(I,s[x|d]\models B\). d를 그대로 witness로 사용하여 \(I,s\models(\exists x)B\)를 얻는다. 일반 함의의 정의에 의해 결론이 성립한다.
역방향 반례는 Solution 2에서 제시한 해석이다.`,R`전칭 조건문은 P를 만족하는 바로 그 대상이 Q도 만족하게 만든다. 존재문 두 개는 서로 다른 witness를 허용한다. 이 차이를 일반화하면 증명과 반례를 동시에 만들 수 있다.`),
    lesson('deduction-proof-theorem','무엇이 deduction이고 무엇이 proof일까?',tab,'Week 12B–13A · 규칙 계산을 활용하여 syntactic derivability의 개념을 도출',R`1. 다음 추론의 전제에 t, 결론에 f를 붙여 Tableau를 완성하라.
\[(\forall x)(Px\supset Qx),\ (\forall x)(Qx\supset Rx)\vdash(\forall x)(Px\supset Rx)\]
2. 이제 전제 없이 다음 식의 f만으로 시작하여 가지를 닫아 보라.
\[\vdash((\forall x)Px\supset(\exists x)Px)\]
3. 모든 가지가 닫힌 두 표의 공통점은 무엇이고, 2에서는 1과 달리 무엇이 없는가? 한 개의 열린 가지가 남았다면 위와 같은 증명을 얻었다고 할 수 있을까?
4. 위 방법이 12번의 모든 interpretation을 대상으로 하는 방법과 어떻게 다른가?`,R`1. f:∀에서 fresh c를 택하면 f:(Pc⊃Rc)가 생겨 t:Pc,f:Rc를 얻는다. 전제들을 같은 c에 instantiate하여 t:(Pc⊃Qc),t:(Qc⊃Rc)를 얻고 전개한다.
\[\begin{array}{c|c}f:Pc&t:Qc\\\times&\begin{array}{c|c}f:Qc&t:Rc\\\times&\times\end{array}\end{array}\]
세 leaf는 각각 t:Pc, t:Qc, f:Rc와 모순이다.
2. 초기 f:((∀x)Px⊃(∃x)Px)에서 t:(∀x)Px,f:(∃x)Px를 얻는다. 임의의 상수 a를 양쪽에 instantiate하면 t:Pa,f:Pa이므로 닫힌다.
3. 두 경우 모두 전제들을 참, 결론을 거짓으로 둔 초기 list에서 **규칙만으로** 모든 가지가 닫혔다. 2번에는 전제가 하나도 없다. 하나라도 열린 가지가 있으면 아직 closed Tableau가 아니어서 deduction이 아니다.
4. 여기서는 개별 모형을 평가하지 않고 문법 규칙으로 tree를 구성했다. 이 두 개념이 정말 일치하는지는 나중에 증명해야 한다.`,R`**Def.** Branch는 어떤 formula C의 t:C와 f:C를 모두 포함하면 closed이다. 모든 branch가 closed인 tableau는 closed이다.
**Formal deduction from Γ to A:** Γ의 각 식에 t, A에 f를 붙인 초기 list에서 시작한 유한 closed Tableau.
\[\Gamma\vdash A\iff\exists T\ (T\text{ is a formal deduction from }\Gamma\text{ to }A)\]
Proof of A는 빈 전제에서의 deduction이며 proof가 있는 formula를 theorem이라고 한다(이후 정리에서는 sentence로 제한).
\[\vdash A\iff\varnothing\vdash A\]`,R`Exercise 1의 tree는 정의의 요건을 모두 만족한다. 초기 list가 정확하고 모든 후속 식이 tableau rule에서 얻어졌으며 유한하고 모든 leaf가 닫혔다. 따라서 두 전제로부터 결론이 deducible이다.
Exercise 2도 초기 list에 결론의 f만 들어 있고 모든 가지가 닫혔으므로 proof이다.
이 정의만으로는 \(\Gamma\vdash A\)와 \(\Gamma\models A\)의 동치가 보장되지 않는다. 그것이 22번 및 26번에서 증명할 목표다.`,R`⊢는 규칙으로 만들어낸 증명, ⊨는 가능한 모든 해석의 만족 보존. 둘은 정의부터 다른 개념이다. Soundness와 Completeness는 두 개념을 연결하는 정리다.`),
    lesson('deduction-completed-fair-tableau','열린 가지 하나가 반례 모형을 보장할까?',tab,'Week 13–14 · Open과 Completed를 구별하고 fair expansion의 필요성을 발견',R`1. branch B에 \(t:(\forall x)Px\), \(t:Pa\), \(f:Pb\)가 나타나 있다. 아직 t:C와 f:C의 충돌은 없다. 이 branch를 그대로 만족하는 모형이 있는가? 추가해야 할 식을 찾아라.
2. \(t:(\forall x)(\exists y)Rxy\)에서 시작해 다음 규칙들을 순서대로 적용하여 a₀, a₁, a₂까지 등장시키고, 무엇을 다음에 해야 하는지 적어라.
3. a₀에 대한 전칭 규칙을 처리한 뒤 다시는 전칭 규칙을 사용하지 않는다면 어떤 요구를 놓치는가? 전칭·존재의 네 sign에서 필요한 모든 instance를 놓치지 않는 전개 계획을 제안하라.`,R`1. 없다. B에 전칭문이 참이므로 b에도 참이어야 한다. t:Pb를 추가해야 하며 f:Pb와 충돌한다. 열린 것처럼 보이던 가지가 닫힌다.
2. a₀에 대한 instance에서 t:∃yRa₀y, fresh a₁을 쓰면 t:Ra₀a₁. 다시 a₁을 대입해서 t:∃yRa₁y, fresh a₂로 t:Ra₁a₂. 이제 a₂에 대한 instance도 필요하다. a₀, a₁만 처리했다고 끝내면 안 된다. 유한 모형이 있는 식도 tableau의 이 전개는 무한히 이어질 수 있다.
3. t:∀와 f:∃는 모든 상수 instance를 필요로 한다. t:∃와 f:∀는 witness 하나만 있으면 된다. 모든 상수를 가산 열거하고, 각 단계에서 이전에 놓친 상수와 식의 조합을 차례로 처리한다. 닫힌 가지는 중단한다.`,R`**Def. Completed tableau / Saturated branch.** 닫힌 가지는 더 전개할 필요가 없다. 열린 가지에서는 모든 Boolean 규칙의 요구 사항, 모든 gamma instance 및 모든 delta witness가 충족되어야 한다.
\[\begin{array}{c|c}t:(\forall x)A&\forall c\ t:A_x(c)\\f:(\exists x)A&\forall c\ f:A_x(c)\\t:(\exists x)A&\exists c\ t:A_x(c)\\f:(\forall x)A&\exists c\ f:A_x(c)\end{array}\]
강의의 induced interpretation은 domain을 모든 상수로 두므로 gamma instance 역시 모든 상수에 대해 필요하다. Fair expansion은 필요한 어느 rule task도 끝없이 미루지 않는다.`,R`완료된 tableau가 항상 구성 가능한 이유: 상수 및 가능한 signed sentences의 rule task를 가산 열거한다(하나의 gamma task는 식과 상수의 쌍이다). 각 유한 stage에서 현재의 각 열린 가지에 대해 열거 범위 안에 있고 아직 충족되지 않은 task를 처리한다. delta에 필요한 새 상수는 현재 유한 가지에 존재하지 않는 것으로 택한다. 분기 후 각 자식에서도 처리 내역이 이어진다. 각 stage는 유한이고 열거 범위를 점차 늘리므로 끝까지 열린 가지에 생긴 각각의 task는 언젠가 충족된다. 유한 또는 무한 tree의 극한은 완료 조건을 만족한다.
1번의 반례 후보가 실패하는 이유는 t:∀의 b instance가 빠졌기 때문이다. 완료 조건은 바로 이런 누락을 방지한다.`,R`Open은 충돌이 아직 없다는 구문적 상태이고 Completed는 필요한 전개가 모두 반영되었다는 별개의 조건이다. Completeness에서 두 조건이 모두 필요한 이유다.`),
    lesson('soundness-signed-branch-boolean','규칙을 적용해도 참인 가지가 남을까?',thm,'Week 13B · Soundness Lemma 준비 — Boolean rules에서 만족 가능성 보존을 발견',R`**Exercise A — 한 번의 분기.** I에서 Pa는 참, Qa는 거짓, Ra는 참이라고 하자. 현재 branch가 \(f:(Pa\land Qa),\ t:Ra\)를 갖고 있다.
1. 두 signed sentences는 모두 I에 맞는가? f:conjunction을 전개한 뒤 두 자식 branch 각각에서 I가 모든 signed sentence를 만족하는지 확인하라.
2. 대신 \(t:(Pa\lor Qa),\ t:Ra\)에서 시작하면? \(f:(Pa\supset Qa),\ t:Ra\)에서는?
3. 규칙 적용 전 I가 branch에 기록된 사실과 모두 일치한다면, 전개 이후 몇 개의 자식이 I와 일치해야 충분할까? 기존 식의 truth는 어떻게 되는가?
4. 다른 Boolean rules에도 같은 보존 성질이 있는지 예상하라.`,R`1. Pa∧Qa는 거짓이고 Ra는 참이므로 초기의 두 sign은 모두 I와 일치한다. f:conjunction은 f:Pa와 f:Qa로 분기한다. 앞의 가지는 I에서 Pa가 참이므로 맞지 않고, 뒤의 가지는 Qa가 거짓이어서 I와 일치한다.
2. t:disjunction은 t:Pa, t:Qa로 분기한다. t:Pa 쪽만 I와 일치한다. f:conditional은 t:Pa와 f:Qa를 같은 가지에 추가하는 비분기 규칙이고 둘 다 I와 일치한다.
3. 중요한 것은 **적어도 하나의 branch**가 여전히 만족 가능하다는 점이다. 기존 식은 바꾸지 않았으므로 I에서의 truth가 그대로 유지된다.
4. negation은 sign을 바꾸는 것으로 충분하다. 참인 conjunction이나 거짓인 disjunction은 두 결과가 다 필요하다. 다른 분기 규칙에서는 truth condition에 의해 적어도 한 선택지가 참이다. 모든 Boolean 규칙을 한 원리로 정리할 수 있다.`,R`**Def. Signed truth.** Sentence A에 대하여 t:A가 I에서 참인 것은 I⊨A, f:A가 I에서 참인 것은 I⊭A와 동치다. Branch의 모든 signed sentences가 어떤 하나의 I에서 참이면 그 branch는 satisfiable이다.
**Lemma (Boolean part of Soundness Lemma).** B의 모든 signed sentences가 I에서 참이라면 한 Boolean rule 적용으로 생성된 적어도 하나의 extension B'의 모든 signed sentences도 동일한 I에서 참이다.
다음에서 세미콜론은 같은 branch, 세로선은 서로 다른 branch를 표시한다(C,E는 sentence).
\[\begin{array}{c|l}t:\neg C&f:C\\f:\neg C&t:C\\t:(C\land E)&t:C\ ;\ t:E\\f:(C\land E)&f:C\mid f:E\\t:(C\lor E)&t:C\mid t:E\\f:(C\lor E)&f:C\ ;\ f:E\\t:(C\supset E)&f:C\mid t:E\\f:(C\supset E)&t:C\ ;\ f:E\end{array}\]`,R`전략: 새로운 식만 확인하면 된다. 기존 B의 식은 동일한 I에서 이미 참이다.
t:¬C이면 C가 거짓, f:¬C이면 C가 참이므로 지정된 sign을 추가할 수 있다.
t:(C∧E)이면 둘 다 참. f:(C∧E)이면 적어도 하나가 거짓이므로 그 f-sign의 가지를 고른다. 다른 가지가 거짓이어도 된다.
t:(C∨E)이면 적어도 하나가 참이므로 그 t-sign의 가지를 고른다. f:(C∨E)이면 둘 다 거짓이라 두 f-sign을 함께 추가할 수 있다.
t:(C⊃E)이면 C가 거짓이거나 E가 참이므로 해당 가지를 고른다. f:(C⊃E)이면 C가 참이고 E가 거짓이므로 두 sign을 함께 추가할 수 있다.
Equivalence를 두 조건문의 conjunction으로 나타내면 이미 위에 포함된다. 직접 분기하는 경우 t-sign은 두 부분식이 모두 참 또는 모두 거짓인 가지, f-sign은 서로 다른 truth인 가지를 고른다.
모든 경우에 새로운 식이 I에서 참인 extension을 얻었다.`,R`Tableau는 정답 가지를 미리 알 필요 없이 가능한 경우를 모두 펼친다. 만족 가능한 경우를 최소 하나 보존하면 soundness를 증명하기에 충분하다. 21번에서는 동일한 I를 쓰기 어려운 양화사 규칙을 다룬다.`),
    lesson('soundness-quantifier-rules','왜 새 witness에는 fresh constant가 필요할까?',thm,'HW7 Q1–Q3 연결 · Soundness Lemma의 양화사 네 경우와 Lemma 1, 2*',R`\[D=\{0,1\},\ F(a)=0,\ F(c)=0,\ F(P)=\{0\}\]
**Exercise A — 기존 이름을 써도 되는 경우.**
1. \(t:(\forall x)(Px\lor\neg Px)\)에 a를 instantiate하면 무엇이 추가되는가? I를 바꿀 필요가 있는가? \(f:(\exists x)(Px\land\neg Px)\)에는?
**Exercise B — 새 이름이 필요한 경우.** Branch B에는 \(t:Pa,\ t:(\exists x)\neg Px\)가 있다. c는 B에 등장하지 않는다.
2. B는 I에서 만족되는가? 존재문의 witness는 무엇인가?
3. a를 witness로 잘못 사용했을 때와 c를 사용할 때 생기는 식을 각각 적어라. 현재 I에서 두 식은 만족되는가?
4. F(c)만 어떻게 바꾸면 c로 만든 instance가 참이 되는가? 기존 B의 식은 여전히 참인가? 13번과 14번을 이용해 이유를 설명하라.
5. B가 대신 \(t:Pa,\ f:(\forall x)Px\)를 포함하면 어떤 witness를 찾아야 하는가?`,R`1. 각각 t:(Pa∨¬Pa), f:(Pa∧¬Pa)를 얻는다. 모든 d에서 성립하던 조건이므로 a의 값 0에서도 성립한다. F를 변경할 필요가 없다.
2. Pa는 참이고 ¬Px는 x=1에서 참이다. 따라서 존재문도 참이고 B 전체가 I에서 만족된다.
3. a로 치환하면 t:¬Pa가 추가되어 t:Pa와 충돌한다. c로 치환하면 t:¬Pc가 추가되지만 현재 F(c)=0이므로 여전히 거짓이다. 단지 fresh라는 이유만으로 기존 I가 그 instance를 만족하는 것은 아니다!
4. F'(c)=1로 고치고 다른 정보는 동일하게 둔다. 그러면 t:¬Pc가 참이 된다. 13번 Lemma 1에 의해 c가 없는 기존 식은 truth가 변하지 않는다. 14번의 치환 정리에 의해 x=1에서의 ¬Px가 c-instance의 truth로 전달된다. 새로운 해석 I'가 전체 확장 branch를 만족한다.
5. 전칭문이 거짓임을 보이는 반례 d=1을 택한다. fresh c에 F'(c)=1을 주면 f:Pc가 I'에서 참이고 기존 B도 보존된다.`,R`**Soundness Lemma (전체).** B의 signed sentences가 I에서 모두 참이면 하나의 tableau rule 적용으로 생긴 적어도 하나의 extension B'에 대해, B'의 signed sentences가 모두 참인 해석 I'가 존재한다.
Gamma (t:∀, f:∃): 임의 상수를 사용하고 I'=I.
Delta (t:∃, f:∀): fresh constant c를 사용한다. D는 그대로 두고 c에만 알맞은 witness 값을 지정한다. Lemma 1(13번)과 semantic substitution(14번)이 각각 기존 식 보존과 새 instance의 truth를 보장한다.`,R`모든 signed formulas가 sentence인 상황을 가정한다. 임의의 assignment s를 고정해도 sentence의 truth는 달라지지 않는다.
(a) t:(∀x)A: 모든 d∈D에서 I,s[x|d]⊨A. d=F(a)를 택하고 14번으로 I,s⊨Aₓ(a)를 얻는다. instance가 sentence이므로 t:Aₓ(a)는 I에서 참이다.
(b) f:(∃x)A: 모든 d∈D에서 I,s[x|d]⊭A. d=F(a)에서도 성립하고 14번으로 f:Aₓ(a)가 I에서 참이다. 두 경우 I'=I이다.
(c) t:(∃x)A: 어떤 d∈D에 대해 I,s[x|d]⊨A. fresh c를 택하고 I'=(D,F')에서 F'(c)=d, 그 외의 해석은 같게 둔다. c는 A에도 없으므로 Lemma 1에 의해 I',s[x|d]⊨A이다.
\[I',s[x|F'(c)]\models A\iff I',s\models A_x(c).\]
따라서 I',s⊨Aₓ(c). instance는 sentence이므로 I'⊨Aₓ(c)이다. 또한 B의 모든 기존 sentence는 c를 포함하지 않으므로 Lemma 1에 의해 이전 truth가 보존된다. B' 전체가 I'에서 만족된다.
(d) f:(∀x)A: 어떤 d∈D에 대해 I,s[x|d]⊭A. (c)와 동일하게 fresh c에 d를 지정한다. Lemma 1로 I',s[x|d]⊭A, 14번으로 I',s⊭Aₓ(c)이므로 f:Aₓ(c)가 참이다. 기존 B의 truth도 앞과 같은 이유로 보존된다.
20번의 Boolean cases와 합치면 모든 tableau rule에 대해 Lemma가 성립한다.`,R`Gamma는 이미 정해진 상수의 값을 사용해도 보편 조건이 충분하다. Delta는 증인에 이름을 새로 붙여야 한다. Fresh는 I'에서 이름의 값을 바꾸더라도 기존 branch의 truth에 영향을 주지 않는다는 보장이다.`),
    lesson('soundness-theorem-proof','반례가 있으면 왜 Tableau가 끝까지 닫힐 수 없을까?',thm,'Week 13B · Soundness의 대우를 반례 추적에서 발견',R`**Exercise A — 반례 한 개를 끝까지 추적하기.** 추론이 \(Pa\lor Qa\vdash Pa\)라고 하자. I에서 D={0}, F(a)=0, F(P)=∅, F(Q)={0}이다.
1. 의미론상 전제와 결론의 truth를 구하라. 추론이 valid한가?
2. 초기 list를 쓰고 두 가지를 전개하라. 어떤 가지가 닫히며 어떤 가지가 I와 일치하는가?
3. 닫히지 않은 가지의 식을 논리적으로 모순시키는 올바른 rule을 더 적용할 수 있을까? 왜?
**Exercise B — 임의의 Tableau.** 다른 추론에서도 반례 I가 주어졌고, 규칙을 적용할 때마다 20–21번에서 적어도 하나의 만족 가능한 자식을 얻는다고 하자.
4. 유한 번 rule을 적용했을 때 '적어도 한 leaf가 만족 가능하다'는 성질이 없어지는 순간이 있는가? 모든 leaf가 닫힐 수 있을까?
5. 이것이 '증명 가능하면 의미론적으로 함의한다'는 문장과 어떻게 연결되는가?`,R`1. Pa는 거짓, Qa는 참이므로 전제는 참이고 결론은 거짓이다. I는 함의의 반례다.
2. 초기 list는 t:(Pa∨Qa), f:Pa이다. t:disjunction을 전개하면 t:Pa의 가지는 f:Pa와 충돌하고, t:Qa의 가지는 f:Pa와 함께 I에서 만족된다.
3. 열린 가지에 있는 두 원자식은 서로 모순되지 않는다. 더 복잡한 추론에서도 현재 만족 가능한 branch를 규칙으로 확장하면 Soundness Lemma에 의해 적어도 한 자식이 만족 가능하므로 그 자식은 닫힐 수 없다.
4. 처음에는 반례 I가 초기 list를 만족시킨다. 만족 가능한 leaf가 확장되지 않았다면 그대로 남는다. 확장되었다면 Lemma로 만족 가능한 자식이 생긴다. 따라서 유한한 모든 단계에서 적어도 한 leaf가 만족 가능하다. 모든 leaf가 닫히려면 그 leaf도 닫혀야 하지만 t:C와 f:C를 한 해석이 둘 다 만족할 수 없다.
5. 반례가 있는 추론은 deduction을 만들 수 없다는 대우가 얻어진다. 이를 원래 방향으로 바꾼 것이 Soundness Theorem이다.`,R`**Thm. Soundness Theorem.** 유한한 sentence 집합 Γ와 sentence A에 대해
\[\Gamma\vdash A\Rightarrow\Gamma\models A.\]
대우:
\[\Gamma\not\models A\Rightarrow\Gamma\not\vdash A.\]
Soundness Lemma는 rule 한 번에 대한 만족 가능성 보존이고 Soundness Theorem은 유한 deduction 전체에 대한 의미론적 타당성이다.`,R`전략: 대우를 증명하기 위해 20–21번의 Lemma를 tableau의 construction stage에 대한 귀납 불변식으로 사용한다.
Γ⊭A라 하자. 그러면 모든 C∈Γ에 대해 I⊨C이고 I⊭A인 해석 I가 있다. Γ의 각 식에 t, A에 f를 붙인 초기 list는 I에서 satisfiable이다.
임의의 유한 tableau T를 선택하자. 불변식은 각 construction stage마다 적어도 한 satisfiable leaf가 존재한다는 것이다.
Base: 초기 list는 위 I에서 만족된다.
Step: 해당 leaf에 rule이 적용되지 않으면 그대로 남는다. 적용된다면 Soundness Lemma에 의해 적어도 하나의 자식 leaf가 satisfiable이다(해석은 바뀔 수 있다).
따라서 마지막 stage에도 satisfiable leaf가 남는다. 그 leaf가 closed라면 어떤 sentence C에 t:C와 f:C가 모두 있으므로 이를 만족하는 해석이 C를 참이면서 거짓으로 만들어야 한다. 모순이다. 그러므로 T는 closed가 아니다.
T는 임의였으므로 Γ⊬A이다. 대우에 의해 Soundness가 성립한다. 무한 branch 전체에 대한 단일 해석은 찾을 필요가 없다. 유한한 deduction 하나라도 존재하는지를 배제하면 충분하기 때문이다.`,R`반례 I → 초기 list satisfiable → 각 rule에서 적어도 하나의 가능성 보존 → 유한 closed Tableau 불가능. 이 네 단계가 Soundness 증명의 뼈대다. 반대로 열린 가지를 모형으로 바꾸는 것은 다음 단계의 문제다.`),
    lesson('completeness-induced-interpretation','가지에 기록된 원자식으로 세계를 만들기',thm,'Week 14A · Induced Interpretation의 구성 동기와 Truth Lemma의 base case',R`**Exercise A — 모형 설계.** 열린 branch B의 atomic signed sentences가 다음과 같다고 하자.
\[t:Pa,\quad f:Pb,\quad t:Rab,\quad f:Rba\]
1. a,b를 서로 다른 대상으로 해석하고 모든 sign을 만족하는 해석을 직접 만들어라. 자유롭게 D와 F를 정하되 가능한 한 단순하게 만들자.
2. 상수 자체를 domain의 원소로 쓰고 각 상수가 자기 자신을 가리키도록 해도 가능한가? P,R의 extension에 정확히 어떤 원소들을 넣어야 하는가?
3. t:Pb를 B에 나중에 추가하면 앞에서 사용한 방법이 왜 실패할까?
4. D를 등장한 a,b로만 하고 싶지만, 강의에서는 모든 상수를 D로 둔다. 16번의 '모든 대상에 이름'과 19번의 완료 조건에 이 모형을 연결해 보라.`,R`1. 예를 들어 D={0,1}, F(a)=0,F(b)=1,F(P)={0},F(R)={(0,1)}이면 네 sign을 모두 만족한다.
2. 더 기계적으로 D=Const, 모든 상수 c에 F(c)=c로 두자. 양의 원자식이 지시하는 값만 extension에 넣는다.
\[F(P)=\{a\},\quad F(R)=\{(a,b)\}\]
(문제에서 제시한 것이 P,R의 모든 positive atomic sentences라는 가정이다.) 따라서 Pa,Rab는 참, Pb,Rba는 거짓이다. 다른 predicate는 적절한 공집합으로 정할 수 있다.
3. B에 t:Pb도 있으면 F(P)에 b를 넣어야 하지만 f:Pb는 b가 없어야 한다는 뜻이다. 두 요구를 동시에 만족시키는 해석은 없다. 열린 가지라는 가정이 모순을 막는다.
4. domain을 모든 상수로 두면 각 domain 원소 c는 자신의 이름 c를 갖는다. 16번의 Lemma 3을 바로 적용할 수 있고, 19번에서 모든 상수에 대한 gamma instance를 요구한 이유와도 맞아떨어진다. 이 방식은 branch에 표현된 사실에서 모형을 자동으로 만드는 규칙이다.`,R`**Def. Induced interpretation.** 열린 branch B로부터 \(I_B=\langle D,F\rangle\)를 다음과 같이 정의한다.
\[D=Const,\quad F(c)=c\quad(c\in Const)\]
B에 등장하는 모든 n-place predicate P에 대해
\[F(P)=\{(c_1,\ldots,c_n)\in D^n:t:Pc_1\cdots c_n\in B\}\]
B에 나타나지 않는 predicate의 extension은 임의의 적절한 부분집합으로 둔다(예: ∅).
**Thm. Atomic base case.** B에 나타난 t:A는 I_B에서 참이고 f:A는 I_B에서 거짓이다. 여기서 A는 atomic sentence이다.`,R`전략: atomic sentence의 satisfaction 정의와 F의 구성 방식을 직접 연결한다.
A=Pc₁⋯cₙ라고 하자. 각 cᵢ의 해석은 cᵢ 그 자체이고 A의 predicate P는 B에 등장한다.
\[\begin{aligned}I_B\models Pc_1\cdots c_n&\iff (F(c_1),\ldots,F(c_n))\in F(P)\\&\iff (c_1,\ldots,c_n)\in F(P)\\&\iff t:Pc_1\cdots c_n\in B.\end{aligned}\]
따라서 t:A가 B에 있으면 I_B⊨A이다. f:A가 B에 있다면 B가 open이므로 t:A는 B에 없다. 위 동치에서 I_B⊭A를 얻는다.
등장하지 않는 predicate의 값은 A를 평가할 때 필요하지 않다. 이 증명은 모든 atomic signed sentences에 대한 정확한 truth 보존을 보인다.`,R`새로운 모형을 찾는 것이 아니라 branch의 positive atoms를 그대로 모형에 복사한다. Open 조건은 negative atom과의 충돌을 막고, Const를 domain으로 쓰는 것은 모든 대상에 이름이 있게 만든다. 다음 단원에서 복합식까지 같은 모형이 만족하는지 확인한다.`),
    lesson('truth-lemma-connectives','원자식의 모형이 복합식도 만족하는 이유',thm,'Week 14A / HW7 · Truth Lemma Boolean step의 핵심인 completed 조건과 귀납가정',R`**Exercise A — 모델에서 확인하기.** 완료된 열린 branch B를 만들고 싶다. B에 \(t:(Pa\lor Qa),\ f:Pa,\ t:\neg Pa\)가 있다고 하자.
1. t:disjunction과 t:negation을 전개하고 살아남는 branch를 선택하라. 그 branch의 positive atomic sentences를 모형으로 만들면 Pa,Qa의 truth는 무엇인가?
2. 그 모형에서 원래 복합식 Pa∨Qa와 ¬Pa도 참인가? 복합식의 truth를 얻기 위해 이미 확보한 것은 무엇이었나?
3. 반대로 t:(Pa∨Qa) 하나만 있고 아직 전개하지 않은 열린 가지를 생각하라. 위 방식으로 모형을 만들면 왜 Pa∨Qa의 참을 보장할 수 없는가?
**Exercise B — 부분식 활용.** \(f:(C\supset E)\in B\)일 때 완료 조건은 어떤 signed subformulas를 요구하는가? 그것들이 모두 모형과 일치한다고 가정하면 전체 조건문의 sign도 보존되는가?`,R`1. t:disjunction은 t:Pa 또는 t:Qa로 분기한다. t:Pa 쪽은 f:Pa와 충돌한다. 열린 가지에는 t:Qa와 f:Pa가 있고 t:¬Pa에서 얻는 f:Pa도 이미 있다. 유도 모형에서 F(P)=∅, F(Q)={a}이다.
2. Qa가 참이라 Pa∨Qa는 참이다. Pa가 거짓이라 ¬Pa도 참이다. 복합식이 직접 F에 저장된 것이 아니라, 완료 조건이 충분한 **부분식의 sign**을 제공하고 그 부분식의 truth를 통해 원래 식의 truth가 결정된다.
3. t:(Pa∨Qa)만 있는 가지는 open이지만 아직 completed가 아니다. positive atoms가 없으므로 P와 Q의 extension이 모두 비어 있고 disjunction도 거짓이다. 완료 조건이 없으면 필요한 부분식 정보를 얻지 못한다.
4. f:conditional의 완료 조건은 t:C와 f:E가 같은 branch에 있어야 한다는 것이다. C가 참이고 E가 거짓이면 C⊃E가 거짓이다. C,E가 원자식이 아니라도 '더 작은 식은 이미 sign이 보존된다'고 가정하면 동일한 논리가 통한다. 이것이 귀납법의 동기다.`,R`**Truth Lemma.** T는 completed tableau, B는 열린 branch, I_B는 B가 유도한 해석이라 하자. B의 모든 signed sentences는 I_B에서 참이다. 즉
\[t:A\in B\Rightarrow I_B\models A\]
\[f:A\in B\Rightarrow I_B\not\models A.\]
**Degree d(A)** (HW7의 정의): atomic은 0, negation은 하위 식의 degree+1, binary connective는 두 degree의 max+1, quantifier는 body의 degree+1.
\[d(\neg C)=d(C)+1\]
\[d(C\land E)=\max(d(C),d(E))+1\]
\[d((\forall x)C)=d(C)+1\]
Strong induction on d(A)를 사용한다. 이번에는 Boolean cases, 다음에는 quantifier cases를 완성한다.`,R`Base: 23번의 atomic case이다.
IH: degree가 더 작은 모든 sentence C에 대해 t:C가 B에 있으면 I_B⊨C, f:C가 B에 있으면 I_B⊭C라고 가정한다.
Step: B가 completed이므로 각 sign의 tableau rule이 요구하는 다음 식이 같은 가지에 존재한다. 각 부분식의 degree는 더 작으므로 IH를 사용할 수 있다.
• t:¬C → f:C → C 거짓 → ¬C 참. f:¬C → t:C → C 참 → ¬C 거짓.
• t:(C∧E) → t:C,t:E → 둘 다 참 → conjunction 참. f:(C∧E) → f:C 또는 f:E → 하나 이상 거짓 → conjunction 거짓.
• t:(C∨E) → t:C 또는 t:E → 하나 이상 참 → disjunction 참. f:(C∨E) → f:C,f:E → 둘 다 거짓 → disjunction 거짓.
• t:(C⊃E) → f:C 또는 t:E → 전건 거짓 또는 후건 참 → conditional 참. f:(C⊃E) → t:C,f:E → 전건 참, 후건 거짓 → conditional 거짓.
Equivalence를 직접 전개하는 경우 t-sign에서는 두 부분식의 같은 sign, f-sign에서는 다른 sign을 완료 조건이 보장한다. IH와 equivalence의 진리 조건을 적용한다.
양화사가 있는 sentence는 아직 처리하지 않았으므로 전체 Truth Lemma는 25번에서 완성된다.`,R`Soundness는 I에서 branch로 truth를 전달하지만 Truth Lemma는 branch에서 I_B의 truth를 복원한다. Completed 조건으로 더 작은 sign을 얻고 IH로 그 truth를 확보하는 구조가 중요하다.`),
    lesson('truth-lemma-quantifiers','상수 instance로 양화문까지 복원하기',thm,'Week 14A / HW7 · Lemma 3과 degree induction을 결합하는 Truth Lemma의 핵심',R`**Exercise A — 유도 모형에서 양화문의 truth.** 상수들을 a₀,a₁,a₂,…로 열거한다. 아래의 각 경우에 branch는 나열한 식들을 포함하는 completed open branch라고 하자.
1. \(t:(\forall x)Px\)와 모든 i에 대한 t:Paᵢ가 있다. 유도 모형에서 F(P)는 무엇인가? (∀x)Px는 참인가?
2. \(f:(\forall x)Px\)와 f:Pa₀가 있다. a₀는 F(P)에 들어갈 수 있는가? 이 전칭문의 truth를 판정하라.
3. \(t:(\exists x)Px\)와 t:Pa₁이 있다. witness는 무엇인가?
4. \(f:(\exists x)Px\) 및 모든 i에 대한 f:Paᵢ가 있다. F(P)는 무엇인가?
**Exercise B — 일반화의 준비.** 위의 P x 대신 \(A=Px\land(\exists y)Rxy\)를 넣자. \(A_x(a_i)\)의 degree와 \((\forall x)A\)의 degree를 비교하라. 모든 constant instance의 truth를 확보했다면 domain 모든 원소에서의 truth를 어떻게 얻는가?`,R`1. 모든 c∈Const가 F(P)에 들어간다. D=Const이므로 F(P)=D이고 ∀xPx는 참이다.
2. B가 open이므로 t:Pa₀는 없다. a₀∉F(P)이고 a₀는 전칭문의 반례이므로 전칭문은 거짓이다.
3. a₁∈F(P)가 보장되므로 a₁이 witness이고 존재문은 참이다.
4. 모든 상수의 negative atom이 있으므로 어느 상수도 F(P)에 속하지 않는다. F(P)=∅이고 존재문은 거짓이다.
5. Px∧(∃y)Rxy의 degree는 max(0,1)+1=2이다. 상수 치환은 연결사와 양화사의 구조를 보존하므로 Aₓ(aᵢ)도 degree 2, 양화문은 degree 3이다. 따라서 하위 instance의 truth에는 IH를 사용할 수 있다. I_B에서는 F(c)=c이고 D=Const이므로 Lemma 3이 모든 d에 대한 검사를 상수 instance 검사로 바꿔 준다. A가 원자식이 아니어도 앞 1–4에서 했던 논리가 그대로 이어진다.`,R`**Truth Lemma — Quantifier step.** B가 completed open branch이고 I_B가 induced interpretation이라고 하자. 양화문이 sentence이면 A의 자유변수는 많아야 x 하나이므로 Aₓ(c)도 sentence이다.
\[d(A_x(c))=d(A)<d((\forall x)A)=d((\exists x)A)\]
I_B에서는 모든 d∈D에 이름이 있으므로 Lemma 3의 다음 형태를 사용할 수 있다.
\[I_B\models(\forall x)A\iff\forall c\in Const,\ I_B\models A_x(c)\]
\[I_B\models(\exists x)A\iff\exists c\in Const,\ I_B\models A_x(c)\]
Completed 조건과 IH를 적용해 네 sign 모두가 I_B에서 참임을 보인다.`,R`전략: 19번의 완료 조건 → 더 작은 instance에 대한 IH → 16번의 Lemma 3 순으로 연결한다.
(1) t:∀: 모든 c∈Const에 대해 t:Aₓ(c)∈B이다. IH에 의해 모든 c에서 I_B⊨Aₓ(c). Lemma 3에 의해 I_B⊨(∀x)A.
\[\begin{aligned}t:(\forall x)A\in B&\Rightarrow\forall c\in Const,\ t:A_x(c)\in B\\&\Rightarrow\forall c\in Const,\ I_B\models A_x(c)\\&\Rightarrow I_B\models(\forall x)A.\end{aligned}\]
(2) f:∀: 어떤 c에서 f:Aₓ(c)∈B이다. IH에 의해 I_B⊭Aₓ(c). 따라서 모든 instance가 참이라는 조건이 실패하고 Lemma 3에 의해 I_B⊭(∀x)A.
(3) t:∃: 어떤 c에서 t:Aₓ(c)∈B이다. IH로 I_B⊨Aₓ(c), Lemma 3으로 I_B⊨(∃x)A.
(4) f:∃: 모든 c에서 f:Aₓ(c)∈B이다. IH로 모든 c에서 I_B⊭Aₓ(c). 참인 instance가 하나도 없으므로 Lemma 3으로 I_B⊭(∃x)A.
모든 경우 instance의 degree가 작기 때문에 IH 적용이 정당하다. 23번의 base와 24번의 Boolean cases까지 합하면 강한 귀납에 의해 Truth Lemma 전체가 증명된다.`,R`왜 domain을 Const로 만들었는지, 왜 모든 gamma instance가 필요한지, 왜 substitution lemma를 증명했는지가 여기서 하나로 연결된다. 세 조건 중 하나라도 없으면 양화사 단계에서 막힌다.`),
    lesson('completeness-theorem-proof','[GOAL] 증명이 없다면 어떻게 반례를 만들까?',thm,'Week 14A · Completeness — 열린 가지에서 countermodel을 직접 만들고 대우를 일반화',R`**Exercise A — 반례를 Tableau에서 직접 얻기.** 다음 추론을 생각하자.
\[(\exists x)Px\vdash(\forall x)Px\]
1. 전제가 참, 결론이 거짓인 초기 signed list를 작성하라. 두 delta rule을 각각 적용해 fresh a,b에 관한 원자식을 얻어라.
2. 열린 branch가 completed인지 확인하라. 23번 방식으로 I_B를 구성하고 전제와 결론의 truth를 계산하라.
3. 이번에는 복합식이 섞인 일반적인 추론이라고 하자. 원자식만 그대로 읽어서 전제의 truth를 보장할 수 없다면 어떤 앞선 정리가 그것을 보장하는가?
**Exercise B — 전체 증명 전략.** 어떤 유한 sentence 추론에 대해 closed deduction이 없다고 가정한다. 19번의 fair expansion으로 completed Tableau를 구성한다.
4. 왜 열린 branch가 반드시 있어야 하는가? 모든 branch가 닫힌 무한 finitely branching tree를 생각하면 무엇이 문제인가?
5. 그 열린 branch에 23–25번을 적용하면 전제와 결론이 각각 어떻게 되는가? 이 논리를 원래 방향의 함의로 바꿔 보라.`,R`1. 초기 list는 t:(∃x)Px, f:(∀x)Px이다. 각각 새 witness a,b를 택하면 t:Pa, f:Pb를 얻는다. a≠b이므로 branch에 clash가 없다.
2. 두 delta rule은 witness 하나씩 확보했고, 더 전개할 식이 없으므로 completed open branch이다. I_B는 D=Const, 모든 c에 F(c)=c, F(P)={a}이다. 따라서 a가 존재문의 witness이므로 전제는 참이고 b가 전칭문의 반례이므로 결론은 거짓이다. Tableau가 반례 모형을 직접 제공했다.
3. Truth Lemma(23–25)는 원자식뿐 아니라 branch에 있는 모든 signed sentence가 유도 모형에서 참임을 보장한다. 따라서 원래 복합식의 의미론적 truth도 확보된다.
4. 만일 완성 tree의 모든 branch가 닫혔다면 각 branch는 유한한 시점에서 clash를 갖는다. 닫힌 즉시 전개를 중단한 tree가 무한하다면 유한 분기성 때문에 König의 보조정리로 무한 경로가 생긴다. 이 경로는 닫힌 node 아래로 내려갈 수 없으므로 열린 가지여야 한다. 모순이다. 따라서 모든 branch가 닫혔다면 유한 closed deduction을 얻는다. 가정상 불가능하다.
5. 열린 가지에는 초기 list가 전부 포함되므로 Truth Lemma를 적용하면 모든 전제는 참, 결론만 거짓인 해석을 얻는다. 즉 함의가 성립하지 않는다. 대우로 '함의하면 deduction이 존재한다'가 나온다.`,R`**Thm. Completeness Theorem.** 유한한 sentence 집합 Γ와 sentence A에 대해
\[\Gamma\models A\Rightarrow\Gamma\vdash A.\]
Soundness와 합치면
\[\boxed{\Gamma\models A\iff\Gamma\vdash A}\]
의미론적 타당성과 구문적 증명 가능성이 정확히 일치한다. 여기서 다루는 것은 강의에서 제한한 유한 전제 및 sentence의 경우다.`,R`전략: 대우 \(\Gamma\not\vdash A\Rightarrow\Gamma\not\models A\)를 보인다. 목표는 증명이 없다는 구문적 정보로부터 반례 해석을 만드는 것이다.
1. Γ⊬A라고 가정한다. 모든 C∈Γ에 t:C를, A에 f:A를 붙여 초기 list를 만든다.
2. 19번의 공정한 전개로 completed Tableau T를 생성한다. T의 branch가 모두 closed라면 닫힌 순간부터 더 전개하지 않는 이 유한 분기 tree는 유한이어야 한다. 무한하다고 가정하면 König의 보조정리에 의해 무한 경로가 존재하고, 닫힌 node에서는 전개가 중단되므로 이 경로는 open이어서 모순이다. 따라서 T가 모두 닫혔다면 유한 closed deduction이 되며 Γ⊬A와 모순이다.
3. 그러므로 T에 completed open branch B가 존재한다. 23번에 따라 \(I_B=\langle Const,F\rangle\)를 구성한다. 모든 c에 F(c)=c이고 각 predicate의 extension은 B의 positive atomic sentences로부터 정한다.
4. 24–25번의 Truth Lemma에 의해 B 내의 모든 signed sentences가 I_B에서 참이다. 특히 초기 list는 B에 포함되어 있으므로
\[\forall C\in\Gamma,\ I_B\models C,\qquad I_B\not\models A.\]
5. 이는 Γ의 model이면서 A의 model은 아닌 해석이므로 Γ⊭A이다. 대우에 의해 Completeness가 성립한다.
Soundness는 22번에서 반례를 이용하여 어떠한 유한 deduction도 닫힐 수 없음을 보였다. Completeness는 반대로 deduction이 없을 때 모형을 구성한다.`,R`최종 연결: fair completed tableau → open branch → induced interpretation → Truth Lemma → countermodel. 문제를 가리지 않고 이 구조를 스스로 재현할 수 있는 것이 학습 목표다. 다 푼 뒤 Pf.를 닫고 Soundness와 Completeness를 각각 처음부터 작성해 보자. 이 Completeness는 논리적 타당성에 대한 정리이지 특정 산술 이론에서 참인 모든 문장이 그 이론으로 증명된다는 뜻이 아니다.`)
  ]
};
