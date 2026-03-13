import React, { useState, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, router } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { AppColors } from '@/constants/theme';
import { ASSETS } from '@/constants/mock-data';

const TIME_RANGES = ['1H', '1D', '1W', '1M', '1Y'] as const;

export default function AssetDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [selectedRange, setSelectedRange] = useState<
    (typeof TIME_RANGES)[number]
  >('1D');

  const asset = useMemo(
    () => ASSETS.find((a) => a.id === id),
    [id]
  );

  const handleBack = useCallback(() => {
    router.back();
  }, []);

  if (!asset) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.errorText}>Varlık bulunamadı</Text>
      </SafeAreaView>
    );
  }

  const isPositive = asset.change >= 0;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Pressable
          onPress={handleBack}
          style={({ pressed }) => [
            styles.backButton,
            pressed && styles.backButtonPressed,
          ]}
          hitSlop={12}
        >
          <MaterialIcons
            name="arrow-back"
            size={24}
            color={AppColors.textDark}
          />
        </Pressable>
      </View>

      <View style={styles.content}>
        <View style={[styles.iconCircle, { backgroundColor: asset.color }]}>
          <Text style={styles.iconText}>{asset.icon}</Text>
        </View>

        <Text style={styles.assetName}>{asset.displayName}</Text>

        <View
          style={[
            styles.changePill,
            isPositive ? styles.changePillPositive : styles.changePillNegative,
          ]}
        >
          <MaterialIcons
            name={isPositive ? 'trending-up' : 'trending-down'}
            size={14}
            color={isPositive ? AppColors.positive : AppColors.negative}
          />
          <Text
            style={[
              styles.changeText,
              isPositive ? styles.changePositive : styles.changeNegative,
            ]}
          >
            {isPositive ? '↑' : '↓'} {Math.abs(asset.change).toFixed(2)}%
          </Text>
        </View>

        <View style={styles.valueRow}>
          <Text style={styles.value}>
            {asset.value.toLocaleString('tr-TR', {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </Text>
          <Text style={styles.currency}>₺</Text>
        </View>

        <View style={styles.defaultSection}>
          <Pressable
            style={({ pressed }) => [
              styles.pinButton,
              pressed && styles.pinButtonPressed,
            ]}
          >
            <MaterialIcons name="push-pin" size={22} color="#1A1A1A" />
          </Pressable>
          <Text style={styles.pinLabel}>Varsayılan Yap</Text>
        </View>
      </View>

      <View style={styles.timeRangeContainer}>
        <View style={styles.timeRangeRow}>
          {TIME_RANGES.map((range) => {
            const isSelected = selectedRange === range;
            return (
              <Pressable
                key={range}
                onPress={() => setSelectedRange(range)}
                style={[styles.timeRangeItem, isSelected && styles.timeRangeItemSelected]}
              >
                {isSelected && <View style={styles.timeRangeDot} />}
                <Text
                  style={[
                    styles.timeRangeText,
                    isSelected && styles.timeRangeTextActive,
                  ]}
                >
                  {range}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F7F7',
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 4,
  },
  backButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButtonPressed: {
    opacity: 0.6,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  iconCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  iconText: {
    fontSize: 28,
    fontWeight: '700',
    color: AppColors.white,
  },
  assetName: {
    fontSize: 16,
    fontWeight: '600',
    color: AppColors.textDark,
    letterSpacing: 0.5,
  },
  changePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    marginTop: 12,
  },
  changePillPositive: {
    backgroundColor: 'rgba(34, 197, 94, 0.12)',
  },
  changePillNegative: {
    backgroundColor: 'rgba(239, 68, 68, 0.12)',
  },
  changeText: {
    fontSize: 13,
    fontWeight: '600',
  },
  changePositive: {
    color: AppColors.positive,
  },
  changeNegative: {
    color: AppColors.negative,
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginTop: 24,
  },
  value: {
    fontSize: 44,
    fontWeight: '700',
    color: AppColors.textDark,
    letterSpacing: -0.5,
  },
  currency: {
    fontSize: 22,
    fontWeight: '600',
    color: AppColors.textDark,
    marginLeft: 6,
    alignSelf: 'flex-end',
    marginBottom: 6,
  },
  defaultSection: {
    alignItems: 'center',
    marginTop: 32,
  },
  pinButton: {
    width: 52,
    height: 52,
    borderRadius: 9999,
    backgroundColor: 'rgba(26,26,26,0.06)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pinButtonPressed: {
    opacity: 0.88,
  },
  pinLabel: {
    fontSize: 13,
    color: AppColors.textLight,
    marginTop: 10,
  },
  timeRangeContainer: {
    paddingVertical: 24,
    paddingHorizontal: 24,
  },
  timeRangeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },
  timeRangeItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderRadius: 9999,
    borderWidth: 1,
    borderColor: 'rgba(26,26,26,0.08)',
    backgroundColor: 'transparent',
  },
  timeRangeItemSelected: {
    borderColor: 'rgba(26,26,26,0.15)',
    backgroundColor: AppColors.white,
  },
  timeRangeText: {
    fontSize: 13,
    fontWeight: '600',
    color: 'rgba(26,26,26,0.4)',
    letterSpacing: 0.5,
  },
  timeRangeTextActive: {
    color: '#1A1A1A',
    fontWeight: '600',
  },
  timeRangeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#1A1A1A',
  },
  errorText: {
    fontSize: 16,
    color: AppColors.textMedium,
  },
});
