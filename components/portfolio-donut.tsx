import React, { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { AppColors } from '@/constants/theme';
import { PORTFOLIO_SEGMENTS } from '@/constants/mock-data';

const SIZE = 160;
const STROKE = 26;
const RADIUS = (SIZE - STROKE) / 2;
const CENTER = SIZE / 2;

function polarToCartesian(
  cx: number,
  cy: number,
  r: number,
  angle: number
): { x: number; y: number } {
  const rad = ((angle - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeArc(
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number
): string {
  const start = polarToCartesian(cx, cy, r, startAngle);
  const end = polarToCartesian(cx, cy, r, endAngle);
  const largeArc = endAngle - startAngle > 180 ? 1 : 0;
  return [
    'M',
    start.x,
    start.y,
    'A',
    r,
    r,
    0,
    largeArc,
    1,
    end.x,
    end.y,
  ].join(' ');
}

export function PortfolioDonut() {
  const arcs = useMemo(() => {
    let startAngle = 0;
    return PORTFOLIO_SEGMENTS.map((seg) => {
      const angle = (seg.share / 100) * 360;
      const endAngle = startAngle + angle;
      const d = describeArc(CENTER, CENTER, RADIUS, startAngle, endAngle);
      startAngle = endAngle;
      return { ...seg, d };
    });
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.chartWrapper}>
        <Svg width={SIZE} height={SIZE} style={styles.svg}>
          {arcs.map((arc, i) => (
            <Path
              key={arc.label}
              d={arc.d}
              stroke={arc.color}
              strokeWidth={STROKE}
              fill="none"
              strokeLinecap="butt"
            />
          ))}
        </Svg>
        <View style={styles.centerText}>
          <Text style={styles.centerLabel}>PORTFÖY</Text>
          <Text style={styles.centerValue}>Aktif</Text>
        </View>
      </View>

      <View style={styles.legend}>
        {PORTFOLIO_SEGMENTS.map((seg) => (
          <View key={seg.label} style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: seg.color }]} />
            <Text style={styles.legendLabel}>{seg.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  chartWrapper: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  svg: {
    transform: [{ rotate: '0deg' }],
  },
  centerText: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerLabel: {
    fontSize: 11,
    color: AppColors.textLight,
    fontWeight: '500',
  },
  centerValue: {
    fontSize: 16,
    color: AppColors.textDark,
    fontWeight: '700',
    marginTop: 2,
  },
  legend: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 16,
    marginTop: 12,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  legendLabel: {
    fontSize: 12,
    color: AppColors.textMedium,
  },
});
