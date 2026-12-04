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

export default function NsName() {

  const pageLocale = usePageLocale();

  useEffect(() => {
    document.title = `${t("Pages.novaScotiaNameChanges", "Nova Scotia name changes", pageLocale)} | ${t("Site.name", "I.D. Guide", pageLocale)}`;
  }, [pageLocale]);

  return (
    <div className="page">
      <main className={styles.name}>
        <h2 className="page-title">{t("Pages.novaScotiaNameChanges", "Nova Scotia name changes", pageLocale)}<Image src="/icon/draft.svg" alt={t("Pages.nameChanges", "Name changes", pageLocale)} width={30} height={30} /></h2>
        <div className="stacks flipped"></div>
        <div className={`main ${styles.main}`}>
          <JumpTo sections={["process", "requirements", "adultSteps", "youthSteps", "importantConsiderations"]} pageLocale={pageLocale} />
          <h3 id='process'>{t("Subheadings.process", "Process", pageLocale)}</h3>
          {useRenderCopy()(copy["process"])}

          <h3 id='requirements'>{t("Subheadings.requirements", "Requirements", pageLocale)}</h3>
          {useRenderCopy()(copy["requirements"])}

          <h4 id='informationYoullNeedToProvide'>{t("Subheadings.informationYoullNeedToProvide", "Information You'll Need to Provide", pageLocale)}</h4>
          {useRenderCopy()(copy["informationYoullNeedToProvide"])}

          <h3 id='adultSteps'>{t("Subheadings.adultSteps16", "For adults (age 16 or older)", pageLocale)}</h3>
          {useRenderCopy()(copy["adultSteps"])}

          <h3 id='youthSteps'>{t("Subheadings.youthSteps15", "For youth (age 15 or under)", pageLocale)}</h3>
          {useRenderCopy()(copy["youthSteps"])}

          <h3 id='importantConsiderations'>{t("Subheadings.importantConsiderations", "Important considerations", pageLocale)}</h3>
          <h4 id='indigenousApplicantsAndSingleNameChanges'>{t("Subheadings.indigenousApplicantsAndSingleNameChanges", "Indigenous applicants and single name changes", pageLocale)}</h4>
          {useRenderCopy()(copy["indigenousApplicantsAndSingleNameChanges"])}

          <hr />
          <SourcesList sources={sources} />
          <SeeAlso pages={["start", "ns/resources"]} pageLocale={pageLocale} />
        </div>
        <div className="stacks"></div>
        <LastUpdated page="ns/name" pageLocale={pageLocale} />
      </main >
    </div >
  );
}
