import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ImageItem } from "../components/ImageItem";

const image = { id: "1", src: "https://example.com/dog.jpg", alt: "Dog" };

describe("ImageItem", () => {
  it("shows the image with its src and alt", () => {
    render(<ImageItem image={image} onDelete={vi.fn()} onToggleSelection={vi.fn()} />);

    expect(screen.getByAltText("Dog")).toHaveAttribute("src", image.src);
  });

  it("is bigger when it is featured", () => {
    render(<ImageItem image={image} isFeatured onDelete={vi.fn()} onToggleSelection={vi.fn()} />);

    expect(screen.getByRole("listitem")).toHaveClass("lg:col-span-2");
  });

  it("shows the checkbox checked when it is selected", () => {
    render(<ImageItem image={image} isSelected onDelete={vi.fn()} onToggleSelection={vi.fn()} />);

    expect(screen.getByRole("checkbox")).toBeChecked();
  });

  it("only calls onDelete when the delete button is clicked", async () => {
    const onDelete = vi.fn();
    const onToggleSelection = vi.fn();
    render(<ImageItem image={image} onDelete={onDelete} onToggleSelection={onToggleSelection} />);

    await userEvent.click(screen.getByRole("button", { name: "Delete Dog" }));

    expect(onDelete).toHaveBeenCalledWith("1");
    expect(onToggleSelection).not.toHaveBeenCalled();
  });

   it("calls onToggleSelection when the checkbox is clicked", async () => {
     const onToggleSelection = vi.fn();
     render(<ImageItem image={image} onDelete={vi.fn()} onToggleSelection={onToggleSelection} />);

     await userEvent.click(screen.getByRole("checkbox", { name: "Select Dog" }));

     expect(onToggleSelection).toHaveBeenCalledWith("1");
   });

   it("does not select the image when the image or the drag button is clicked", async () => {
     const onToggleSelection = vi.fn();
     render(<ImageItem image={image} onDelete={vi.fn()} onToggleSelection={onToggleSelection} />);

     await userEvent.click(screen.getByAltText("Dog"));
     await userEvent.click(screen.getByRole("button", { name: "Drag Dog" }));

     expect(onToggleSelection).not.toHaveBeenCalled();
   });
});
