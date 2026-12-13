import { describe, expect, it } from "vitest";
import {
  buildBlocklist,
  buildValidationOptions,
  DEFAULT_OPTIONS,
  validateForm,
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

describe("validateForm", () => {
  it("accepts the defaults and empty fields", () => {
    expect(validateForm(DEFAULT_OPTIONS)).toEqual([]);
    expect(
      validateForm({
        ...DEFAULT_OPTIONS,
        minLength: "",
        maxLength: "",
        matchingSensitivity: "",
        maxEditDistance: "",
      }),
    ).toEqual([]);
  });

  it.each(["0", "-3", "1.5"])("rejects a minimum length of %s", (value) => {
    expect(validateForm({ ...DEFAULT_OPTIONS, minLength: value })).toEqual([
      "Minimum length must be a whole number of at least 1.",
    ]);
  });

  it("rejects out-of-range values in every numeric field", () => {
    expect(
      validateForm({
        ...DEFAULT_OPTIONS,
        maxLength: "0",
        errorLimit: "0",
        matchingSensitivity: "1.5",
        maxEditDistance: "-1",
      }),
    ).toHaveLength(4);
  });

  it("accepts a max edit distance of 0", () => {
    expect(validateForm({ ...DEFAULT_OPTIONS, maxEditDistance: "0" })).toEqual(
      [],
    );
  });
});
