import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, Modal, ScrollView, Pressable,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import { COLORS, FONTS, RADIUS, SPACING, SHADOW } from '../theme/colors';
import { SITE } from '../services/site';
import { openExternal } from '../services/share';
import PostPropertyScreen from '../screens/PostPropertyScreen';

export default function QuickActionsFAB() {
  const [open, setOpen] = useState(false);
  const [showPost, setShowPost] = useState(false);
  const navigation = useNavigation();

  const actions = [
    {
      icon: 'home-plus-outline', color: COLORS.primary,
      label: 'نشر عقار',
      sub: 'أضف عقارك للإيجار',
      onPress: () => { setOpen(false); setTimeout(() => setShowPost(true), 200); },
    },
    {
      icon: 'tools', color: COLORS.accent,
      label: 'نشر خدمة',
      sub: 'اعرض خدمتك للعملاء',
      onPress: () => { setOpen(false); setTimeout(() => setShowPost(true), 200); },
    },
    {
      icon: 'heart-plus-outline', color: COLORS.danger,
      label: 'المفضلة',
      sub: 'العناصر المحفوظة',
      onPress: () => { setOpen(false); navigation.navigate('Favorites'); },
    },
    {
      icon: 'web', color: COLORS.success,
      label: 'فتح الموقع',
      sub: 'elwassit.info',
      onPress: () => { setOpen(false); openExternal(SITE.home); },
    },
  ];

  return (
    <>
      <TouchableOpacity
        style={styles.fab}
        onPress={() => setOpen(true)}
        activeOpacity={0.85}
        accessibilityLabel="إجراءات سريعة"
      >
        <Icon name="lightning-bolt" size={26} color={COLORS.white} />
      </TouchableOpacity>

      <Modal
        visible={open}
        transparent
        animationType="fade"
        onRequestClose={() => setOpen(false)}
      >
        <Pressable style={styles.backdrop} onPress={() => setOpen(false)}>
          <Pressable style={styles.sheet} onPress={() => {}}>
            <View style={styles.handle} />
            <Text style={styles.title}>إجراءات سريعة</Text>
            <Text style={styles.subtitle}>اختر ما تريد فعله</Text>

            <ScrollView contentContainerStyle={styles.actionsList} showsVerticalScrollIndicator={false}>
              {actions.map((a, i) => (
                <TouchableOpacity
                  key={i}
                  style={styles.actionItem}
                  onPress={a.onPress}
                  activeOpacity={0.7}
                >
                  <View style={[styles.actionIcon, { backgroundColor: a.color + '20' }]}>
                    <Icon name={a.icon} size={24} color={a.color} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.actionLabel}>{a.label}</Text>
                    <Text style={styles.actionSub}>{a.sub}</Text>
                  </View>
                  <Icon name="chevron-left" size={22} color={COLORS.inactive} />
                </TouchableOpacity>
              ))}
            </ScrollView>

            <TouchableOpacity style={styles.closeBtn} onPress={() => setOpen(false)}>
              <Text style={styles.closeText}>إغلاق</Text>
            </TouchableOpacity>
          </Pressable>
        </Pressable>
      </Modal>

      <Modal
        visible={showPost}
        animationType="slide"
        onRequestClose={() => setShowPost(false)}
      >
        <View style={{ flex: 1 }}>
          <View style={styles.postHeader}>
            <TouchableOpacity onPress={() => setShowPost(false)} style={styles.postBack} hitSlop={8}>
              <Icon name="close" size={24} color={COLORS.white} />
            </TouchableOpacity>
            <Text style={styles.postHeaderTitle}>نشر إعلان جديد</Text>
            <View style={{ width: 38 }} />
          </View>
          <PostPropertyScreen />
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    bottom: 80, left: 20,
    width: 56, height: 56, borderRadius: 28,
    backgroundColor: COLORS.accent,
    alignItems: 'center', justifyContent: 'center',
    ...SHADOW.lg,
    zIndex: 999,
  },
  backdrop: {
    flex: 1, backgroundColor: COLORS.overlay, justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: COLORS.bg,
    borderTopLeftRadius: RADIUS.xl,
    borderTopRightRadius: RADIUS.xl,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.sm,
    paddingBottom: SPACING.xl,
    maxHeight: '75%',
  },
  handle: {
    width: 40, height: 4, borderRadius: 2,
    backgroundColor: COLORS.border, alignSelf: 'center', marginBottom: SPACING.md,
  },
  title: {
    fontSize: FONTS.size.xl, fontWeight: FONTS.weight.black,
    color: COLORS.text, textAlign: 'center',
  },
  subtitle: {
    fontSize: FONTS.size.sm, color: COLORS.textMuted,
    textAlign: 'center', marginTop: 4, marginBottom: SPACING.lg,
  },
  actionsList: { gap: SPACING.sm, paddingBottom: SPACING.md },
  actionItem: {
    flexDirection: 'row', alignItems: 'center', gap: SPACING.md,
    backgroundColor: COLORS.card, padding: SPACING.md, borderRadius: RADIUS.lg,
    ...SHADOW.sm,
  },
  actionIcon: {
    width: 48, height: 48, borderRadius: RADIUS.md,
    alignItems: 'center', justifyContent: 'center',
  },
  actionLabel: { fontSize: FONTS.size.md, fontWeight: FONTS.weight.bold, color: COLORS.text },
  actionSub: { fontSize: FONTS.size.sm, color: COLORS.textMuted, marginTop: 2 },
  closeBtn: {
    marginTop: SPACING.md, paddingVertical: 14,
    backgroundColor: COLORS.card, borderRadius: RADIUS.lg,
    alignItems: 'center', borderWidth: 1, borderColor: COLORS.border,
  },
  closeText: { fontSize: FONTS.size.md, fontWeight: FONTS.weight.bold, color: COLORS.text },
  postHeader: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: COLORS.primary, paddingHorizontal: 12, paddingTop: 24, paddingBottom: 12,
  },
  postBack: { width: 38, height: 38, alignItems: 'center', justifyContent: 'center' },
  postHeaderTitle: { color: COLORS.white, fontSize: FONTS.size.lg, fontWeight: FONTS.weight.bold },
});
