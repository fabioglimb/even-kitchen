import type { GlassScreen } from 'even-toolkit/glass-screen-router';
import { line } from 'even-toolkit/types';
import { truncate } from 'even-toolkit/text-utils';
import type { KitchenSnapshot, KitchenActions } from '../shared';
import { t } from '../../utils/i18n';
import { APP_LANGUAGES } from '../../types/recipe';

export const settingsScreen: GlassScreen<KitchenSnapshot, KitchenActions> = {
  display(snapshot) {
    const lang = snapshot.language;
    const rows: [string, string][] = [
      [t('settings.language', lang), APP_LANGUAGES.find((l) => l.id === lang)?.name ?? lang],
      [t('glass.aiModel', lang), snapshot.aiModel || '-'],
      [t('glass.smartView', lang), t(snapshot.smartView.enabled ? 'glass.on' : 'glass.off', lang)],
    ];
    return {
      lines: [
        line(t('settings.title', lang).toUpperCase(), 'normal'),
        line('', 'separator'),
        ...rows.map(([k, v]) => line(truncate(`  ${k}: ${v}`, 54), 'normal')),
        line(''),
        line(`  ${t('glass.changeOnPhone', lang)}`, 'meta'),
      ],
    };
  },

  action(action, nav, _snapshot, ctx) {
    if (action.type === 'GO_BACK') ctx.navigate('/');
    return nav;
  },
};
