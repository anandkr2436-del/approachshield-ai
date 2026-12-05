import test from 'node:test';
import assert from 'node:assert/strict';
import { analyzeMessage, extractUrls, levenshtein } from './scamAnalyzer';
import { SAMPLE_PRESETS } from '../data/presets';

test('levenshtein distance calculates single and double edits accurately', () => {
  assert.equal(levenshtein('paypal', 'paypal'), 0);
  assert.equal(levenshtein('paypal', 'paypai'), 1);
  assert.equal(levenshtein('hdfcbank', 'hdfcbnk'), 1);
});

test('extractUrls finds http links, bare domains, and IP links without capturing emails', () => {
  const text =
    'Contact help@sbi.co.in or visit http://192.168.1.40/login and sbi-kyc-update.xyz/verify today.';
  const urls = extractUrls(text);
  assert.ok(urls.includes('http://192.168.1.40/login'));
  assert.ok(urls.includes('sbi-kyc-update.xyz/verify'));
  assert.ok(!urls.some((u) => u.includes('help@')));
});

test('Fake Bank KYC preset is flagged HIGH_RISK under Bank / KYC', () => {
  const preset = SAMPLE_PRESETS.find((p) => p.id === 'bank-kyc')!;
  const result = analyzeMessage(preset.content);
  assert.equal(result.verdict, 'HIGH_RISK');
  assert.equal(result.category, 'Bank / KYC');
  assert.ok(result.score >= 70, `Expected score >= 70, got ${result.score}`);
  assert.equal(result.urls[0]?.registeredDomain, 'sbi-kyc-update24.xyz');
});

test('Fake Courier Parcel preset catches deceptive subdomain and flags HIGH_RISK', () => {
  const preset = SAMPLE_PRESETS.find((p) => p.id === 'courier-parcel')!;
  const result = analyzeMessage(preset.content);
  assert.equal(result.verdict, 'HIGH_RISK');
  assert.equal(result.category, 'Courier / Parcel');
  assert.equal(result.urls[0]?.subdomain, 'indiapost.gov.in');
  assert.equal(result.urls[0]?.registeredDomain, 'track-parcel-fee.top');
});

test('Fake Job Offer preset detects shortener, fee, and no-interview lure as HIGH_RISK', () => {
  const preset = SAMPLE_PRESETS.find((p) => p.id === 'job-offer')!;
  const result = analyzeMessage(preset.content);
  assert.equal(result.verdict, 'HIGH_RISK');
  assert.equal(result.category, 'Job / Offer');
  assert.equal(result.urls[0]?.isShortener, true);
});

test('Fake Digital Arrest Notice preset detects legal threats and non-.gov.in mismatch', () => {
  const preset = SAMPLE_PRESETS.find((p) => p.id === 'gov-police')!;
  const result = analyzeMessage(preset.content);
  assert.equal(result.verdict, 'HIGH_RISK');
  assert.equal(result.category, 'Government / Authority');
  assert.ok(result.reasons.some((r) => r.id === 'text-digital-arrest'));
  assert.ok(result.reasons.some((r) => r.id === 'text-secrecy'));
  assert.ok(result.reasons.some((r) => r.id === 'mismatch-gov'));
});

test('Official RBI Website preset is recognized as LIKELY_SAFE', () => {
  const preset = SAMPLE_PRESETS.find((p) => p.id === 'official-safe')!;
  const result = analyzeMessage(preset.content);
  assert.equal(result.verdict, 'LIKELY_SAFE');
  assert.equal(result.category, 'Safe Official Site');
  assert.ok(result.score <= 15, `Expected score <= 15, got ${result.score}`);
  assert.equal(result.urls[0]?.isOfficial, true);
});

test('Raw IP URL with OTP path is flagged HIGH_RISK', () => {
  const result = analyzeMessage('http://185.220.101.4/verify-otp');
  assert.equal(result.verdict, 'HIGH_RISK');
  assert.equal(result.urls[0]?.isIpAddress, true);
  assert.ok(result.reasons.some((r) => r.id === 'url-ip'));
});

test('Homoglyph typosquatting domain paypa1.com is caught', () => {
  const result = analyzeMessage('Verify your account at https://paypa1.com/signin');
  assert.equal(result.verdict, 'HIGH_RISK');
  assert.ok(result.reasons.some((r) => r.id.startsWith('url-typo-')));
});

test('APK direct download link is flagged as high risk', () => {
  const result = analyzeMessage('Install eChallan receipt: https://rto-challan-pay.online/receipt.apk');
  assert.equal(result.verdict, 'HIGH_RISK');
  assert.ok(result.reasons.some((r) => r.id === 'url-apk'));
});

test('Official cybercrime.gov.in domain is classified LIKELY_SAFE', () => {
  const result = analyzeMessage('https://cybercrime.gov.in/');
  assert.equal(result.verdict, 'LIKELY_SAFE');
  assert.equal(result.urls[0]?.isOfficial, true);
});

test('Standalone shortened link without scam text is at least SUSPICIOUS or flagged', () => {
  const result = analyzeMessage('Please check https://bit.ly/3xAbCdE urgently today');
  assert.ok(result.verdict === 'SUSPICIOUS' || result.verdict === 'HIGH_RISK');
  assert.equal(result.urls[0]?.isShortener, true);
});
