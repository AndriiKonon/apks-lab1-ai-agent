import { add, getGreeting } from "./math";

function main(): void {
  const greeting = getGreeting("World");
  const sum = add(2, 3);
  console.log(greeting);
  console.log(`Basic addition check: 2 + 3 = ${sum}`);
}

main();
