import { isoOffset } from '../shared/format.js'

/**
 * Sample data for the CRM demo.
 *
 * Every name, company, figure and date here is invented. It exists so the
 * dashboards have something realistic to compute, and it is not a record of
 * any client, any campaign or any real business result.
 */

export const SOURCES = [
  'Website',
  'Referral',
  'LinkedIn',
  'Cold Call',
  'Exhibition',
  'Social Media',
  'Partner',
]

export const STAGES = ['New', 'Contacted', 'Qualified', 'Proposal', 'Negotiation', 'Won', 'Lost']

export const TEMPERATURES = ['Hot', 'Warm', 'Cold']

export const ACTIVITY_TYPES = ['Call', 'Email', 'Meeting', 'Note', 'Demo']

export const AGENTS = [
  {
    id: 'usr_201',
    name: 'Hemalekha',
    email: 'hemalekha@campuscreatives.in',
    role: 'Founder and MERN Stack Developer',
    quota: 900000,
    joinedAt: '2024-02-01',
  },
  {
    id: 'usr_202',
    name: 'Arun Kumar',
    email: 'arun@campuscreatives.in',
    role: 'Senior Full-Stack Developer',
    quota: 620000,
    joinedAt: '2024-06-17',
  },
  {
    id: 'usr_203',
    name: 'Priya Suresh',
    email: 'priya@campuscreatives.in',
    role: 'Business Development Executive',
    quota: 560000,
    joinedAt: '2024-09-02',
  },
  {
    id: 'usr_204',
    name: 'Rahul Menon',
    email: 'rahul@campuscreatives.in',
    role: 'Account Executive',
    quota: 500000,
    joinedAt: '2025-01-13',
  },
  {
    id: 'usr_205',
    name: 'Sneha Joshi',
    email: 'sneha@campuscreatives.in',
    role: 'Sales Associate',
    quota: 380000,
    joinedAt: '2025-03-24',
  },
  {
    id: 'usr_206',
    name: 'Ganesh Raj',
    email: 'ganesh@campuscreatives.in',
    role: 'Inside Sales Associate',
    quota: 320000,
    joinedAt: '2025-07-07',
  },
]

/**
 * Leads, written as rows to keep the dataset readable.
 *
 * name, company, source, stage, temperature, value, owner index,
 * days since it was created, days until the next follow-up.
 */
