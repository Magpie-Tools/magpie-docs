import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import ThemedImage from '@theme/ThemedImage';
import {useThemeConfig} from '@docusaurus/theme-common';
import CollapseButton from '@theme/DocSidebar/Desktop/CollapseButton';
import Content from '@theme/DocSidebar/Desktop/Content';
import NavbarColorModeToggle from '@theme/Navbar/ColorModeToggle';
import type {Props} from '@theme/DocSidebar/Desktop';

import styles from './styles.module.css';

/*
 * The desktop docs sidebar laid out like the Maglane dashboard's: the logo at
 * the top, the page tree in the middle, and the GitHub link and theme toggle
 * at the bottom where the dashboard keeps the account menu. Desktop docs pages
 * hide the top bar (see custom.css), so these replace its contents there.
 */
function DocSidebarDesktop({path, sidebar, onCollapse, isHidden}: Props) {
  const {
    navbar: {title, logo, items},
    docs: {
      sidebar: {hideable},
    },
  } = useThemeConfig();
  const logoLight = useBaseUrl(logo?.src ?? '');
  const logoDark = useBaseUrl(logo?.srcDark ?? logo?.src ?? '');
  const github = items.find(
    (item): item is typeof item & {href: string} =>
      typeof item.href === 'string' && item.href.includes('github.com'),
  );

  return (
    <div className={clsx(styles.sidebar, isHidden && styles.sidebarHidden)}>
      <Link to="/" className={styles.brand}>
        {logo && (
          <ThemedImage
            className={styles.brandMark}
            alt=""
            sources={{light: logoLight, dark: logoDark}}
          />
        )}
        <span className={styles.brandTitle}>{title}</span>
        <span className={styles.brandSuffix}>Docs</span>
      </Link>
      <Content path={path} sidebar={sidebar} />
      <div className={styles.foot}>
        {github && (
          <Link className={styles.footLink} href={github.href}>
            {github.label ?? 'GitHub'}
          </Link>
        )}
        <NavbarColorModeToggle className={styles.footToggle} />
      </div>
      {hideable && <CollapseButton onClick={onCollapse} />}
    </div>
  );
}

export default React.memo(DocSidebarDesktop);
