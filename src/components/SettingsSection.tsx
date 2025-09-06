import { useState } from 'react';
import { ChevronRight, Download, Trash2, Info, ArrowLeft } from 'lucide-react';
import { Card } from './ui/card';
import { Switch } from './ui/switch';
import { Button } from './ui/button';
import { Separator } from './ui/separator';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { useApp } from '../App';

export default function SettingsSection() {
  const [timeFormat, setTimeFormat] = useState('standard');
  const { theme, setTheme, language, setLanguage, setShowSettings } = useApp();

  const settingsItems = [
    {
      category: 'Display Preferences',
      items: [
        {
          id: 'theme',
          label: 'Theme',
          description: 'Light or dark theme',
          type: 'toggle',
          value: theme === 'dark',
          onChange: (checked: boolean) => setTheme(checked ? 'dark' : 'light'),
          toggleLabels: { on: 'Dark', off: 'Light' }
        },
        {
          id: 'language',
          label: 'Language',
          description: 'App language',
          type: 'select',
          value: language,
          onChange: setLanguage,
          options: [
            { value: 'en', label: 'English' },
            { value: 'zh', label: '简体中文' }
          ]
        },
        {
          id: 'timeFormat',
          label: 'Time Format',
          description: 'How race times are displayed',
          type: 'toggle',
          value: timeFormat === 'standard',
          onChange: (checked: boolean) => setTimeFormat(checked ? 'standard' : 'decimal'),
          toggleLabels: { on: 'HH:MM:SS', off: 'Decimal' }
        }
      ]
    },
    {
      category: 'Data Management',
      items: [
        {
          id: 'export',
          label: 'Export Data',
          description: 'Download your saved race data',
          type: 'button',
          icon: Download,
          action: () => console.log('Export data')
        },
        {
          id: 'clear',
          label: 'Clear Saved Races',
          description: 'Remove all saved race results',
          type: 'button',
          icon: Trash2,
          action: () => console.log('Clear races'),
          dangerous: true
        }
      ]
    },
    {
      category: 'About',
      items: [
        {
          id: 'version',
          label: 'App Version',
          description: '1.0.0 (Build 2024.03)',
          type: 'info'
        },
        {
          id: 'terms',
          label: 'Terms of Use',
          description: 'View terms and conditions',
          type: 'button',
          icon: ChevronRight,
          action: () => console.log('View terms')
        },
        {
          id: 'privacy',
          label: 'Privacy Policy',
          description: 'How we handle your data',
          type: 'button',
          icon: ChevronRight,
          action: () => console.log('View privacy')
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Top App Bar */}
      <div className={`sticky top-0 border-b z-10 ${
        theme === 'dark' ? 'bg-hyrox-primary border-white/10' : 'bg-background border-border'
      }`}>
        <div className="flex items-center space-x-3 p-4">
          <Button 
            onClick={() => setShowSettings(false)} 
            variant="ghost" 
            size="icon"
            className={theme === 'dark' ? 'text-white hover:bg-white/10' : 'text-foreground hover:bg-accent'}
          >
            <ArrowLeft size={20} />
          </Button>
          <h1 className="text-xl font-medium">Settings</h1>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-6">
        {settingsItems.map((section, sectionIndex) => (
          <div key={section.category} className="space-y-3">
            <h2 className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-foreground'}`}>{section.category}</h2>
            
            <Card className={`${
              theme === 'dark' 
                ? 'bg-card border-white/10' 
                : 'bg-card border-border'
            }`}>
              {section.items.map((item, itemIndex) => (
                <div key={item.id} className={`px-4 py-3 ${itemIndex > 0 ? (theme === 'dark' ? 'border-t border-white/10' : 'border-t border-border') : ''}`}>
                    <div className="flex items-center justify-between min-h-[3rem]">
                      <div className="flex-1 pr-4 flex flex-col justify-center">
                        <h3 className={`${theme === 'dark' ? 'text-white' : 'text-foreground'}`}>{item.label}</h3>
                        <p className={`text-sm ${theme === 'dark' ? 'text-muted-foreground' : 'text-muted-foreground'} mt-0.5`}>{item.description}</p>
                      </div>

                      <div className="ml-4 flex items-center justify-center">
                        {item.type === 'toggle' && (
                          <div className="flex items-center space-x-3">
                            <span className={`text-sm ${theme === 'dark' ? 'text-hyrox-secondary' : 'text-muted-foreground'}`}>
                              {item.value ? item.toggleLabels?.on : item.toggleLabels?.off}
                            </span>
                            <Switch
                              checked={item.value}
                              onCheckedChange={item.onChange}
                            />
                          </div>
                        )}

                        {item.type === 'select' && (
                          <Select value={item.value} onValueChange={item.onChange}>
                            <SelectTrigger className={`w-32 ${
                              theme === 'dark' ? 'bg-hyrox-primary border-white/20' : 'bg-background border-border'
                            }`}>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {item.options?.map(option => (
                                <SelectItem key={option.value} value={option.value}>
                                  {option.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        )}

                        {item.type === 'button' && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={item.action}
                            className={`${
                              item.dangerous 
                                ? 'text-hyrox-error hover:text-hyrox-error hover:bg-hyrox-error/10' 
                                : theme === 'dark'
                                  ? 'text-hyrox-secondary hover:text-white'
                                  : 'text-muted-foreground hover:text-foreground'
                            }`}
                          >
                            {item.icon && <item.icon size={16} />}
                          </Button>
                        )}

                        {item.type === 'info' && (
                          <Info size={16} className={theme === 'dark' ? 'text-hyrox-secondary' : 'text-muted-foreground'} />
                        )}
                      </div>
                    </div>
                  </div>
              ))}
            </Card>
          </div>
        ))}

        {/* App Info Footer */}
        <div className="pt-8 pb-20">
          <Separator className={`mb-6 ${theme === 'dark' ? 'bg-white/10' : 'bg-border'}`} />
          <div className="text-center space-y-2">
            <div className="w-16 h-16 bg-hyrox-yellow rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="font-bold text-black text-xl">H</span>
            </div>
            <h3 className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-foreground'}`}>Hyrox Data</h3>
            <p className={`text-sm ${theme === 'dark' ? 'text-hyrox-secondary' : 'text-muted-foreground'}`}>
              Unofficial Hyrox race data and analytics
            </p>
            <p className={`text-xs ${theme === 'dark' ? 'text-hyrox-secondary' : 'text-muted-foreground'}`}>
              Not affiliated with Hyrox GmbH
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}