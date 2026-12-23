# [TICKET-W4] Mobile bill calculator

**Client:** Dalab Mobile, a mobile operator
**Week:** 4 · **Time box:** until next week's Session 1

## Context

Dalab Mobile's customer service team works out bills by hand when customers call to ask why their bill is high. They make mistakes. They want a calculator that gives the same answer every time.

## What to build

Finish `calculateBill(plan, minutes, sms, dataGB)` in [`bill.js`](bill.js) so it returns the customer's monthly bill in US dollars.

### Pricing rules

**1. Every plan has a monthly fee and a free allowance:**

| Plan | Monthly fee | Free minutes | Free SMS | Free data |
| --- | --- | --- | --- | --- |
| `basic` | $2 | 0 | 0 | 0 GB |
| `plus` | $5 | 100 | 50 | 1 GB |
| `pro` | $10 | 300 | unlimited | 5 GB |

Any other plan name: return the text `"Invalid plan"`.

**2. Usage over the allowance is charged:**

- **Minutes:** the first 100 extra minutes cost $0.05 each. Every extra minute after that costs $0.03.
- **SMS:** $0.02 each.
- **Data:** $1.50 per GB. Part of a GB counts as a whole GB (1.2 extra GB is charged as 2 GB).

**3. Discount:** if the total is more than $20, take 10% off. Exactly $20 gets no discount.

**4. Round** the final bill to cents (2 decimal places).

### Worked example

`pro`, 900 minutes, 0 SMS, 12 GB:

| Part | Calculation | Cost |
| --- | --- | --- |
| Monthly fee | | $10.00 |
| Minutes | 600 extra: 100 × $0.05 + 500 × $0.03 | $20.00 |
| Data | 7 extra GB × $1.50 | $10.50 |
| Subtotal | | $40.50 |
| 10% discount | $40.50 × 0.9 | **$36.45** |

## Acceptance criteria

- [ ] All tests pass: `npm test`
- [ ] Plan details are chosen with a `switch` statement
- [ ] Uses `const` for values that don't change and `let` only where needed
- [ ] No hard-coded answers for the test cases

## Definition of done

- [ ] All acceptance criteria met
- [ ] Pushed to your fork on a branch, with a pull request open
- [ ] A screenshot of the passing tests in the pull request

## Getting started

You need [Node.js](https://nodejs.org/) installed. There's nothing to install with npm.

```bash
git clone https://github.com/<you>/mobile-bill-challenge.git
cd mobile-bill-challenge
git switch -c my-solution
npm test     # all tests fail at first; that's expected
npm start    # prints a few example bills
```

Work one rule at a time and run `npm test` after each. Write the steps as comments in plain words before you write code.

## Hints

- `Math.max(a, 0)` stops a number going below zero.
- `Math.ceil(1.2)` gives `2`.
- `Math.round(total * 100) / 100` rounds to cents.

## Resources

- [MDN: switch](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/switch)
- [MDN: Math](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math)
- [javascript.info: Conditional branching](https://javascript.info/ifelse)
