import { render, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import Home from "@/app/page";

test("renders the main campaign heading", () => {
  render(<Home />);

  const main = screen.getByRole("main");
  expect(
    within(main).getByRole("heading", {
      level: 1,
      name: "Ferie nie z tej planety",
    }),
  ).toBeVisible();
});
