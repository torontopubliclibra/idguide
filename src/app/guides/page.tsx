"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect } from "react";
import { usePageLocale } from '../hooks/usePageLocale';
import styles from "./page.module.css";
import { t } from "../lib/i18n";
import LastUpdated from "../components/LastUpdated";
import JumpTo from "../components/JumpTo";
import SeeAlso from "../components/SeeAlso";

export default function Guides() {

  const pageLocale = usePageLocale();

  useEffect(() => {
    document.title = `${t("Pages.guides", "Guides", pageLocale)} | ${t("Site.name", "I.D. Guide", pageLocale)}`;
  }, [pageLocale]);

  return (
    <div className="page">
      <main id="main" className={styles.guides}>
        <h2 className="page-title">{t("Pages.guides", "Guides", pageLocale)}<Image src="/icon/guide.svg" alt={t("Pages.guides", "Guides", pageLocale)} width={30} height={30} /></h2>
        <div className="stacks flipped"></div>
        <div className={`main ${styles.main}`}>
          <p>{t("GuidesPage.intro", "This is a full list of our guides to legal name changes, birth certificate updates, health card updates, and more across different provinces and Canada-wide.", pageLocale)}</p>
          <JumpTo pageLocale={pageLocale} sections={["alberta", "manitoba", "ontario", "canada-wide"]} />
          <div className={styles.content}>
            <Link href="/ab" style={{ textDecoration: 'none' }}>
              <h3 id="alberta">{t("Site.alberta", "Alberta", pageLocale)}</h3>
            </Link>
            <ul style={{ marginBottom: '2rem', lineHeight: '2rem' }}>
              <li>
                <Link href="/ab/name">{t("GuidesPage.legalNameChanges", "Legal name changes", pageLocale)}</Link>
              </li>
              <li style={{ marginLeft: '1.5rem', textDecoration: "none" }}>
                For further assistance with Alberta name changes, health cards, birth certificates, and driver&apos;s licenses and I.D. cards, also check out <a href="/download/Trans+ID+Alberta+(third+edition).pdf" target="_blank" rel="noreferrer">
                  Skipping Stone&apos;s Trans I.D. Alberta Guide (3rd edition, Feb 2023)
                </a> and our <Link href="/ab/resources" >
                  Alberta resources
                </Link>.
              </li>
            </ul>
            <Link href="/mb" style={{ textDecoration: 'none' }}>
              <h3 id="manitoba">{t("Site.manitoba", "Manitoba", pageLocale)}</h3>
            </Link>
            <ul style={{ marginBottom: '2rem', lineHeight: '2rem' }}>
              <li>
                <Link href="/mb/name">{t("GuidesPage.legalNameChanges", "Legal name changes", pageLocale)}</Link>
              </li>
              <li style={{ marginLeft: '1.5rem', textDecoration: "none" }}>
                For further assistance with Manitoba name changes, also check out our <Link href="/mb/resources" >
                  Manitoba resources
                </Link>.
              </li>
            </ul>
            <Link href="/on" style={{ textDecoration: 'none' }}>
              <h3 id="ontario">{t("Site.ontario", "Ontario", pageLocale)}</h3>
            </Link>
            <ul style={{ marginBottom: '2rem', lineHeight: '2rem' }}>
              <li>
                <Link href="/on/name">{t("GuidesPage.legalNameChanges", "Legal name changes", pageLocale)}</Link>
              </li>
              <li style={{ marginLeft: '1.5rem', textDecoration: "none" }}>
                For further assistance with Ontario name changes, also check out our <Link href="/on/resources" >
                  Ontario resources
                </Link>.
              </li>
              <li>
                <Link href="/on/birth">{t("GuidesPage.birthCertificateUpdates", "Birth certificate updates", pageLocale)}</Link>
              </li>
              <li>
                <Link href="/on/health">{t("GuidesPage.healthCardUpdates", "Health card updates", pageLocale)}</Link>
              </li>
              <li>
                <Link href="/on/id">{t("GuidesPage.idCardUpdates", "ID card updates", pageLocale)}</Link>
              </li>
            </ul>
            <Link href="/qc" style={{ textDecoration: 'none' }}>
              <h3 id="quebec">{t("Site.quebec", "Québec", pageLocale)}</h3>
            </Link>
            <ul style={{ marginBottom: '2rem', lineHeight: '2rem' }}>
              <li>
                <Link href="/qc/name">{t("GuidesPage.legalNameChanges", "Legal name changes", pageLocale)}</Link>
              </li>
              <li style={{ marginLeft: '1.5rem', textDecoration: "none" }}>
                For further assistance with Québec name changes, also check out our <Link href="/qc/resources" >
                  Québec resources
                </Link>.
              </li>
            </ul>
            <h3 id="canada-wide">{t("Site.canadaWide", "Canada-wide", pageLocale)}</h3>
            <ul>
              <li>
                <Link href="/passport">{t("GuidesPage.passportUpdates", "Passport updates", pageLocale)}</Link>
              </li>
              <li>
                <Link href="/pr">{t("GuidesPage.prCardUpdates", "PR card updates", pageLocale)}</Link>
              </li>
              <li>
                <Link href="/sin">{t("GuidesPage.sinUpdates", "SIN updates", pageLocale)}</Link>
              </li>
              <li>
                <Link href="/cra">{t("GuidesPage.craUpdates", "CRA updates", pageLocale)}</Link>
              </li>
            </ul>
          </div>
          <hr style={{ margin: '0', marginBottom: '-0.5rem' }} />
          <ul style={{ lineHeight: '2rem', fontSize: '1.1rem' }}>
            <li>
              For assistance with British Columbia name changes, health cards, birth certificates, and driver&apos;s licenses and I.D. cards, check out <a href="https://www.transcarebc.ca/explore-transition/id-change" target="_blank" rel="noreferrer">
                Trans Care BC&apos;s I.D. Change Guide
              </a> and our <Link href="/bc/resources" >
                British Columbia resources
              </Link>.
            </li>
          </ul>
          <SeeAlso pages={["start", "resources", "downloads"]} pageLocale={pageLocale} />
        </div>
        <div className="stacks"></div>
        <LastUpdated page="guides" pageLocale={pageLocale} />
      </main>
    </div>
  );
}
