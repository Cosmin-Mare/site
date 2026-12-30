import type { NextRequest } from "next/server";
import { getLocaleFromHost, getRequestOrigin, type AppLocale } from "@/i18n/routing";

/**
 * On Firebase App Hosting, SITE_HOST (apphosting.yaml) names the one address this deployment serves. `host` holds
 * Google's own server name there, and visitors can add entries to x-forwarded-host.
 */
export function publicHost(request: NextRequest): string | null {
  if (process.env.SITE_HOST) return process.env.SITE_HOST;
  return request.headers.get("x-forwarded-host") ?? request.headers.get("host");
}

export function requestLocale(request: NextRequest): AppLocale {
  return getLocaleFromHost(publicHost(request));
}

export function requestOrigin(request: NextRequest): string {
  return getRequestOrigin(
    publicHost(request),
    request.headers.get("x-forwarded-proto") ?? request.nextUrl.protocol,
  );
}
