import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import App from "./App";

// HIBP range API stub: no breached suffixes, so only local checks matter.
const fetchMock = vi.fn(async () => new Response("", { status: 200 }));

beforeEach(() => {
  fetchMock.mockClear();
  vi.stubGlobal("fetch", fetchMock);
});

function setup() {
  const user = userEvent.setup();
  render(<App />);
  return {
    user,
    userName: screen.getByLabelText("User Name"),
    password: screen.getByLabelText("Password"),
    validate: screen.getByRole("button", { name: "Validate Password" }),
  };
}

const status = () => screen.findByRole("status");

describe("App", () => {
  it("rejects a password containing the user name on the FIRST validation", async () => {
    const { user, password, validate } = setup();
    await user.type(password, "myusernameisgreat-and-long");
    await user.click(validate);
    expect(await status()).toHaveTextContent("Password is invalid");
    expect(await status()).toHaveTextContent('too similar to: "username"');
  });

  it("accepts a long, unrelated passphrase", async () => {
    const { user, password, validate } = setup();
    await user.type(password, "correct horse battery staple");
    await user.click(validate);
    expect(await status()).toHaveTextContent("Password is valid");
    expect(fetchMock).toHaveBeenCalled();
  });

  it("validates when Enter is pressed in the password field", async () => {
    const { user, password } = setup();
    await user.type(password, "short{Enter}");
    expect(await status()).toHaveTextContent(
      "Password must be at least 15 characters.",
    );
  });

  it("uses the current user name only, not previous ones", async () => {
    const { user, userName, password, validate } = setup();
    await user.clear(userName);
    await user.type(userName, "alice");
    await user.type(password, "username is fine now, alice is not");
    await user.click(validate);
    const result = await status();
    expect(result).toHaveTextContent('"alice"');
    expect(result).not.toHaveTextContent('"username"');
  });

  it("falls back to the default minimum when the field is cleared", async () => {
    const { user, password, validate } = setup();
    await user.clear(screen.getByLabelText("Minimum Length"));
    await user.type(password, "short");
    await user.click(validate);
    expect(await status()).toHaveTextContent(
      "Password must be at least 15 characters.",
    );
  });

  it("rejects a minimum length of 0 without calling HIBP", async () => {
    const { user, password, validate } = setup();
    const minLength = screen.getByLabelText("Minimum Length");
    await user.clear(minLength);
    await user.type(minLength, "0");
    await user.type(password, "x");
    await user.click(validate);
    const result = await status();
    expect(result).toHaveTextContent("Password is invalid");
    expect(result).toHaveTextContent(
      "Minimum length must be a whole number of at least 1.",
    );
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("applies the max edit distance option", async () => {
    const { user, password, validate } = setup();
    await user.type(
      screen.getByLabelText("Blocklist (comma-separated)"),
      "kitten",
    );
    const distance = screen.getByLabelText("Max Edit Distance");
    await user.clear(distance);
    await user.type(distance, "0");
    // "sitten" is one edit away from "kitten": allowed only when distance is 0.
    await user.type(password, "sitten on the warm windowsill");
    await user.click(validate);
    expect(await status()).toHaveTextContent("Password is valid");
  });

  it("clears a stale result when the password changes", async () => {
    const { user, password, validate } = setup();
    await user.type(password, "short");
    await user.click(validate);
    await status();
    await user.type(password, "x");
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });

  it("toggles password visibility with an accessible button", async () => {
    const { user, password } = setup();
    expect(password).toHaveAttribute("type", "password");
    await user.click(screen.getByRole("button", { name: "Show password" }));
    expect(password).toHaveAttribute("type", "text");
    expect(
      screen.getByRole("button", { name: "Hide password" }),
    ).toHaveAttribute("aria-pressed", "true");
  });
});
