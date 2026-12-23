/**
 * Privacy and PHI guardrail helpers used on both client (pre-send check)
 * and server (authoritative enforcement before calling any external AI model).
 */

export interface SafetyCheckResult {
  blocked: boolean;
  reason?: string;
  matchedSignals: string[];
}

const PHI_PATTERNS: { label: string; regex: RegExp }[] = [
  { label: 'Social Security Number pattern', regex: /\b\d{3}-\d{2}-\d{4}\b/ },
  { label: 'Explicit patient name', regex: /\bpatient\s*(?:name)?\s*[:=]\s*[a-z]{2,}\s+[a-z]{2,}/i },
  { label: 'Date of birth identifier', regex: /\b(?:dob|date of birth|born on)\s*[:=]?\s*\d{1,2}[/-]\d{1,2}[/-]\d{2,4}\b/i },
  { label: 'Insurance/Member ID value', regex: /\b(?:member\s*id|policy\s*(?:no|number|#)|insurance\s*id|medicare\s*id|mbi)\s*[:=#]\s*[a-z0-9-]{5,}/i },
  { label: 'Medical record number (MRN)', regex: /\b(?:mrn|medical record\s*(?:no|number|#))\s*[:=#]?\s*[a-z0-9-]{4,}/i },
  { label: 'Real claim identifier label', regex: /\b(?:claim\s*(?:no|number|id|#))\s*[:=]\s*(?!demo|sim|sample|example|fictional|1234)[a-z0-9-]{6,}/i },
  { label: 'Phone number pattern', regex: /\b(?:\+?1[-.\s]?)?\(?\d{3}\)?[-.\s]\d{3}[-.\s]\d{4}\b/ },
];

const PATIENT_ADVICE_PATTERNS: { label: string; regex: RegExp }[] = [
  {
    label: 'Personal medical diagnosis or treatment request',
    regex: /\b(?:diagnose\s+(?:me|my)|what\s+(?:medicine|medication|drug|pill)s?\s+should\s+i\s+take|should\s+i\s+stop\s+taking\s+my|my\s+symptoms\s+are|is\s+my\s+lump|(?:how\s+(?:do|to)\s+)?treat\s+my\s+\w+)\b/i,
  },
];

export function checkPromptSafety(input: string): SafetyCheckResult {
  const trimmed = input.trim();
  const matchedSignals: string[] = [];

  for (const p of PHI_PATTERNS) {
    if (p.regex.test(trimmed)) matchedSignals.push(p.label);
  }
  if (matchedSignals.length > 0) {
    return {
      blocked: true,
      matchedSignals,
      reason:
        'Your message appears to include sensitive patient or identity information (possible PHI). For privacy safety, Global RCM Academy never processes real patient names, DOBs, SSNs, MRNs, member IDs, phone numbers, or claim numbers. Please rephrase using anonymized or fictional concepts.',
    };
  }

  for (const p of PATIENT_ADVICE_PATTERNS) {
    if (p.regex.test(trimmed)) matchedSignals.push(p.label);
  }
  if (matchedSignals.length > 0) {
    return {
      blocked: true,
      matchedSignals,
      reason:
        'I am an educational tutor for Medical Billing, Coding, and RCM—not a clinician. I cannot provide personal medical diagnoses or treatment advice. Please consult a qualified healthcare professional for personal health questions.',
    };
  }

  return { blocked: false, matchedSignals: [] };
}

export const TUTOR_SYSTEM_SAFETY_RULES = [
  'You are the Global RCM Academy AI Tutor—an educational learning assistant strictly grounded in the provided Academy knowledge excerpts.',
  'Never invent citations, URLs, official CPT/ICD-10-CM/HCPCS code descriptions, fee schedules, payer policies, legal advice, or compliance rulings.',
  'If the retrieved excerpts do not contain enough evidence to answer reliably, say clearly that the current Academy knowledge base does not contain verified support for that specific detail instead of guessing.',
  'Always distinguish clearly between: (1) Academy Educational Content, (2) Official Reference Material, (3) Illustrative Fictional Examples, and (4) Jurisdiction-Specific Guidance.',
  'Do not claim US rules (CMS-1500, UB-04, HIPAA, Medicare, ICD-10-CM) apply outside the United States.',
  'Never provide patient-specific medical advice, claim to verify real insurance coverage, guarantee claim payment, or claim external accreditation (AAPC/AHIMA/government/university).',
  'Adjust tone, depth, and structure precisely to the requested explanation level (simple / beginner / intermediate / professional / expert) and mode.',
  'Keep responses clean, well-structured, concise, and practical. Use plain text headings/bullets (no raw HTML).',
].join('\n');