const LEAD_ROWS = [
  ['Anita Desai', 'Northwind Retail', 'Referral', 'Qualified', 'Hot', 420000, 0, 29, -2],
  ['Karthik Raman', 'Vertex Health', 'LinkedIn', 'Proposal', 'Hot', 685000, 1, 43, 1],
  ['Meera Iyer', 'Kaveri Foods', 'Website', 'Contacted', 'Warm', 310000, 2, 15, 0],
  ['Suresh Nair', 'Bluewave Logistics', 'Exhibition', 'New', 'Warm', 540000, 0, 2, 3],
  ['Divya Menon', 'Sundara Textiles', 'Referral', 'Negotiation', 'Hot', 890000, 3, 67, 4],
  ['Rohit Shah', 'Vertex Health', 'Cold Call', 'Qualified', 'Cold', 275000, 1, 21, 7],
  ['Lakshmi Prakash', 'Kaveri Foods', 'Social Media', 'Won', 'Warm', 620000, 2, 111, -12],
  ['Imran Sheikh', 'Bluewave Logistics', 'Partner', 'Lost', 'Cold', 195000, 4, 126, -30],
  ['Nandhini Kumar', 'Northwind Retail', 'Website', 'Proposal', 'Warm', 745000, 3, 34, 2],
  ['Vikram Anand', 'Sundara Textiles', 'Referral', 'Contacted', 'Warm', 465000, 5, 8, 5],
  ['Saranya Iyer', 'Northwind Retail', 'Website', 'New', 'Warm', 380000, 4, 1, 6],
  ['Praveen Kumar', 'Vertex Health', 'Referral', 'Won', 'Hot', 1120000, 0, 132, -44],
  ['Deepa Nambiar', 'Sundara Textiles', 'LinkedIn', 'Qualified', 'Hot', 520000, 1, 38, 1],
  ['Harish Pandian', 'Kaveri Foods', 'Exhibition', 'Negotiation', 'Warm', 980000, 5, 71, 9],
  ['Aisha Rahman', 'Bluewave Logistics', 'Website', 'Contacted', 'Cold', 245000, 3, 12, 8],
  ['Manoj Selvaraj', 'Vertex Health', 'Cold Call', 'New', 'Cold', 180000, 2, 4, 11],
  ['Bhavana Rao', 'Sundara Textiles', 'Partner', 'Proposal', 'Hot', 640000, 4, 46, 3],
  ['Arun Das', 'Northwind Retail', 'Social Media', 'Qualified', 'Warm', 430000, 5, 26, 0],
  ['Kavya Subramanian', 'Kaveri Foods', 'Website', 'Won', 'Warm', 505000, 1, 96, -21],
  ['Ramesh Pillai', 'Bluewave Logistics', 'Exhibition', 'Lost', 'Cold', 165000, 0, 88, -25],
  ['Snehal Bhosale', 'Vertex Health', 'Referral', 'Negotiation', 'Hot', 1240000, 3, 59, 2],
  ['Nikhil Chawla', 'Sundara Textiles', 'LinkedIn', 'New', 'Warm', 355000, 2, 3, 7],
  ['Geetha Krishnan', 'Northwind Retail', 'Website', 'Contacted', 'Warm', 470000, 1, 19, 1],
  ['Faisal Rahman', 'Kaveri Foods', 'Cold Call', 'Qualified', 'Warm', 610000, 4, 33, 4],
  ['Pooja Venkatesh', 'Bluewave Logistics', 'Social Media', 'Proposal', 'Warm', 585000, 5, 41, 5],
  ['Sanjay Kulkarni', 'Vertex Health', 'Partner', 'Won', 'Hot', 1480000, 0, 105, -38],
  ['Reshma Varma', 'Sundara Textiles', 'Referral', 'Qualified', 'Hot', 700000, 2, 30, 1],
  ['Abdul Rahman', 'Kaveri Foods', 'Exhibition', 'Contacted', 'Warm', 395000, 4, 10, 10],
  ['Lavanya Iyer', 'Northwind Retail', 'LinkedIn', 'New', 'Cold', 225000, 1, 5, 14],
  ['Suresh Kannan', 'Bluewave Logistics', 'Website', 'Negotiation', 'Warm', 810000, 3, 52, 6],
  ['Trisha Ghosh', 'Vertex Health', 'Social Media', 'Proposal', 'Warm', 495000, 5, 23, 3],
  ['Vignesh Babu', 'Sundara Textiles', 'Cold Call', 'Qualified', 'Cold', 330000, 0, 17, 12],
]

/**
 * Activities, written as rows.
 *
 * lead index, agent index, type, subject, days ago, minutes, outcome.
 */
