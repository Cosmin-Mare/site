import { afterAll, beforeAll, describe, expect, test } from "bun:test";
import { NextRequest } from "next/server";
import { requestLocale, requestOrigin } from "@/lib/request-context";
import proxy from "../proxy";

/** What Firebase App Hosting hands to the server for a visit to ro.hackclub.com. */
const visit = (forwardedHost: string) =>
  new NextRequest("https://0.0.0.0:8080/clubs", {
    headers: {
      accept: "text/html",
      host: "hackclub-ro-1.europe-west4.run.app",
      "x-forwarded-host": forwardedHost,
      "x-forwarded-proto": "https",
    },
  });

describe("SITE_HOST on Firebase App Hosting", () => {
  const before = process.env.SITE_HOST;
  beforeAll(() => {
    process.env.SITE_HOST = "ro.hackclub.com";
  });
  afterAll(() => {
    if (before === undefined) delete process.env.SITE_HOST;
    else process.env.SITE_HOST = before;
  });

  for (const host of [
    "ro.hackclub.com",
    "hackclub-ro--project.europe-west4.hosted.app",
    "ru.hackclub.com,ro.hackclub.com",
  ]) {
    test(`serves Romanian for ${host}`, () => {
      expect(requestLocale(visit(host))).toBe("ro");
      expect(requestOrigin(visit(host))).toBe("https://ro.hackclub.com");
      expect(proxy(visit(host)).headers.get("link")).toContain(
        "<https://ro.hackclub.com/clubs.md>",
      );
    });
  }
});
