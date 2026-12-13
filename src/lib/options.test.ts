import { describe, expect, it } from "vitest";
import {
  buildBlocklist,
  buildValidationOptions,
  DEFAULT_OPTIONS,
} from "./options";

describe("buildBlocklist", () => {
  it("always includes the user name, first", () => {
    expect(buildBlocklist("admin", "alice")).toEqual(["alice", "admin"]);
  });

  it("trims terms and drops empty or whitespace-only entries", () => {
    expect(buildBlocklist(" admin ,, ,acme ", "  ")).toEqual(["admin", "acme"]);
  });

  it("de-duplicates case-insensitively", () => {
    expect(buildBlocklist("Alice, ADMIN, admin", "alice")).toEqual([
      "alice",
      "ADMIN",
    ]);
  });

  it("does not skip a user name that is a substring of another term", () => {
    expect(buildBlocklist("sysadmin", "admin")).toEqual(["admin", "sysadmin"]);
  });
});

describe("buildValidationOptions", () => {
  it("passes maxEditDistance with the casing the library expects", () => {
    const options = buildValidationOptions(DEFAULT_OPTIONS, "u");
    expect(options.maxEditDistance).toBe(5);
    expect(options).not.toHaveProperty("MaxEditDistance");
  });

  it("maps empty numeric fields to undefined (library defaults), never NaN", () => {
    const options = buildValidationOptions(
      {
        ...DEFAULT_OPTIONS,
        minLength: "",
        maxLength: " ",
        errorLimit: "",
        matchingSensitivity: "",
        maxEditDistance: "",
      },
      "u",
    );
    expect(options.minLength).toBeUndefined();
    expect(options.maxLength).toBeUndefined();
    expect(options.errorLimit).toBeUndefined();
    expect(options.matchingSensitivity).toBeUndefined();
    expect(options.maxEditDistance).toBeUndefined();
  });
});
