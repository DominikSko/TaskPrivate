import { render, screen, fireEvent } from "@testing-library/react";
import { Wizard } from "./Wizard";

describe("Wizard component", () => {
  it("renders the first question", () => {
    render(<Wizard />);
    expect(screen.getByText(/Question/)).toBeInTheDocument();
  });

  it("lets you type an answer", () => {
    render(<Wizard />);
    const input = screen.getByRole("textbox");

    fireEvent.change(input, { target: { value: "test answer" } });
    expect(input).toHaveValue("test answer");
  });
});
