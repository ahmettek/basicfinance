import React, { useState, useCallback, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Dimensions,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { SectionTabs, type SectionTab } from '@/components/section-tabs';
import { AssetCard } from '@/components/asset-card';
import { AddChoiceSheet } from '@/components/add-choice-sheet';
import { AddFormSheet } from '@/components/add-form-sheet';
import { NewsCard } from '@/components/news-card';
import { AppColors } from '@/constants/theme';
import {
  ASSETS,
  PORTFOLIO_TOTAL,
  PORTFOLIO_MONTHLY_CHANGE,
  NEWS_ITEMS,
  PORTFOLIO_SEGMENTS,
} from '@/constants/mock-data';
import type { Debt, Investment } from '@/types';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const TABS: SectionTab[] = ['ozet', 'yatirimlarim', 'borclar', 'piyasalar'];

function formatTotal(value: number): string {
  return value.toLocaleString('tr-TR', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
}

export default function PanelScreen() {
  const [activeTab, setActiveTab] = useState<SectionTab>('ozet');
  const pagerRef = useRef<ScrollView>(null);
  const isScrollingRef = useRef(false);
  const [choiceSheetVisible, setChoiceSheetVisible] = useState(false);
  const [formSheetVisible, setFormSheetVisible] = useState(false);
  const [addType, setAddType] = useState<'borc' | 'yatirim' | null>(null);
  const [debts, setDebts] = useState<Debt[]>([]);
  const [investments, setInvestments] = useState<Investment[]>([]);

  const handleTabChange = useCallback((tab: SectionTab) => {
    const index = TABS.indexOf(tab);
    if (index >= 0 && pagerRef.current) {
      pagerRef.current.scrollTo({ x: index * SCREEN_WIDTH, animated: true });
      setActiveTab(tab);
    }
  }, []);

  const handleMomentumScrollEnd = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      isScrollingRef.current = false;
      const index = Math.round(e.nativeEvent.contentOffset.x / SCREEN_WIDTH);
      if (index >= 0 && index < TABS.length) setActiveTab(TABS[index]);
    },
    []
  );

  const handleFormSubmit = useCallback(
    (data: { name: string; amount: string }) => {
      if (addType === 'borc') {
        setDebts((prev) => [
          ...prev,
          {
            id: `d-${Date.now()}`,
            name: data.name,
            amount: parseFloat(data.amount) || 0,
            createdAt: new Date().toISOString(),
          },
        ]);
      } else if (addType === 'yatirim') {
        setInvestments((prev) => [
          ...prev,
          {
            id: `i-${Date.now()}`,
            name: data.name,
            amount: parseFloat(data.amount) || 0,
            type: 'Yatırım',
            createdAt: new Date().toISOString(),
          },
        ]);
      }
      setFormSheetVisible(false);
      setAddType(null);
    },
    [addType]
  );

  const renderOzetPage = () => (
    <ScrollView
      style={[styles.page, { width: SCREEN_WIDTH }]}
      contentContainerStyle={styles.pageContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.section}>
        <View style={styles.totalSection}>
          <Text style={styles.totalLabel}>TOPLAM VARLIK DEĞERİ</Text>
          <View style={styles.totalValueRow}>
            <Text style={styles.totalValue}>{formatTotal(PORTFOLIO_TOTAL)}</Text>
            <Text style={styles.totalCurrency}> TL</Text>
          </View>
          <View style={styles.changeRow}>
            <MaterialIcons name="trending-up" size={12} color="#22C55E" />
            <Text style={styles.changeText}>%{PORTFOLIO_MONTHLY_CHANGE}</Text>
            <Text style={styles.changeSuffix}> bu ay</Text>
          </View>
        </View>
        <View style={styles.distributionCard}>
          <View style={styles.distributionRow}>
            {PORTFOLIO_SEGMENTS.slice(0, 3).map((seg) => (
              <View key={seg.label} style={styles.distributionItem}>
                <View style={[styles.distributionDot, { backgroundColor: seg.color }]} />
                <Text style={styles.distributionText}>%{seg.share} {seg.label}</Text>
              </View>
            ))}
          </View>
          <View style={styles.distributionRowSecondary}>
            <View style={[styles.distributionDot, { backgroundColor: PORTFOLIO_SEGMENTS[3].color }]} />
            <Text style={styles.distributionText}>%{PORTFOLIO_SEGMENTS[3].share} {PORTFOLIO_SEGMENTS[3].label}</Text>
          </View>
        </View>
        <View style={styles.assetsSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Varlıklarım</Text>
            <Pressable><Text style={styles.seeAllLink}>Tümünü Gör</Text></Pressable>
          </View>
          {ASSETS.map((asset) => (
            <AssetCard key={asset.id} asset={asset} />
          ))}
        </View>
      </View>
      <View style={{ height: 120 }} />
    </ScrollView>
  );

  const renderYatirimlarimPage = () => (
    <ScrollView style={[styles.page, { width: SCREEN_WIDTH }]} contentContainerStyle={styles.pageContent} showsVerticalScrollIndicator={false}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Yatırımlarım</Text>
        {ASSETS.map((asset) => (
          <AssetCard key={asset.id} asset={asset} />
        ))}
        {investments.map((inv) => (
          <View key={inv.id} style={styles.debtCard}>
            <Text style={styles.debtName}>{inv.name}</Text>
            <Text style={styles.debtAmount}>{inv.amount.toLocaleString('tr-TR')} TL</Text>
          </View>
        ))}
      </View>
      <View style={{ height: 120 }} />
    </ScrollView>
  );

  const renderBorclarPage = () => (
    <ScrollView style={[styles.page, { width: SCREEN_WIDTH }]} contentContainerStyle={styles.pageContent} showsVerticalScrollIndicator={false}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Borçlar</Text>
        {debts.length === 0 ? (
          <View style={styles.emptyState}>
            <MaterialIcons name="account-balance" size={48} color={AppColors.textLight} />
            <Text style={styles.emptyText}>Henüz borç eklenmedi. Ekle butonundan borç ekleyebilirsiniz.</Text>
          </View>
        ) : (
          debts.map((debt) => (
            <View key={debt.id} style={styles.debtCard}>
              <Text style={styles.debtName}>{debt.name}</Text>
              <Text style={styles.debtAmount}>{debt.amount.toLocaleString('tr-TR')} TL</Text>
            </View>
          ))
        )}
      </View>
      <View style={{ height: 120 }} />
    </ScrollView>
  );

  const renderPiyasalarPage = () => (
    <ScrollView style={[styles.page, { width: SCREEN_WIDTH }]} contentContainerStyle={styles.pageContent} showsVerticalScrollIndicator={false}>
      <View style={styles.section}>
        <Text style={styles.piyasalarTitle}>Piyasalar</Text>
        {NEWS_ITEMS.map((item) => (
          <NewsCard key={item.id} item={item} />
        ))}
      </View>
      <View style={{ height: 120 }} />
    </ScrollView>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <SectionTabs active={activeTab} onChange={handleTabChange} />
      <ScrollView
        ref={pagerRef}
        style={styles.pager}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScrollBeginDrag={() => { isScrollingRef.current = true; }}
        onScrollEndDrag={() => { isScrollingRef.current = false; }}
        onMomentumScrollEnd={handleMomentumScrollEnd}
        scrollEventThrottle={16}
        decelerationRate="fast"
        bounces={false}
      >
        {renderOzetPage()}
        {renderYatirimlarimPage()}
        {renderBorclarPage()}
        {renderPiyasalarPage()}
      </ScrollView>

      {activeTab !== 'piyasalar' && (
        <View style={styles.bottomActions}>
          <Pressable style={({ pressed }) => [styles.addButton, pressed && styles.addButtonPressed]} onPress={() => setChoiceSheetVisible(true)}>
            <Text style={styles.addButtonText}>Ekle</Text>
          </Pressable>
          <Pressable style={styles.filterButton}>
            <MaterialIcons name="tune" size={22} color={AppColors.textDark} />
          </Pressable>
        </View>
      )}

      <AddChoiceSheet visible={choiceSheetVisible} onClose={() => setChoiceSheetVisible(false)} onSelect={(type) => { setAddType(type); setChoiceSheetVisible(false); setFormSheetVisible(true); }} />
      <AddFormSheet visible={formSheetVisible} type={addType} onClose={() => { setFormSheetVisible(false); setAddType(null); }} onSubmit={handleFormSubmit} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: AppColors.background },
  pager: { flex: 1 },
  page: { flex: 1 },
  pageContent: { paddingBottom: 24 },
  section: { paddingHorizontal: 24 },
  totalSection: { alignSelf: 'stretch', paddingTop: 20, paddingBottom: 16 },
  totalLabel: { fontSize: 12, fontWeight: '500', color: 'rgba(26,26,26,0.4)', letterSpacing: 1.5, textTransform: 'uppercase' },
  totalValueRow: { flexDirection: 'row', alignItems: 'baseline', marginTop: 6 },
  totalValue: { fontSize: 36, fontWeight: '300', color: '#1A1A1A', letterSpacing: -0.5 },
  totalCurrency: { fontSize: 20, fontWeight: '300', color: 'rgba(26,26,26,0.4)', marginLeft: 6 },
  changeRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 10 },
  changeText: { fontSize: 14, fontWeight: '500', color: '#22C55E' },
  changeSuffix: { fontSize: 14, color: '#9CA3AF' },
  distributionCard: {
    backgroundColor: AppColors.white,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(26,26,26,0.05)',
    padding: 24,
    marginTop: 24,
    marginBottom: 4,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.05,
    shadowRadius: 24,
    elevation: 4,
  },
  distributionRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 20, alignItems: 'center', marginBottom: 12 },
  distributionRowSecondary: { flexDirection: 'row', alignItems: 'center' },
  distributionItem: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  distributionDot: { width: 8, height: 8, borderRadius: 4 },
  distributionText: { fontSize: 13, fontWeight: '500', color: '#1A1A1A' },
  assetsSection: { marginTop: 8 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: '#1A1A1A', letterSpacing: 0.45 },
  piyasalarTitle: { fontSize: 28, fontWeight: '700', color: '#1A1A1A', marginBottom: 20, letterSpacing: -0.5 },
  seeAllLink: { fontSize: 14, color: AppColors.primary, fontWeight: '500' },
  emptyState: { alignItems: 'center', padding: 40 },
  emptyText: { fontSize: 14, color: AppColors.textMedium, textAlign: 'center', marginTop: 12 },
  debtCard: {
    backgroundColor: AppColors.white,
    borderRadius: 20,
    padding: 18,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(26,26,26,0.05)',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
  },
  debtName: { fontSize: 16, fontWeight: '600', color: AppColors.textDark },
  debtAmount: { fontSize: 14, color: AppColors.textMedium, marginTop: 4 },
  bottomActions: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    padding: 16,
    paddingBottom: 100,
    gap: 12,
    backgroundColor: AppColors.background,
  },
  addButton: { flex: 1, backgroundColor: '#1A1A1A', borderRadius: 9999, paddingVertical: 18, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#1A1A1A' },
  addButtonPressed: { opacity: 0.9 },
  addButtonText: { fontSize: 17, fontWeight: '600', color: AppColors.white, letterSpacing: 0.3 },
  filterButton: {
    width: 56,
    height: 56,
    borderRadius: 9999,
    backgroundColor: 'rgba(26,26,26,0.06)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
