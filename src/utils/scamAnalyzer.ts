export type VerdictLevel = 'HIGH_RISK' | 'SUSPICIOUS' | 'LIKELY_SAFE';

export type ScamCategory =
  | 'Bank / KYC'
  | 'Courier / Parcel'
  | 'Job / Offer'
  | 'Government / Authority'
  | 'Payment / Ad'
  | 'Safe Official Site'
  | 'General Link / Message';

export interface RiskReason {
  id: string;
  title: string;
  detail: string;
  easyDetail: string;
  severity: 'high' | 'medium' | 'info';
  source: 'url' | 'text';
}

export interface ActionStep {
  text: string;
  easyText: string;
}

export interface InspectedUrl {
  raw: string;
  normalized: string;
  protocol: string;
  hostname: string;
  subdomain: string;
  registeredDomain: string;
  tld: string;
  path: string;
  isIpAddress: boolean;
  isShortener: boolean;
  isOfficial: boolean;
  officialBrand?: string;
  impersonatedBrand?: string;
  flags: string[];
}

export interface AiSecondOpinion {
  explanation: string;
  easyExplanation: string;
  watchOutFor: string;
  adjustedTone: 'confirms_risk' | 'adds_caution' | 'confirms_safe';
}

export interface AnalysisResult {
  input: string;
  verdict: VerdictLevel;
  verdictLabel: 'HIGH SCAM RISK' | 'SUSPICIOUS' | 'LIKELY SAFE';
  score: number;
  category: ScamCategory;
  summary: string;
  easySummary: string;
  reasons: RiskReason[];
  nextSteps: ActionStep[];
  urls: InspectedUrl[];
  warningMessage: string;
  readAloudText: string;
  easyReadAloudText: string;
  aiInsight?: AiSecondOpinion;
  analyzedAt: string;
}

interface BrandEntry {
  name: string;
  category: Exclude<ScamCategory, 'Safe Official Site' | 'General Link / Message'>;
  keywords: string[];
  officialDomains: string[];
}

const KNOWN_BRANDS: BrandEntry[] = [
  {
    name: 'State Bank of India (SBI)',
    category: 'Bank / KYC',
    keywords: ['sbi', 'onlinesbi', 'yonosbi', 'yono', 'statebank'],
    officialDomains: ['sbi.co.in', 'onlinesbi.sbi', 'sbicard.com', 'sbi.co'],
  },
  {
    name: 'HDFC Bank',
    category: 'Bank / KYC',
    keywords: ['hdfc', 'hdfcbank'],
    officialDomains: ['hdfcbank.com', 'hdfc.com', 'hdfcsec.com'],
  },
  {
    name: 'ICICI Bank',
    category: 'Bank / KYC',
    keywords: ['icici', 'icicibank', 'imobile'],
    officialDomains: ['icicibank.com', 'icicidirect.com'],
  },
  {
    name: 'Axis Bank',
    category: 'Bank / KYC',
    keywords: ['axisbank'],
    officialDomains: ['axisbank.com'],
  },
  {
    name: 'Kotak Mahindra Bank',
    category: 'Bank / KYC',
    keywords: ['kotak', 'kotakbank'],
    officialDomains: ['kotak.com', 'kotak.bank.in'],
  },
  {
    name: 'Punjab National Bank (PNB)',
    category: 'Bank / KYC',
    keywords: ['pnbindia', 'pnbnet'],
    officialDomains: ['pnbindia.in', 'netpnb.com'],
  },
  {
    name: 'Paytm',
    category: 'Payment / Ad',
    keywords: ['paytm'],
    officialDomains: ['paytm.com', 'paytmbank.com'],
  },
  {
    name: 'PhonePe',
    category: 'Payment / Ad',
    keywords: ['phonepe'],
    officialDomains: ['phonepe.com'],
  },
  {
    name: 'Google Pay',
    category: 'Payment / Ad',
    keywords: ['gpay', 'googlepay'],
    officialDomains: ['pay.google.com', 'google.com'],
  },
  {
    name: 'PayPal',
    category: 'Payment / Ad',
    keywords: ['paypal'],
    officialDomains: ['paypal.com'],
  },
  {
    name: 'NPCI / UPI',
    category: 'Payment / Ad',
    keywords: ['npci', 'bhimupi'],
    officialDomains: ['npci.org.in'],
  },
  {
    name: 'India Post',
    category: 'Courier / Parcel',
    keywords: ['indiapost', 'speedpost'],
    officialDomains: ['indiapost.gov.in'],
  },
  {
    name: 'Blue Dart',
    category: 'Courier / Parcel',
    keywords: ['bluedart'],
    officialDomains: ['bluedart.com'],
  },
  {
    name: 'DTDC',
    category: 'Courier / Parcel',
    keywords: ['dtdc'],
    officialDomains: ['dtdc.in', 'dtdc.com'],
  },
  {
    name: 'Delhivery',
    category: 'Courier / Parcel',
    keywords: ['delhivery'],
    officialDomains: ['delhivery.com'],
  },
  {
    name: 'FedEx',
    category: 'Courier / Parcel',
    keywords: ['fedex'],
    officialDomains: ['fedex.com'],
  },
  {
    name: 'DHL',
    category: 'Courier / Parcel',
    keywords: ['dhl'],
    officialDomains: ['dhl.com'],
  },
  {
    name: 'Reserve Bank of India (RBI)',
    category: 'Government / Authority',
    keywords: ['rbi', 'reservebank'],
    officialDomains: ['rbi.org.in'],
  },
  {
    name: 'Income Tax Department',
    category: 'Government / Authority',
    keywords: ['incometax', 'efiling', 'itrrefund'],
    officialDomains: ['incometax.gov.in', 'incometaxindia.gov.in'],
  },
  {
    name: 'UIDAI (Aadhaar)',
    category: 'Government / Authority',
    keywords: ['uidai', 'myaadhaar', 'aadhaar'],
    officialDomains: ['uidai.gov.in'],
  },
  {
    name: 'National Cyber Crime Portal',
    category: 'Government / Authority',
    keywords: ['cybercrime', 'cybercell', 'sancharsaathi', 'chakshu'],
    officialDomains: ['cybercrime.gov.in', 'sancharsaathi.gov.in'],
  },
  {
    name: 'Parivahan / eChallan',
    category: 'Government / Authority',
    keywords: ['parivahan', 'echallan', 'vahan'],
    officialDomains: ['parivahan.gov.in'],
  },
  {
    name: 'EPFO',
    category: 'Government / Authority',
    keywords: ['epfo', 'epfindia'],
    officialDomains: ['epfindia.gov.in'],
  },
  {
    name: 'TRAI',
    category: 'Government / Authority',
    keywords: ['trai'],
    officialDomains: ['trai.gov.in'],
  },
  {
    name: 'TCS',
    category: 'Job / Offer',
    keywords: ['tcsion', 'tcscareers', 'nextstep'],
    officialDomains: ['tcs.com', 'tcsion.com'],
  },
  {
    name: 'Infosys',
    category: 'Job / Offer',
    keywords: ['infosys'],
    officialDomains: ['infosys.com'],
  },
  {
    name: 'Wipro',
    category: 'Job / Offer',
    keywords: ['wipro'],
    officialDomains: ['wipro.com'],
  },
  {
    name: 'Amazon',
    category: 'Payment / Ad',
    keywords: ['amazon', 'amzn'],
    officialDomains: ['amazon.in', 'amazon.com'],
  },
  {
    name: 'Flipkart',
    category: 'Payment / Ad',
    keywords: ['flipkart'],
    officialDomains: ['flipkart.com'],
  },
  {
    name: 'Google',
    category: 'General Link / Message' as never,
    keywords: ['google'],
    officialDomains: ['google.com', 'google.co.in'],
  },
];

