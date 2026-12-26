import { expect, test } from "bun:test";
import { getLocaleDomain, getLocaleFromHost, getRequestOrigin, routing } from "../i18n/routing";
import romanian from "../messages/ro.json";
import core from "../messages/namespaces/en/00-core.json";

test("Romanian is available on its own domain", () => {
  expect(routing.locales).toContain("ro");
  expect(getLocaleFromHost("ro.hackclub.com")).toBe("ro");
  expect(getLocaleFromHost("ro.localhost:3000")).toBe("ro");
  expect(getLocaleDomain("ro")).toBe("https://ro.hackclub.com");
  expect(getRequestOrigin("ro.hackclub.com")).toBe("https://ro.hackclub.com");
});

test("Romanian core translations use existing keys and preserve message placeholders", () => {
  const tokens = (s: string) => (s.match(/<\/?\w+>|\{\w+\}/g) ?? []).sort();
  for (const [section, entries] of Object.entries(romanian)) {
    const english = core[section as keyof typeof core] as Record<string, unknown>;
    expect(english, section).toBeDefined();
    for (const [key, value] of Object.entries(entries)) {
      expect(typeof english[key], `${section}.${key}`).toBe("string");
      expect(tokens(value), `${section}.${key}`).toEqual(tokens(english[key] as string));
    }
  }
});
