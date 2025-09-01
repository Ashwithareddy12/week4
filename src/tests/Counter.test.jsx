import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Counter from "../components/Counter";

test("initial count is 0", () => {
  render(<Counter />);
  expect(screen.getByTestId("count")).toHaveTextContent("0");
});

test("click increments by 1", () => {
  render(<Counter />);
  const btn = screen.getByRole("button", { name: /increment/i });
  userEvent.click(btn);
  expect(screen.getByTestId("count")).toHaveTextContent("1");
});

test("multiple clicks increment correctly", () => {
  render(<Counter />);
  const btn = screen.getByRole("button", { name: /increment/i });
  userEvent.click(btn);
  userEvent.click(btn);
  userEvent.click(btn);
  expect(screen.getByTestId("count")).toHaveTextContent("3");
});
