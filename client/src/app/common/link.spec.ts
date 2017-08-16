import { TestBed } from "@angular/core/testing";

import { Link } from "./link";

describe("test img", () => {
  it("create a new image, data are accessible", () => {
    const src: string = "link";
    const text: string = "text";
    const test: Link = new Link(src, text);

    expect(test.src).toBe(src);
    expect(test.text).toBe(text);
  });
});
