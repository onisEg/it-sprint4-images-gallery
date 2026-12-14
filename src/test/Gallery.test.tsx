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
    expect(items[0]).toHaveClass("lg:col-span-2");
    expect(items[1]).not.toHaveClass("lg:col-span-2");
  });

  it("deletes an image when the user confirms", async () => {
    vi.spyOn(window, "confirm").mockReturnValue(true);
    render(<Gallery />);

    await userEvent.click(screen.getByRole("button", { name: `Delete ${PUPPY}` }));

    expect(screen.queryByAltText(PUPPY)).not.toBeInTheDocument();
    expect(screen.getAllByRole("listitem")[0]).toHaveClass("lg:col-span-2");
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
});
