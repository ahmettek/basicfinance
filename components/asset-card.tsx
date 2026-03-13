import React, { memo, useCallback } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import type { Asset } from '@/types';
import { AppColors } from '@/constants/theme';

interface AssetCardProps {
  asset: Asset;
}

function formatValue(value: number): string {
  if (value >= 1000) {
    return value.toLocaleString('tr-TR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }
  return value.toLocaleString('tr-TR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export const AssetCard = memo(function AssetCard({ asset }: AssetCardProps) {
  const handlePress = useCallback(() => {
    router.push(`/asset/${asset.id}`);
  }, [asset.id]);

  const isPositive = asset.change >= 0;

  return (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        pressed && styles.cardPressed,
      ]}
      onPress={handlePress}
    >
      <View style={styles.left}>
        <View style={[styles.iconCircle, { backgroundColor: asset.color }]}>
          <Text style={styles.iconText}>{asset.icon}</Text>
        </View>
        <View style={styles.content}>
          <Text style={styles.name}>{asset.name}</Text>
          <Text style={styles.value}>
            {formatValue(asset.value)} TL
          </Text>
        </View>
      </View>
      <View style={styles.right}>
        <Text style={styles.share}>%{asset.share.toFixed(1)}</Text>
        <Text
          style={[
            styles.change,
            isPositive ? styles.changePositive : styles.changeNegative,
          ]}
        >
          {isPositive ? '+' : ''}{asset.change.toFixed(1)}%
        </Text>
      </View>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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
  cardPressed: {
    opacity: 0.9,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  iconText: {
    fontSize: 18,
    fontWeight: '700',
    color: AppColors.white,
  },
  content: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: AppColors.textDark,
  },
  value: {
    fontSize: 14,
    color: AppColors.textMedium,
    marginTop: 2,
  },
  right: {
    alignItems: 'flex-end',
  },
  share: {
    fontSize: 16,
    fontWeight: '600',
    color: AppColors.textDark,
  },
  change: {
    fontSize: 13,
    marginTop: 2,
  },
  changePositive: {
    color: AppColors.positive,
  },
  changeNegative: {
    color: AppColors.negative,
  },
});
