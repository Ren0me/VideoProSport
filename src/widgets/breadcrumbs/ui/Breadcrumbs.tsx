"use client";

import { Breadcrumb, ConfigProvider, theme as antdTheme } from "antd";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { Link, usePathname } from "@shared/i18n";
import styles from "./Breadcrumbs.module.scss";

const emptySubscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

const SEGMENTS = [
  "about",
  "services",
  "portfolio",
  "faq",
  "contacts",
  "profile",
] as const;

type Segment = (typeof SEGMENTS)[number];

const isSegment = (value: string): value is Segment =>
  (SEGMENTS as readonly string[]).includes(value);

const normalizePath = (pathname: string) =>
  pathname.replace(/^\/(ru|en)(?=\/|$)/, "") || "/";

export const Breadcrumbs = () => {
  const t = useTranslations("Breadcrumbs");
  const pathname = usePathname();
  const { resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    getClientSnapshot,
    getServerSnapshot,
  );

  const path = normalizePath(pathname);
  const segments = path.split("/").filter(Boolean);

  if (!mounted || segments.length === 0) {
    return null;
  }

  const items = [
    { title: <Link href="/">{t("home")}</Link> },
    ...segments.map((segment, index) => {
      const isLast = index === segments.length - 1;
      const label = isSegment(segment) ? t(segment) : segment;

      return {
        title: isLast ? (
          label
        ) : (
          <Link href={`/${segments.slice(0, index + 1).join("/")}`}>
            {label}
          </Link>
        ),
      };
    }),
  ];

  return (
    <nav className={styles.wrapper} aria-label={t("ariaLabel")}>
      <ConfigProvider
        theme={{
          algorithm:
            resolvedTheme === "dark"
              ? antdTheme.darkAlgorithm
              : antdTheme.defaultAlgorithm,
          token: {
            fontFamily: "inherit",
          },
          components: {
            Breadcrumb: {
              linkHoverColor: "#f07f3a",
            },
          },
        }}
      >
        <Breadcrumb items={items} />
      </ConfigProvider>
    </nav>
  );
};