const URL_SHORTENERS = new Set([
  'bit.ly',
  'tinyurl.com',
  't.co',
  'rb.gy',
  'cutt.ly',
  'shorturl.at',
  'is.gd',
  'ow.ly',
  'buff.ly',
  'rebrand.ly',
  'tiny.cc',
  's.id',
  't.ly',
  'v.gd',
  'clck.ru',
  'bit.do',
  'lnkd.in',
]);

const HIGH_RISK_TLDS = new Set([
  'xyz',
  'top',
  'click',
  'loan',
  'buzz',
  'tk',
  'ml',
  'ga',
  'cf',
  'gq',
  'vip',
  'icu',
  'online',
  'site',
  'info',
  'shop',
  'cc',
  'pw',
  'work',
  'live',
  'rest',
  'quest',
  'cfd',
  'sbs',
  'bond',
  'bar',
  'cyou',
]);

const MULTI_PART_TLDS = new Set([
  'co.in',
  'gov.in',
  'nic.in',
  'org.in',
  'ac.in',
  'edu.in',
  'res.in',
  'net.in',
  'bank.in',
  'co.uk',
  'gov.uk',
  'org.uk',
  'com.au',
  'co.jp',
]);

const OFFICIAL_GOV_SUFFIXES = ['.gov.in', '.nic.in', '.gov', '.rbi.org.in'];

const SUSPICIOUS_URL_TERMS = [
  'kyc',
  'verify',
  'verification',
  'pan-update',
  'panupdate',
  'update-kyc',
  're-kyc',
  'rekyc',
  'suspend',
  'blocked',
  'unblock',
  'reactivate',
  'customs',
  'redelivery',
  'parcel-fee',
  'pay-fee',
  'challan',
  'digital-arrest',
  'warrant',
  'cbi',
  'refund',
  'claim',
  'reward',
  'lottery',
  'bonus',
  'otp',
  'signin',
  'netbanking',
  'secure-login',
  'webscr',
  'aadhaar',
  'registration-fee',
];

function normalizeHomoglyphs(input: string): string {
  return input
    .toLowerCase()
    .replace(/0/g, 'o')
    .replace(/1/g, 'l')
    .replace(/3/g, 'e')
    .replace(/4/g, 'a')
    .replace(/5/g, 's')
    .replace(/7/g, 't')
    .replace(/8/g, 'b')
    .replace(/rn/g, 'm')
    .replace(/vv/g, 'w');
}

export function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const dp: number[] = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= n; j++) {
      const temp = dp[j];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + cost);
      prev = temp;
    }
  }
  return dp[n];
}

function splitHostname(hostname: string): {
  subdomain: string;
  registeredDomain: string;
  tld: string;
  sld: string;
} {
  const clean = hostname.toLowerCase().replace(/\.$/, '');
  const parts = clean.split('.');
  if (parts.length <= 1) {
    return { subdomain: '', registeredDomain: clean, tld: '', sld: clean };
  }
  const lastTwo = parts.slice(-2).join('.');
  if (MULTI_PART_TLDS.has(lastTwo) && parts.length >= 3) {
    const tld = lastTwo;
    const sld = parts[parts.length - 3];
    const registeredDomain = `${sld}.${tld}`;
    const subdomain = parts.slice(0, -3).join('.');
    return { subdomain, registeredDomain, tld, sld };
  }
  const tld = parts[parts.length - 1];
  const sld = parts[parts.length - 2];
  const registeredDomain = `${sld}.${tld}`;
  const subdomain = parts.slice(0, -2).join('.');
  return { subdomain, registeredDomain, tld, sld };
}

function isIpv4(hostname: string): boolean {
  const match = hostname.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (!match) return false;
  return match.slice(1).every((oct) => Number(oct) >= 0 && Number(oct) <= 255);
}

