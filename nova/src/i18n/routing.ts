import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
    locales: ["en", "jp"],
    defaultLocale: "jp",
    localePrefix: "always",
    localeDetection: false,
})
