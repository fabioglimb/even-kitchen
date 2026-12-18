import { useEffect, useState } from "react"
import { useNavigate } from "react-router"
import { useRecipeContext } from "../contexts/RecipeContext"
import { Button, Input, Select, SegmentedControl, Card, Toast, Toggle, Checkbox, useDrawerHeader } from "even-toolkit/web"
import { AI_PROVIDERS, APP_LANGUAGES, ALL_SMART_VIEW_FIELDS, type AIProvider, type AppLanguage, type SmartViewField } from "../types/recipe"
import { useTranslation } from "../hooks/useTranslation"
import { useRecipeIO } from "../hooks/useRecipeIO"

function SettingRow({ label, description, children }: { label: string; description?: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3 py-3 border-b border-border last:border-b-0">
      <div className="flex-1 min-w-0">
        <span className="text-[15px] tracking-[-0.15px] text-text font-normal">{label}</span>
        {description && <p className="text-[11px] tracking-[-0.11px] text-text-dim mt-0.5">{description}</p>}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 mb-1.5 mt-2">
      <span className="text-[11px] tracking-[-0.11px] text-text-dim font-normal uppercase">{children}</span>
      <div className="flex-1 h-[1px] bg-border" />
    </div>
  );
}

const FIELD_LABEL_KEYS: Record<SmartViewField, string> = {
  instructions: 'settings.field.instructions',
  timer: 'settings.field.timer',
  nextStep: 'settings.field.nextStep',
  ingredients: 'settings.field.ingredients',
  servings: 'settings.field.servings',
}