export function extractUrls(text: string): string[] {
  const found = new Set<string>();
  const urlRegex =
    /(?:https?:\/\/[^\s<>"')\]}]+|(?:www\.)?[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*\.(?:com|in|org|net|gov|edu|sbi|co|io|ai|app|xyz|top|click|loan|buzz|tk|ml|ga|cf|gq|vip|icu|online|site|info|shop|cc|pw|ly|gy|gd|me|id|ru|do|uk|au|work|live|rest|quest|cfd|sbs|bond|bar|cyou|at)(?:\/[^\s<>"')\]}]*)?|\b\d{1,3}(?:\.\d{1,3}){3}(?::\d{2,5})?(?:\/[^\s<>"')\]}]*)?)/gi;

  let match: RegExpExecArray | null;
  while ((match = urlRegex.exec(text)) !== null) {
    let candidate = match[0].replace(/[.,;:!?)]+$/, '');
    // Skip email addresses (preceded immediately by @)
    const startIdx = match.index;
    if (startIdx > 0 && text[startIdx - 1] === '@') {
      continue;
    }
    // Skip plain decimal numbers like 10.50.00
    if (/^\d+\.\d+\.\d+\.\d+/.test(candidate)) {
      const hostPart = candidate.split(/[/:]/)[0];
      if (!isIpv4(hostPart)) continue;
    }
    // Avoid false positives like "Rs.500" or "e.g."
    if (/^(rs|mr|ms|dr|no|st)\./i.test(candidate)) continue;
    if (candidate.length >= 4) {
      found.add(candidate);
    }
  }
  return Array.from(found);
}

function addReason(
  reasons: RiskReason[],
  reason: RiskReason,
  points: number,
  scoreRef: { value: number }
) {
  if (reasons.some((r) => r.id === reason.id)) return;
  reasons.push(reason);
  scoreRef.value += points;
}

function detectOfficialDomain(hostname: string, registeredDomain: string): BrandEntry | undefined {
  for (const brand of KNOWN_BRANDS) {
    for (const official of brand.officialDomains) {
      if (
        hostname === official ||
        hostname.endsWith(`.${official}`) ||
        registeredDomain === official
      ) {
        return brand;
      }
    }
  }
  return undefined;
}

function detectBrandImpersonation(
  hostname: string,
  subdomain: string,
  sld: string,
  registeredDomain: string
): { brand: BrandEntry; mode: 'subdomain' | 'keyword' | 'typosquat' } | undefined {
  const lowerHost = hostname.toLowerCase();
  const normalizedSld = normalizeHomoglyphs(sld);
  const compactSld = normalizedSld.replace(/[^a-z]/g, '');

  for (const brand of KNOWN_BRANDS) {
    // Check official domains first
    if (brand.officialDomains.some((d) => lowerHost === d || lowerHost.endsWith(`.${d}`))) {
      return undefined;
    }
    // 1. Deceptive subdomain carrying official domain or brand
    const lowerSub = subdomain.toLowerCase();
    for (const official of brand.officialDomains) {
      if (lowerSub.includes(official) || lowerSub.includes(official.split('.')[0])) {
        if (official.split('.')[0].length >= 3) {
          return { brand, mode: 'subdomain' };
        }
      }
    }
    for (const kw of brand.keywords) {
      if (kw.length >= 3 && lowerSub.split(/[.-]/).includes(kw)) {
        return { brand, mode: 'subdomain' };
      }
    }

    // 2. Exact homoglyph / lookalike typosquatting check first
    for (const official of brand.officialDomains) {
      const officialSld = official.split('.')[0];
      if (officialSld.length >= 4 && compactSld.length >= 4) {
        if (compactSld === officialSld && registeredDomain !== official) {
          return { brand, mode: 'typosquat' };
        }
        const dist = levenshtein(compactSld, officialSld);
        if (dist > 0 && dist <= (officialSld.length >= 7 ? 2 : 1)) {
          return { brand, mode: 'typosquat' };
        }
      }
    }

    // 3. Extra keyword inside registered domain (e.g., sbi-kyc-update.xyz)
    for (const kw of brand.keywords) {
      if (kw.length >= 4 && (sld.includes(kw) || normalizedSld.includes(kw))) {
        return { brand, mode: 'keyword' };
      }
      if (kw.length === 3) {
        const tokens = sld.split('-');
        if (tokens.includes(kw) || tokens.some((t) => normalizeHomoglyphs(t) === kw)) {
          return { brand, mode: 'keyword' };
        }
      }
    }
  }
  return undefined;
}

interface CategoryVotes {
  'Bank / KYC': number;
  'Courier / Parcel': number;
  'Job / Offer': number;
  'Government / Authority': number;
  'Payment / Ad': number;
}

