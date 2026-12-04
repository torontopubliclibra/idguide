"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect } from "react";
import { usePageLocale } from '../hooks/usePageLocale';
import styles from "./page.module.css";
import { t } from "../lib/i18n";
import LastUpdated from "../components/LastUpdated";
import SeeAlso from "../components/SeeAlso";

export default function Pei() {

  const pageLocale = usePageLocale();

  useEffect(() => {
    document.title = `${t("Pages.newBrunswick", "New Brunswick", pageLocale)} | ${t("Site.name", "I.D. Guide", pageLocale)}`;
  }, [pageLocale]);

  return (
    <div className="page">
      <main className={styles.quebec}>
        <h2 className="page-title">{t("Pages.pei", "Prince Edward Island", pageLocale)}<Image src="/icon/region.svg" alt={t("Pages.pei", "Prince Edward Island", pageLocale)} width={30} height={30} /></h2>
        <div className="stacks flipped"></div>
        <div className={`main ${styles.main}`}>
          <div className={styles.content}>
            <p>{t("Province.pei", "This is a full list of pages specific to Prince Edward Island", pageLocale)}:</p>
            <ul className="button-list">
              <li>
                <Link href="/pei/resources">{t("Pages.peiResources", "Prince Edward Island resources", pageLocale)}</Link>
              </li>
            </ul>
          </div>
          <SeeAlso pages={["start", "guides", "resources", "ns", "nb"]} pageLocale={pageLocale} />
        </div>
        <div className="stacks"></div>
        <LastUpdated page="pei" pageLocale={pageLocale} />
      </main>
    </div>
  );
}