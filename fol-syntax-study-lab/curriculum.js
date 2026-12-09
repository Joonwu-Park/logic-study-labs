// FOL syntax course content. Preserve these IDs when updating.
window.STUDY_LAB = {
  id: "fol-syntax",
  pageTitle: "FOL Syntax Study Lab",
  subjectLabel: "FIRST-ORDER LOGIC",
  sidebarTitle: "일차논리 문법",
  sidebarDescription: "원자식부터 양화사 scope까지",
  heroTitle: "FOL Syntax Study Lab",
  heroSubtitle: "문법 · 괄호 · 양화사",
  description: "두 개의 종합 연습문제로 일차논리 수식을 정확히 조립하고, 괄호와 양화사의 작용 범위를 판별한다. 수업 렉처노트 L₁ 표기법을 사용한다.",
  roadmap: ["Atomic formula & WFF", "Scope & Sentence"],
  insight: "양화사는 그 자체에 괄호를 쓰고, 바로 뒤에 오는 가장 작은 wff를 대상으로 한다. 이항 연결사의 최외곽 괄호 생략은 별도의 표기 관습이다.",
  lessons: [
    {
      id: "atomic-formation-parentheses",
      title: "Atomic formula와 Formation Rules",
      stage: "문법 기초",
      goal: "원자식과 복합식을 구별하고, 괄호를 형성 규칙에 맞게 쓴다.",
      exercise: String.raw`\(P,Q\)는 단항 술어, \(R\)은 이항 술어, \(x,y\)는 변수, \(a\)는 상수라고 하자.

다음 식의 atomic formula 여부와 엄밀한 wff 여부를 판단하고, 잘못된 표기가 있으면 수정하시오. 단, (5)는 최외곽 괄호 생략 관습을 적용한 표기도 함께 판단한다.

(1) \(Rxa\)

(2) \(Pxy\)

(3) \((\forall x)(Px)\)

(4) \((\forall x)(\exists y)Rxy\)

(5) \((\forall x)Px\supset Qx\)`,
      solution: String.raw`**(1) Atomic, wff.** 이항 술어에 변수와 상수를 하나씩 적용하였다.

**(2) Atomic 아님, wff 아님.** 단항 술어에 인자를 두 개 붙였다. 예를 들어 \(Px\) 또는 \(Rxy\)로 수정할 수 있다.

**(3) Atomic 아님, 엄밀한 wff 아님.** 원자식 \(Px\)에 임의의 괄호를 붙이는 형성 규칙은 없다. 따라서 올바른 표기는 \((\forall x)Px\)이다.

**(4) Atomic 아님, wff.** \(Rxy\)에서 존재 양화 규칙을 적용하고 그 결과에 전칭 양화 규칙을 적용하면 된다. 양화사의 대상 전체를 또 괄호로 감쌀 필요가 없다.

**(5) Atomic 아님, 엄밀한 wff 아님.** 이항 연결사의 최외곽 괄호가 생략된 형태이다. 형성 규칙 그대로 복원하면
\[((\forall x)Px\supset Qx)\]
최외곽 괄호 생략을 허용하면 원래 표기도 이 식의 약기로 읽을 수 있다.`,
      theory: String.raw`**Def. Atomic formula.** \(n\)-항 술어 \(P_i^n\)에 정확히 \(n\)개의 개체 기호(변수나 상수)를 적용한 식.
\[P_i^n t_1,\ldots,t_n\]
예: \(Px,Pa,Rxy\). 명제논리의 원자명제와 달리 자유변수가 포함될 수 있다.

**Def. Formation Rules.** L₁의 wff는 다음 규칙으로 귀납적으로 생성된다.

1. 모든 atomic formula는 wff이다.
2. \(A\)가 wff이고 \(x\)가 변수이면
\[(\forall x)A,\quad (\exists x)A\]
도 wff이다.
3. \(A,B\)가 wff이면
\[\neg A,\quad(A\land B),\quad(A\lor B),\quad(A\supset B),\quad(A\equiv B)\]
도 wff이다.

**표기 관습:** 최외곽 이항 연결사의 괄호만 생략할 수 있다고 이 연습에서 약속한다. 이는 추가 형성 규칙이 아니라 읽기 편하게 쓰기 위한 약기이다.

출처: 25SW9A Logic, p.25; 25SW9B Logic, p.5.`,
      proof: String.raw`**형성 과정 검증.** 다음 수식이 wff임을 규칙만 사용해 보여보자.
\[(\forall x)(Px\supset Qx)\]
먼저 \(Px,Qx\)는 원자식이다. 이항 연결사 규칙을 적용하면 \((Px\supset Qx)\)가 wff이다. 마지막으로 전칭 양화 규칙을 적용하면 전체 식이 wff이다.

양화사 뒤에 보이는 괄호는 조건문을 만들 때 이미 생긴 것이다. 양화 규칙은 그 앞에 \((\forall x)\)만 붙인다.

이는 이미 만들어진 노드들을 결합하는 AST 구성과 같다. 원자식은 leaf이고, 부정·양화사·이항 연결사는 내부 노드이다.`,
      key: String.raw`• Atomic formula는 가장 작은 문법적 단위이다. 참·거짓이 이미 결정되었다는 뜻은 아니다.
• 양화사 표기: \((\forall x)A\), \((\exists x)A\).
• 이항 연결사 표기: \((A\supset B)\) 등.
• 양화사 대상에 불필요한 괄호를 추가하는 것과 최외곽 괄호를 약기로 생략하는 것은 다른 문제이다.`
    },
    {
      id: "quantifier-scope-free-bound-sentence",
      title: "Quantifier Scope와 Sentence",
      stage: "종합 적용",
      goal: "양화사의 대상과 각 변수의 free/bound occurrence를 판별한다.",
      exercise: String.raw`\(P,Q\)는 단항 술어, \(R\)은 이항 술어이다.

최외곽 괄호 생략을 허용한다고 하자. 각 식에 대해 아래 세 가지를 구하시오.

① 엄밀한 wff로 복원한다.
② 각 양화사의 scope를 적는다.
③ 각 변수의 출현이 free인지 bound인지 구별하고 sentence 여부를 판별한다.

(1) \((\forall x)Px\supset Qx\)

(2) \((\forall x)(Px\supset Qx)\)

(3) \((\forall x)(\exists y)Rxy\)

(4) \((\forall x)(Px\supset((\exists x)Rxy\land Qx))\)`,
      solution: String.raw`**(1) 양화사의 범위가 좁은 경우**
\[((\forall x)Px\supset Qx)\]
Scope: \(Px\). 첫 번째 술어의 \(x\)는 bound, \(Qx\)의 \(x\)는 free이다. Open formula이므로 sentence가 아니다.

**(2) 양화사의 범위가 넓은 경우**
\[(\forall x)(Px\supset Qx)\]
Scope: \((Px\supset Qx)\). 두 술어의 \(x\) 모두 bound이다. Sentence이다.

**(3) 중첩 양화사**
\[(\forall x)(\exists y)Rxy\]
전칭 양화사의 scope는 \((\exists y)Rxy\), 존재 양화사의 scope는 \(Rxy\)이다. \(Rxy\)의 \(x,y\)는 각각 해당 양화사에 묶인다. Sentence이다.

**(4) 같은 변수 이름의 중첩**
\[(\forall x)(Px\supset((\exists x)Rxy\land Qx))\]
바깥 전칭 양화사의 scope는 \((Px\supset((\exists x)Rxy\land Qx))\), 안쪽 존재 양화사의 scope는 \(Rxy\)이다.
\(Px,Qx\)의 \(x\)는 바깥 양화사에, \(Rxy\)의 \(x\)는 안쪽 양화사에 의해 묶인다. \(Rxy\)의 \(y\)는 free이므로 sentence가 아니다.

모든 문항에서 양화사 자체에 들어 있는 변수 기호의 출현도 렉처노트 정의상 bound이다.`,
      theory: String.raw`**Def. Scope.** 양화사 출현 바로 뒤에 오는 가장 작은 wff가 그 양화사의 scope이다.

**Def. Bound / Free occurrence.** 변수 \(x\)의 출현이 \((\forall x)\)나 \((\exists x)\) 자체에 있거나, 해당 변수에 대한 양화사의 scope 안에 있으면 bound이다. 그렇지 않으면 free이다. 같은 이름의 양화사가 중첩되면 가장 안쪽에서 해당 출현을 포함하는 양화사가 그 출현을 묶는다.

**Def. Open / Closed formula.** Free occurrence가 하나라도 있는 wff를 open formula라고 한다. Free occurrence가 전혀 없는 wff를 closed formula, 즉 sentence라고 한다.

출처: 25SW10B Logic, pp.8–11.`,
      proof: String.raw`**왜 양화사의 대상 전체를 추가로 괄호로 감싸지 않아도 될까?**

형성 규칙에 따라 양화사 뒤에서 완전한 부분식 하나를 읽으면 된다. 원자식은 술어의 항수가 결정하므로 어디에서 끝나는지 알 수 있다. 부정과 양화사는 뒤의 wff 하나를, 이항 연결사는 괄호로 둘러싸인 두 wff를 읽는다.

예를 들어 \((\forall x)Px\supset Qx\)에서 전칭 양화사 바로 뒤의 가장 작은 wff는 \(Px\)이다. 반면 \((\forall x)(Px\supset Qx)\)에서는 괄호로 시작하는 조건문 전체가 바로 뒤의 wff이다.

즉, 형성 규칙이 이미 구조를 구분한다. 그 구조에 따라 각 변수 출현을 감싸는 양화사를 검사하면 sentence 여부도 결정된다.`,
      key: String.raw`• Scope는 단순히 뒤에 적힌 모든 기호가 아니라 바로 다음의 가장 작은 wff이다.
• 같은 변수라도 출현 위치에 따라 free 또는 bound일 수 있다.
• 같은 이름의 양화사가 중첩되는 경우는 프로그램의 variable shadowing과 비슷하다.
• Sentence 판정 기준은 양화사의 존재 자체가 아니라 free occurrence가 없는지 여부이다.`
    }
  ]
};
