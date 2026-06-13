import React from 'react';
import WebViewScreen from '../components/WebViewScreen';
import { SITE } from '../services/site';

export default function SearchPropertiesScreen() {
  return <WebViewScreen url={SITE.searchProperties} title="العقارات" />;
}
