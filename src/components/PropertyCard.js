import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS, FONTS, RADIUS, SPACING, SHADOW } from '../theme/colors';

export default function PropertyCard({ item, onPress, onFavorite, isFavorite }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      <View style={styles.imageWrap}>
        {item.image ? (
          <Image source={{ uri: item.image }} style={styles.image} resizeMode="cover" />
        ) : (
          <View style={[styles.image, styles.imageFallback]}>
            <Icon name="home-city-outline" size={40} color={COLORS.inactive} />
          </View>
        )}
        {item.type ? (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{item.type}</Text>
          </View>
        ) : null}
        {onFavorite ? (
          <TouchableOpacity style={styles.heart} onPress={onFavorite} hitSlop={8}>
            <Icon
              name={isFavorite ? 'heart' : 'heart-outline'}
              size={22}
              color={isFavorite ? COLORS.danger : COLORS.white}
            />
          </TouchableOpacity>
        ) : null}
      </View>

      <View style={styles.body}>
        <Text style={styles.title} numberOfLines={1}>{item.title || 'عقار'}</Text>
        {item.location ? (
          <View style={styles.row}>
            <Icon name="map-marker" size={14} color={COLORS.textMuted} />
            <Text style={styles.muted} numberOfLines={1}>{item.location}</Text>
          </View>
        ) : null}
        {item.price ? (
          <View style={styles.priceRow}>
            <Icon name="cash" size={16} color={COLORS.accent} />
            <Text style={styles.price}>{item.price}</Text>
          </View>
        ) : null}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    overflow: 'hidden',
    ...SHADOW.sm,
  },
  imageWrap: { position: 'relative' },
  image: { width: '100%', height: 150, backgroundColor: '#E5E9EE' },
  imageFallback: { alignItems: 'center', justifyContent: 'center' },
  badge: {
    position: 'absolute', top: SPACING.sm, right: SPACING.sm,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 10, paddingVertical: 4,
    borderRadius: RADIUS.pill,
  },
  badgeText: { color: COLORS.white, fontSize: FONTS.size.xs, fontWeight: FONTS.weight.bold },
  heart: {
    position: 'absolute', top: SPACING.sm, left: SPACING.sm,
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: 'rgba(0,0,0,0.35)',
    alignItems: 'center', justifyContent: 'center',
  },
  body: { padding: SPACING.md, gap: 6 },
  title: { fontSize: FONTS.size.lg, fontWeight: FONTS.weight.bold, color: COLORS.text },
  row: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  muted: { fontSize: FONTS.size.sm, color: COLORS.textMuted, flex: 1 },
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 4 },
  price: { fontSize: FONTS.size.md, fontWeight: FONTS.weight.bold, color: COLORS.accentDark },
});
