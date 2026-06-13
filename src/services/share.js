import Share from 'react-native-share';
import { Linking, Alert } from 'react-native';

export async function shareUrl({ url, title = '', message = '' }) {
  try {
    await Share.open({
      title,
      message: message || url,
      url,
      failOnCancel: false,
    });
    return true;
  } catch (e) {
    return false;
  }
}

export async function shareApp() {
  return shareUrl({
    url: 'https://www.elwassit.info',
    title: 'تطبيق الوسيط',
    message: 'حمّل تطبيق الوسيط — منصة العقارات والخدمات في الجزائر\nhttps://www.elwassit.info',
  });
}

export async function shareProperty(item) {
  const url = item.url || `https://www.elwassit.info/index.php`;
  const title = item.title || 'عقار مميز';
  return shareUrl({
    url,
    title,
    message: `${title}\n${url}`,
  });
}

export function openExternal(url) {
  Linking.openURL(url).catch(() =>
    Alert.alert('تعذر الفتح', 'لا يمكن فتح الرابط الآن'),
  );
}
