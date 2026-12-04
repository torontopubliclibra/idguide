"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect } from "react";
import { usePageLocale } from '../hooks/usePageLocale';
import styles from "./page.module.css";
import { t } from "../lib/i18n";
import LastUpdated from "../components/LastUpdated";
import SeeAlso from "../components/SeeAlso";

export default function NewBrunswick() {

  const pageLocale = usePageLocale();

  useEffect(() => {
    document.title = `${t("Pages.newBrunswick", "New Brunswick", pageLocale)} | ${t("Site.name", "I.D. Guide", pageLocale)}`;
  }, [pageLocale]);

  return (
    <div className="page">
      <main className={styles.quebec}>
        <h2 className="page-title">{t("Pages.newBrunswick", "New Brunswick", pageLocale)}<Image src="/icon/region.svg" alt={t("Pages.newBrunswick", "New Brunswick", pageLocale)} width={30} height={30} /></h2>
        <div className="stacks flipped"></div>
        <div className={`main ${styles.main}`}>
          <div className={styles.content}>
            <p>{t("Province.newBrunswick", "This is a full list of pages specific to New Brunswick", pageLocale)}:</p>
            <ul className="button-list">
              <li>
                <Link href="/nb/name">{t("Pages.nbNameChanges", "New Brunswick name changes", pageLocale)}</Link>
              </li>
              <li>
                <Link href="/nb/birth">{t("Pages.nbBirthCertificates", "New Brunswick birth certificates", pageLocale)}</Link>
              </li>
              <li>
                <Link href="/nb/resources">{t("Pages.newBrunswickResources", "New Brunswick resources", pageLocale)}</Link>
              </li>
            </ul>
          </div>
          <SeeAlso pages={["start", "guides", "resources", "ns", "pei"]} pageLocale={pageLocale} />
        </div>
        <div className="stacks"></div>
        <LastUpdated page="nb" pageLocale={pageLocale} />
      </main>
    </div>
  );
}