export function analyzeMessage(rawInput: string): AnalysisResult {
  const input = rawInput.trim();
  const lower = input.toLowerCase();
  const reasons: RiskReason[] = [];
  const scoreRef = { value: 0 };
  const votes: CategoryVotes = {
    'Bank / KYC': 0,
    'Courier / Parcel': 0,
    'Job / Offer': 0,
    'Government / Authority': 0,
    'Payment / Ad': 0,
  };

  const rawUrls = extractUrls(input);
  const inspectedUrls: InspectedUrl[] = [];
  let hasOfficialUrl = false;
  let hasNonOfficialUrl = false;

  for (const raw of rawUrls) {
    const hasProtocol = /^https?:\/\//i.test(raw);
    const normalized = hasProtocol ? raw : `https://${raw}`;
    let parsed: URL;
    try {
      parsed = new URL(normalized);
    } catch {
      continue;
    }

    const hostname = parsed.hostname.toLowerCase();
    const isIpAddress = isIpv4(hostname);
    const { subdomain, registeredDomain, tld, sld } = isIpAddress
      ? { subdomain: '', registeredDomain: hostname, tld: '', sld: hostname }
      : splitHostname(hostname);
    const path = `${parsed.pathname === '/' ? '' : parsed.pathname}${parsed.search}`;
    const flags: string[] = [];

    const officialBrand = detectOfficialDomain(hostname, registeredDomain);
    const isGovDomain = OFFICIAL_GOV_SUFFIXES.some(
      (s) => hostname === s.slice(1) || hostname.endsWith(s)
    );
    const isShortener = URL_SHORTENERS.has(registeredDomain) || URL_SHORTENERS.has(hostname);
    const isOfficial = Boolean(officialBrand || isGovDomain) && !isShortener && !isIpAddress;

    if (isOfficial) {
      hasOfficialUrl = true;
    } else {
      hasNonOfficialUrl = true;
    }

    // Check IP-based URL
    if (isIpAddress) {
      flags.push('Raw IP address');
      addReason(
        reasons,
        {
          id: 'url-ip',
          title: 'Uses a raw number address instead of a real website name',
          detail: `The link points directly to an IP address (${hostname}). Real banks, couriers, and government portals always use a named official domain.`,
          easyDetail: 'Real websites have a name, not just numbers. This link hides behind numbers.',
          severity: 'high',
          source: 'url',
        },
        45,
        scoreRef
      );
    }

    // Check @ symbol credential redirect trick
    if (raw.includes('@') && parsed.username) {
      flags.push('Hidden redirect (@)');
      addReason(
        reasons,
        {
          id: 'url-at-trick',
          title: 'Uses a deceptive "@" symbol to disguise the destination',
          detail: `Everything before "@" is ignored by browsers; this link actually opens "${registeredDomain}".`,
          easyDetail: 'This link uses an "@" trick to look like one site while sending you to another.',
          severity: 'high',
          source: 'url',
        },
        40,
        scoreRef
      );
    }

    // Check punycode / lookalike internationalized domain
    if (hostname.includes('xn--')) {
      flags.push('Lookalike punycode');
      addReason(
        reasons,
        {
          id: 'url-punycode',
          title: 'Hidden lookalike characters in the web address',
          detail: `The domain "${hostname}" uses encoded lookalike characters often abused to mimic trusted brands.`,
          easyDetail: 'This web address uses sneaky lookalike letters to pretend to be a real site.',
          severity: 'high',
          source: 'url',
        },
        38,
        scoreRef
      );
    }

    // Check URL shortener
    if (isShortener) {
      flags.push('Shortened link');
      addReason(
        reasons,
        {
          id: 'url-shortener',
          title: 'Shortened link hides the real destination',
          detail: `"${registeredDomain}" hides where the link actually leads. Scammers use short links so you cannot inspect the website before tapping.`,
          easyDetail: 'This short link hides the real website name so you cannot tell who owns it.',
          severity: 'medium',
          source: 'url',
        },
        24,
        scoreRef
      );
    }

    // Check brand impersonation (only when not official)
    let impersonatedBrand: string | undefined;
    if (!isOfficial && !isIpAddress) {
      const imp = detectBrandImpersonation(hostname, subdomain, sld, registeredDomain);
      if (imp) {
        impersonatedBrand = imp.brand.name;
        if (imp.brand.category in votes) {
          votes[imp.brand.category as keyof CategoryVotes] += 4;
        }
        if (imp.mode === 'subdomain') {
          flags.push(`Deceptive subdomain (${imp.brand.name})`);
          addReason(
            reasons,
            {
              id: `url-sub-${imp.brand.name}`,
              title: `Tricky web address pretending to be ${imp.brand.name}`,
              detail: `It puts "${subdomain}" at the front to look official, but the real owner of this website is "${registeredDomain}" — NOT ${imp.brand.officialDomains[0]}.`,
              easyDetail: `This link puts ${imp.brand.name} at the start to fool you, but it really belongs to ${registeredDomain}.`,
              severity: 'high',
              source: 'url',
            },
            52,
            scoreRef
          );
        } else if (imp.mode === 'typosquat') {
          flags.push(`Lookalike spelling (${imp.brand.name})`);
          addReason(
            reasons,
            {
              id: `url-typo-${imp.brand.name}`,
              title: `Misspelled lookalike address mimicking ${imp.brand.name}`,
              detail: `"${registeredDomain}" looks almost like the real site (${imp.brand.officialDomains[0]}), with subtle swapped letters or numbers.`,
              easyDetail: `The spelling of "${registeredDomain}" is fake. It copies ${imp.brand.name} to trick you.`,
              severity: 'high',
              source: 'url',
            },
            55,
            scoreRef
          );
        } else {
          flags.push(`Unofficial ${imp.brand.name} domain`);
          addReason(
            reasons,
            {
              id: `url-kw-${imp.brand.name}`,
              title: `Uses "${imp.brand.name}" inside an unofficial web address`,
              detail: `"${registeredDomain}" adds extra words around the brand name. The official website is ${imp.brand.officialDomains[0]}.`,
              easyDetail: `This is NOT the real ${imp.brand.name} website. The real site is ${imp.brand.officialDomains[0]}.`,
              severity: 'high',
              source: 'url',
            },
            44,
            scoreRef
          );
        }
      }
    }

    // Check high-risk TLD
    if (!isOfficial && tld && HIGH_RISK_TLDS.has(tld)) {
      flags.push(`High-risk .${tld} ending`);
      addReason(
        reasons,
        {
          id: 'url-risky-tld',
          title: `Unusual website ending (.${tld}) frequently used in scams`,
          detail: `Banks, delivery companies, and government offices rarely send account notices from low-cost ".${tld}" domains like "${registeredDomain}".`,
          easyDetail: `The website ends in ".${tld}". Scammers often buy these cheap names for fake pages.`,
          severity: 'medium',
          source: 'url',
        },
        18,
        scoreRef
      );
    }

    // Check excessive subdomains or hyphens
    if (!isOfficial && !isIpAddress) {
      const subParts = subdomain ? subdomain.split('.').filter(Boolean) : [];
      if (subParts.length >= 2) {
        flags.push('Many subdomains');
        addReason(
          reasons,
          {
            id: 'url-deep-sub',
            title: 'Long, multi-part web address designed to confuse readers',
            detail: `The link has ${subParts.length} extra prefixes before the real domain "${registeredDomain}", which pushes the true owner out of view on phone screens.`,
            easyDetail: 'This web address is extra long to hide the real site name on small phone screens.',
            severity: 'medium',
            source: 'url',
          },
          15,
          scoreRef
        );
      }
      const hyphenCount = (sld.match(/-/g) || []).length;
      if (hyphenCount >= 2) {
        flags.push('Multiple hyphens');
        addReason(
          reasons,
          {
            id: 'url-hyphens',
            title: 'Website name contains several hyphens',
            detail: `"${registeredDomain}" strings multiple words together with hyphens — a common pattern for freshly created phishing links.`,
            easyDetail: 'Fake sites often join words with dashes, like "bank-kyc-update".',
            severity: 'medium',
            source: 'url',
          },
          14,
          scoreRef
        );
      }
    }

    // Check direct APK download
    if (/\.apk(\?|$)/i.test(path)) {
      flags.push('Direct APK app file');
      addReason(
        reasons,
        {
          id: 'url-apk',
          title: 'Tries to download an Android app (.apk) outside the Play Store',
          detail: 'Scammers send fake bank, courier, or e-Challan APK files that can silently read your SMS OTPs and steal money.',
          easyDetail: 'NEVER download an app from a text link. It can spy on your phone and steal OTPs.',
          severity: 'high',
          source: 'url',
        },
        45,
        scoreRef
      );
    }

    // Check suspicious path / query terms on non-official sites
    if (!isOfficial) {
      const fullCheck = `${sld}/${path}`.toLowerCase();
      const matchedTerms = SUSPICIOUS_URL_TERMS.filter((t) => fullCheck.includes(t));
      if (matchedTerms.length > 0) {
        flags.push(`Sensitive link words: ${matchedTerms.slice(0, 2).join(', ')}`);
        addReason(
          reasons,
          {
            id: 'url-suspicious-path',
            title: 'Link address mentions sensitive account or payment actions',
            detail: `This unverified address includes trigger words (${matchedTerms
              .slice(0, 3)
              .map((w) => `"${w}"`)
              .join(', ')}) commonly used on fake login or fee-collection pages.`,
            easyDetail: 'The link mentions updating details, fees, or account blocks on an unverified site.',
            severity: matchedTerms.length >= 2 ? 'high' : 'medium',
            source: 'url',
          },
          matchedTerms.length >= 2 ? 20 : 12,
          scoreRef
        );
      }
    }

    // Check explicit insecure http://
    if (/^http:\/\//i.test(raw) && !isOfficial) {
      flags.push('Not encrypted (http://)');
      addReason(
        reasons,
        {
          id: 'url-http',
          title: 'Insecure connection (starts with http://, not https://)',
          detail: 'Any password, card number, or OTP entered on an unencrypted http:// link is unsafe.',
          easyDetail: 'This link is not locked with "https://". Do not type any private details here.',
          severity: 'medium',
          source: 'url',
        },
        12,
        scoreRef
      );
    }

    // Check non-standard port
    if (parsed.port && parsed.port !== '80' && parsed.port !== '443') {
      flags.push(`Unusual port :${parsed.port}`);
      addReason(
        reasons,
        {
          id: 'url-port',
          title: `Uses an unusual server port (:${parsed.port})`,
          detail: 'Legitimate banking, parcel, and government websites do not use extra port numbers in customer links.',
          easyDetail: 'Real websites do not have extra port numbers at the end of their name.',
          severity: 'medium',
          source: 'url',
        },
        18,
        scoreRef
      );
    }

    inspectedUrls.push({
      raw,
      normalized,
      protocol: hasProtocol ? parsed.protocol.replace(':', '') : 'https (assumed)',
      hostname,
      subdomain,
      registeredDomain,
      tld,
      path,
      isIpAddress,
      isShortener,
      isOfficial,
      officialBrand: officialBrand?.name ?? (isGovDomain ? 'Official Government Domain' : undefined),
      impersonatedBrand,
      flags,
    });
  }

  // ---- Message Text Forensics (Stage 01: The Approach) ----

  // Bank / KYC claims
  const hasBankClaim =
    /\b(kyc|re-?kyc|bank account|netbanking|debit card|credit card|pan card|yono|sbi|hdfc|icici|axis bank|kotak|pnb|atm card|account holder)\b/i.test(
      lower
    );
  if (hasBankClaim) {
    votes['Bank / KYC'] += 3;
  }

  // Courier / Parcel claims
  const hasCourierClaim =
    /\b(parcel|courier|package|shipment|india post|speed post|blue ?dart|dtdc|delhivery|fedex|dhl|delivery attempt|redelivery|customs duty|customs clearance|incomplete address|warehouse|consignment)\b/i.test(
      lower
    );
  if (hasCourierClaim) {
    votes['Courier / Parcel'] += 3;
  }

  // Government / Police / Digital arrest claims
  const hasGovClaim =
    /\b(police|mumbai police|delhi police|cyber cell|cyber crime|cbi|ed notice|enforcement directorate|ncb|narcotics|trai|rbi|income tax|ministry|supreme court|high court|magistrate|government of india|aadhaar|uidai|challan|e-?challan|parivahan|epfo)\b/i.test(
      lower
    );
  if (hasGovClaim) {
    votes['Government / Authority'] += 3;
  }

  // Job / Internship offer claims
  const hasJobClaim =
    /\b(job offer|internship|shortlisted|hiring|work from home|part[- ]time|daily income|earn rs|earn ₹|guaranteed job|placement|hr department|offer letter|interview|prepaid task|like youtube|telegram task|tcs|infosys|wipro)\b/i.test(
      lower
    );
  if (hasJobClaim) {
    votes['Job / Offer'] += 3;
  }

  // Payment / Ad / Lottery claims
  const hasPaymentClaim =
    /\b(upi|paytm|phonepe|gpay|google pay|cashback|lottery|won ₹|won rs|prize money|gift voucher|lucky draw|reward points|redeem points|investment|double your money|crypto|stock tip)\b/i.test(
      lower
    );
  if (hasPaymentClaim) {
    votes['Payment / Ad'] += 2;
  }

  // Digital Arrest / Legal threat trigger
  const hasDigitalArrest =
    /\b(digital arrest|arrest warrant|fir filed|fir registered|money laundering|illegal parcel|drugs found|stay on video|skype call|whatsapp video call|legal action within|sim (card )?(will be )?disconnected|number (will be )?blocked in \d+|court summons|non-bailable)\b/i.test(
      lower
    );
  if (hasDigitalArrest) {
    votes['Government / Authority'] += 4;
    addReason(
      reasons,
      {
        id: 'text-digital-arrest',
        title: 'Uses arrest or legal threat tactics ("Digital Arrest" scam pattern)',
        detail:
          'Indian police, CBI, RBI, and TRAI NEVER conduct "digital arrests" over WhatsApp, SMS, or video call, nor demand urgent verification through links.',
        easyDetail:
          'Police NEVER arrest people by phone or video call. Threatening words are a classic scam trick.',
        severity: 'high',
        source: 'text',
      },
      40,
      scoreRef
    );
  }

  // Urgency & Panic triggers
  const urgencyMatches = lower.match(
    /\b(immediately|urgent|urgently|within \d+ ?(hours?|hrs?|minutes?|mins?)|today only|expires? today|expiring soon|last warning|final warning|final notice|last chance|act now|will be blocked|will be suspended|will be deactivated|will be frozen|account suspended|account blocked|terminated|avoid penalty|right now|asap)\b/gi
  );
  if (urgencyMatches && urgencyMatches.length > 0 && !(hasOfficialUrl && !hasNonOfficialUrl)) {
    const isStrong = urgencyMatches.length >= 2;
    addReason(
      reasons,
      {
        id: 'text-urgency',
        title: 'Creates artificial panic and rush deadlines',
        detail: `The message pressures you with urgent phrases (${Array.from(
          new Set(urgencyMatches.map((m) => `"${m.toLowerCase()}"`))
        )
          .slice(0, 3)
          .join(', ')}) so you act before checking with someone you trust.`,
        easyDetail: 'This message tries to scare and rush you. Real offices give you time to check.',
        severity: isStrong ? 'high' : 'medium',
        source: 'text',
      },
      isStrong ? 24 : 16,
      scoreRef
    );
  }

  // Secrecy / Isolation triggers
  const hasSecrecy =
    /\b(do not tell|don't tell|keep (it |this )?secret|strictly confidential|do not inform|don't inform|do not share with family|stay on the (line|call)|do not disconnect|do not cut the call|tell no one)\b/i.test(
      lower
    );
  if (hasSecrecy) {
    addReason(
      reasons,
      {
        id: 'text-secrecy',
        title: 'Pressures you to keep the message secret or isolated',
        detail: 'Asking you not to tell family or stay on the line is a major scam tactic used to stop others from warning you.',
        easyDetail: 'Never trust anyone who tells you to hide a message from your family.',
        severity: 'high',
        source: 'text',
      },
      30,
      scoreRef
    );
  }

  // Payment / Fee / Remote Access / OTP bait
  const hasFeeOrOtp =
    /\b(otp|cvv|mpin|atm pin|upi pin|registration fee|processing fee|security deposit|customs fee|customs duty|redelivery fee|re-delivery charge|small fee|pay rs\.?|pay ₹|₹ ?\d+|rs\.? ?\d+|transfer to safe account|refundable deposit|anydesk|teamviewer|quicksupport|rustdesk|screen share|download apk|install app)\b/i.test(
      lower
    );
  if (hasFeeOrOtp && !(hasOfficialUrl && !hasNonOfficialUrl)) {
    const mentionsFee =
      /\b(registration fee|processing fee|security deposit|customs fee|customs duty|redelivery fee|small fee|refundable deposit|transfer to safe account)\b/i.test(
        lower
      );
    const mentionsRemote = /\b(anydesk|teamviewer|quicksupport|rustdesk|screen share)\b/i.test(lower);
    addReason(
      reasons,
      {
        id: 'text-payment-bait',
        title: mentionsRemote
          ? 'Asks to install a screen-sharing app'
          : mentionsFee
          ? 'Demands an upfront fee or deposit via a message'
          : 'Asks for money, OTP, PIN, or card details',
        detail: mentionsRemote
          ? 'Apps like AnyDesk or TeamViewer let strangers control your entire phone and empty your bank account.'
          : mentionsFee
          ? 'Real employers do not charge registration fees for internships, and couriers/police never collect sudden fees through random SMS links.'
          : 'No bank, courier, or government official ever needs your OTP, PIN, CVV, or an urgent link payment.',
        easyDetail: mentionsRemote
          ? 'Do NOT install screen-sharing apps. They let strangers take over your phone.'
          : 'Do NOT pay any fee or share an OTP, PIN, or card number from a text message.',
        severity: mentionsRemote || mentionsFee ? 'high' : 'medium',
        source: 'text',
      },
      mentionsRemote ? 40 : mentionsFee ? 26 : 18,
      scoreRef
    );
  }

  // Too-good-to-be-true job / investment lure
  const hasTooGoodJob =
    /\b(earn (rs\.?|₹) ?\d{3,5} ?(\/|per )?(day|daily|hour)|without interview|no interview|guaranteed (job|income|return)|double your money|like youtube videos|telegram (channel|group|hr)|prepaid task|reward points (worth|expiring))\b/i.test(
      lower
    );
  if (hasTooGoodJob) {
    addReason(
      reasons,
      {
        id: 'text-lure',
        title: 'Promises easy money, guaranteed job, or expiring rewards',
        detail: 'Unusually easy income, "no interview" job offers, or Telegram task schemes are common lures that trick victims into paying fees.',
        easyDetail: 'If an offer sounds too easy or too good to be true, it is usually a scam.',
        severity: 'high',
        source: 'text',
      },
      26,
      scoreRef
    );
  }

  // Mismatch: Claims to be Government/Police/Bank, yet links to a non-official domain
  if (hasGovClaim && hasNonOfficialUrl && !hasOfficialUrl) {
    addReason(
      reasons,
      {
        id: 'mismatch-gov',
        title: 'Claims to be a government or police office, but link is NOT ".gov.in"',
        detail: `Official Indian government notices use verified ".gov.in", ".nic.in", or "rbi.org.in" websites. This message sends you to "${inspectedUrls[0]?.registeredDomain}".`,
        easyDetail: 'Real Indian government links end in ".gov.in". This link does not.',
        severity: 'high',
        source: 'url',
      },
      30,
      scoreRef
    );
  } else if (hasBankClaim && hasNonOfficialUrl && !hasOfficialUrl) {
    const alreadyFlaggedBrand = reasons.some(
      (r) => r.id.startsWith('url-kw-') || r.id.startsWith('url-sub-') || r.id.startsWith('url-typo-')
    );
    if (!alreadyFlaggedBrand) {
      addReason(
        reasons,
        {
          id: 'mismatch-bank',
          title: 'Mentions banking or KYC, but links to an unverified website',
          detail: `Banks never ask you to update KYC through unverified third-party links like "${inspectedUrls[0]?.registeredDomain}".`,
          easyDetail: 'This message talks about your bank, but the link is NOT an official bank site.',
          severity: 'high',
          source: 'url',
        },
        28,
        scoreRef
      );
    }
  } else if (hasCourierClaim && hasNonOfficialUrl && !hasOfficialUrl) {
    const alreadyFlaggedBrand = reasons.some(
      (r) => r.id.startsWith('url-kw-') || r.id.startsWith('url-sub-') || r.id.startsWith('url-typo-')
    );
    if (!alreadyFlaggedBrand) {
      addReason(
        reasons,
        {
          id: 'mismatch-courier',
          title: 'Talks about a parcel delivery, but uses an unverified website',
          detail: `Track parcels directly inside the official courier website or shopping app instead of "${inspectedUrls[0]?.registeredDomain}".`,
          easyDetail: 'The link does not match a known official delivery company.',
          severity: 'medium',
          source: 'url',
        },
        22,
        scoreRef
      );
    }
  }

  // If ONLY official verified domains and no high/medium text red flags
  const isCleanOfficial =
    hasOfficialUrl &&
    !hasNonOfficialUrl &&
    reasons.filter((r) => r.severity === 'high' || r.severity === 'medium').length === 0;

  let score = Math.min(100, Math.max(0, scoreRef.value));
  if (isCleanOfficial) {
    score = 5;
    const officialName = inspectedUrls.find((u) => u.officialBrand)?.officialBrand ?? 'an official website';
    reasons.push({
      id: 'official-verified',
      title: `Matches verified official domain (${inspectedUrls[0].registeredDomain})`,
      detail: `This address belongs to ${officialName}. No lookalike tricks, shorteners, or scam panic triggers were found.`,
      easyDetail: `This web address matches the real ${officialName}. No warning signs were found.`,
      severity: 'info',
      source: 'url',
    });
  } else if (reasons.length === 0) {
    score = rawUrls.length > 0 ? 12 : 8;
    reasons.push({
      id: 'no-obvious-flags',
      title: 'No obvious scam patterns detected in this text',
      detail:
        rawUrls.length > 0
          ? `We did not spot known phishing tricks on "${inspectedUrls[0].registeredDomain}", though it is not in our verified official bank/government list. Still double-check before entering passwords or money.`
          : 'No suspicious links, urgency threats, or fee requests were spotted. Always verify the sender if someone asks for money or personal details.',
      easyDetail: 'No obvious warning signs found. Still be careful before sharing passwords or money.',
      severity: 'info',
      source: 'text',
    });
  }

  // Sort reasons: high first, then medium, then info
  const severityOrder = { high: 0, medium: 1, info: 2 };
  reasons.sort((a, b) => severityOrder[a.severity] - severityOrder[b.severity]);

  // Verdict thresholds
  let verdict: VerdictLevel = 'LIKELY_SAFE';
  let verdictLabel: AnalysisResult['verdictLabel'] = 'LIKELY SAFE';
  if (score >= 60) {
    verdict = 'HIGH_RISK';
    verdictLabel = 'HIGH SCAM RISK';
  } else if (score >= 25) {
    verdict = 'SUSPICIOUS';
    verdictLabel = 'SUSPICIOUS';
  }

  // Determine category
  let category: ScamCategory = 'General Link / Message';
  if (isCleanOfficial) {
    category = 'Safe Official Site';
  } else {
    const sortedVotes = (Object.entries(votes) as [keyof CategoryVotes, number][]).sort(
      (a, b) => b[1] - a[1]
    );
    if (sortedVotes[0][1] > 0) {
      category = sortedVotes[0][0];
    }
  }

  const { summary, easySummary } = buildSummaries(verdict, category, inspectedUrls);
  const nextSteps = buildNextSteps(verdict, category, inspectedUrls);
  const warningMessage = buildWarningSummary(verdictLabel, score, category, reasons, inspectedUrls);
  const readAloudText = buildReadAloud(verdictLabel, score, summary, reasons, nextSteps, false);
  const easyReadAloudText = buildReadAloud(verdictLabel, score, easySummary, reasons, nextSteps, true);

  return {
    input,
    verdict,
    verdictLabel,
    score,
    category,
    summary,
    easySummary,
    reasons,
    nextSteps,
    urls: inspectedUrls,
    warningMessage,
    readAloudText,
    easyReadAloudText,
    analyzedAt: new Date().toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
    }),
  };
}

