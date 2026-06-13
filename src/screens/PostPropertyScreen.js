import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Image,
  Alert, ActivityIndicator, KeyboardAvoidingView, Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';

import Header from '../components/Header';
import { COLORS, FONTS, RADIUS, SPACING, SHADOW } from '../theme/colors';
import { showLocalNotification, scheduleReminder } from '../services/notifications';
import { SITE } from '../services/site';

const PROPERTY_TYPES = [
  { key: 'apartment', label: 'شقة', icon: 'office-building' },
  { key: 'house', label: 'منزل', icon: 'home' },
  { key: 'villa', label: 'فيلا', icon: 'home-roof' },
  { key: 'land', label: 'أرض', icon: 'image-filter-hdr' },
  { key: 'shop', label: 'محل تجاري', icon: 'store' },
  { key: 'other', label: 'آخر', icon: 'apps' },
];

const SERVICE_TYPES = [
  { key: 'cleaning', label: 'نظافة', icon: 'broom' },
  { key: 'maintenance', label: 'صيانة', icon: 'wrench' },
  { key: 'transport', label: 'نقل', icon: 'truck' },
  { key: 'other', label: 'آخر', icon: 'apps' },
];

export default function PostPropertyScreen() {
  const [tab, setTab] = useState('property');
  const [type, setType] = useState('apartment');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [location, setLocation] = useState('');
  const [phone, setPhone] = useState('');
  const [photos, setPhotos] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  const TYPES = tab === 'property' ? PROPERTY_TYPES : SERVICE_TYPES;

  const pickFromCamera = async () => {
    const r = await launchCamera({
      mediaType: 'photo', quality: 0.8, saveToPhotos: false,
      cameraType: 'back', includeBase64: false, selectionLimit: 1,
    });
    if (r?.assets?.length) setPhotos(p => [...p, ...r.assets].slice(0, 6));
  };

  const pickFromGallery = async () => {
    const r = await launchImageLibrary({
      mediaType: 'photo', quality: 0.8, selectionLimit: 6, includeBase64: false,
    });
    if (r?.assets?.length) setPhotos(p => [...p, ...r.assets].slice(0, 6));
  };

  const removePhoto = (i) => setPhotos(p => p.filter((_, idx) => idx !== i));

  const handleSubmit = async () => {
    if (!title.trim()) {
      Alert.alert('بيانات ناقصة', 'يرجى إدخال العنوان');
      return;
    }
    if (!price.trim()) {
      Alert.alert('بيانات ناقصة', 'يرجى إدخال السعر');
      return;
    }
    setSubmitting(true);
    try {
      await showLocalNotification({
        title: 'تم استلام طلبك',
        body: `سيتم مراجعة ${tab === 'property' ? 'العقار' : 'الخدمة'} "${title}" قريباً`,
      });
      await scheduleReminder({
        title: 'متابعة الإعلان',
        body: 'مر على تقديم طلبك 24 ساعة. تحقق من حالة إعلانك.',
        delaySeconds: 86400,
      });

      Alert.alert(
        'تم بنجاح ✓',
        `تم استلام طلبك بنجاح. سنقوم بمراجعته والتواصل معك على ${
          phone || 'رقمك المسجل'
        } خلال 24 ساعة.`,
        [
          {
            text: 'حسناً',
            onPress: () => {
              setTitle(''); setDescription(''); setPrice('');
              setLocation(''); setPhone(''); setPhotos([]);
            },
          },
        ],
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <View style={styles.container}>
      <Header
        title="نشر إعلان جديد"
        subtitle={tab === 'property' ? 'عقار للإيجار' : 'خدمة'}
        rightIcon="web"
        onRightPress={() => {
          Alert.alert(
            'الموقع الإلكتروني',
            'يفضل نشر الإعلان عبر الموقع لإدارة أفضل',
            [
              { text: 'فتح الموقع', onPress: () => {
                const { Linking } = require('react-native');
                Linking.openURL(SITE.home);
              }},
              { text: 'إلغاء', style: 'cancel' },
            ],
          );
        }}
      />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Property / Service tabs */}
          <View style={styles.tabRow}>
            <TouchableOpacity
              style={[styles.tab, tab === 'property' && styles.tabActive]}
              onPress={() => { setTab('property'); setType('apartment'); }}
            >
              <Icon name="home-city" size={18} color={tab === 'property' ? COLORS.white : COLORS.primary} />
              <Text style={[styles.tabText, tab === 'property' && styles.tabTextActive]}>عقار</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.tab, tab === 'service' && styles.tabActive]}
              onPress={() => { setTab('service'); setType('cleaning'); }}
            >
              <Icon name="tools" size={18} color={tab === 'service' ? COLORS.white : COLORS.primary} />
              <Text style={[styles.tabText, tab === 'service' && styles.tabTextActive]}>خدمة</Text>
            </TouchableOpacity>
          </View>

          {/* Type selector */}
          <Text style={styles.label}>نوع {tab === 'property' ? 'العقار' : 'الخدمة'}</Text>
          <View style={styles.typeGrid}>
            {TYPES.map(t => {
              const active = type === t.key;
              return (
                <TouchableOpacity
                  key={t.key}
                  style={[styles.typeBtn, active && styles.typeBtnActive]}
                  onPress={() => setType(t.key)}
                >
                  <Icon name={t.icon} size={22} color={active ? COLORS.white : COLORS.primary} />
                  <Text style={[styles.typeText, active && styles.typeTextActive]}>{t.label}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Photos */}
          <Text style={styles.label}>الصور ({photos.length}/6)</Text>
          <View style={styles.photosRow}>
            {photos.map((p, i) => (
              <View key={i} style={styles.photoTile}>
                <Image source={{ uri: p.uri }} style={styles.photo} />
                <TouchableOpacity style={styles.photoRemove} onPress={() => removePhoto(i)}>
                  <Icon name="close" size={14} color={COLORS.white} />
                </TouchableOpacity>
              </View>
            ))}
            {photos.length < 6 ? (
              <>
                <TouchableOpacity style={styles.photoAdd} onPress={pickFromCamera}>
                  <Icon name="camera" size={22} color={COLORS.primary} />
                  <Text style={styles.photoAddText}>كاميرا</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.photoAdd} onPress={pickFromGallery}>
                  <Icon name="image-multiple" size={22} color={COLORS.primary} />
                  <Text style={styles.photoAddText}>معرض</Text>
                </TouchableOpacity>
              </>
            ) : null}
          </View>

          {/* Fields */}
          <Text style={styles.label}>العنوان *</Text>
          <TextInput
            style={styles.input}
            placeholder={tab === 'property' ? 'مثال: شقة 3 غرف في حي خبزي' : 'مثال: خدمة تنظيف شقق'}
            placeholderTextColor={COLORS.inactive}
            value={title}
            onChangeText={setTitle}
            maxLength={80}
          />

          <Text style={styles.label}>الوصف</Text>
          <TextInput
            style={[styles.input, styles.textarea]}
            placeholder="اكتب وصفاً تفصيلياً..."
            placeholderTextColor={COLORS.inactive}
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
            maxLength={500}
          />

          <View style={styles.row2}>
            <View style={{ flex: 1 }}>
              <Text style={styles.label}>السعر (دج) *</Text>
              <TextInput
                style={styles.input}
                placeholder="25000"
                placeholderTextColor={COLORS.inactive}
                value={price}
                onChangeText={setPrice}
                keyboardType="numeric"
                maxLength={10}
              />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.label}>الولاية / المدينة</Text>
              <TextInput
                style={styles.input}
                placeholder="بسكرة"
                placeholderTextColor={COLORS.inactive}
                value={location}
                onChangeText={setLocation}
                maxLength={40}
              />
            </View>
          </View>

          <Text style={styles.label}>رقم الهاتف</Text>
          <TextInput
            style={styles.input}
            placeholder="07XX XX XX XX"
            placeholderTextColor={COLORS.inactive}
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            maxLength={15}
          />

          <TouchableOpacity
            style={[styles.submitBtn, submitting && { opacity: 0.7 }]}
            onPress={handleSubmit}
            disabled={submitting}
            activeOpacity={0.85}
          >
            {submitting ? (
              <ActivityIndicator color={COLORS.white} />
            ) : (
              <>
                <Icon name="send" size={20} color={COLORS.white} />
                <Text style={styles.submitText}>إرسال الطلب</Text>
              </>
            )}
          </TouchableOpacity>

          <View style={styles.infoBox}>
            <Icon name="information-outline" size={18} color={COLORS.primary} />
            <Text style={styles.infoText}>
              سيتم مراجعة طلبك من قبل الإدارة خلال 24 ساعة وستصلك إشعار بالحالة.
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  content: { padding: SPACING.md, gap: SPACING.md, paddingBottom: SPACING.xxl * 2 },
  tabRow: {
    flexDirection: 'row', backgroundColor: COLORS.card,
    borderRadius: RADIUS.pill, padding: 4, ...SHADOW.sm,
  },
  tab: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 8, paddingVertical: 12, borderRadius: RADIUS.pill,
  },
  tabActive: { backgroundColor: COLORS.primary },
  tabText: { fontSize: FONTS.size.md, fontWeight: FONTS.weight.semibold, color: COLORS.primary },
  tabTextActive: { color: COLORS.white },
  label: {
    fontSize: FONTS.size.sm, fontWeight: FONTS.weight.bold,
    color: COLORS.text, marginTop: 4,
  },
  typeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  typeBtn: {
    width: '30%', aspectRatio: 1.4, backgroundColor: COLORS.card,
    borderRadius: RADIUS.md, alignItems: 'center', justifyContent: 'center',
    gap: 4, borderWidth: 1.5, borderColor: COLORS.border,
  },
  typeBtnActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  typeText: { fontSize: FONTS.size.xs, fontWeight: FONTS.weight.semibold, color: COLORS.primary },
  typeTextActive: { color: COLORS.white },
  photosRow: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  photoTile: { width: 80, height: 80, borderRadius: RADIUS.md, overflow: 'hidden', position: 'relative' },
  photo: { width: '100%', height: '100%' },
  photoRemove: {
    position: 'absolute', top: 4, left: 4,
    width: 22, height: 22, borderRadius: 11,
    backgroundColor: 'rgba(0,0,0,0.6)',
    alignItems: 'center', justifyContent: 'center',
  },
  photoAdd: {
    width: 80, height: 80, borderRadius: RADIUS.md, borderWidth: 1.5,
    borderColor: COLORS.primary, borderStyle: 'dashed',
    alignItems: 'center', justifyContent: 'center', gap: 2,
  },
  photoAddText: { fontSize: 10, color: COLORS.primary, fontWeight: FONTS.weight.semibold },
  input: {
    backgroundColor: COLORS.card, borderRadius: RADIUS.md,
    paddingHorizontal: 14, paddingVertical: 12,
    fontSize: FONTS.size.md, color: COLORS.text,
    borderWidth: 1, borderColor: COLORS.border,
  },
  textarea: { minHeight: 100, textAlignVertical: 'top' },
  row2: { flexDirection: 'row', gap: SPACING.sm },
  submitBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 10, backgroundColor: COLORS.primary,
    paddingVertical: 16, borderRadius: RADIUS.lg, marginTop: SPACING.md,
    ...SHADOW.md,
  },
  submitText: { color: COLORS.white, fontSize: FONTS.size.lg, fontWeight: FONTS.weight.bold },
  infoBox: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: '#EBF5FB', padding: SPACING.md, borderRadius: RADIUS.md, marginTop: SPACING.sm,
  },
  infoText: { flex: 1, fontSize: FONTS.size.sm, color: COLORS.primaryDark, lineHeight: 20 },
});
