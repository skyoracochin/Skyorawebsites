import { describe, expect, it, afterEach } from "vitest";
import { absoluteUrl, digitsOnly, telHref, whatsappHref } from "./utils";

describe("digitsOnly", () => {
  it("strips spaces, plus signs and dashes from a display number", () => {
    expect(digitsOnly("+91 81297 81624")).toBe("918129781624");
  });
});

describe("telHref", () => {
  it("builds an E.164 tel: link", () => {
    expect(telHref("+91 81297 81624")).toBe("tel:+918129781624");
  });
});

describe("whatsappHref", () => {
  it("builds a bare wa.me link", () => {
    expect(whatsappHref("918129781624")).toBe("https://wa.me/918129781624");
  });

  it("url-encodes the prefilled message", () => {
    expect(whatsappHref("918129781624", "Hi, I want a course enquiry")).toBe(
      "https://wa.me/918129781624?text=Hi%2C%20I%20want%20a%20course%20enquiry",
    );
  });
});

describe("absoluteUrl", () => {
  const original = process.env.NEXT_PUBLIC_SITE_URL;
  afterEach(() => {
    process.env.NEXT_PUBLIC_SITE_URL = original;
  });

  it("falls back to localhost when the origin is unset", () => {
    delete process.env.NEXT_PUBLIC_SITE_URL;
    expect(absoluteUrl("/courses")).toBe("http://localhost:3000/courses");
  });

  it("drops a trailing slash on the origin and adds a leading one to the path", () => {
    process.env.NEXT_PUBLIC_SITE_URL = "https://www.skyoragroup.com/";
    expect(absoluteUrl("courses/data-science")).toBe(
      "https://www.skyoragroup.com/courses/data-science",
    );
  });
});
