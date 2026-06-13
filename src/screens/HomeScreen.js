import React from 'react';
import WebViewScreen from '../components/WebViewScreen';
import { SITE } from '../services/site';

export default function HomeScreen() {
  return <WebViewScreen url={SITE.home} title="الرئيسية" />;
}
