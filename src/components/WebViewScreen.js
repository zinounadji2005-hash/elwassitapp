import React, { useRef, useState, useCallback } from 'react';
import {
  View, StyleSheet, ActivityIndicator, TouchableOpacity, Text, TextInput,
  SafeAreaView, StatusBar, Platform, Keyboard,
} from 'react-native';
import { WebView } from 'react-native-webview';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS, FONTS, RADIUS, SPACING } from '../theme/colors';
import { USER_AGENT } from '../services/site';
import { shareUrl } from '../services/share';

const INJECTED_JS = `
  document.documentElement.setAttribute('dir', 'rtl');
  document.documentElement.style.direction = 'rtl';
  const s = document.createElement('style');
  s.textContent = \`
    * { -webkit-tap-highlight-color: transparent; }
    body { font-size: 15px !important; -webkit-font-smoothing: antialiased; }
    img { max-width: 100% !important; height: auto !important; }
    a, button { -webkit-tap-highlight-color: transparent; }
  \`;
  document.head.appendChild(s);
  true;
`;

export default function WebViewScreen({ url, title, showShare = true }) {
  const webviewRef = useRef(null);
  const [canGoBack, setCanGoBack] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState('');

  const handleBack = useCallback(() => {
    if (canGoBack) webviewRef.current?.goBack();
  }, [canGoBack]);

  const handleRefresh = useCallback(() => {
    webviewRef.current?.reload();
    setError(false);
  }, []);

  const handleShare = useCallback(async () => {
    await shareUrl({ url, title });
  }, [url, title]);

  const submitSearch = useCallback(() => {
    const q = searchText.trim();
    if (!q) return;
    Keyboard.dismiss();
    const js = `
      (function() {
        var inputs = document.querySelectorAll('input[type="text"], input[type="search"], input:not([type])');
        for (var i = 0; i < inputs.length; i++) {
          var n = (inputs[i].name || '').toLowerCase();
          var p = (inputs[i].placeholder || '').toLowerCase();
          if (n.indexOf('search') !== -1 || n.indexOf('q') !== -1 || p.indexOf('بحث') !== -1) {
            inputs[i].focus();
            var setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
            setter.call(inputs[i], ${JSON.stringify(q)});
            inputs[i].dispatchEvent(new Event('input', { bubbles: true }));
            inputs[i].dispatchEvent(new Event('change', { bubbles: true }));
            var form = inputs[i].form;
            if (form) { form.submit(); return true; }
            return true;
          }
        }
        window.location.href = ${JSON.stringify(url)} + '?q=' + encodeURIComponent(${JSON.stringify(q)});
        return true;
      })();
      true;
    `;
    webviewRef.current?.injectJavaScript(js);
  }, [searchText, url]);

  if (error) {
    return (
      <SafeAreaView style={styles.errorContainer}>
        <StatusBar barStyle="dark-content" backgroundColor={COLORS.bg} />
        <Icon name="wifi-off" size={64} color={COLORS.primary} />
        <Text style={styles.errorTitle}>لا يوجد اتصال بالإنترنت</Text>
        <Text style={styles.errorSub}>تحقق من اتصالك وحاول مجدداً</Text>
        <TouchableOpacity style={styles.retryBtn} onPress={handleRefresh}>
          <Icon name="refresh" size={20} color={COLORS.white} />
          <Text style={styles.retryText}>إعادة المحاولة</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <StatusBar barStyle="light-content" backgroundColor={COLORS.primaryDark} />
        <SafeAreaView style={styles.headerSafe} />
        <View style={styles.headerInner}>
          <TouchableOpacity
            style={[styles.navBtn, !canGoBack && styles.navBtnDisabled]}
            onPress={handleBack}
            disabled={!canGoBack}
            hitSlop={8}
          >
            <Icon name="chevron-right" size={28} color={canGoBack ? COLORS.white : 'rgba(255,255,255,0.3)'} />
          </TouchableOpacity>

          {searchOpen ? (
            <View style={styles.searchInputWrap}>
              <Icon name="magnify" size={18} color={COLORS.white} />
              <TextInput
                style={styles.searchInput}
                placeholder="ابحث في الموقع..."
                placeholderTextColor="rgba(255,255,255,0.6)"
                value={searchText}
                onChangeText={setSearchText}
                onSubmitEditing={submitSearch}
                returnKeyType="search"
                autoFocus
              />
              <TouchableOpacity onPress={() => { setSearchOpen(false); setSearchText(''); }}>
                <Icon name="close" size={18} color={COLORS.white} />
              </TouchableOpacity>
            </View>
          ) : (
            <Text style={styles.headerTitle} numberOfLines={1}>{title}</Text>
          )}

          <View style={styles.headerRight}>
            <TouchableOpacity style={styles.navBtn} onPress={() => setSearchOpen(s => !s)} hitSlop={8}>
              <Icon name={searchOpen ? 'magnify-close' : 'magnify'} size={22} color={COLORS.white} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.navBtn} onPress={handleRefresh} hitSlop={8}>
              <Icon name="refresh" size={22} color={COLORS.white} />
            </TouchableOpacity>
            {showShare ? (
              <TouchableOpacity style={styles.navBtn} onPress={handleShare} hitSlop={8}>
                <Icon name="share-variant" size={22} color={COLORS.white} />
              </TouchableOpacity>
            ) : null}
          </View>
        </View>
        {loading ? <View style={styles.progressBar}><View style={styles.progressFill} /></View> : null}
      </View>

      <WebView
        ref={webviewRef}
        source={{ uri: url }}
        style={styles.webview}
        onNavigationStateChange={state => setCanGoBack(state.canGoBack)}
        onLoadStart={() => setLoading(true)}
        onLoadEnd={() => setLoading(false)}
        onError={() => setError(true)}
        onHttpError={() => {}}
        injectedJavaScript={INJECTED_JS}
        javaScriptEnabled
        domStorageEnabled
        sharedCookiesEnabled
        thirdPartyCookiesEnabled
        startInLoadingState
        allowsBackForwardNavigationGestures
        pullToRefreshEnabled
        cacheEnabled
        renderLoading={() => (
          <View style={styles.loadingOverlay}>
            <ActivityIndicator size="large" color={COLORS.primary} />
            <Text style={styles.loadingText}>جاري التحميل...</Text>
          </View>
        )}
        userAgent={USER_AGENT}
        mixedContentMode="compatibility"
        allowFileAccess
        geolocationEnabled
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: { backgroundColor: COLORS.primary },
  headerSafe: { backgroundColor: COLORS.primary },
  headerInner: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 8,
    gap: 4,
  },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  headerTitle: {
    flex: 1, color: COLORS.white, fontSize: FONTS.size.lg,
    fontWeight: FONTS.weight.bold, textAlign: 'center',
  },
  searchInputWrap: {
    flex: 1, flexDirection: 'row', alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: RADIUS.pill, paddingHorizontal: 12, paddingVertical: 6,
    gap: 8, marginHorizontal: 4,
  },
  searchInput: { flex: 1, color: COLORS.white, fontSize: FONTS.size.md, padding: 0 },
  navBtn: {
    width: 38, height: 38, borderRadius: 19,
    alignItems: 'center', justifyContent: 'center',
  },
  navBtnDisabled: { opacity: 0.4 },
  progressBar: {
    height: 3, backgroundColor: 'rgba(255,255,255,0.2)', overflow: 'hidden',
  },
  progressFill: {
    height: '100%', width: '60%', backgroundColor: COLORS.accent,
  },
  webview: { flex: 1, backgroundColor: COLORS.bg },
  loadingOverlay: {
    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
    alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.bg,
  },
  loadingText: { marginTop: 12, color: COLORS.primary, fontSize: FONTS.size.md, fontWeight: FONTS.weight.medium },
  errorContainer: {
    flex: 1, alignItems: 'center', justifyContent: 'center',
    backgroundColor: COLORS.bg, padding: 32,
  },
  errorTitle: { marginTop: 16, fontSize: 20, fontWeight: '700', color: COLORS.primary, textAlign: 'center' },
  errorSub: { marginTop: 8, fontSize: 14, color: COLORS.textMuted, textAlign: 'center' },
  retryBtn: {
    marginTop: 28, flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: COLORS.primary, paddingHorizontal: 28, paddingVertical: 14, borderRadius: 30,
  },
  retryText: { color: COLORS.white, fontSize: 16, fontWeight: '600' },
});
