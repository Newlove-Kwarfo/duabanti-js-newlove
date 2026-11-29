# duabanti-js-newlove

Your work for the DuabaNti JavaScript programme. This repo is called
`duabanti-js-` followed by your own name, all lowercase — `duabanti-js-ama`. You
chose that name when you clicked **Use this template**; if it is different,
change it under **Settings → Repository name**.

## Where your files go

One file per week, in the **top folder** of this repo, named exactly as the
assignment says:

```
week02-converter.js
week03-grade-calculator.js
week04-functions.js
week05-arrays.js
week06-expense-tracker.js      (read by a person — no automatic check)
week07-classes.js
week08-broken.js
week09-async.js
week10-node.js                 (plus a second file of yours next to it, e.g. week10-summary.js,
                                input.json, and PROPOSAL.md)
NOTES.md
```

The name has to match exactly — a capital letter or a space in the wrong place
and the checker will not find it.

**Weekly files 02–09 must not use `import`, `export` or `require`** — the checker
runs them as plain scripts. Week 10 is the week you learn modules, and only the
Week 10 files use them.

Weeks 11 and 12 are projects, and each gets a **new public repo of its own** —
`duabanti-cli-yourname` for Week 11, and one named after your final project for
Week 12. Their lessons show you how to make it. Nothing for those weeks goes in
this repo.

## Checking your own work

Every time you push, GitHub runs the checks for the weeks you have submitted and
puts a ✅ or a ❌ next to your commit. Click the ❌ to read what failed.

**Weeks 6, 11 and 12 are read by a person only** — there is no automatic check
for them, so no tick appears for that work.

You do not need to do anything else — the ✅/❌ on GitHub is enough. If you want
to run one week's checks on your own machine before you push (from Week 4, once
you are comfortable with the VSCode terminal), open the terminal in this folder
and run that week's file:

```bash
node --test tests/week02.test.mjs
```

Change `02` to the week you are checking. You need Node 20 or newer — the LTS
from nodejs.org is fine. There is
nothing to install.

## What the tick actually means

✅ means the automatic checks pass. It is **not** your mark — a mentor reads your
code as well, and marks are for whether it works, whether it is clear, and
whether you can explain it. A green tick with code you cannot explain is worth
nothing when your mentor asks you to explain it.

❌ before the deadline is not a problem. It is the point. Fix it and push again.

## The function names matter

From Week 2 the assignments name the functions the checker looks for — for
example `celsiusToFahrenheit`. Use those exact names, spelled the same way, or
the checker cannot find your work. You can add as many other functions as you
like.

You do **not** need `module.exports`. Just write the functions normally.

## package.json

This repo's `package.json` says `"type": "commonjs"`. Leave it until Week 10,
when the lessons ask you to change it to `"module"` yourself. Do not run
`npm init` in this repo — it already has a `package.json`.


## Week08-bugs

| Bug | Symptom                                                                           | Line | Cause (Why it happened)                                                                                                                                                                                                           | How it was fixed                                                                                                                                                                                                                                                                                                            | How it could have been prevented                                                                                                                          |
| --- | --------------------------------------------------------------------------------- | ---- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | `TypeError: Cannot read properties of undefined`                                  | 68   | One of the items in `students` had no `name` and line 75, which calls the `shout()` function, returns `undefined` for `student.name` at some point so the `.toUpperCase()` in `shout()` tries to read something that is undefined | By using the `?.` operator instead of the `.` operator in `shout()` so it still works even if name is undefined.                                                                                                                                                                                                            | By using the `?.` operator from the very start, after testing the posibility of an item lacking a `name` property                                         |
| 2   | `TypeError: Assignment to Constant Variable`                                      | 82   | `count` in line 81 was made a constant variable but in line 82 it is being reassigned                                                                                                                                             | By changing `const` in line 81 to `let`                                                                                                                                                                                                                                                                                     | By using `let` from the very start knowing I had intention to upgrade `count` later                                                                       |
| 3   | The average for each student was `NaN`                                            | 42   | In the `average(scores)` function, the condition for where the increment of `i` in the the for loop should end was one more than necessary because `<=` was used instead of `<`                                                   | By changing the `<=` to `<`                                                                                                                                                                                                                                                                                                 | By using `<` instead of `<=` or using `scores.length-1` if `<=` was still to be maintained to ensure we don't go beyond number of scores for each student |
| 4   | Students with no scores get `NaN` as their average instead of 0                   | 49   | An empty `scores` array results in a total of `0` but `0 / scores.length` results in `NaN` and there was no block of code to handle this                                                                                          | `if (total === 0) return 0;` was put right before `return total / scores.length;` to handle the case of an total=0                                                                                                                                                                                                          | By putting in some lines of code like `return total / scores.length;` to handle the case of total being equal to 0                                        |
| 5   | One student (Esi) had `undefined` displayed instead of their grade                | 53   | Nothing was returned for the range of scores >= 80, `("A")` was just evaluated and discarded                                                                                                                                      | By replacing `("A")` with `return "A";`                                                                                                                                                                                                                                                                                     | By making sure to always returning values for each case in a function of this nature                                                                      |
| 6   | Line 91 still displayed `true` no matter what value was passed into `hasPassed()` | 64   | On line 64 `PASS_MARK` is assigne to `score` instead of being compared to it                                                                                                                                                      | By changing the operator from an assignment operator `=` to `===`                                                                                                                                                                                                                                                           | By making sure that I'm always using a comparative operator inside the condition of an if statement                                                       |
| 7   | The input bonus concatenates with the score instead of adding to it as required   | 30   | There doesn't exist a block of code to handle cleaning or screening input from the user before storing it or using it                                                                                                             | A function `parseTypedBonus` was created to check if the input was empty or if the value inputed was not a number. If the latter, it throws an error which is caught by the `try... catch` that was added to the `addBonus` function. The value for `score` put into `addBonus` is what is returned if the input in invalid | By using a `throw` error and a `try..catch` after testing string input and empty inputs to handle such cases                                              |
