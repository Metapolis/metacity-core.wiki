import { TestBed } from "@angular/core/testing";

import { Img } from "./img";

describe("test img", () => {
  it("create a new image, data are accecible", () => {
    const src: string = "link";
    const alt: string = "text";
    const test: Img = new Img(src, alt);
    
    expect(test.src).toBe(src);
    expect(test.alt).toBe(alt);
  });
});
