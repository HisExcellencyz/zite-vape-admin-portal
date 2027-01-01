/** G-Shock Vapes artwork: the Hero logo for the open side panel and the phone's top bar, the square one for the collapsed panel,
 * the browser tab's icon and the landing picture. The files are in the "brand" folder of the GitHub code repository. */
const FILES = 'https://cdn.jsdelivr.net/gh/HisExcellencyz/zite-vape-admin-portal@0853b0745db679e01064c4355e8803b2631f6b6e/brand/';
export const LOGO_WIDE = FILES + 'g-shock-wide.webp';
export const LOGO_BADGE = FILES + 'g-shock-badge.webp';
export const LANDING_BG = FILES + 'g-shock-cover.webp';

if (typeof document !== 'undefined') {
  const icon = document.querySelector<HTMLLinkElement>('link[rel~="icon"]') ?? document.head.appendChild(document.createElement('link'));
  icon.rel = 'icon'; icon.type = 'image/png'; icon.href = FILES + 'g-shock-icon.png';
}
