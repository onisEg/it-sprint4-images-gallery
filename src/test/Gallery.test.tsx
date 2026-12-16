import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Gallery } from "../components/Gallery";

const PUPPY = "Black puppy sitting on a wooden floor";
const FOREST = "Pine forest in front of a blue lake";

describe("Gallery", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("shows all the images and only the first one is featured", () => {
    render(<Gallery />);

    const items = screen.getAllByRole("listitem");

    expect(items).toHaveLength(8);
    expect(items[0]).toHaveClass("col-span-2");
    expect(items[1]).not.toHaveClass("col-span-2");
  });

  it("deletes an image when the user confirms", async () => {
    vi.spyOn(window, "confirm").mockReturnValue(true);
    render(<Gallery />);

    await userEvent.click(screen.getByRole("button", { name: `Delete ${PUPPY}` }));

    expect(screen.queryByAltText(PUPPY)).not.toBeInTheDocument();
    expect(screen.getAllByRole("listitem")[0]).toHaveClass("col-span-2");
  });

  it("keeps the image when the user cancels", async () => {
    vi.spyOn(window, "confirm").mockReturnValue(false);
    render(<Gallery />);

    await userEvent.click(screen.getByRole("button", { name: `Delete ${PUPPY}` }));

    expect(screen.getByAltText(PUPPY)).toBeInTheDocument();
  });

  it("selects and unselects an image", async () => {
    render(<Gallery />);
    const checkbox = screen.getByRole("checkbox", { name: `Select ${PUPPY}` });

    await userEvent.click(checkbox);
    expect(screen.getByText("Selected: 1")).toBeInTheDocument();

    await userEvent.click(checkbox);
    expect(screen.queryByText("Selected: 1")).not.toBeInTheDocument();
  });

  it("updates the counter when a selected image is deleted", async () => {
    vi.spyOn(window, "confirm").mockReturnValue(true);
    render(<Gallery />);

    await userEvent.click(screen.getByRole("checkbox", { name: `Select ${PUPPY}` }));
    await userEvent.click(screen.getByRole("checkbox", { name: `Select ${FOREST}` }));
    await userEvent.click(screen.getByRole("button", { name: `Delete ${PUPPY}` }));

    expect(screen.getByText("Selected: 1")).toBeInTheDocument();
  });

  it("deletes all the selected images together", async () => {
    vi.spyOn(window, "confirm").mockReturnValue(true);
    render(<Gallery />);

    await userEvent.click(screen.getByRole("checkbox", { name: `Select ${PUPPY}` }));
    await userEvent.click(screen.getByRole("checkbox", { name: `Select ${FOREST}` }));
    await userEvent.click(screen.getByRole("button", { name: "Delete selected" }));

    expect(screen.getAllByRole("listitem")).toHaveLength(6);
    expect(screen.queryByText("Selected: 2")).not.toBeInTheDocument();
  });
    it("moves an image to the first position with the keyboard", async () => {
      // jsdom does not draw the page, so we give every image a fake place in one row
      vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (this: HTMLElement) {
        const items = [...document.querySelectorAll("li")];
        const index = items.indexOf(this.closest("li")!);

        return DOMRect.fromRect({ x: index * 100, y: 0, width: 100, height: 100 });
      });
      render(<Gallery />);

      screen.getByRole("button", { name: `Drag ${FOREST}` }).focus();
      await userEvent.keyboard("[Space]");
      await userEvent.keyboard("[ArrowLeft]");
      await userEvent.keyboard("[Space]");

      const items = screen.getAllByRole("listitem");
      expect(items[0]).toContainElement(screen.getByAltText(FOREST));
      expect(items[0]).toHaveClass("col-span-2");
      expect(items[1]).toContainElement(screen.getByAltText(PUPPY));
    });
});
