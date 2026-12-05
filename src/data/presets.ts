export interface SamplePreset {
  id: string;
  label: string;
  channel: string;
  tag: 'Scam Example' | 'Safe Example';
  content: string;
}

export const SAMPLE_PRESETS: SamplePreset[] = [
  {
    id: 'bank-kyc',
    label: 'Fake Bank KYC',
    channel: 'SMS',
    tag: 'Scam Example',
    content:
      'Dear SBI Customer, your YONO NetBanking & PAN KYC has expired today. Your bank account will be blocked within 2 hours. Update immediately to avoid suspension: http://sbi-kyc-update24.xyz/pan-verify',
  },
  {
    id: 'courier-parcel',
    label: 'Fake Parcel Fee',
    channel: 'WhatsApp',
    tag: 'Scam Example',
    content:
      'India Post Alert: Your Speed Post parcel could not be delivered due to incomplete address. Pay Rs 25 redelivery fee within 24 hours or your package will be returned: https://indiapost.gov.in.track-parcel-fee.top/pay',
  },
  {
    id: 'job-offer',
    label: 'Fake Job Offer',
    channel: 'WhatsApp',
    tag: 'Scam Example',
    content:
      'Congratulations! You are shortlisted without interview for a TCS Work From Home internship. Earn ₹4500/day guaranteed. Pay a refundable ₹999 registration fee today only via https://bit.ly/tcs-intern-fast to receive your offer letter.',
  },
  {
    id: 'gov-police',
    label: 'Digital Arrest Notice',
    channel: 'SMS / Call',
    tag: 'Scam Example',
    content:
      'FINAL NOTICE — Mumbai Police Cyber Cell & TRAI: An illegal parcel linked to your Aadhaar was seized. Your SIM will be disconnected in 2 hours and an arrest warrant has been issued under digital arrest. Keep this strictly confidential and do not inform family. Verify immediately: https://cybercell-arrest-notice.info/warrant-verify',
  },
  {
    id: 'official-safe',
    label: 'Official RBI Website',
    channel: 'Official Link',
    tag: 'Safe Example',
    content: 'Check official consumer banking guidelines at https://www.rbi.org.in/',
  },
];