function buildSummaries(
  verdict: VerdictLevel,
  category: ScamCategory,
  urls: InspectedUrl[]
): { summary: string; easySummary: string } {
  const firstDomain = urls[0]?.registeredDomain;
  if (verdict === 'HIGH_RISK') {
    return {
      summary: `Stop and do not tap any link. This shows strong signs of a ${category.toLowerCase()} scam designed to rush you into sharing money or personal data.`,
      easySummary: 'STOP. This looks like a scam. Do NOT click the link, reply, or pay any money.',
    };
  }
  if (verdict === 'SUSPICIOUS') {
    return {
      summary: `Pause before tapping. We found warning signs common in ${category.toLowerCase()} scams. Verify directly through an official app or phone number first.`,
      easySummary: 'WAIT. Something looks odd here. Check with family or open the real app yourself first.',
    };
  }
  if (category === 'Safe Official Site' && firstDomain) {
    return {
      summary: `"${firstDomain}" matches a verified official website and no scam pressure tactics were found.`,
      easySummary: `This looks like the real website (${firstDomain}). No scam signs were found.`,
    };
  }
  return {
    summary: 'No common scam red flags were found, though automated checks cannot guarantee every message is safe.',
    easySummary: 'No clear scam signs were found. Still be careful before typing passwords or paying.',
  };
}

