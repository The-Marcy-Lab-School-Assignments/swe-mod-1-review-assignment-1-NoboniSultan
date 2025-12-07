const createGreeting = (name) => {
  return `Hello, ${name}`;
}

const addExcitement = (message) => {
  return message + `!!`;
}

const greetWithExcitement = (name) => {
  const greeting = createGreeting(name);
  return addExcitement(greeting);
}

console.log(createGreeting("Alex")); // Should print: "Hello, Alex"
console.log(addExcitement("Alex")); // Should print: "Alex!!"
console.log(greetWithExcitement("Alex")); // Should print: "Hello, Alex!!"
