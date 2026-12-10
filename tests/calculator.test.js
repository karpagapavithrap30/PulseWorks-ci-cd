import { add, subtract } from "../src/calculate.js";

test("Addition of two numbers", () => {
    expect(add(5, 3)).toBe(8);
});

test("Subtraction of two numbers", () => {
    expect(subtract(5, 3)).toBe(2);
});