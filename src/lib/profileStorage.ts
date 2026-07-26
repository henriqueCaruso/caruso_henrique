import { ProfileData } from '../types/profile';
import defaultProfile from '../content/profile.json';

const PROFILE_STORAGE_KEY = 'career_evidence_profile_v1';

/**
 * Loads profile data from localStorage if edited in Studio,
 * otherwise returns default profile from repository file.
 */
export function getStoredProfile(): ProfileData {
  try {
    const saved = localStorage.getItem(PROFILE_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      const validation = validateProfileJSON(saved);
      if (validation.valid && validation.profile) {
        return validation.profile;
      }
    }
  } catch (err) {
    console.warn('Failed to load stored profile, falling back to repository profile.json:', err);
  }
  return defaultProfile as unknown as ProfileData;
}

/**
 * Saves modified profile to localStorage for Local Studio
 */
export function saveStoredProfile(profile: ProfileData): void {
  localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile, null, 2));
}

/**
 * Resets local profile back to repository default profile.json
 */
export function resetStoredProfile(): ProfileData {
  localStorage.removeItem(PROFILE_STORAGE_KEY);
  return defaultProfile as unknown as ProfileData;
}

/**
 * Downloads profile JSON file
 */
export function exportProfileJSON(profile: ProfileData, fileName = 'career-evidence-profile.json'): void {
  const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(profile, null, 2));
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute('href', dataStr);
  downloadAnchor.setAttribute('download', fileName);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
}

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  profile?: ProfileData;
}

/**
 * Validates imported JSON string against required ProfileData schema
 */
export function validateProfileJSON(jsonString: string): ValidationResult {
  const errors: string[] = [];
  let parsed: any = null;

  try {
    parsed = JSON.parse(jsonString);
  } catch (e: any) {
    return {
      valid: false,
      errors: [`JSON Syntax Error: ${e?.message || 'Invalid JSON format'}`],
    };
  }

  if (typeof parsed !== 'object' || parsed === null) {
    return { valid: false, errors: ['Profile data must be a valid JSON object.'] };
  }

  if (!parsed.name || typeof parsed.name !== 'string') {
    errors.push('Missing or invalid "name" (must be a string).');
  }

  if (!parsed.headline || (typeof parsed.headline !== 'object' && typeof parsed.headline !== 'string')) {
    errors.push('Missing or invalid "headline" (must be a bilingual object or string).');
  }

  if (!parsed.summary || (typeof parsed.summary !== 'object' && typeof parsed.summary !== 'string')) {
    errors.push('Missing or invalid "summary" (must be a bilingual object or string).');
  }

  if (!parsed.contact || typeof parsed.contact !== 'object') {
    errors.push('Missing or invalid "contact" object.');
  } else {
    if (!parsed.contact.email) errors.push('Missing "contact.email".');
  }

  if (!Array.isArray(parsed.experiences)) {
    errors.push('"experiences" must be an array.');
  }

  if (!Array.isArray(parsed.projects)) {
    errors.push('"projects" must be an array.');
  }

  if (!Array.isArray(parsed.courses)) {
    errors.push('"courses" must be an array.');
  }

  if (!Array.isArray(parsed.evidence)) {
    errors.push('"evidence" must be an array.');
  }

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: [],
    profile: parsed as ProfileData,
  };
}
