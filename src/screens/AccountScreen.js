import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { WebView } from 'react-native-webview';

import Header from '../components/Header';
import { COLORS, FONTS, RADIUS, SPACING, SHADOW } from '../theme/colors';
import { SITE, USER_AGENT } from '../services/site';
import { shareApp } from '../services/share';

function WebViewLocal({ url }) {
  return (
    <WebView
      source={{ uri: url }}
      javaScriptEnabled
      domStorageEnabled
      sharedCookiesEnabled
      thirdPartyCookiesEnabled
      userAgent={USER_AGENT}
      style={{ flex: 1, backgroundColor: COLORS.bg }}
    />
  );
}

export default function AccountScreen() {
  const [url, setUrl] = useState(null);

  if (url) {
    return (
      <View style={{ flex: 1, backgroundColor: COLORS.bg }}>
        <Header
          title={url.includes('login') ? 'تسجيل الدخول' : 'إنشاء حساب'}
          onBack={() => setUrl(null)}
        />
        <WebViewLocal url={url} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header title="حسابي" subtitle="إدارة حسابك في الوسيط" />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.logoArea}>
          <View style={styles.logoCircle}>
            <Icon name="home-city" size={52} color={COLORS.white} />
          </View>
          <Text style={styles.appName}>الوسيط</Text>
          <Text style={styles.tagline}>منصة العقارات والخدمات في الجزائر</Text>
        </View>

        <View style={styles.buttonsArea}>
          <TouchableOpacity
            style={styles.loginBtn}
            onPress={() => setUrl(SITE.login)}
            activeOpacity={0.85}
          >
            <Icon name="login" size={22} color={COLORS.white} />
            <Text style={styles.loginBtnText}>تسجيل الدخول</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.registerBtn}
            onPress={() => setUrl(SITE.register)}
            activeOpacity={0.85}
          >
            <Icon name="account-plus-outline" size={22} color={COLORS.primary} />
            <Text style={styles.registerBtnText}>إنشاء حساب جديد</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>عن التطبيق</Text>
          {[
            { icon: 'home-search', label: 'بحث متقدم عن العقارات' },
            { icon: 'tools', label: 'طلب الخدمات بسهولة' },
            { icon: 'heart-outline', label: 'حفظ المفضلة بدون إنترنت' },
            { icon: 'camera-outline', label: 'نشر إعلان بصور الكاميرا' },
            { icon: 'share-variant-outline', label: 'مشاركة الإعلانات بضغطة' },
            { icon: 'bell-outline', label: 'تذكير بالمتابعة' },
          ].map((item, i) => (
            <View key={i} style={styles.featureItem}>
              <View style={styles.featureIcon}>
                <Icon name={item.icon} size={20} color={COLORS.primary} />
              </View>
              <Text style={styles.featureText}>{item.label}</Text>
            </View>
          ))}
        </View>

        <TouchableOpacity style={styles.shareAppBtn} onPress={shareApp} activeOpacity={0.85}>
          <Icon name="share-variant" size={20} color={COLORS.primary} />
          <Text style={styles.shareAppText}>شارك التطبيق مع أصدقائك</Text>
        </TouchableOpacity>

        <Text style={styles.version}>الإصدار 2.0.0</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  content: { padding: SPACING.lg, alignItems: 'center', paddingBottom: SPACING.xxl },
  logoArea: { alignItems: 'center', marginTop: SPACING.lg, marginBottom: SPACING.xl },
  logoCircle: {
    width: 100, height: 100, borderRadius: 50,
    backgroundColor: COLORS.primary,
    alignItems: 'center', justifyContent: 'center', ...SHADOW.lg,
  },
  appName: { marginTop: 16, fontSize: 30, fontWeight: FONTS.weight.black, color: COLORS.primary },
  tagline: { marginTop: 6, fontSize: 13, color: COLORS.textMuted, textAlign: 'center' },
  buttonsArea: { width: '100%', gap: 12 },
  loginBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10,
    backgroundColor: COLORS.primary, paddingVertical: 16, borderRadius: 16, ...SHADOW.md,
  },
  loginBtnText: { color: COLORS.white, fontSize: FONTS.size.lg, fontWeight: FONTS.weight.bold },
  registerBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10,
    backgroundColor: COLORS.white, paddingVertical: 16, borderRadius: 16,
    borderWidth: 2, borderColor: COLORS.primary,
  },
  registerBtnText: { color: COLORS.primary, fontSize: FONTS.size.lg, fontWeight: FONTS.weight.bold },
  section: { marginTop: SPACING.xl, width: '100%' },
  sectionTitle: {
    fontSize: FONTS.size.md, fontWeight: FONTS.weight.bold,
    color: COLORS.text, marginBottom: SPACING.md, textAlign: 'right',
  },
  featureItem: {
    flexDirection: 'row', alignItems: 'center', gap: 14,
    backgroundColor: COLORS.white, padding: 14, borderRadius: 12,
    marginBottom: SPACING.sm, ...SHADOW.sm,
  },
  featureIcon: {
    width: 40, height: 40, borderRadius: 10,
    backgroundColor: '#EBF5FB',
    alignItems: 'center', justifyContent: 'center',
  },
  featureText: { fontSize: FONTS.size.md, fontWeight: FONTS.weight.semibold, color: COLORS.text, flex: 1 },
  shareAppBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    marginTop: SPACING.xl, paddingVertical: 14, paddingHorizontal: 24,
    backgroundColor: '#EBF5FB', borderRadius: RADIUS.pill,
  },
  shareAppText: { color: COLORS.primary, fontSize: FONTS.size.md, fontWeight: FONTS.weight.bold },
  version: { marginTop: SPACING.lg, fontSize: FONTS.size.sm, color: COLORS.textMuted },
});
