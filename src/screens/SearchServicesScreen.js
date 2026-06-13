import React from 'react';
import WebViewScreen from '../components/WebViewScreen';
import { SITE } from '../services/site';

export default function SearchServicesScreen() {
  return <WebViewScreen url={SITE.searchServices} title="الخدمات" />;
}
