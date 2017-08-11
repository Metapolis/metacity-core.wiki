import { TestBed } from "@angular/core/testing";

import { Image } from "./image";

describe("test image", () => {
  it("create a new image, data are accessible", () => {
    const src: string = "link";
    const alt: string = "text";
    const test: Image = new Image(src, alt);

    expect(test.src).toBe(src);
    expect(test.alt).toBe(alt);
  });
});
