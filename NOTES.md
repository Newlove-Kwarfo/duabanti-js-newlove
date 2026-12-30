# Notes on all assignments

This file contains notes on all assignments namely what was built, problems encounter and AI usage for each assignment.

## Week10-node

### What I built

A simple program fetching data from a `data.json` file and writing a formatted report toe a `report.txt` file

### What got me stuck

I encountered difficulty in understanding the content for this week and retaining the syntax difficulties.

### Did I use AI, and how?

I did not use AI in any way for form DURING the assignment, quiz or even writing this file.

The only time AI was used was during the studying process to get it to generate several practice exercises based on the course content for me to test my understanding PRIOR to taking any of the assessments.

## Week02-converter

### What I built

A simple converter built using three functions that converts cedis to dollars, kilometers to miles, and celcius to farenheit respectively and outputs it in a human readable form.

### What got me stuck

Nothing got me stuck really. I performed a lot of practice exercises after I read the notes befor I took the quiz and did the assignment so it was a breeze.

### Did I use AI, and how?

I did not use AI in any way for form DURING the assignment, quiz or even writing this file.

The only time AI was used was during the studying process to get it to generate several practice exercises based on the course content for me to test my understanding PRIOR to taking any of the assessments.

## Week03-grade-calculator

### What I built

A grade calculator built using functions that validate, assign grade & count students passed and outputs a detailed score report in a human readable form.

### What got me stuck

I encountered no difficulties in the prgramming process. But encountered some delays while debugging the code to pass the github tests. But after a few corrections I got it right.

### Did I use AI, and how?

I did not use AI in any way or form DURING this assignment or the quiz.
I only did about two google searches about forgotten syntax. That's all.

## Week04-functions

### What I built

A slightly cleaner version of the grade calculator build in Week 3

### What got me stuck

I encountered no difficulties. I had already put everything into functions that meet the given requirements in my Week3 code. So all that was left to do was to change a few function names and it was done.

### Did I use AI, and how?

I did not use AI in any way or form DURING this assignment or the quiz.

## Week05-Array workout

### What I built

Handled a collection of data as instructed using methods such as map(), find(), filter() etc.

### What got me stuck

I encountered difficulty in understanding the content for this week and retaining the syntax difficulties. Despite the many practices i did prior to the assignment, I still struggled to remember some of the syntaxes on the spot while doing the assignment.

### Did I use AI, and how?

I did not use AI in any way or form DURING this assignment or the quiz.

## Week06-Mini project 1 - Expense Tracker

### What I built

A simple command-line tool for tracking daily spending in cedis.

### What got me stuck

Getting the per-category totals right took me a while because I couldn't rememebr the syntax and thee meaning of its parameters. So I had to go back to that lession to revise for a bit.

Figuring out how to catch empty argument errors fro the formatExpenses function was quite a sstruggle because to my dismay .length didn't work for objects. So i had to search and the syntax I found cuaght empty arguments but not non-empty ones. So in the end I consulted AI to figure out what was goin on. I understand it now

### Did I use AI, and how?

AI was ONLY used in figuring out and understanding how to catch empty argument errors in the formatExpenses function.

## Week07-classes

### What I built

A file with a class describing books and a child class describing ebooks, they both posses functions that allow printing a summary of the book details and reading progress as well as updating current page

### What got me stuck

The only difficulties were debuggin erros such as handling errors of when some arguments are left unfilled.

### Did I use AI, and how?

I did not use AI in any way or form DURING this assignment or the quiz.
I only did about two google searches about forgotten syntax. That's all.

## Week08-bugs

### What I built

Didn't build anything this week. Just did debugging of a given file week08-broken and recorded the process in the table below

### What got me stuck

I encountered no difficulties in the prgramming process. Using the debuggin tool in vs code helped me a lot in figuring out where the problem was happening

### Did I use AI, and how?

I did not use AI in any way or form for this assignment.

| Bug | Symptom                                                                           | Line | Cause (Why it happened)                                                                                                                                                                                                           | How it was fixed                                                                                                                                                                                                                                                                                                            | How it could have been prevented                                                                                                                          |
| --- | --------------------------------------------------------------------------------- | ---- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | `TypeError: Cannot read properties of undefined`                                  | 68   | One of the items in `students` had no `name` and line 75, which calls the `shout()` function, returns `undefined` for `student.name` at some point so the `.toUpperCase()` in `shout()` tries to read something that is undefined | By using the `?.` operator instead of the `.` operator in `shout()` so it still works even if name is undefined.                                                                                                                                                                                                            | By using the `?.` operator from the very start, after testing the posibility of an item lacking a `name` property                                         |
| 2   | `TypeError: Assignment to Constant Variable`                                      | 82   | `count` in line 81 was made a constant variable but in line 82 it is being reassigned                                                                                                                                             | By changing `const` in line 81 to `let`                                                                                                                                                                                                                                                                                     | By using `let` from the very start knowing I had intention to upgrade `count` later                                                                       |
| 3   | The average for each student was `NaN`                                            | 42   | In the `average(scores)` function, the condition for where the increment of `i` in the the for loop should end was one more than necessary because `<=` was used instead of `<`                                                   | By changing the `<=` to `<`                                                                                                                                                                                                                                                                                                 | By using `<` instead of `<=` or using `scores.length-1` if `<=` was still to be maintained to ensure we don't go beyond number of scores for each student |
| 4   | Students with no scores get `NaN` as their average instead of 0                   | 49   | An empty `scores` array results in a total of `0` but `0 / scores.length` results in `NaN` and there was no block of code to handle this                                                                                          | `if (total === 0) return 0;` was put right before `return total / scores.length;` to handle the case of an total=0                                                                                                                                                                                                          | By putting in some lines of code like `return total / scores.length;` to handle the case of total being equal to 0                                        |
| 5   | One student (Esi) had `undefined` displayed instead of their grade                | 53   | Nothing was returned for the range of scores >= 80, `("A")` was just evaluated and discarded                                                                                                                                      | By replacing `("A")` with `return "A";`                                                                                                                                                                                                                                                                                     | By making sure to always returning values for each case in a function of this nature                                                                      |
| 6   | Line 91 still displayed `true` no matter what value was passed into `hasPassed()` | 64   | On line 64 `PASS_MARK` is assigne to `score` instead of being compared to it                                                                                                                                                      | By changing the operator from an assignment operator `=` to `===`                                                                                                                                                                                                                                                           | By making sure that I'm always using a comparative operator inside the condition of an if statement                                                       |
| 7   | The input bonus concatenates with the score instead of adding to it as required   | 30   | There doesn't exist a block of code to handle cleaning or screening input from the user before storing it or using it                                                                                                             | A function `parseTypedBonus` was created to check if the input was empty or if the value inputed was not a number. If the latter, it throws an error which is caught by the `try... catch` that was added to the `addBonus` function. The value for `score` put into `addBonus` is what is returned if the input in invalid | By using a `throw` error and a `try..catch` after testing string input and empty inputs to handle such cases                                              |

## Week09-async

### What I built

A simple program fetching data from a to-do list API and printing it in terminal

### What got me stuck

I encountered difficulty in understanding the content for this week and retaining the syntax difficulties.

### Did I use AI, and how?

I did not use AI in any way for form DURING the assignment, quiz or even writing this file.

The only time AI was used was during the studying process to get it to generate several practice exercises based on the course content for me to test my understanding PRIOR to taking any of the assessments.
