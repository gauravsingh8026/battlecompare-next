import { render, screen } from "@testing-library/react";

function HelloWorld() {
  return <h1>Hello, BattleCompare!</h1>;
}

describe("HelloWorld Component", () => {
  it("renders the correct text", () => {
    render(<HelloWorld />);
    expect(screen.getByText("Hello, BattleCompare!")).toBeInTheDocument();
  });
});
