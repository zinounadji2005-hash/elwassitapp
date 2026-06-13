import React, { useCallback, useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity, Alert, RefreshControl,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useFocusEffect } from '@react-navigation/native';

import Header from '../components/Header';
import EmptyState from '../components/EmptyState';
import PropertyCard from '../components/PropertyCard';
import ServiceCard from '../components/ServiceCard';
import { COLORS, FONTS, RADIUS, SPACING } from '../theme/colors';
import { getFavorites, removeFavorite, clearFavorites } from '../services/favorites';
import { openExternal, shareProperty } from '../services/share';

export default function FavoritesScreen() {
  const [items, setItems] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState('all');

  const load = useCallback(async () => {
    setRefreshing(true);
    const data = await getFavorites();
    setItems(data);
    setRefreshing(false);
  }, []);

  useFocusEffect(useCallback(() => { load(); }, [load]));

  const handleRemove = useCallback((id) => {
    Alert.alert('حذف من المفضلة', 'هل تريد إزالة هذا العنصر؟', [
      { text: 'إلغاء', style: 'cancel' },
      {
        text: 'حذف', style: 'destructive',
        onPress: async () => {
          const next = await removeFavorite(id);
          setItems(next);
        },
      },
    ]);
  }, []);

  const handleClearAll = useCallback(() => {
    if (items.length === 0) return;
    Alert.alert('مسح المفضلة', `سيتم حذف ${items.length} عنصر. متابعة؟`, [
      { text: 'إلغاء', style: 'cancel' },
      {
        text: 'مسح الكل', style: 'destructive',
        onPress: async () => {
          await clearFavorites();
          setItems([]);
        },
      },
    ]);
  }, [items.length]);

  const filtered = filter === 'all' ? items : items.filter(i => i.kind === filter);

  const onPressItem = useCallback((it) => {
    if (it.url) openExternal(it.url);
  }, []);

  const onShareItem = useCallback((it) => shareProperty(it), []);

  const renderItem = useCallback(({ item }) => {
    const Card = item.kind === 'service' ? ServiceCard : PropertyCard;
    return (
      <View style={styles.cardWrap}>
        <Card item={item} onPress={() => onPressItem(item)} onFavorite={() => handleRemove(item.id)} isFavorite />
        <View style={styles.cardActions}>
          <TouchableOpacity style={styles.actionBtn} onPress={() => onShareItem(item)}>
            <Icon name="share-variant" size={16} color={COLORS.primary} />
            <Text style={styles.actionText}>مشاركة</Text>
          </TouchableOpacity>
          {item.url ? (
            <TouchableOpacity style={styles.actionBtn} onPress={() => openExternal(item.url)}>
              <Icon name="open-in-new" size={16} color={COLORS.primary} />
              <Text style={styles.actionText}>فتح</Text>
            </TouchableOpacity>
          ) : null}
        </View>
      </View>
    );
  }, [onPressItem, onShareItem, handleRemove]);

  return (
    <View style={styles.container}>
      <Header
        title="المفضلة"
        subtitle={`${items.length} عنصر محفوظ`}
        rightIcon={items.length ? 'trash-can-outline' : undefined}
        onRightPress={handleClearAll}
      />

      {items.length > 0 ? (
        <View style={styles.filterRow}>
          {[
            { key: 'all', label: 'الكل' },
            { key: 'property', label: 'العقارات' },
            { key: 'service', label: 'الخدمات' },
          ].map(f => {
            const count = f.key === 'all' ? items.length : items.filter(i => i.kind === f.key).length;
            const active = filter === f.key;
            return (
              <TouchableOpacity
                key={f.key}
                onPress={() => setFilter(f.key)}
                style={[styles.chip, active && styles.chipActive]}
                activeOpacity={0.8}
              >
                <Text style={[styles.chipText, active && styles.chipTextActive]}>
                  {f.label} ({count})
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      ) : null}

      {filtered.length === 0 ? (
        <EmptyState
          icon="heart-outline"
          title={items.length === 0 ? 'قائمة المفضلة فارغة' : 'لا توجد نتائج'}
          message={items.length === 0
            ? 'احفظ العقارات والخدمات المفضلة لديك لتجدها بسهولة هنا، حتى بدون اتصال بالإنترنت.'
            : 'لا توجد عناصر من هذا النوع في المفضلة.'}
          actionLabel={items.length === 0 ? 'تصفح العقارات' : undefined}
          onAction={items.length === 0 ? () => {} : undefined}
        />
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={i => String(i.id)}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={load} />}
          ItemSeparatorComponent={() => <View style={{ height: SPACING.md }} />}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  filterRow: {
    flexDirection: 'row', gap: SPACING.sm,
    paddingHorizontal: SPACING.md, paddingVertical: SPACING.md,
  },
  chip: {
    paddingHorizontal: 14, paddingVertical: 8, borderRadius: RADIUS.pill,
    backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border,
  },
  chipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  chipText: { fontSize: FONTS.size.sm, fontWeight: FONTS.weight.semibold, color: COLORS.textMuted },
  chipTextActive: { color: COLORS.white },
  list: { padding: SPACING.md, paddingBottom: SPACING.xxl },
  cardWrap: { gap: SPACING.sm },
  cardActions: { flexDirection: 'row', gap: SPACING.sm, paddingHorizontal: SPACING.xs },
  actionBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    paddingHorizontal: 14, paddingVertical: 8,
    borderRadius: RADIUS.pill, backgroundColor: '#EBF5FB',
  },
  actionText: { fontSize: FONTS.size.sm, fontWeight: FONTS.weight.semibold, color: COLORS.primary },
});
