import { DrawerShell } from 'even-toolkit/web';
import type { SideDrawerItem } from 'even-toolkit/web';
import { IcMenuHome, IcEditSettings, IcNavShopping, IcEditDotLists, IcFeatCalendar } from 'even-toolkit/web/icons/svg-icons';

const iconProps = { width: 18, height: 18, className: 'text-current' };

const MENU_ITEMS: SideDrawerItem[] = [
  { id: '/', label: 'Recipes', section: 'Kitchen', icon: <IcMenuHome {...iconProps} /> },
  { id: '/plan', label: 'Week Plan', section: 'Kitchen', icon: <IcFeatCalendar {...iconProps} /> },
  { id: '/cookbooks', label: 'Cookbooks', section: 'Kitchen', icon: <IcEditDotLists {...iconProps} /> },
  { id: '/shopping', label: 'Shopping List', section: 'Kitchen', icon: <IcNavShopping {...iconProps} /> },
];

const BOTTOM_ITEMS: SideDrawerItem[] = [
  { id: '/settings', label: 'Settings', icon: <IcEditSettings {...iconProps} /> },
];

function getPageTitle(pathname: string): string {
  if (pathname === '/') return 'ER Kitchen';
  if (pathname === '/shopping') return 'Shopping List';
  if (pathname === '/plan') return 'Week Plan';
  if (pathname === '/cookbooks') return 'Cookbooks';
  if (pathname === '/recipe/new') return 'New Recipe';
  if (pathname.includes('/edit')) return 'Edit Recipe';
  if (pathname.includes('/cook')) return 'Cooking';
  if (pathname.includes('/complete')) return 'Complete';
  if (pathname.startsWith('/recipe/')) return 'Recipe';
  if (pathname === '/settings') return 'Settings';
  return 'Kitchen';
}

function deriveActiveId(pathname: string): string {
  if (pathname === '/') return '/';
  if (pathname === '/shopping') return '/shopping';
  if (pathname === '/plan') return '/plan';
  if (pathname === '/cookbooks') return '/cookbooks';
  if (pathname === '/recipe/new') return '/recipe/new';
  if (pathname === '/settings') return '/settings';
  return '/';
}

function getBackPath(pathname: string): string {
  if (pathname.includes('/complete')) {
    const id = pathname.split('/')[2];
    return `/recipe/${id}`;
  }
  if (pathname.includes('/cook')) {
    const id = pathname.split('/')[2];
    return `/recipe/${id}`;
  }
  return '/';
}

export function Shell() {
  return (
    <DrawerShell
      items={MENU_ITEMS}
      bottomItems={BOTTOM_ITEMS}
      title="ER Kitchen"
      getPageTitle={getPageTitle}
      deriveActiveId={deriveActiveId}
      getBackPath={getBackPath}
    />
  );
}
