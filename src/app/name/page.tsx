"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect } from "react";
import { usePageLocale } from '../hooks/usePageLocale';
import styles from "./page.module.css";
import { t } from "../lib/i18n";
import LastUpdated from "../components/LastUpdated";
import SeeAlso from "../components/SeeAlso";

export default function Name() {

  const pageLocale = usePageLocale();

  useEffect(() => {
    document.title = `${t("Pages.nameChanges", "Name changes", pageLocale)} | ${t("Site.name", "I.D. Guide", pageLocale)}`;
  }, [pageLocale]);

  return (
    <div className="page">
      <main className={styles.name}>
        <h2 className="page-title">{t("Pages.nameChanges", "Name changes", pageLocale)}<Image src="/icon/draft.svg" alt={t("Pages.nameChanges", "Name changes", pageLocale)} width={30} height={30} /></h2>
        <div className="stacks flipped"></div>
        <div className={`main ${styles.main}`}>
          <div className={styles.content}>
            <p>{t("NameChanges.process", "The process for changing your legal name will vary depending on your province or territory of residency", pageLocale)}:</p>
            <h3>Alberta</h3>
            <ul style={{ margin: '1.5rem 0' }}>
              <li>
                <Link href="/ab/name">{t("Pages.albertaNameChanges", "Alberta name changes", pageLocale)}</Link>
              </li>
              <li style={{ marginLeft: '1.5rem', textDecoration: "none" }}>
                For further assistance with Alberta name changes, also check out <a href="/download/Trans+ID+Alberta+(third+edition).pdf" target="_blank" rel="noreferrer">
                  Skipping Stone&apos;s Trans I.D. Alberta Guide (3rd edition, Feb 2023)
                </a> and our <Link href="/ab/resources" >
                  Alberta resources
                </Link>.
              </li>
            </ul>
            <h3>Manitoba</h3>
            <ul style={{ margin: '1.5rem 0' }}>
              <li>
                <Link href="/mb/name">{t("Pages.manitobaNameChanges", "Manitoba name changes", pageLocale)}</Link>
              </li>
              <li style={{ marginLeft: '1.5rem', textDecoration: "none" }}>
                For further assistance with Manitoba name changes, also check out our <Link href="/mb/resources" >
                  Manitoba resources
                </Link>.
              </li>
            </ul>
            <h3>New Brunswick</h3>
            <ul style={{ margin: '1.5rem 0' }}>
              <li>
                <Link href="/nb/name">{t("Pages.newBrunswickNameChanges", "New Brunswick name changes", pageLocale)}</Link>
              </li>
              <li style={{ marginLeft: '1.5rem', textDecoration: "none" }}>
                For further assistance with New Brunswick name changes, also check out our <Link href="/nb/resources" >
                  New Brunswick resources
                </Link>.
              </li>
            </ul>
            <h3>Nova Scotia</h3>
            <ul style={{ margin: '1.5rem 0' }}>
              <li>
                <Link href="/ns/name">{t("Pages.novaScotiaNameChanges", "Nova Scotia name changes", pageLocale)}</Link>
              </li>
              <li style={{ marginLeft: '1.5rem', textDecoration: "none" }}>
                For further assistance with Nova Scotia name changes, also check out our <Link href="/ns/resources" >
                  Nova Scotia resources
                </Link>.
              </li>
            </ul>
            <h3>Ontario</h3>
            <ul style={{ margin: '1.5rem 0' }}>
              <li>
                <Link href="/on/name">{t("Pages.ontarioNameChanges", "Ontario name changes", pageLocale)}</Link>
              </li>
              <li style={{ marginLeft: '1.5rem', textDecoration: "none" }}>
                For further assistance with Ontario name changes, also check out our <Link href="/on/resources" >
                  Ontario resources
                </Link>.
              </li>
            </ul>
            <h3>Québec</h3>
            <ul style={{ margin: '1.5rem 0' }}>
              <li>
                <Link href="/qc/name">{t("Pages.quebecNameChanges", "Québec name changes", pageLocale)}</Link>
              </li>
              <li style={{ marginLeft: '1.5rem', textDecoration: "none" }}>
                For further assistance with Québec name changes, also check out our <Link href="/qc/resources" >
                  Québec resources
                </Link>.
              </li>
            </ul>
            <p>
              <small>{t("Site.workInProgress", "We're working to add more provinces and territories. Check back soon for expanded support across Canada.", pageLocale)}</small>
            </p>
          </div>
          <hr style={{ marginTop: '1.5rem' }} />
          <ul style={{ lineHeight: '2rem', fontSize: '1.1rem' }}>
            <li>
              For assistance with British Columbia name changes, check out <a href="https://www.transcarebc.ca/explore-transition/id-change" target="_blank" rel="noreferrer">
                Trans Care BC&apos;s I.D. Change Guide
              </a> and our <Link href="/bc/resources" >
                British Columbia resources
              </Link>.
            </li>
          </ul>
          <SeeAlso pages={["start", "guides", "birth", "health", "id"]} pageLocale={pageLocale} />
        </div>
        <div className="stacks"></div>
        <LastUpdated page="name" pageLocale={pageLocale} />
      </main >
    </div >
  );
}