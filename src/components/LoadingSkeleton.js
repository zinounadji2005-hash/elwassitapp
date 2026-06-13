import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../theme/colors';

export default function LoadingSkeleton({ rows = 3, type = 'card' }) {
  const opacity = useRef(new Animated.Value(0.4)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 1, duration: 800, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0.4, duration: 800, useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [opacity]);

  const arr = Array.from({ length: rows });

  if (type === 'list') {
    return (
      <View style={styles.listWrap}>
        {arr.map((_, i) => (
          <Animated.View key={i} style={[styles.row, { opacity }]}>
            <View style={styles.thumb} />
            <View style={styles.lines}>
              <View style={styles.lineLg} />
              <View style={styles.lineMd} />
              <View style={styles.lineSm} />
            </View>
          </Animated.View>
        ))}
      </View>
    );
  }

  return (
    <View style={styles.wrap}>
      {arr.map((_, i) => (
        <Animated.View key={i} style={[styles.card, { opacity }]}>
          <View style={styles.banner} />
          <View style={styles.pad}>
            <View style={styles.lineLg} />
            <View style={styles.lineMd} />
            <View style={styles.lineSm} />
          </View>
        </Animated.View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { padding: SPACING.md, gap: SPACING.md },
  card: { backgroundColor: COLORS.card, borderRadius: RADIUS.lg, overflow: 'hidden' },
  banner: { height: 140, backgroundColor: '#E5E9EE' },
  pad: { padding: SPACING.md, gap: SPACING.sm },
  listWrap: { padding: SPACING.md, gap: SPACING.md },
  row: { flexDirection: 'row', backgroundColor: COLORS.card, borderRadius: RADIUS.md, padding: SPACING.md, gap: SPACING.md },
  thumb: { width: 80, height: 80, borderRadius: RADIUS.md, backgroundColor: '#E5E9EE' },
  lines: { flex: 1, gap: SPACING.sm, justifyContent: 'center' },
  lineLg: { height: 16, width: '85%', borderRadius: 4, backgroundColor: '#E5E9EE' },
  lineMd: { height: 12, width: '65%', borderRadius: 4, backgroundColor: '#E5E9EE' },
  lineSm: { height: 10, width: '40%', borderRadius: 4, backgroundColor: '#E5E9EE' },
});
