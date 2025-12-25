import React from 'react';
import clsx from 'clsx';
import {useDoc} from '@docusaurus/theme-common/internal';
import DocItemPaginator from '@theme/DocItem/Paginator';
import DocVersionBanner from '@theme/DocVersionBanner';
import DocVersionBadge from '@theme/DocVersionBadge';
import DocItemFooter from '@theme/DocItem/Footer';
import DocItemContent from '@theme/DocItem/Content';
import DocBreadcrumbs from '@theme/DocBreadcrumbs';
import ChapterActions from '@site/src/components/ChapterActions/ChapterActions';

import styles from './styles.module.css';

export default function DocItemLayout({children}) {
  const {metadata} = useDoc();
  const {sidebarName, frontMatter} = metadata;
  const {wrapperClassName} = frontMatter;

  return (
    <div className={clsx('row', wrapperClassName)}>
      <div className="col">
        <div className={styles.docItemContainer}>
          <article>
            <DocVersionBanner />
            <DocBreadcrumbs />
            <DocVersionBadge />
            {sidebarName && <DocItemPaginator />}
            <div className={styles.docItemContainer}>
              <DocItemContent>
                {children}
              </DocItemContent>
              <div className={styles.chapterActionsSection}>
                <ChapterActions />
              </div>
              <DocItemFooter />
            </div>
            {sidebarName && <DocItemPaginator />}
          </article>
        </div>
      </div>
    </div>
  );
}