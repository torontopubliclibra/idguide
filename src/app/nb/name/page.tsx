"use client";

import Image from 'next/image';
import { useEffect } from "react";
import { usePageLocale } from '../../hooks/usePageLocale';
import { useRenderCopy } from "../../hooks/useRenderCopy";
import styles from "./page.module.css";
import { t } from "../../lib/i18n";
import sources from './sources.json';
import copy from './copy.json';
import LastUpdated from "../../components/LastUpdated";
import JumpTo from '../../components/JumpTo';
import SeeAlso from "../../components/SeeAlso";
import SourcesList from '../../components/SourcesList';

export default function NbName() {

  const pageLocale = usePageLocale();

  useEffect(() => {
    document.title = `${t("Pages.newBrunswickNameChanges", "New Brunswick name changes", pageLocale)} | ${t("Site.name", "I.D. Guide", pageLocale)}`;
  }, [pageLocale]);

  return (
    <div className="page">
      <main className={styles.name}>
        <h2 className="page-title">{t("Pages.newBrunswickNameChanges", "New Brunswick name changes", pageLocale)}<Image src="/icon/draft.svg" alt={t("Pages.nameChanges", "Name changes", pageLocale)} width={30} height={30} /></h2>
        <div className="stacks flipped"></div>
        <div className={`main ${styles.main}`}>
          <JumpTo sections={["process", "requirements", "youthSteps", "importantConsiderations"]} pageLocale={pageLocale} />
          <h3 id='process'>{t("Subheadings.process", "Process", pageLocale)}</h3>
          {useRenderCopy()(copy["process"])}

          <h3 id='requirements'>{t("Subheadings.requirements", "Requirements", pageLocale)}</h3>
          {useRenderCopy()(copy["requirements"])}

          <hr />
          <SourcesList sources={sources} />
          <SeeAlso pages={["start", "nb/resources"]} pageLocale={pageLocale} />
        </div>
        <div className="stacks"></div>
        <LastUpdated page="nb/name" pageLocale={pageLocale} />
      </main>
    </div>
  );
}
