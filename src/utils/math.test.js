import { totalAmount } from "./math";

test("sums amounts correctly", () => {
  const data = [{amount:10},{amount:"20.5"},{amount:0}];
  expect(totalAmount(data)).toBe(30.5);
});