export function Settings() {
  const { settings, setSettings, resetToDefaults, smartViewConfig, setSmartViewConfig } = useRecipeContext()

  const { t } = useTranslation()
  const navigate = useNavigate()
  const {
    fileInputRef,
    statusMessage: importStatus,
    exportRecipes: handleExport,
    triggerImport,
    handleImportFile,
    recipeCount,
  } = useRecipeIO()
  const [provider, setProvider] = useState<AIProvider>(settings.aiProvider)
  const [model, setModel] = useState(settings.aiModel)
  const [showKey, setShowKey] = useState(false)
  const [confirmReset, setConfirmReset] = useState(false)
  const [keyError, setKeyError] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  useEffect(() => {
    if (!toast) return
    const id = setTimeout(() => setToast(null), 3000)
    return () => clearTimeout(id)
  }, [toast])

  const providerConfig = AI_PROVIDERS.find((p) => p.id === provider)!

  const currentKey = provider === 'openai' ? settings.openaiApiKey : provider === 'anthropic' ? settings.anthropicApiKey : settings.deepseekApiKey

  const handleProviderChange = (newProvider: AIProvider) => {
    setProvider(newProvider)
    const config = AI_PROVIDERS.find((p) => p.id === newProvider)!
    const newModel = config.models[0].id
    setModel(newModel)
    setKeyError(false)
    setSettings({ ...settings, aiProvider: newProvider, aiModel: newModel })
  }

  const handleKeyChange = (value: string) => {
    if (keyError && value.trim()) setKeyError(false)
    if (provider === 'openai') setSettings({ ...settings, openaiApiKey: value })
    else if (provider === 'anthropic') setSettings({ ...settings, anthropicApiKey: value })
    else setSettings({ ...settings, deepseekApiKey: value })
  }

  const handleKeyBlur = () => {
    if (!currentKey.trim()) {
      setKeyError(true)
      setToast(t('settings.errKeyRequired'))
    }
  }

  const toggleField = (field: SmartViewField) => {
    const fields = smartViewConfig.fields.includes(field)
      ? smartViewConfig.fields.filter((f) => f !== field)
      : [...smartViewConfig.fields, field]
    setSmartViewConfig({ ...smartViewConfig, fields })
  }

  const handleReset = () => {
    if (!confirmReset) {
      setConfirmReset(true)
      return
    }
    resetToDefaults()
    setConfirmReset(false)
  }

  useDrawerHeader({
    title: t('settings.title'),
    backTo: '/',
    right: <span className="text-[11px] tracking-[-0.11px] text-text-dim">v1.1.1</span>,
  })

  return (
    <div className="px-3 pt-4 pb-8">
      {/* AI Provider */}
      <SectionLabel>{t('settings.aiProvider')}</SectionLabel>
      <Card className="mb-4">
        <SettingRow label={t('settings.provider')}>
          <SegmentedControl
            size="small"
            options={AI_PROVIDERS.map((p) => ({ value: p.id, label: p.name }))}
            value={provider}
            onValueChange={(val) => handleProviderChange(val as AIProvider)}
          />
        </SettingRow>
        <SettingRow label={t('settings.model')}>
          <Select
            options={providerConfig.models.map((m) => ({ value: m.id, label: m.name }))}
            value={model}
            onValueChange={(val) => {
              setModel(val)
              setSettings({ ...settings, aiModel: val })
            }}
            className="w-[130px]"
          />
        </SettingRow>
        <div className="py-3 border-b border-border last:border-b-0">
          <div className="flex items-center justify-between gap-3">
            <div className="flex-1 min-w-0">
              <span className="text-[15px] tracking-[-0.15px] text-text font-normal">{providerConfig.name} {t('settings.apiKey')}</span>
              <p className="text-[11px] tracking-[-0.11px] text-text-dim mt-0.5">
                {t('settings.storedLocally')} {providerConfig.name}
              </p>
            </div>
            <Button size="sm" variant="ghost" onClick={() => setShowKey(!showKey)}>
              {showKey ? t('settings.hide') : t('settings.show')}
            </Button>
          </div>
          <Input
            type={showKey ? "text" : "password"}
            placeholder={provider === 'openai' ? 'sk-...' : provider === 'anthropic' ? 'sk-ant-...' : 'sk-...'}
            value={currentKey}
            error={keyError}
            onChange={(e) => handleKeyChange(e.target.value)}
            onBlur={handleKeyBlur}
            className="mt-2"
          />
        </div>
      </Card>

      {/* Language */}
      <SectionLabel>{t('settings.language')}</SectionLabel>
      <Card className="mb-4">
        <SettingRow label={t('settings.language')} description={t('settings.langDesc')}>
          <Select
            options={APP_LANGUAGES.map((l) => ({ value: l.id, label: l.name }))}
            value={settings.language}
            onValueChange={(val) => setSettings({ ...settings, language: val as AppLanguage })}
            className="w-[130px]"
          />
        </SettingRow>
      </Card>

      {/* Smart View */}
      <SectionLabel>{t('settings.smartView')}</SectionLabel>
      <Card className="mb-4">
        <SettingRow label={t('settings.smartViewEnabled')} description={t('settings.smartViewDesc')}>
          <Toggle
            checked={smartViewConfig.enabled}
            onChange={(checked) => setSmartViewConfig({ ...smartViewConfig, enabled: checked })}
          />
        </SettingRow>
        {smartViewConfig.enabled && (
          <>
            <SettingRow label={t('settings.defaultView')} description={t('settings.defaultViewDesc')}>
              <Select
                options={[
                  { value: 'full', label: t('settings.viewFull') },
                  { value: 'smart', label: t('settings.viewSmart') },
                ]}
                value={smartViewConfig.defaultMode}
                onValueChange={(v) => setSmartViewConfig({ ...smartViewConfig, defaultMode: v as 'full' | 'smart' })}
                className="w-[110px]"
              />
            </SettingRow>
            <div className="py-3 border-b border-border last:border-b-0">
              <span className="text-[11px] tracking-[-0.11px] text-text-dim font-normal uppercase">{t('settings.smartViewFields')}</span>
              <div className="mt-2 space-y-2">
                {ALL_SMART_VIEW_FIELDS.map((field) => (
                  <Checkbox
                    key={field}
                    checked={smartViewConfig.fields.includes(field)}
                    onChange={() => toggleField(field)}
                    label={t(FIELD_LABEL_KEYS[field])}
                  />
                ))}
              </div>
            </div>
          </>
        )}
      </Card>

      {/* Data */}
      <SectionLabel>{t('settings.data')}</SectionLabel>
      <Card className="mb-4">
        <SettingRow label={t('settings.exportRecipes')} description={`${recipeCount} ${t('settings.recipesInCollection')}`}>
          <Button size="sm" variant="secondary" onClick={handleExport}>
            {t('settings.exportBtn')}
          </Button>
        </SettingRow>
        <SettingRow label={t('settings.importRecipes')} description={importStatus ?? t('settings.importDesc')}>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            onChange={handleImportFile}
            className="hidden"
          />
          <Button size="sm" variant="secondary" onClick={triggerImport}>
            {t('settings.importBtn')}
          </Button>
        </SettingRow>
        <SettingRow label={t('settings.resetDefaults')} description={t('settings.resetDesc')}>
          {confirmReset ? (
            <div className="flex items-center gap-2">
              <Button size="sm" variant="ghost" onClick={() => setConfirmReset(false)}>
                {t('settings.cancel')}
              </Button>
              <Button size="sm" variant="danger" onClick={handleReset}>
                {t('settings.confirm')}
              </Button>
            </div>
          ) : (
            <Button size="sm" variant="danger" onClick={handleReset}>
              {t('settings.resetBtn')}
            </Button>
          )}
        </SettingRow>
      </Card>

      {/* About */}
      <SectionLabel>{t('settings.about')}</SectionLabel>
      <Card>
        <SettingRow label={t('settings.aboutName')} description={t('settings.aboutDesc')}>
          <span className="text-[11px] tracking-[-0.11px] text-text-dim">v1.1.1</span>
        </SettingRow>
        <SettingRow label="Privacy" description="How ER Kitchen handles your data">
          <Button size="sm" variant="secondary" onClick={() => navigate("/privacy")}>
            Open
          </Button>
        </SettingRow>
      </Card>

      {toast && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-full max-w-[420px] px-3">
          <Toast message={toast} variant="error" />
        </div>
      )}
    </div>
  )
}
