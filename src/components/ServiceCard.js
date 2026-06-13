import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS, FONTS, RADIUS, SPACING, SHADOW } from '../theme/colors';

export default function ServiceCard({ item, onPress, onFavorite, isFavorite }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      <View style={styles.iconWrap}>
        <Icon name={item.icon || 'toolbox'} size={28} color={COLORS.white} />
      </View>
      <View style={styles.body}>
        <Text style={styles.title} numberOfLines={1}>{item.title || 'خدمة'}</Text>
        {item.location ? (
          <View style={styles.row}>
            <Icon name="map-marker" size={13} color={COLORS.textMuted} />
            <Text style={styles.muted} numberOfLines={1}>{item.location}</Text>
          </View>
        ) : null}
        {item.description ? (
          <Text style={styles.desc} numberOfLines={2}>{item.description}</Text>
        ) : null}
        {item.price ? (
          <View style={styles.priceRow}>
            <Icon name="cash" size={15} color={COLORS.accent} />
            <Text style={styles.price}>{item.price}</Text>
          </View>
        ) : null}
      </View>
      {onFavorite ? (
        <TouchableOpacity style={styles.heart} onPress={onFavorite} hitSlop={8}>
          <Icon
            name={isFavorite ? 'heart' : 'heart-outline'}
            size={22}
            color={isFavorite ? COLORS.danger : COLORS.inactive}
          />
        </TouchableOpacity>
      ) : null}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    gap: SPACING.md,
    ...SHADOW.sm,
  },
  iconWrap: {
    width: 54, height: 54, borderRadius: RADIUS.md,
    backgroundColor: COLORS.primary,
    alignItems: 'center', justifyContent: 'center',
  },
  body: { flex: 1, gap: 4 },
  title: { fontSize: FONTS.size.lg, fontWeight: FONTS.weight.bold, color: COLORS.text },
  row: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  muted: { fontSize: FONTS.size.sm, color: COLORS.textMuted },
  desc: { fontSize: FONTS.size.sm, color: COLORS.textMuted, lineHeight: 18, marginTop: 2 },
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 4 },
  price: { fontSize: FONTS.size.md, fontWeight: FONTS.weight.bold, color: COLORS.accentDark },
  heart: { padding: 4, alignSelf: 'flex-start' },
});
