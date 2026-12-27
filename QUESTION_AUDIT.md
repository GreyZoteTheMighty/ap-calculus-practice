# Question Bank Audit against QUESTION_GUIDELINES.md

**Date:** 2026-11-28
**Scope:** all 2,076 multiple-choice questions (`data/questions*.js`) and all 50 free-response questions (`data/frq*.js`).

## How each question was checked

| Set | Count | Method |
|---|---|---|
| `questions-extra3.js` (`k-` ids, generated) | 1,557 | Grouped into 46 template families. Each question's answer was recomputed from its stem: numeric derivatives, integrals and limits; symbolic choices compared at sample points. All four choices were tested to confirm exactly one is correct. |
| `questions.js`, `questions-extra.js`, `questions-extra2.js` (`u-`, `g-`, `h-` ids) | 519 | Read by hand. The 318 that fit a template were also recomputed. The 7 the parser could not evaluate (u5-6, u6-9, u6-14, u6-18, u7-9, u9-5, g-u2-19) were checked by hand. |
| `frq.js`, `frq-extra.js` | 50 (134 parts) | Every part's solution reworked by hand. |
| Whole bank | 2,126 | Structural checks: schema, unit/topic match, course rules, exactly 4 distinct choices, valid answer index, balanced `$`, duplicate stems, and choices that are equal as expressions. |

After the fixes below, the recomputation finds **0** wrong keys and **0** questions with more than one correct choice. All 50 FRQ solutions are mathematically correct.

---

## Fixed in this pass (85 questions)

**§4.2 Wrong answer key, none of the four choices correct (2)**
- `g-u5-7`: $f(x)=2x^2-8x$ decreases on $(-\infty,2)$, not $(-\infty,4)$.
- `g-u5-10`: $f(x)=2x^2-4x$ decreases on $(-\infty,1)$, not $(-\infty,2)$.

**§3.1 More than one correct choice (19)**
- `g-u3-15`, `h-u3-14`, `k-u3-32`–`35`: offered both $-\frac{x^{1}}{y^{1}}$ and $-\frac{x}{y}$.
- `g-u9-2`, `g-u9-5`, `k-u9-1`–`7`: offered $2t$, $2t^{1}$ and $\frac{2t^{1}}{1}$ (two or three equal choices). The stem $x=t^{1}$ is now $x=t$.
- `h-u10-10`: $\dfrac12$ and $\frac12$ were both offered.
- `k-u2-145`: $1e^{x}$ and $e^{x}$ were both offered.
- `k-u5-67`: $x=0$ and $0$ were both offered.

**§4.1 / §5.2 The stem as written gives a different answer (14)**
- `g-u6-13`–`16`, `k-u6-79`–`88`: $\int_0^x \sin(x^2)\,dt$ (integrand in $x$, with a note saying "integrand in $t$"). Taken literally, that integral equals $x\sin(x^2)$, so the keyed $g'(x)$ was wrong. The integrand is now written in $t$.

**§3.1 Two distractors that are the same answer (22)**
- `u3-17`: $\csc y$ and $\frac{1}{\sin y}$.
- 21 Mean Value Theorem items (`g-u5-16`,`17`,`19`; `h-u5-2`; `k-u5-1`–`17`): both $c=0$ and $0$. The bare $0$ is now "No such $c$ exists".

**§1.1 BC material labeled AB/BC (4)**
- `g-u7-16`–`19`: Euler's method is now BC.

**§4.1 Misleading wording (23)**
- `g-u4-16`–`20`, `h-u4-9`–`11`, `k-u4-73`–`87`: "Use the linearization … to estimate $f'(a)$". The derivative is exact, not estimated. These now ask for the slope of the linearization.

**§1 Topic assignment (2)**
- `u1-6`: a one-sided infinite limit, moved from "Limits at infinity" to "Estimating & evaluating limits".
- `g-u2-21`: $\frac{d}{dx}[7]$, moved to "Power rule".

---

