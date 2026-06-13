import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS, FONTS, RADIUS, SPACING, SHADOW } from '../theme/colors';

export default function EmptyState({
  icon = 'inbox-outline',
  title = 'لا توجد عناصر',
  message,
  actionLabel,
  onAction,
}) {
  return (
    <View style={styles.container}>
      <View style={styles.iconWrap}>
        <Icon name={icon} size={56} color={COLORS.primary} />
      </View>
      <Text style={styles.title}>{title}</Text>
      {message ? <Text style={styles.message}>{message}</Text> : null}
      {actionLabel && onAction ? (
        <TouchableOpacity style={styles.btn} onPress={onAction} activeOpacity={0.85}>
          <Text style={styles.btnText}>{actionLabel}</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.xl,
  },
  iconWrap: {
    width: 110, height: 110, borderRadius: 55,
    backgroundColor: '#EBF5FB',
    alignItems: 'center', justifyContent: 'center',
    marginBottom: SPACING.lg,
  },
  title: {
    fontSize: FONTS.size.xl,
    fontWeight: FONTS.weight.bold,
    color: COLORS.text,
    textAlign: 'center',
  },
  message: {
    marginTop: SPACING.sm,
    fontSize: FONTS.size.md,
    color: COLORS.textMuted,
    textAlign: 'center',
    lineHeight: 22,
  },
  btn: {
    marginTop: SPACING.xl,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: RADIUS.pill,
    ...SHADOW.md,
  },
  btnText: { color: COLORS.white, fontSize: FONTS.size.md, fontWeight: FONTS.weight.bold },
});
