import { describe, expect, it } from "vitest";
import { deviceLink, linkToken } from "./link";

const token = "github_pat_" + "A1b2_".repeat(16);
const query = (link: string) => new URLSearchParams(link.split("?")[1]);

describe("scan-to-connect link", () => {
  it("carries the token to the other device, only after the #", () => {
    const link = deviceLink("https://example.org/ras/", token);
    expect(linkToken(query(link))).toBe(token);
    expect(new URL(link).search).toBe("");
    expect(new URL(link).pathname).toBe("/ras/");
  });
  it("ignores ordinary visits and junk", () => {
    expect(linkToken(new URLSearchParams(""))).toBeNull();
    expect(linkToken(new URLSearchParams("connect=<b>hello</b>"))).toBeNull();
    expect(linkToken(new URLSearchParams("connect=short"))).toBeNull();
  });
});
