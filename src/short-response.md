# Short Responses

For this short response assignment, aim to write a response with the following qualities (your instructor will give you feedback on these areas):
- [] Addresses all parts of the prompt
- [] Accurately uses relevant technical terminology
- [] Is free of grammar and spelling mistakes (double check with grammarly!)
- [] Uses markdown to enhance readability (preview in VS Code with Command/Control + Shift + V)
- [] Is easy to comprehend

For each prompt below, write your response in the space provided. Aim to answer each prompt in 2-5 concise sentences. Make sure to preview your markdown to check how it is rendered before submitting.

## Prompt 1

Using the code block below, explain what it means for a function call to be an "expression that resolves/evaluates to a value."

```js
const double = (num) => {
  return num * 2;
}

const result = double(5);
```

In your response, make sure to cover the following details:
1. Explain what an "expression" is.
2. Explain how it is determined what value a function call will resolve/evaluate to.
3. Explain why function calls sometimes resolve/evaluate to `undefined`.

### Response 1

A function call is an **expression**, which means it produces a value when evaluated. In the example, `double(5)` evaluates to `10` because the function returns `num * 2`. The value a function call resolves to is determined by the `return` statement inside the function. If a function does not explicitly return a value, it resolves to `undefined` by default. For instance, a function that only performs a `console.log` or modifies data without returning anything will evaluate to `undefined`.


---

## Prompt 2

Analyze the following code. Then, fill in the template below with the callstack and the values of all variables at the moment when the `getFirstLetter()` function has just been called *for the first time* but has NOT yet returned.

```js
const buildProfile = (firstName, lastName, age) => {
  const fullName = createFullName(firstName, lastName);
  const initials = extractInitials(firstName, lastName);
  const bio = `${fullName} (${initials}) - Age: ${age}`;
  return bio;
}

const createFullName = (first, last) => {
  const fullName = first + " " + last;
  return fullName;
}

const extractInitials = (first, last) => {
  const firstInitial = getFirstLetter(first); // <--- we're in this function call
  const lastInitial = getFirstLetter(last);
  return firstInitial + lastInitial;
}

const getFirstLetter = (name) => {
  // ***draw the callstack at this moment before the return***
  return name[0].toUpperCase();
}

const userProfile = buildProfile("reuben", "ogbonna", 24);
console.log(userProfile); // reuben ogbonna (RO) - Age: 24
```

**Your response should include:**

1. A diagram of the callstack showing all functions currently executing (most recent calls at the top)
2. All variables in each scope with their current values
   - Use `waiting` for variables waiting to receive a value from a function call
   - Use `undefined` for variables not yet assigned a value

### Response 2

```
Callstack: (recent calls at the top)
---------------------------
[getFirstLetter()]
[extractInitials()]
[buildProfile()]
[Global Scope]


Variables by Scope:
---------------------------
Global Scope:
- buildProfile = function
- createFullName = function
- extractInitials = function
- getFirstLetter = function
- userProfile = waiting for return from `buildProfile("reuben", "ogbonna", 24)`

buildProfile() scope:
- firstName = "reuben"
- lastName = "ogbonna"
- age = 24
- fullName = waiting for return from `createFullName("reuben", "ogbonna")
- initials = waiting for return from `extractInitials("reuben", "ogbonna")`
- bio = undefined

createFullName() scope:
- first = "reuben"
- last = "ogbonna"
- fullName = waiting for return

extractInitials() scope:
- first = "reuben"
- last = "ogbonna"
- firstInitial = waiting for return from `getFirstLetter("reuben")
- lastInitial = undefined

getFirstLetter() scope:
- name = "reuben"
```

---

## Prompt 3

These two code snippets look similar but behave differently. Explain what each one prints and WHY they produce different results. Use the proper scope terminology in your explanation. Feel free to run these code blocks.

Example A:

```js
let count = 0;

const incrementA = () => {
  count = count + 1;
}

incrementA();
console.log(count);
```

Example B

```js
let count = 0;

const incrementB = () => {
  let count = 0;
  count = count + 1;
}

incrementB();
console.log(count);
```

### Response 3

#### Example A:
Prints `1`. The function modifies the `count` variable in the **global scope**. Since no `let` or `const` is declared inside the function, it accesses and updates the global `count`.

#### Example B:
Prints `0`. The function declares a new local variable `count` inside its scope with `let` which **shadows** the global variable. Modifying the local `count` does not affect the global `count`.

#### Explanation:
The difference is due to variable shadowing and scope. In Example B, the inner `count` exists only within the function, leaving the global `count` unchanged.


---

## Prompt 4

You need to remove a student's name from an array of enrolled students. Your coworker suggests two approaches:

```js
// Approach A:
const index = students.indexOf(nameToRemove);
students.splice(index, 1);

// Approach B:
const newStudents = [];
for (let i = 0; i < students.length; i++) {
  if (students[i] !== nameToRemove) {
    newStudents.push(students[i]);
  }
}
```

Which approach would you choose and why? In your answer, identify at least one potential bug and explain the tradeoff between these approaches.

### Response 4

I would choose Approach B because it safely creates a **new array** without mutating the original. Approach A has a potential bug: if the `nameToRemove` does not exist in the array, `indexOf` returns `-1`, and `splice(-1, 1)` will remove the last element unintentionally. The tradeoff is that Approach A is more concise and mutates the array in place, while Approach B is slightly longer but safer because it avoids unintended side effects.

---

## Prompt 5

Label the basic array methods below with a 1-sentence description of what they do. Indicate with `(mutating)` or `(non-mutating)` whether or not the method directly mutates the array

### Response 5

- `push(value)` - Adds one or more elements to the end of the array (mutating).
- `pop()` - Removes the last element of the array and returns it (mutating).
- `shift()` - Removes the first element of the array and return it (mutating).
- `unshift(value)` - Adds one or more elements to the start of the array (mutating).
- `splice(index, deleteCount)` - Removes or replaces elements at a specific index (mutating).
- `slice(start, end)` - Returns a shallow copy of a portion of the array without changing the original (non-mutating).
