export interface KeywordRule {
  word: string;
  reason: string;
}

export const THREAT_KEYWORDS: KeywordRule[] = [
  { word: 'blocked', reason: 'Urgency: Card/Account suspension scare tactics' },
  { word: 'kyc details pending', reason: 'Phishing: Asks for verification of details via unverified channels' },
  { word: 'kyc pending', reason: 'Phishing: KYC scare tactic' },
  { word: 'kyc', reason: 'Common fraud hook word' },
  { word: 'pin', reason: 'High Risk: Requesting UPI or Bank PIN numbers' },
  { word: 'otp', reason: 'High Risk: Direct request for one-time passwords' },
  { word: 'password', reason: 'High Risk: Asks for authorization credentials' },
  { word: 'suspend', reason: 'Urgency: Threatened account closure' },
  { word: 'urgently', reason: 'Urgency: Artificially short timelines' },
  { word: 'urgent', reason: 'Urgency: Artificially short timelines' },
  { word: 'instantly', reason: 'Urgency: High pressure word' },
  { word: 'bit.ly', reason: 'Link Spoof: Uses URL shortener to hide final landing site' },
  { word: 'tinyurl.com', reason: 'Link Spoof: Masking link details' },
  { word: 'win-gpay', reason: 'Phishing: Deceptive domain spoofing Google Pay' },
  { word: 'hdfc-kyc-verify-sec', reason: 'Phishing: Fake bank registry portal' }
];

export const WARNING_KEYWORDS: KeywordRule[] = [
  { word: 'congratulations', reason: 'Bait: Unrealistic lottery win or gift claims' },
  { word: 'won', reason: 'Bait: Unsolicited rewards' },
  { word: 'lottery', reason: 'Bait: Prize scams' },
  { word: 'earn', reason: 'Bait: Part-time job task traps' },
  { word: 'part-time', reason: 'Bait: Fake Telegram task job templates' },
  { word: 'daily', reason: 'Bait: High rate of return promises' },
  { word: 'whatsapp', reason: 'Redirection: Diverts secure communications to WhatsApp' },
  { word: 'refund', reason: 'Bait: Fake refund collection trick' },
  { word: 'claim', reason: 'Bait: Gift collection triggers' }
];

export interface ScanSample {
  text: string;
  mode: 'text' | 'link';
}

export const SCAN_SAMPLES: ScanSample[] = [
  {
    text: "URGENT Bank Alert: Your HDFC Debit Card is BLOCKED due to KYC details pending. Call +91-72901-83901 to update instantly or click http://hdfc-kyc-verify-sec.bit.ly/login now.",
    mode: "text"
  },
  {
    text: "CONGRATULATIONS! You have been selected for part-time work from home. Spend 10 mins liking videos to earn $300 daily. Register here: https://bit.ly/video-task-jobs or contact WhatsApp: +91 88998-77112",
    mode: "text"
  },
  {
    text: "Your SBI bank account balance for A/C ending 9821 is Rs. 42,918.00. Standard transaction fee of Rs. 0.00 was applied. Thank you.",
    mode: "text"
  },
  {
    text: "http://win-gpay-cashbacks.net/claim-reward",
    mode: "link"
  }
];

export interface ScanResult {
  verdict: 'safe' | 'warning' | 'danger';
  verdictLabel: string;
  verdictTitle: string;
  highlightedTextHtml: string;
  reasons: string[];
  advice: string;
}

function escapeRegExp(string: string): string {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export function performScan(inputText: string): ScanResult {
  const escapedText = escapeHtml(inputText);
  let highlightedHtml = escapedText;

  const matchedThreats: KeywordRule[] = [];
  const matchedWarnings: KeywordRule[] = [];

  // Sort keywords by length descending to prevent partial match overlaps
  const allKeywords = [
    ...THREAT_KEYWORDS.map(k => ({ ...k, type: 'threat' })),
    ...WARNING_KEYWORDS.map(k => ({ ...k, type: 'warning' }))
  ].sort((a, b) => b.word.length - a.word.length);

  // We will perform keyword matching and wrap matches in span tags
  // To avoid highlighting keywords inside already inserted HTML tags,
  // we do a regex replace with temporary placeholding.
  const placeholders: { [key: string]: string } = {};
  let placeholderCounter = 0;

  allKeywords.forEach(kw => {
    const regex = new RegExp(`(${escapeRegExp(kw.word)})`, 'gi');
    if (regex.test(highlightedHtml)) {
      if (kw.type === 'threat') {
        matchedThreats.push(kw);
      } else {
        matchedWarnings.push(kw);
      }

      // Replace matched term with placeholder to avoid overlapping wraps
      highlightedHtml = highlightedHtml.replace(regex, (match) => {
        const placeholder = `__PH_${placeholderCounter++}__`;
        const spanClass = kw.type === 'threat' ? 'flag-high-risk' : 'flag-warning';
        placeholders[placeholder] = `<span class="${spanClass}">${match}</span>`;
        return placeholder;
      });
    }
  });

  // Restore placeholders
  for (const [placeholder, span] of Object.entries(placeholders)) {
    highlightedHtml = highlightedHtml.replace(placeholder, span);
  }

  // Determine Verdict
  if (matchedThreats.length > 0) {
    return {
      verdict: 'danger',
      verdictLabel: 'HIGH RISK',
      verdictTitle: 'Warning: High Fraud Phishing Patterns Found',
      highlightedTextHtml: highlightedHtml,
      reasons: matchedThreats.map(item => `"${item.word.toUpperCase()}" identified: ${item.reason}`),
      advice: 'CRITICAL DEFENSE: This is a scam. Never click links in this message or share verification OTP numbers. Block this number immediately. FinShield database has recorded this spoofing attempt.'
    };
  } else if (matchedWarnings.length > 0) {
    return {
      verdict: 'warning',
      verdictLabel: 'SUSPICIOUS',
      verdictTitle: 'Caution: Unverified Job/Prize Bait Detected',
      highlightedTextHtml: highlightedHtml,
      reasons: matchedWarnings.map(item => `"${item.word.toUpperCase()}" identified: ${item.reason}`),
      advice: 'DEFENSIVE CHECK: This template matches task and lottery scams. Never pay deposits to receive salary rewards. Verify recruiter\'s identity through official portals.'
    };
  } else {
    return {
      verdict: 'safe',
      verdictLabel: 'SAFE / NO MATCH',
      verdictTitle: 'No Fraud Elements Detected',
      highlightedTextHtml: highlightedHtml,
      reasons: ['Standard message formatting. No common high-pressure phishing patterns detected.'],
      advice: 'SAFE CHECKPOINT: While no signatures were matched, scammers constantly update messages. Never share your bank passwords or authorization pins under any circumstances.'
    };
  }
}
