/**
 * Legal configuration.
 *
 * The privacy policy and the terms both need three details that only the
 * owner can confirm: the registered legal name of the business, where it is
 * registered, and which jurisdiction's law applies.
 *
 * Rather than publish a bracketed placeholder or guess at the answer, the
 * pages read from this file. Anything still waiting on the owner is listed
 * in `LEGAL_PENDING`, and the legal pages show that list to the reader so
 * nothing is hidden.
 *
 * Once you have confirmed a detail, replace the empty value below and remove
 * the matching entry from `LEGAL_PENDING`.
 */

export const LEGAL = {
  /** The name the business trades under. Confirmed. */
  tradingName: 'CampusCreatives',

  /**
   * The registered legal entity name, for example "Hemalekha" or
   * "Dreamcrafters Events". Empty until you confirm it.
   */
  legalName: '',

  /** The country and state of registration. Empty until you confirm it. */
  registration: '',

  /**
   * The law that governs the terms and the courts that have jurisdiction.
   * Empty until you confirm it. "India" is the likely answer, but it is not
   * published until you say so.
   */
  jurisdiction: '',

  /**
   * How long after launch genuine defects in the delivered work are fixed
   * for free. Empty until you confirm it.
   */
  supportDays: '',
}

/**
 * Everything still waiting on a decision from the owner.
 *
 * Each entry names the exact place it is used, so it can be filled in
 * without hunting.
 */
export const LEGAL_PENDING = [
  {
    field: 'Registered legal name',
    usedIn: 'Privacy Policy, section 1. Terms and Conditions, section 1.',
    placeholder: '[Your legal business name]',
    note: 'The name on the registration, which is what has to appear in a legal notice.',
  },
  {
    field: 'Country and state of registration',
    usedIn: 'Privacy Policy, section 1. Terms and Conditions, section 1.',
    placeholder: '[Country/State]',
    note: 'Where the business is registered, for example Tamil Nadu, India.',
  },
  {
    field: 'Governing law and jurisdiction',
    usedIn: 'Terms and Conditions, section 11.',
    placeholder: '[Jurisdiction]',
    note: 'The law that applies to the terms, and the courts that have jurisdiction.',
  },
  {
    field: 'Free support window after launch',
    usedIn: 'Terms and Conditions, section 8.',
    placeholder: '[30]',
    note: 'How many days after launch genuine defects are fixed at no charge.',
  },
].filter((item) => {
  const values = {
    'Registered legal name': LEGAL.legalName,
    'Country and state of registration': LEGAL.registration,
    'Governing law and jurisdiction': LEGAL.jurisdiction,
    'Free support window after launch': LEGAL.supportDays,
  }
  return !values[item.field]
})

/** True when everything the legal pages need has been confirmed. */
export function legalIsComplete() {
  return LEGAL_PENDING.length === 0
}
