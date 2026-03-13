import React, { useCallback } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { AppColors } from '@/constants/theme';

export type SectionTab = 'ozet' | 'yatirimlarim' | 'borclar' | 'piyasalar';

const TABS: { id: SectionTab; label: string }[] = [
  { id: 'ozet', label: 'Özet' },
  { id: 'yatirimlarim', label: 'Yatırımlarım' },
  { id: 'borclar', label: 'Borçlar' },
  { id: 'piyasalar', label: 'Piyasalar' },
];

interface SectionTabsProps {
  active: SectionTab;
  onChange: (tab: SectionTab) => void;
}

export function SectionTabs({ active, onChange }: SectionTabsProps) {
  const handlePress = useCallback(
    (tab: SectionTab) => () => onChange(tab),
    [onChange]
  );

  return (
    <View style={styles.container}>
      <View style={styles.pill}>
        {TABS.map((tab) => {
          const isActive = active === tab.id;
          return (
            <Pressable
              key={tab.id}
              onPress={handlePress(tab.id)}
              style={[styles.tab, isActive && styles.tabActive]}
              accessibilityRole="tab"
            >
              <Text
                style={[
                  styles.tabLabel,
                  isActive && styles.tabLabelActive,
                ]}
              >
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  pill: {
    flexDirection: 'row',
    backgroundColor: 'rgba(26,26,26,0.06)',
    borderRadius: 9999,
    padding: 6,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 9999,
  },
  tabActive: {
    backgroundColor: AppColors.white,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  tabLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: 'rgba(26,26,26,0.4)',
    letterSpacing: 0.5,
  },
  tabLabelActive: {
    color: AppColors.primary,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
});
