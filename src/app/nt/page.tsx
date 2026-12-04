"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect } from "react";
import { usePageLocale } from '../hooks/usePageLocale';
import styles from "./page.module.css";
import { t } from "../lib/i18n";
import LastUpdated from "../components/LastUpdated";
import SeeAlso from "../components/SeeAlso";

export default function Yukon() {

  const pageLocale = usePageLocale();

  useEffect(() => {
    document.title = `${t("Pages.nwt", "Northwest Territories", pageLocale)} | ${t("Site.name", "I.D. Guide", pageLocale)}`;
  }, [pageLocale]);

  return (
    <div className="page">
      <main className={styles.saskatchewan}>
        <h2 className="page-title">{t("Pages.nwt", "Northwest Territories", pageLocale)}<Image src="/icon/region.svg" alt={t("Pages.idCards", "Driver's licenses & I.D. cards", pageLocale)} width={30} height={30} /></h2>
        <div className="stacks flipped"></div>
        <div className={`main ${styles.main}`}>
          <div className={styles.content}>
            <p>{t("Province.nwt", "This is a full list of pages specific to the Northwest Territories", pageLocale)}:</p>
            <ul className="button-list">
              <li>
                <Link href="/nt/resources">{t("Pages.nwtResources", "Northwest Territories resources", pageLocale)}</Link>
              </li>
            </ul>
          </div>
          <SeeAlso pages={["start", "guides", "resources", "yt", "ab", "sk"]} pageLocale={pageLocale} />
        </div>
        <div className="stacks"></div>
        <LastUpdated page="nt" pageLocale={pageLocale} />
      </main>
    </div>
  );
}