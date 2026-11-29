"use client";

import { useTranslations } from "next-intl";
import { useState, useSyncExternalStore } from "react";
import styles from "./CookieConsent.module.scss";

const STORAGE_KEY = "cookie-consent";

const emptySubscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

const getConsent = (): string | null => {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
};

type BannerPhase = "shown" | "leaving" | "gone";

export const CookieConsent = () => {
  const t = useTranslations("CookieConsent");
  const mounted = useSyncExternalStore(
    emptySubscribe,
    getClientSnapshot,
    getServerSnapshot,
  );
  const [phase, setPhase] = useState<BannerPhase>("shown");

  if (!mounted || phase === "gone" || getConsent() !== null) {
    return null;
  }

  const choose = (value: "accepted" | "declined") => {
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // localStorage недоступен — просто скрываем баннер
    }
    setPhase("leaving");
  };

  return (
    <div
      className={`${styles.banner} ${phase === "leaving" ? styles.leaving : ""}`}
      role="region"
      aria-label={t("ariaLabel")}
      onTransitionEnd={() => setPhase("gone")}
    >
      <div className={styles.inner}>
        <p className={styles.text}>{t("text")}</p>
        <div className={styles.actions}>
          <button
            type="button"
            className={styles.accept}
            onClick={() => choose("accepted")}
          >
            {t("accept")}
          </button>
          <button
            type="button"
            className={styles.decline}
            onClick={() => choose("declined")}
          >
            {t("decline")}
          </button>
        </div>
      </div>
    </div>
  );
};
