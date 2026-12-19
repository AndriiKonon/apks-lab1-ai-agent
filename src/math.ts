/**
 * Pure helper functions for the cross-platform Hello World application.
 */
export function add(a: number, b: number): number {
  return a + b;
}

export function getGreeting(target: string = "World"): string {
  return `Hello, ${target}!`;
}
