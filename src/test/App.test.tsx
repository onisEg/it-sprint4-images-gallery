import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import App from "../App";

it("shows the gallery title", () => {
  render(<App />);

  expect(screen.getByRole("heading", { name: "Image Gallery" })).toBeInTheDocument();
});
