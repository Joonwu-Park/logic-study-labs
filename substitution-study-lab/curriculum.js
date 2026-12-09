// Content for 0-2: Substitution. Stable IDs for progress and notes.
window.STUDY_LAB = {
  id: "fol-substitution",
  pageTitle: "Substitution Study Lab",
  subjectLabel: "FOL · SUBSTITUTION",
  sidebarTitle: "0-2. Substitution",
  sidebarDescription: "논리학 기말 · 핵심 연습문제",
  heroTitle: "Substitution Study Lab",
  heroSubtitle: "Free occurrences에서 tableau와 의미론까지",
  description: "치환을 직접 계산하고, 추상적인 formula에 적용하고, assignment와의 관계를 이해합니다. 렉노의 정의 및 정리를 바탕으로 중복 문제를 줄인 핵심 복습 과정입니다.",
  roadmap: ["Free occurrence", "Symbol / Formula", "치환 성질", "Tableau", "Semantics", "심화"],
  insight: "치환은 기호를 바꾸는 문법적 연산입니다. 해석과 assignment는 치환된 formula의 만족 여부를 판단할 때 사용합니다.",
  lessons: [
    {
      id: "free-occurrence-formula-substitution",
      title: "Free occurrence와 formula 치환",
      stage: "기초",
      goal: "양화사의 scope를 파악하고 free occurrence만 치환한다.",
      exercise: String.raw`상수 \(a,b\)와 변수 \(x,y\)가 주어져 있다. 아래 formula의 free occurrence를 모두 찾고 두 치환을 계산하시오.
\[A=(Px\land(\forall x)Qxy)\land(\exists y)Rxy\]
(1) \(A_x(a)\)를 구하시오.
(2) \(A_y(b)\)를 구하시오.
(3) \([A_x(a)]_y(b)\)를 구하고 sentence인지 판단하시오.`,
      solution: String.raw`**Free occurrence:** \(Px\)의 \(x\), \(Qxy\)의 \(y\), \(Rxy\)의 \(x\).
\(Qxy\)의 \(x\)는 보편 양화사에 의해, \(Rxy\)의 \(y\)는 존재 양화사에 의해 bound된다.
\[A_x(a)=(Pa\land(\forall x)Qxy)\land(\exists y)Ray\]
\[A_y(b)=(Px\land(\forall x)Qxb)\land(\exists y)Rxy\]
\[[A_x(a)]_y(b)=(Pa\land(\forall x)Qxb)\land(\exists y)Ray\]
마지막 결과에는 free occurrence가 없으므로 sentence이다.`,
      theory: String.raw`**Def. Scope / Free occurrence.** 양화사의 scope는 바로 뒤의 가장 작은 well-formed formula이다. 변수 \(x\)가 \((\forall x)\), \((\exists x)\) 자체 또는 이 양화사의 scope에 등장하면 bound occurrence이고, 아니면 free occurrence이다.
**Def. Sentence.** Free occurrence가 없는 formula.
**Def. Substitution.** \(A_x(a)\)는 \(A\) 내의 모든 free occurrence of \(x\)를 상수 \(a\)로 바꾼 formula이다.
렉노 Week 10A, pp. 25–28; Week 12B, p. 15; Final Review, p. 8.`,
      proof: String.raw`예를 들어 \((\forall x)Pxy\)에서는 \(x\)가 bound이지만 \(y\)는 free이다.
\[[(\forall x)Pxy]_x(a)=(\forall x)Pxy\]
\[[(\forall x)Pxy]_y(b)=(\forall x)Pxb\]
변수 이름이 같더라도 occurrence의 위치에 따라 치환 가능 여부가 달라진다. 이는 정의를 직접 적용한 결과이다.`,
      key: String.raw`**Interpretation 없이 계산한다.** 치환의 대상은 변수의 모든 free occurrence이다. Bound occurrence와 상수는 그대로 둔다. 같은 변수라도 위치에 따라 free 또는 bound일 수 있다.`
    },
    {
      id: "individual-symbol-atomic-substitution",
      title: "Individual symbol과 atomic formula 치환",
      stage: "기초",
      goal: "복잡하게 보이는 t[x∣a] 표기의 입력과 출력을 구분한다.",
      exercise: String.raw`(1) 다음 individual symbol 치환을 계산하시오.
\[x[x\mid a],\quad y[x\mid a],\quad b[x\mid a],\quad x[x\mid c]\]
(2) 다음 atomic formula의 각 argument에 위 연산을 적용하시오.
\[[Pxybx]_x(a)\]`,
      solution: String.raw`(1) 치환 대상과 같은 기호만 바뀐다.
\[\begin{aligned}
x[x\mid a]&=a\\
y[x\mid a]&=y\\
b[x\mid a]&=b\\
x[x\mid c]&=c
\end{aligned}\]
(2) Predicate 자체는 변경하지 않고 각 individual symbol을 치환한다.
\[\begin{aligned}
[Pxybx]_x(a)
&=P\,x[x\mid a]\,y[x\mid a]\,b[x\mid a]\,x[x\mid a]\\
&=Payba
\end{aligned}\]`,
      theory: String.raw`**Def. Individual symbol substitution.** 렉노의 individual symbol은 변수 또는 상수이다. \(t\)는 임의의 individual symbol, \(x\)는 변수, \(a\)는 상수이다.
\[t[x\mid a]=\begin{cases}a&t=x\\t&t\ne x\end{cases}\]
**Thm. Atomic formula substitution.**
\[[Pt_1\cdots t_n]_x(a)=Pt_1[x\mid a]\cdots t_n[x\mid a]\]
렉노 Week 13A, p. 16; Week 13B, Lemma 2.`,
      proof: String.raw`Atomic formula에는 양화사가 없으므로 모든 변수 occurrence가 free이다. 각 argument가 \(x\)일 때만 \(a\)로 바꾸고, 그 외에는 그대로 둔다. 따라서 formula 치환의 정의와 argument별 치환의 결과가 정확히 일치한다.`,
      key: String.raw`**기호 → 기호**: \(t[x\mid a]\).
**Formula → Formula**: \(A_x(a)\).
상수의 값이나 predicate의 해석을 몰라도 계산할 수 있다. 이 세분화된 표기는 구조적 induction을 하기 위한 것이다.`
    },
    {
      id: "substitution-properties",
      title: "추상적인 formula와 치환의 성질",
      stage: "성질",
      goal: "단순한 치환을 복합 formula로 일반화하고 sentence가 보존되는 이유를 이해한다.",
      exercise: String.raw`임의의 formula \(A,B\)와 sentence \(C\)에 대해 다음을 간단히 하시오.
\[\begin{aligned}
(1)\;&[\neg A]_x(a)\\
(2)\;&[A\land B]_x(a)\\
(3)\;&[A\lor C]_x(a)\\
(4)\;&[C\supset A]_x(a)\\
(5)\;&[(\forall x)A]_x(a)\\
(6)\;&[(\exists y)A]_x(a)\quad (y\ne x)
\end{aligned}\]
(7) 임의의 binary connective \(*\)에 대해 \([A*C]_x(a)=A_x(a)*C\)임을 증명하시오.`,
      solution: String.raw`\[\begin{aligned}
(1)\;&\neg A_x(a)\\
(2)\;&A_x(a)\land B_x(a)\\
(3)\;&A_x(a)\lor C\\
(4)\;&C\supset A_x(a)\\
(5)\;&(\forall x)A\\
(6)\;&(\exists y)A_x(a)
\end{aligned}\]
(7) 연결사를 기준으로 나누어 치환하면
\[[A*C]_x(a)=A_x(a)*C_x(a)=A_x(a)*C\]
여기서 \(C\)는 sentence이므로 변하지 않는다.`,
      theory: String.raw`**Thm. Properties of Substitution.**
(1) \(A\)에 \(x\)의 free occurrence가 없다면 \(A_x(a)=A\).
(2) \([\neg A]_x(a)=\neg A_x(a)\).
(3) \([A*B]_x(a)=A_x(a)*B_x(a)\).
양화사 \(Q\in\{\forall,\exists\}\)에 대해서도 다음이 성립한다.
\[[(Qx)A]_x(a)=(Qx)A\]
\[[(Qy)A]_x(a)=(Qy)A_x(a)\quad(y\ne x)\]
렉노 Week 13A, p. 7; p. 8의 sentence 문제와 연결된다.`,
      proof: String.raw`부정 및 binary connective는 변수의 binding을 새로 만들지 않는다. 따라서 그 내부 formula의 free occurrence에 각각 동일한 치환을 적용할 수 있다. \((Qx)\)에서는 내부의 \(x\)가 모두 해당 양화사 또는 내부 양화사에 의해 bound된다. 반면 \((Qy)\)는 \(y\ne x\)인 경우 \(x\)의 free 여부를 바꾸지 않는다.
특히 sentence \(C\)에는 어떤 자유 변수도 없으므로 \(C_x(a)=C\). 이 식과 binary connective 성질을 결합하면 (7)이 성립한다.\(\square\)`,
      key: String.raw`Substitution은 연결사 안으로 분배된다. Sentence는 치환의 영향을 받지 않는다. 이 성질은 별도 추론 규칙이 아니라 **동일한 formula를 표기하는 방식**이다. 일반적으로 \(A\)와 \(A_x(a)\) 자체가 논리적으로 동치라는 뜻은 아니다.`
    },
    {
      id: "tableau-substitution",
      title: "Tableau에서의 상수 치환",
      stage: "실전",
      goal: "Any constant와 fresh constant를 구분하고 추상 formula의 치환을 증명에 적용한다.",
      exercise: String.raw`**(1) 네 quantifier rule 연습.** 다음 signed formula 각각에 양화사 규칙을 한 번 적용하시오.
\[\begin{aligned}
&t:(\forall x)(Px\land Qx)\\
&f:(\forall x)(Px\supset Qx)\\
&t:(\exists x)(Px\land Qx)\\
&f:(\exists x)(Px\land Qx)
\end{aligned}\]
**(2) 실전 문제.** \(C\)가 sentence일 때 다음을 tableau로 증명하시오.
\[(\forall x)(A\lor C)\vdash(\forall x)A\lor C\]`,
      solution: String.raw`(1) \(a\)는 임의의 상수, \(c\)는 적용하는 branch에 아직 등장하지 않은 상수이다. 각 줄은 별개의 규칙 적용이다.
\[\begin{aligned}
&t:Pa\land Qa\\
&f:Pc\supset Qc\\
&t:Pc\land Qc\\
&f:Pa\land Qa
\end{aligned}\]
(2) 전제는 true, 결론은 false로 둔다.
\[\begin{array}{rl}
1.&t:(\forall x)(A\lor C)\\
2.&f:(\forall x)A\lor C\\
3.&f:(\forall x)A\\
4.&f:C\\
5.&f:A_x(c)\\
6.&t:A_x(c)\lor C
\end{array}\]
3, 4번은 2번의 false disjunction rule에서 나온다. 5번은 3번의 false universal rule로 fresh constant \(c\)를 도입한다. 6번은 1번의 true universal rule에 동일한 \(c\)를 적용한 것이다.
\[\begin{array}{c}
t:A_x(c)\lor C\\
\swarrow\qquad\searrow\\
t:A_x(c)\qquad t:C\\
\times\qquad\qquad\times
\end{array}\]
왼쪽 branch는 5번, 오른쪽은 4번과 모순되어 닫힌다.`,
      theory: String.raw`**Def. Quantifier Rules.** 렉노 Week 12B, pp. 15–16; Week 13A, p. 3.
\[\begin{array}{cc}
\dfrac{t:(\forall x)A}{t:A_x(a)}&
\dfrac{f:(\forall x)A}{f:A_x(c)}\\[10pt]
\dfrac{t:(\exists x)A}{t:A_x(c)}&
\dfrac{f:(\exists x)A}{f:A_x(a)}
\end{array}\]
\(a\): any constant. \(c\): fresh constant, 현재 branch에 한 번도 등장하지 않은 상수.
이 조건은 substitution의 정의가 아니라 quantifier rule에 붙은 조건이다.`,
      proof: String.raw`위 (2)의 6번에서 사용한 치환은
\[[A\lor C]_x(c)=A_x(c)\lor C\]
이다. 따라서 동일한 formula를 바로 풀어서 쓰면 된다. 6번을 별도의 substitution rule로 한 단계를 더 추가할 필요가 없다. 양화사 규칙을 직접 적용한 뒤 모든 branch가 닫혔으므로 deduction이 성립한다. 이 문제는 Week 13A, p. 8에도 나온다.
참고로 \(t:(\forall x)(Px\lor(\exists x)Qx)\)를 전개하면 \(t:Pa\lor(\exists x)Qx\)이다. 내부 양화사가 binding한 \(x\)는 치환되지 않는다.`,
      key: String.raw`True universal / False existential: 아무 상수. False universal / True existential: 새 상수. 같은 상수를 재사용하면 필요한 모순을 만들 수 있다. Sentence의 치환 불변 성질을 이용해 중간 표현을 생략해도 된다.`
    },
    {
      id: "syntax-semantics-substitution",
      title: "Assignment extension과 semantic substitution",
      stage: "증명",
      goal: "기호를 바꾸는 방법과 assignment에서 값을 바꾸는 방법을 구별한다.",
      exercise: String.raw`다음 interpretation과 assignment가 있다.
\[\begin{aligned}
D&=\{1,2,3,4\}\\
F(a)&=2,\quad F(b)=3,\quad F(P)=\{2,3\}\\
s(x)&=1,\quad s(y)=4
\end{aligned}\]
(1) \(t=x,y,b\) 각각에 대해 \(t[x\mid a]\)와 \(\bar s(t[x\mid a])\)를 구하시오.
(2) \(s'=s[x\mid F(a)]\)로 두고 \(\bar s'(x),\bar s'(y),\bar s'(b)\)를 구하시오.
(3) \(I,s\models Px\), \(I,s\models [Px]_x(a)\), \(I,s'\models Px\)의 참·거짓을 판단하시오.`,
      solution: String.raw`(1) 먼저 기호를 치환하고, 그다음 해당 기호의 값을 계산한다.
\[\begin{aligned}
\bar s(x[x\mid a])&=\bar s(a)=F(a)=2\\
\bar s(y[x\mid a])&=\bar s(y)=s(y)=4\\
\bar s(b[x\mid a])&=\bar s(b)=F(b)=3
\end{aligned}\]
(2) Assignment에서 \(x\)의 값만 2로 바꾸면
\[s'=s[x\mid 2]\]
\[\bar s'(x)=2,\quad \bar s'(y)=4,\quad \bar s'(b)=3\]
상수의 의미는 \(F\)로 정해지므로 바뀌지 않는다. 두 방식의 결과가 같다.
(3) 원래 \(s(x)=1\notin F(P)\)이다. 치환된 \(Pa\)의 argument 값은 2이고, 변경된 assignment에서도 \(s'(x)=2\)이다.
\[\begin{aligned}
I,s&\not\models Px\\
I,s&\models Pa\\
I,s'&\models Px
\end{aligned}\]`,
      theory: String.raw`**Def. Assignment extension.** 변수에는 assignment를, 상수에는 interpretation을 사용한다.
\[\bar s(t)=\begin{cases}F(t)&t\in\mathrm{Const}\\s(t)&t\in\mathrm{Var}\end{cases}\]
**Def. Assignment modification.** \(s[x\mid d]\)는 \(x\)의 값을 \(d\)로 변경하고 다른 모든 변수의 값은 그대로 두는 assignment이다.
**Thm. Symbol-level bridge.**
\[\boxed{\bar s(t[x\mid a])=\overline{s[x\mid F(a)]}(t)}\]
**Thm. Semantic substitution.**
\[I,s\models A_x(a)\quad\Longleftrightarrow\quad I,s[x\mid F(a)]\models A\]
렉노 Week 10A, p. 23; Week 13A, pp. 16–19의 의미론적 증명에 사용되는 관계이다.`,
      proof: String.raw`**1. Individual symbol에 대한 증명.** \(s'=s[x\mid F(a)]\)라 하자.
Case 1. \(t=x\)이면 양변은 모두 \(F(a)\)이다.
\[\bar s(x[x\mid a])=\bar s(a)=F(a)=\bar s'(x)\]
Case 2. \(t\ne x\)이면 기호도 변하지 않고, 그 기호에 대한 assignment extension의 값도 변하지 않는다.
\[\bar s(t[x\mid a])=\bar s(t)=\bar s'(t)\]
**2. Atomic formula.** Formula의 치환은 각 argument에 적용되고, satisfaction 정의와 위 등식에 의해 다음을 얻는다.
\[\begin{aligned}
I,s\models [Pt_1\cdots t_n]_x(a)
&\Longleftrightarrow (\bar s(t_1[x\mid a]),\ldots,\bar s(t_n[x\mid a]))\in F(P)\\
&\Longleftrightarrow (\bar s'(t_1),\ldots,\bar s'(t_n))\in F(P)\\
&\Longleftrightarrow I,s'\models Pt_1\cdots t_n
\end{aligned}\]
**3. 일반 formula.** 구조적 induction을 사용한다. 부정과 binary connective는 satisfaction 정의 및 induction hypothesis로 성립한다. 양화 변수 \(y\ne x\)이면 서로 다른 변수에 대한 assignment 변경은 교환 가능하므로, 모든 또는 일부 \(y\)-variant에서도 induction hypothesis가 성립한다. 양화 변수가 \(x\)이면 치환되는 occurrence가 없고 양화사 evaluation에서 \(x\)의 이전 값도 사용하지 않는다. 따라서 보편·존재 양화사 모두 등가가 성립한다. \(\square\)`,
      key: String.raw`**Syntax:** \(t[x\mid a]\), \(A_x(a)\)는 기호 또는 formula를 바꾼다.
**Semantics:** \(s[x\mid d]\)는 assignment를 바꾸고, \(\bar s(t)\)는 domain element를 반환한다.
치환 계산만 할 때는 interpretation이 필요 없다. 그러나 soundness/completeness에서는 syntax와 semantics가 일치하는 이유가 중요하다.`
    },
    {
      id: "variable-substitution-capture",
      title: "변수로의 치환과 variable capture",
      stage: "선택 심화",
      goal: "기본 변수 치환을 이해하고 capture가 언제 발생하는지 파악한다.",
      exercise: String.raw`다음 변수 치환을 계산하거나 단순 치환의 문제를 설명하시오.
\[\begin{aligned}
(1)\;&[Px]_x(y)\\
(2)\;&[(\forall x)Pxy]_x(z)\\
(3)\;&[(\forall z)Pxz]_x(z)
\end{aligned}\]
(3)의 원래 free occurrence를 보존하면서 치환하려면 어떻게 해야 하는가?`,
      solution: String.raw`(1) \([Px]_x(y)=Py\).
(2) \(x\)는 bound되어 있으므로
\[[(\forall x)Pxy]_x(z)=(\forall x)Pxy\]
(3) 단순히 \(x\)를 \(z\)로 바꾸면 \((\forall z)Pzz\)가 된다. 원래 free였던 위치에 삽입된 \(z\)가 양화사에 잡히므로 문제가 생긴다.
먼저 사용하지 않은 새 변수 \(w\)로 bound variable을 이름 변경한다.
\[(\forall z)Pxz\equiv (\forall w)Pxw\]
그 후 \(x\)를 \(z\)로 치환한다.
\[[(\forall w)Pxw]_x(z)=(\forall w)Pzw\]
이제 삽입한 \(z\)가 free로 유지된다.`,
      theory: String.raw`**Def. Variable capture.** Free occurrence의 자리에 삽입된 변수가 주변 양화사에 의해 bound되는 현상.
**Capture-avoiding substitution.** 치환되는 occurrence가 새로운 양화사에 잡히지 않도록 필요하면 bound variable의 이름을 fresh variable로 변경한 뒤 치환한다.
Final Review, p. 8에는 (2)가 실제 예제로 등장한다. (3)의 capture 회피는 일반 FOL의 보충 개념이며 수업의 상수 치환에서는 필요하지 않다.`,
      proof: String.raw`상수로의 치환은 어떤 양화사에도 capture될 수 없다. 양화사는 변수만 binding하기 때문이다.
변수로의 치환에서는 bound variable의 이름 변경이 본래 의미를 유지하면서 충돌을 제거한다. 단, 새 이름은 formula에 등장하지 않는 변수여야 한다. 따라서 치환된 자유 위치를 보존할 수 있다.`,
      key: String.raw`**시험 우선순위:** 상수로의 치환 및 free occurrence 판별에 집중하자. 수업 tableau는 상수 치환만 사용한다. 변수 치환의 capture 회피는 기본 예제를 이해한 뒤 필요할 때 복습하면 된다.`
    }
  ]
};