function buildNextSteps(
  verdict: VerdictLevel,
  category: ScamCategory,
  urls: InspectedUrl[]
): ActionStep[] {
  if (verdict === 'LIKELY_SAFE') {
    return [
      {
        text: 'Still confirm the address bar in your browser starts with "https://" and matches the exact domain after opening.',
        easyText: 'Check the web address starts with "https://" before typing anything.',
      },
      {
        text: 'Never share your OTP, ATM PIN, CVV, or UPI PIN with anyone calling or messaging you.',
        easyText: 'Never share your OTP or PIN with anyone.',
      },
      {
        text: 'If you received this unexpectedly asking for money, double-check with the sender on a known phone number.',
        easyText: 'If someone asks for money, call them first to be sure.',
      },
    ];
  }

  const steps: ActionStep[] = [
    {
      text: 'Do NOT tap the link, reply to the sender, download files, or enter any OTP, PIN, Aadhaar, or card details.',
      easyText: 'Do NOT click the link, reply, or share any OTP or card number.',
    },
  ];

  if (category === 'Bank / KYC') {
    steps.push({
      text: 'Close this message and open your official bank app directly (or call the customer care number printed on the back of your bank card).',
      easyText: 'Open your real bank app yourself, or call the number on the back of your ATM card.',
    });
  } else if (category === 'Courier / Parcel') {
    steps.push({
      text: 'Check your order status inside the shopping app where you bought it, or type the official courier website manually.',
      easyText: 'Open the shopping app where you ordered to check your parcel.',
    });
  } else if (category === 'Government / Authority') {
    steps.push({
      text: 'Remember: Indian Police, CBI, RBI, and TRAI NEVER conduct "digital arrests" or demand money on calls or SMS links. Hang up and call a family member.',
      easyText: 'Police NEVER arrest people on a call. Close the message and talk to your family.',
    });
  } else if (category === 'Job / Offer') {
    steps.push({
      text: 'Never pay a registration, laptop, or security fee for an interview or internship. Verify the role on the company’s official careers page.',
      easyText: 'Real jobs do NOT ask you to pay a fee. Check the company’s real website.',
    });
  } else {
    const hasShortener = urls.some((u) => u.isShortener);
    steps.push({
      text: hasShortener
        ? 'Do not tap shortened links from unknown numbers. Open the official website by typing its name yourself.'
        : 'Pause and ask a trusted family member or friend before taking any action on this message.',
      easyText: 'Show this message to a family member before doing anything.',
    });
  }

  steps.push({
    text: 'Block the sender and report the suspicious link on India’s Chakshu portal (sancharsaathi.gov.in). If money was already lost, call Helpline 1930 immediately or visit cybercrime.gov.in.',
    easyText: 'Block this number. If you lost money, call 1930 right away for help.',
  });

  return steps;
}