## Still not compliant: needs a decision or authoring work

These are bank-wide gaps, not isolated errors. They were left unchanged because fixing them means changing the app's schema or writing new content.

### §2 Difficulty: 3 levels used, 4 required
- Every question uses Easy/Medium/Hard. The guidelines require Levels 1–4, and nothing in the bank is Level 4 (Challenging).
- Several "Hard" ratings conflict with §2.1. They are one-step template items:

  | Family | Hard items |
  |---|---|
  | One-step Euler's method | 52 |
  | $(f^{-1})'(a)$ for a cubic | 46 |
  | Disk volume under $\sqrt{x}$ | 45 |
  | $\int 2x(x^2+c)^n\,dx$ | 44 |
  | Radius of $\sum x^n/a^n$ | 42 |
  | Slope of a linearization | 23 |
  | Recalling a Maclaurin series (`g-u10-11`–`14`) | 4 |

  That accounts for most of the 297 Hard questions.
- Migrating needs an app change (filters and labels) plus a re-rating pass.

### §5.1 / §5.3 Solutions are too thin
- 1,918 of 2,076 MC solutions (92%) are under 12 words of prose. Typical examples: "Differentiate twice.", "Reverse the power rule.", "Product rule.", "Use $x=r\cos\theta$, $y=r\sin\theta$."
- No MC solution states the concept, explains its reasoning and gives a conclusion all together.
- No solution discusses a common mistake (§5.3).

### §3.2 FRQ rubrics
- All 134 FRQ parts give a point value and a model solution. None says what earns each point or how partial credit is awarded.

### §6 Calculator requirements
- No MC question has a calculator field (0 of 2,076). Some need one, e.g. `u7-10` ($100e\approx 272$).
- FRQs do have the flag. A few are marked `calculator: true` with no calculator work: `frq-u8-2`, `frq-u6-3`, `frq-u8-5`, `frq-u9-3`, `frq-u9-5`.

### §3.1 Distractor quality
- 47 polar-conversion items offer $(1,1)$ or $(0,0)$ regardless of the point.
- 47 area, volume, speed or radius items offer a negative distractor.
- 46 derivative, antiderivative and IVP items offer a random extra-term polynomial (e.g. $21x^3+x^2-5x+1$). None of these reflects a student mistake.
- `h-u2-14`–`16` use distractors copied from other questions ($\frac{1}{x+1}$, $\sin x+\cos x$).
- `h-u1-24` offers $1$ and $0$ as "intervals".
- `h-u10-5`/`6` offer $-1$ as a radius of convergence.

### §1 Topic taxonomy
- All 51 "Polar derivatives" questions are polar↔rectangular point conversions. None differentiates.
- Unit 9 has no polar-coordinates topic, so either add one or write real polar-derivative items.

### §6 Duplicates and over-templating
- 40 groups of identical stems across files, for example `u1-1`/`g-u1-2`, `u9-14`/`g-u9-17`/`h-u9-2` and `u6-4`/`g-u6-13`/`k-u6-79`.
- The generated file has families of 38–43 near-identical items. For example, "area enclosed by $r=N$" appears 43 times.
- §6 prefers a smaller verified bank, so consider pruning.

### §5.2 Formatting artifacts (144 questions)
| Artifact | Example | Questions |
|---|---|---|
| Double signs | `x--5`, `6x+-12` | 38 |
| Unit coefficients | `1x`, `1\sin x`, `1e^{x}`, `1\pi` | 41 |
| Exponents of 1 or 0 | `t^{1}`, `t^{0}`, `y^{1}` | 68 |
| Trailing zero terms | `x^3+3x+0` | 9 |

`k-u5-62`–`72` also write $f'(x)=(x-(-6))(x-(-5))$.

### §4.1 Minor wording/units
- `frq-u7-5` asks for a half-life without stating the time unit.
- `frq-u7-3`(c) gives no rounding instruction.

### Other
- README says "multiple choice (380 problems)". The bank has 2,076.
