"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { usePageLocale } from '../../hooks/usePageLocale';
import styles from "./page.module.css";
import { t } from "../../lib/i18n";
import resources from "../../resources.json";
import ResourceList, { collectResourceTags, ResourceTagFilters } from "../../components/ResourceList";
import LastUpdated from "../../components/LastUpdated";
import JumpTo from "../../components/JumpTo";
import SeeAlso from "../../components/SeeAlso";

export default function NbResources() {

  const pageLocale = usePageLocale();
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const provinceWideResources = useMemo(
    () => resources.nbResources.filter(r => typeof r.name === 'string'),
    []
  );

  // const provinceWideResources = useMemo(
  //   () => resources.nbResources.filter(r => typeof r.name === 'string' && !r.region),
  //   []
  // );
  // const regionalResources = useMemo(
  //   () => resources.nsResources.filter(r => typeof r.region === 'string').map(region => ({
  //     region: region.region || "",
  //     id: region.id || '',
  //     resources: region.resources || []
  //   })),
  //   []
  // );
  // const availableTags = useMemo(
  //   () => collectResourceTags(provinceWideResources, regionalResources),
  //   [provinceWideResources, regionalResources]
  // );
  const availableTags = useMemo(
    () => collectResourceTags(provinceWideResources),
    [provinceWideResources]
  );

  useEffect(() => {
    document.title = `${t("Pages.newBrunswickResources", "New Brunswick resources", pageLocale)} | ${t("Site.name", "I.D. Guide", pageLocale)}`;
  }, [pageLocale]);

  return (
    <div className="page">
      <main className={styles.resources}>
        <h2 className="page-title">{t("Pages.newBrunswickResources", "New Brunswick resources", pageLocale)}<Image src="/icon/resources.svg" alt={t("Pages.downloads", "Downloads", pageLocale)} width={30} height={30} /></h2>
        <div className="stacks flipped"></div>
        <div className={`main ${styles.main}`}>
          <p className={styles.intro}>
            {t("ResourcesPage.newBrunswickIntro", "This table lists organizations offering trans I.D. clinics, legal support, healthcare, peer groups, and other resources for 2SLGBTQ+ people in New Brunswick.", pageLocale)}
          </p>
          <JumpTo pageLocale={pageLocale} sections={["Province-wide"]} />
          <ResourceTagFilters tags={availableTags} pageLocale={pageLocale} activeTag={activeTag} onTagChange={setActiveTag} />
          <h3 id="province-wide">{t("Subheadings.provinceWide", "Province-wide", pageLocale)}</h3>
          <ResourceList
            resources={provinceWideResources}
            pageLocale={pageLocale}
            activeTag={activeTag}
            onTagChange={setActiveTag}
          />
          <p>{t("ResourcesPage.suggestion", "If you have a suggestion for a resource to add, or you spot an error, please", pageLocale)} <Link href="mailto:contact@idguide.ca">{t("ResourcesPage.contactUs", "contact us", pageLocale)}</Link>. {t("Disclaimers.disclaimer-4", "Your feedback helps keep this resource accurate and useful for everyone.", pageLocale)}</p>
          <SeeAlso pages={["start", "ns/resources", "pei/resources", "resources"]} pageLocale={pageLocale} />
        </div>
        <div className="stacks"></div>
        <LastUpdated page="nb/resources" pageLocale={pageLocale} />
      </main>
    </div>
  );
}
