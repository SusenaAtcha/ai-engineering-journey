
 // @vitest-environment jsdom

import { describe, it, expect } from "vitest";
import { findMatchingOption } from "../shared/field-mapping.js";

describe("dropdown matching", () => {
  it("finds an exact matching option", () => {
    const select = document.createElement("select");
    select.innerHTML = `
      <option value="">Select a city</option>
      <option value="Hyderabad">Hyderabad</option>
      <option value="Bengaluru">Bengaluru</option>
    `;

    const result = findMatchingOption(select, "Hyderabad");

    expect(result?.value).toBe("Hyderabad");
  });

  it("returns null when the option is unavailable", () => {
    const select = document.createElement("select");
    select.innerHTML = `
      <option value="">Select a city</option>
      <option value="Bengaluru">Bengaluru</option>
    `;

    expect(findMatchingOption(select, "Hyderabad")).toBeNull();
  });

  it("returns null for a disabled dropdown", () => {
    const select = document.createElement("select");
    select.disabled = true;
    select.innerHTML = `
      <option value="Hyderabad">Hyderabad</option>
    `;

    expect(findMatchingOption(select, "Hyderabad")).toBeNull();
  });

  it("supports case-insensitive matching", () => {
    const select = document.createElement("select");
    select.innerHTML = `
      <option value="Hyderabad">Hyderabad</option>
    `;

    const result = findMatchingOption(select, "hyderabad");

    expect(result?.value).toBe("Hyderabad");
  });
});
