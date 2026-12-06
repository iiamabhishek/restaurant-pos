"use client";

import { use } from "react";
import { KioskApp } from "@/components/kiosk/kiosk-app";
import { I18nProvider } from "@/lib/i18n/context";

export default function KioskPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = use(params);
  // Pinned to English and independent of the staff UI's saved language: the
  // guest may still switch language on this screen, but the choice is
  // forgotten when the machine resets for the next customer.
  return (
    <I18nProvider fixedLocale="en">
      <KioskApp token={token} />
    </I18nProvider>
  );
}
