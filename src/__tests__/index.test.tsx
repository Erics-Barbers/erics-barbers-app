/// <reference types="jest" />

import { render, screen } from "@testing-library/react-native";

import Index from "../app/index";

describe("Index screen", () => {
  it("renders the scaffold placeholder", () => {
    render(<Index />);

    expect(
      screen.getByText("Edit src/app/index.tsx to edit this screen."),
    ).toBeTruthy();
  });
});
