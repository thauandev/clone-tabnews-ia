import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import Home from "../app/page";

afterEach(cleanup);

test("a página inicial mostra o título Em construção", () => {
  render(<Home />);

  expect(
    screen.getByRole("heading", { level: 1, name: "Em construção" }),
  ).toBeDefined();
});
