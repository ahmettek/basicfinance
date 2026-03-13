import React, { memo } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { AppColors } from '@/constants/theme';
import type { NewsItem } from '@/constants/mock-data';

interface NewsCardProps {
  item: NewsItem;
}

function formatMarketChange(change: number): string {
  const val = Math.abs(change).toFixed(2).replace('.', ',');
  return change >= 0 ? `%${val}` : `-%${val}`;
}

export const NewsCard = memo(function NewsCard({ item }: NewsCardProps) {
  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <View style={styles.content}>
        <Text style={styles.timestamp}>{item.timestamp}</Text>
        <Text style={styles.headline} numberOfLines={2}>
          {item.headline}
        </Text>
        {item.marketData.length > 0 && (
          <View style={styles.marketRow}>
            {item.marketData.map((m) => (
              <Text
                key={m.symbol}
                style={[
                  styles.marketItem,
                  m.change >= 0 ? styles.marketPositive : styles.marketNegative,
                ]}
              >
                {m.symbol} {formatMarketChange(m.change)}
              </Text>
            ))}
          </View>
        )}
      </View>
      <View
        style={[styles.thumbnail, { backgroundColor: item.thumbnailColor }]}
      />
    </Pressable>
  );
});

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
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
    opacity: 0.95,
  },
  content: {
    flex: 1,
    marginRight: 12,
  },
  timestamp: {
    fontSize: 12,
    color: AppColors.textLight,
    marginBottom: 6,
  },
  headline: {
    fontSize: 15,
    fontWeight: '600',
    color: AppColors.textDark,
    lineHeight: 22,
  },
  marketRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
    gap: 8,
  },
  marketItem: {
    fontSize: 13,
    fontWeight: '500',
  },
  marketPositive: {
    color: AppColors.positive,
  },
  marketNegative: {
    color: AppColors.negative,
  },
  thumbnail: {
    width: 72,
    height: 72,
    borderRadius: 12,
  },
});
