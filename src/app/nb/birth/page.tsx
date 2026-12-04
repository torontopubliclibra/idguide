"use client";

import Image from 'next/image';
import { useEffect } from "react";
import { usePageLocale } from '../../hooks/usePageLocale';
import { useRenderCopy } from '../../hooks/useRenderCopy';
import styles from "./page.module.css";
import { t } from "../../lib/i18n";
import LastUpdated from "../../components/LastUpdated";
import JumpTo from '../../components/JumpTo';
import SeeAlso from '../../components/SeeAlso';
import sources from './sources.json';
import copy from './copy.json';
import SourcesList from '../../components/SourcesList';

export default function NbBirthPage() {

  const pageLocale = usePageLocale();

  useEffect(() => {
    document.title = `${t("Pages.nbBirthCertificates", "New Brunswick birth certificates", pageLocale)} | ${t("Site.name", "I.D. Guide", pageLocale)}`;
  }, [pageLocale]);

  return (
    <div className="page">
      <main className={styles.birth}>
        <h2 className="page-title">{t("Pages.nbBirthCertificates", "New Brunswick birth certificates", pageLocale)}<Image src="/icon/birth-certificate.svg" alt={t("Pages.birthCertificates", "Birth certificates", pageLocale)} width={30} height={30} /></h2>
        <div className="stacks flipped"></div>
        <div className={`main ${styles.main}`}>
          <JumpTo pageLocale={pageLocale} sections={[
            "process",
            "requirements",
            "submitting",
            "sources"
          ]} />

          <h3 id='process'>{t("Subheadings.process", "Process", pageLocale)}</h3>
          {useRenderCopy()(copy["process"])}

          <h3 id="requirements">{t("Subheadings.requirements", "Requirements", pageLocale)}</h3>
          {useRenderCopy()(copy["requirements"])}

          <h3 id="submitting">{t("Subheadings.submittingYourApplication", "Submitting your application", pageLocale)}</h3>

          <h4>{t("Subheadings.fees", "Fees", pageLocale)}</h4>
          {useRenderCopy()(copy["fees"])}

          <h4>{t("Subheadings.byMail", "By mail", pageLocale)}</h4>
          {useRenderCopy()(copy["byMail-1"])}
          <textarea readOnly name="address" id="address" value={
            `Vital Statistics, Confidential Services, P.O. Box 1998, Fredericton, NB, E3B 5G4`}
          />

          <hr />
          <SourcesList sources={sources} />
          <SeeAlso pages={["start", "on/resources", "on/name", "on/health", "on/id"]} pageLocale={pageLocale} />
        </div>
        <div className="stacks"></div>
        <LastUpdated page="nb/birth" pageLocale={pageLocale} />
      </main>
    </div>
  );
}