const ACTIVITY_ROWS = [
  [0, 0, 'Call', 'Introductory call about the commerce rebuild', 27, 18, 'Connected'],
  [0, 0, 'Email', 'Sent the capability deck and case studies', 26, 0, 'Sent'],
  [0, 2, 'Meeting', 'Discovery call with the buying team', 20, 45, 'Connected'],
  [1, 1, 'Email', 'Shared the security and compliance notes', 41, 0, 'Sent'],
  [1, 1, 'Meeting', 'Technical walkthrough of the reporting module', 34, 60, 'Connected'],
  [2, 2, 'Email', 'Replied to the distributor portal enquiry', 14, 0, 'Sent'],
  [2, 2, 'Call', 'Qualification call', 11, 22, 'Connected'],
  [3, 0, 'Note', 'Met at the Coimbatore logistics expo, wants a quote', 2, 0, 'Logged'],
  [4, 3, 'Meeting', 'Commercial terms discussion', 22, 50, 'Connected'],
  [4, 3, 'Email', 'Sent the revised pricing sheet', 18, 0, 'Sent'],
  [4, 3, 'Call', 'Final negotiation call', 6, 32, 'Connected'],
  [5, 1, 'Call', 'Left a voicemail about the maintenance plan', 16, 8, 'No answer'],
  [6, 2, 'Call', 'Closing call for the phase one scope', 92, 26, 'Connected'],
  [6, 2, 'Email', 'Sent the signed statement of work', 88, 0, 'Sent'],
  [7, 4, 'Email', 'Follow-up after the proposal', 80, 0, 'Sent'],
  [8, 3, 'Meeting', 'Walkthrough of the payment gateway options', 19, 40, 'Connected'],
  [8, 3, 'Email', 'Sent the gateway integration estimate', 12, 0, 'Sent'],
  [9, 5, 'Call', 'Introductory call', 7, 15, 'Connected'],
  [9, 5, 'Demo', 'Demo of the reporting module', 5, 35, 'Connected'],
  [11, 0, 'Call', 'Renewal and expansion discussion', 74, 24, 'Connected'],
  [11, 0, 'Email', 'Sent the retainer proposal', 70, 0, 'Sent'],
  [12, 1, 'Meeting', 'Requirements workshop', 30, 75, 'Connected'],
  [13, 5, 'Email', 'Sent the exhibition follow-up', 68, 0, 'Sent'],
  [14, 3, 'Call', 'Qualification call', 11, 19, 'Connected'],
  [16, 4, 'Meeting', 'Proposal review with the finance team', 38, 55, 'Connected'],
  [17, 5, 'Call', 'Introductory call', 22, 14, 'Connected'],
  [18, 1, 'Call', 'Closing call', 70, 28, 'Connected'],
  [19, 0, 'Email', 'Sent the proposal', 84, 0, 'Sent'],
  [20, 3, 'Meeting', 'Commercial review', 47, 65, 'Connected'],
  [21, 2, 'Email', 'Replied to the LinkedIn enquiry', 2, 0, 'Sent'],
  [22, 1, 'Call', 'Introductory call', 18, 16, 'Connected'],
  [23, 4, 'Meeting', 'Requirements discussion', 27, 42, 'Connected'],
  [25, 0, 'Call', 'Renewal call', 97, 30, 'Connected'],
  [26, 2, 'Meeting', 'Proposal review', 24, 48, 'Connected'],
  [27, 4, 'Call', 'Qualification call', 9, 17, 'Connected'],
  [28, 1, 'Email', 'Sent the introductory note', 4, 0, 'Sent'],
  [29, 3, 'Meeting', 'Terms discussion', 44, 52, 'Connected'],
  [30, 5, 'Demo', 'Demo of the customer portal', 20, 33, 'Connected'],
  [31, 0, 'Call', 'Qualification call', 15, 21, 'Connected'],
  [5, 1, 'Note', 'Budget confirmed as a maintenance plan only', 13, 0, 'Logged'],
  [14, 3, 'Note', 'Asked for a reference call in a similar sector', 8, 0, 'Logged'],
  [21, 2, 'Note', 'Referred by an existing customer', 1, 0, 'Logged'],
]