function buildWarningSummary(
  verdictLabel: string,
  score: number,
  category: ScamCategory,
  reasons: RiskReason[],
  urls: InspectedUrl[]
): string {
  const domainLine =
    urls.length > 0 ? `Link inspected: ${urls[0].registeredDomain} (do not click)\n` : '';
  const topReasons = reasons
    .slice(0, 3)
    .map((r) => `- ${r.title}`)
    .join('\n');

  return [
    `ApproachShield Safety Check: ${verdictLabel} (${score}/100)`,
    `Type: ${category}`,
    domainLine.trim(),
    '',
    'Key findings:',
    topReasons,
    '',
    verdictLabel === 'LIKELY SAFE'
      ? 'Reminder: Always double-check before sharing passwords, OTPs, or payments.'
      : 'Safety advice: Do NOT tap the link, pay fees, or share OTP/PIN. Report suspicious messages on sancharsaathi.gov.in (Chakshu) or call 1930 if money was lost.',
  ]
    .filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''))
    .join('\n');
}

function buildReadAloud(
  verdictLabel: string,
  score: number,
  summary: string,
  reasons: RiskReason[],
  steps: ActionStep[],
  easy: boolean
): string {
  const topReasons = reasons
    .slice(0, 3)
    .map((r, i) => `Reason ${i + 1}: ${easy ? r.easyDetail : r.title}.`)
    .join(' ');
  const topSteps = steps
    .slice(0, 3)
    .map((s, i) => `Step ${i + 1}: ${easy ? s.easyText : s.text}`)
    .join(' ');
  return `Safety result: ${verdictLabel}. Risk score is ${score} out of 100. ${summary} ${topReasons} What to do next. ${topSteps}`;
}
