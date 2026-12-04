"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect } from "react";
import { usePageLocale } from '../hooks/usePageLocale';
import styles from "./page.module.css";
import { t } from "../lib/i18n";
import LastUpdated from "../components/LastUpdated";
import SeeAlso from "../components/SeeAlso";

export default function Quebec() {

  const pageLocale = usePageLocale();

  useEffect(() => {
    document.title = `${t("Pages.novaScotia", "Nova Scotia", pageLocale)} | ${t("Site.name", "I.D. Guide", pageLocale)}`;
  }, [pageLocale]);

  return (
    <div className="page">
      <main className={styles.quebec}>
        <h2 className="page-title">{t("Pages.novaScotia", "Nova Scotia", pageLocale)}<Image src="/icon/region.svg" alt={t("Pages.novaScotia", "Nova Scotia", pageLocale)} width={30} height={30} /></h2>
        <div className="stacks flipped"></div>
        <div className={`main ${styles.main}`}>
          <div className={styles.content}>
            <p>{t("Province.novaScotia", "This is a full list of pages specific to Nova Scotia", pageLocale)}:</p>
            <ul className="button-list">
              <li>
                <Link href="/ns/name">{t("Pages.novaScotiaNameChanges", "Nova Scotia name changes", pageLocale)}</Link>
              </li>
              <li>
                <Link href="/ns/resources">{t("Pages.novaScotiaResources", "Nova Scotia resources", pageLocale)}</Link>
              </li>
            </ul>
          </div>
          <SeeAlso pages={["start", "guides", "resources", "nb", "pei"]} pageLocale={pageLocale} />
        </div>
        <div className="stacks"></div>
        <LastUpdated page="ns" pageLocale={pageLocale} />
      </main>
    </div>
  );
}