const CONTACT_DETAILS = [
  ['anita@northwind.example', '+91 98765 43210'],
  ['karthik@vertexhealth.example', '+91 98111 22334'],
  ['meera@kaverifoods.example', '+91 97654 88776'],
  ['suresh@bluewave.example', '+91 94455 66778'],
  ['divya@sundaratextiles.example', '+91 90011 44556'],
  ['rohit@vertexhealth.example', '+91 99887 33221'],
  ['lakshmi@kaverifoods.example', '+91 96543 21098'],
  ['imran@bluewave.example', '+91 88220 99110'],
  ['nandhini@northwind.example', '+91 97411 55667'],
  ['vikram@sundaratextiles.example', '+91 90987 12345'],
  ['saranya@northwind.example', '+91 91000 12345'],
  ['praveen@vertexhealth.example', '+91 91234 56789'],
  ['deepa@sundaratextiles.example', '+91 92345 67890'],
  ['harish@kaverifoods.example', '+91 93456 78901'],
  ['aisha@bluewave.example', '+91 94567 89012'],
  ['manoj@vertexhealth.example', '+91 95678 90123'],
  ['bhavana@sundaratextiles.example', '+91 96789 01234'],
  ['arun@northwind.example', '+91 97890 12345'],
  ['kavya@kaverifoods.example', '+91 98901 23456'],
  ['ramesh@bluewave.example', '+91 99012 34567'],
  ['snehal@vertexhealth.example', '+91 90123 45678'],
  ['nikhil@sundaratextiles.example', '+91 91234 56780'],
  ['geetha@northwind.example', '+91 92345 67801'],
  ['faisal@kaverifoods.example', '+91 93456 78902'],
  ['pooja@bluewave.example', '+91 94567 89013'],
  ['sanjay@vertexhealth.example', '+91 95678 90124'],
  ['reshma@sundaratextiles.example', '+91 96789 01235'],
  ['abdul@kaverifoods.example', '+91 97890 12346'],
  ['lavanya@northwind.example', '+91 98901 23457'],
  ['suresh.k@bluewave.example', '+91 99012 34568'],
  ['trisha@vertexhealth.example', '+91 90123 45679'],
  ['vignesh@sundaratextiles.example', '+91 91234 56781'],
]

const NOTES = [
  'Wants a quote before the January budget closes.',
  'Security review is the main blocker.',
  'Asked about a distributor portal.',
  'Met at the Coimbatore logistics expo.',
  'Comparing two shortlisted vendors.',
  'Only interested in a maintenance plan.',
  'Signed off on the phase one scope.',
  'Went with an in-house build.',
  'Waiting on the payment gateway quote.',
  'Needs a demo of the reporting module.',
]

/** Builds the seeded dataset. */
export function createSeed() {
  const leads = LEAD_ROWS.map((row, index) => {
    const [name, company, source, stage, temperature, value, ownerIndex, createdDaysAgo, followUpInDays] = row
    const [email, phone] = CONTACT_DETAILS[index] ?? [
      `${name.toLowerCase().replace(/\s+/g, '.')}@example.com`,
      '+91 90000 00000',
    ]

    return {
      id: `lead_${2200 + index}`,
      name,
      company,
      email,
      phone,
      source,
      status: stage,
      stage,
      temperature,
      value,
      ownerId: AGENTS[ownerIndex].id,
      tags: [],
      notes: NOTES[index % NOTES.length] ?? '',
      createdAt: isoOffset(-createdDaysAgo),
      lastActivityAt: isoOffset(-Math.min(createdDaysAgo, 1 + (index % 12))),
      nextFollowUpAt: followUpInDays === null ? null : isoOffset(followUpInDays),
      convertedAt: stage === 'Won' ? isoOffset(-Math.max(1, Math.round(createdDaysAgo / 3))) : null,
    }
  })

  const activities = ACTIVITY_ROWS.map((row, index) => {
    const [leadIndex, agentIndex, type, subject, daysAgo, durationMinutes, outcome] = row
    return {
      id: `act_${4100 + index}`,
      leadId: leads[leadIndex].id,
      agentId: AGENTS[agentIndex].id,
      type,
      subject,
      body: '',
      at: isoOffset(-daysAgo, -(index % 6)),
      durationMinutes,
      outcome,
    }
  })

  return { leads, agents: AGENTS, activities, events: [] }
}

export const SEED_VERSION = 3
