import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform, StatusBar } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS, FONTS, RADIUS, SPACING } from '../theme/colors';

export default function Header({
  title,
  subtitle,
  onBack,
  rightIcon,
  onRightPress,
  showSearch = false,
  onSearchPress,
  gradient = true,
  transparent = false,
}) {
  const Wrapper = gradient && !transparent ? LinearGradient : View;
  const wrapperProps = gradient && !transparent
    ? { colors: [COLORS.primary, COLORS.primaryDark], start: { x: 0, y: 0 }, end: { x: 1, y: 1 } }
    : {};

  return (
    <Wrapper style={[styles.container, transparent && styles.transparent]} {...wrapperProps}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primaryDark} />
      <View style={styles.inner}>
        <View style={styles.side}>
          {onBack ? (
            <TouchableOpacity onPress={onBack} style={styles.iconBtn} hitSlop={8}>
              <Icon name="arrow-right" size={26} color={COLORS.white} />
            </TouchableOpacity>
          ) : null}
        </View>

        <View style={styles.center}>
          <Text style={styles.title} numberOfLines={1}>{title}</Text>
          {subtitle ? <Text style={styles.subtitle} numberOfLines={1}>{subtitle}</Text> : null}
        </View>

        <View style={[styles.side, styles.sideRight]}>
          {showSearch && onSearchPress ? (
            <TouchableOpacity onPress={onSearchPress} style={styles.iconBtn} hitSlop={8}>
              <Icon name="magnify" size={22} color={COLORS.white} />
            </TouchableOpacity>
          ) : null}
          {rightIcon ? (
            <TouchableOpacity onPress={onRightPress} style={styles.iconBtn} hitSlop={8}>
              <Icon name={rightIcon} size={22} color={COLORS.white} />
            </TouchableOpacity>
          ) : null}
        </View>
      </View>
    </Wrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: Platform.OS === 'ios' ? 50 : 12,
    paddingBottom: 14,
    borderBottomLeftRadius: RADIUS.lg,
    borderBottomRightRadius: RADIUS.lg,
  },
  transparent: { backgroundColor: 'transparent', borderBottomLeftRadius: 0, borderBottomRightRadius: 0 },
  inner: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
  },
  side: { width: 60, flexDirection: 'row', alignItems: 'center' },
  sideRight: { justifyContent: 'flex-end' },
  center: { flex: 1, alignItems: 'center' },
  title: { color: COLORS.white, fontSize: FONTS.size.lg, fontWeight: FONTS.weight.bold },
  subtitle: { color: 'rgba(255,255,255,0.85)', fontSize: FONTS.size.xs, marginTop: 2 },
  iconBtn: {
    width: 38, height: 38, borderRadius: 19,
    alignItems: 'center', justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
});
