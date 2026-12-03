import { ENDPOINTS } from './catalog.js'

/**
 * The sandbox API server.
 *
 * This is a simulated backend that runs entirely in the browser. It behaves
 * like a real REST service — it authenticates tokens, checks scopes, filters
 * and paginates, mutates data on POST and PUT, and returns the error shapes a
 * real service returns — but nothing here reaches a network.
 *
 * The dataset below is sample data for the demo. It is not a CampusCreatives
 * client record and it is not connected to one.
 */

/** The base URL shown in the interface. Nothing is ever fetched from it. */
export const SANDBOX_BASE = 'https://sandbox.campuscreatives.in/v1'

export const DEMO_CREDENTIALS = {
  email: 'demo@campuscreatives.in',
  password: 'demo-password',
}

export const ALL_SCOPES = ['projects:read', 'projects:write', 'leads:read', 'leads:write']

const LATENCY_MIN = 120
const LATENCY_MAX = 520

// ---------------------------------------------------------------------------
// Sample dataset
// ---------------------------------------------------------------------------

const customers = [
  { id: 'cus_118', name: 'Northwind Retail', industry: 'Retail', city: 'Coimbatore', tier: 'enterprise', lifetimeValue: 4200000, projectsCount: 3 },
  { id: 'cus_124', name: 'Sundara Textiles', industry: 'Manufacturing', city: 'Tiruppur', tier: 'standard', lifetimeValue: 1850000, projectsCount: 2 },
  { id: 'cus_131', name: 'Vertex Health', industry: 'Healthcare', city: 'Chennai', tier: 'enterprise', lifetimeValue: 2950000, projectsCount: 2 },
  { id: 'cus_140', name: 'Bluewave Logistics', industry: 'Logistics', city: 'Kochi', tier: 'standard', lifetimeValue: 1180000, projectsCount: 1 },
  { id: 'cus_152', name: 'Kaveri Foods', industry: 'FMCG', city: 'Erode', tier: 'growth', lifetimeValue: 2460000, projectsCount: 2 },
]

const projects = [
  { id: 'prj_2291', name: 'Commerce platform rebuild', clientId: 'cus_118', client: 'Northwind Retail', status: 'active', progress: 64, budget: 1850000, currency: 'INR', startDate: '2026-09-14', dueDate: '2027-01-30', archived: false },
  { id: 'prj_2298', name: 'Patient scheduling portal', clientId: 'cus_131', client: 'Vertex Health', status: 'active', progress: 38, budget: 1320000, currency: 'INR', startDate: '2026-10-05', dueDate: '2027-02-18', archived: false },
  { id: 'prj_2304', name: 'Dealer ordering app', clientId: 'cus_140', client: 'Bluewave Logistics', status: 'on-hold', progress: 22, budget: 780000, currency: 'INR', startDate: '2026-11-02', dueDate: '2027-03-12', archived: false },
  { id: 'prj_2250', name: 'Distributor catalogue', clientId: 'cus_152', client: 'Kaveri Foods', status: 'active', progress: 81, budget: 940000, currency: 'INR', startDate: '2026-07-21', dueDate: '2026-12-12', archived: false },
  { id: 'prj_2214', name: 'Storefront refresh', clientId: 'cus_118', client: 'Northwind Retail', status: 'completed', progress: 100, budget: 520000, currency: 'INR', startDate: '2026-04-06', dueDate: '2026-07-28', archived: false },
  { id: 'prj_2188', name: 'Production tracking', clientId: 'cus_124', client: 'Sundara Textiles', status: 'completed', progress: 100, budget: 1120000, currency: 'INR', startDate: '2025-11-18', dueDate: '2026-03-30', archived: false },
]

const leads = [
  { id: 'lead_8841', name: 'Anita Desai', company: 'Northwind Retail', email: 'anita@northwind.example', phone: '+91 98765 43210', source: 'Referral', status: 'Qualified', temperature: 'Hot', value: 420000, ownerId: 'usr_201', notes: 'Wants a quote before the January budget closes.', createdAt: '2026-11-04T09:20:00.000Z' },
  { id: 'lead_8856', name: 'Karthik Raman', company: 'Vertex Health', email: 'karthik@vertexhealth.example', phone: '+91 98111 22334', source: 'LinkedIn', status: 'Proposal', temperature: 'Hot', value: 685000, ownerId: 'usr_202', notes: 'Security review is the main blocker.', createdAt: '2026-10-21T11:05:00.000Z' },
  { id: 'lead_8863', name: 'Meera Iyer', company: 'Kaveri Foods', email: 'meera@kaverifoods.example', phone: '+91 97654 88776', source: 'Website', status: 'Contacted', temperature: 'Warm', value: 310000, ownerId: 'usr_203', notes: 'Asked about a distributor portal.', createdAt: '2026-11-18T14:40:00.000Z' },
  { id: 'lead_8870', name: 'Suresh Nair', company: 'Bluewave Logistics', email: 'suresh@bluewave.example', phone: '+91 94455 66778', source: 'Exhibition', status: 'New', temperature: 'Warm', value: 540000, ownerId: 'usr_201', notes: 'Met at the Coimbatore logistics expo.', createdAt: '2026-12-01T08:15:00.000Z' },
  { id: 'lead_8877', name: 'Divya Menon', company: 'Sundara Textiles', email: 'divya@sundaratextiles.example', phone: '+91 90011 44556', source: 'Referral', status: 'Negotiation', temperature: 'Hot', value: 890000, ownerId: 'usr_204', notes: 'Comparing two shortlisted vendors.', createdAt: '2026-09-27T16:30:00.000Z' },
  { id: 'lead_8882', name: 'Rohit Shah', company: 'Vertex Health', email: 'rohit@vertexhealth.example', phone: '+91 99887 33221', source: 'Cold Call', status: 'Qualified', temperature: 'Cold', value: 275000, ownerId: 'usr_202', notes: 'Only interested in a maintenance plan.', createdAt: '2026-11-12T10:10:00.000Z' },
  { id: 'lead_8890', name: 'Lakshmi Prakash', company: 'Kaveri Foods', email: 'lakshmi@kaverifoods.example', phone: '+91 96543 21098', source: 'Social Media', status: 'Won', temperature: 'Warm', value: 620000, ownerId: 'usr_203', notes: 'Signed off on the phase one scope.', createdAt: '2026-08-14T09:00:00.000Z', convertedAt: '2026-10-08T13:00:00.000Z' },
  { id: 'lead_8895', name: 'Imran Sheikh', company: 'Bluewave Logistics', email: 'imran@bluewave.example', phone: '+91 88220 99110', source: 'Partner', status: 'Lost', temperature: 'Cold', value: 195000, ownerId: 'usr_205', notes: 'Went with an in-house build.', createdAt: '2026-07-30T12:00:00.000Z', convertedAt: null },
  { id: 'lead_8901', name: 'Nandhini Kumar', company: 'Northwind Retail', email: 'nandhini@northwind.example', phone: '+91 97411 55667', source: 'Website', status: 'Proposal', temperature: 'Warm', value: 745000, ownerId: 'usr_204', notes: 'Waiting on the payment gateway quote.', createdAt: '2026-10-30T15:45:00.000Z' },
  { id: 'lead_8908', name: 'Vikram Anand', company: 'Sundara Textiles', email: 'vikram@sundaratextiles.example', phone: '+91 90987 12345', source: 'Referral', status: 'Contacted', temperature: 'Warm', value: 465000, ownerId: 'usr_205', notes: 'Needs a demo of the reporting module.', createdAt: '2026-11-25T11:20:00.000Z' },
]

const employees = [
  { id: 'emp_318', name: 'Hemalekha', email: 'hemalekha@campuscreatives.in', department: 'Engineering', designation: 'Founder and MERN Stack Developer', location: 'Coimbatore', status: 'Active', joinedAt: '2024-02-01', manager: null, attendanceRate: 96.4, leaveBalance: 14 },
  { id: 'emp_322', name: 'Arun Kumar', email: 'arun@campuscreatives.in', department: 'Engineering', designation: 'Frontend Engineer', location: 'Coimbatore', status: 'Active', joinedAt: '2024-06-17', manager: 'Hemalekha', attendanceRate: 92.1, leaveBalance: 9 },
  { id: 'emp_327', name: 'Priya Suresh', email: 'priya@campuscreatives.in', department: 'Engineering', designation: 'Backend Engineer', location: 'Coimbatore', status: 'Active', joinedAt: '2024-09-02', manager: 'Hemalekha', attendanceRate: 98.2, leaveBalance: 12 },
  { id: 'emp_331', name: 'Rahul Menon', email: 'rahul@campuscreatives.in', department: 'Sales', designation: 'Business Development Executive', location: 'Chennai', status: 'Active', joinedAt: '2025-01-13', manager: 'Hemalekha', attendanceRate: 88.7, leaveBalance: 6 },
  { id: 'emp_336', name: 'Sneha Joshi', email: 'sneha@campuscreatives.in', department: 'Marketing', designation: 'Content and SEO Executive', location: 'Coimbatore', status: 'Active', joinedAt: '2025-03-24', manager: 'Hemalekha', attendanceRate: 94.5, leaveBalance: 11 },
  { id: 'emp_340', name: 'Ganesh Raj', email: 'ganesh@campuscreatives.in', department: 'Design', designation: 'UI Designer', location: 'Coimbatore', status: 'Probation', joinedAt: '2026-09-14', manager: 'Hemalekha', attendanceRate: 90.3, leaveBalance: 4 },
  { id: 'emp_344', name: 'Fathima Ali', email: 'fathima@campuscreatives.in', department: 'Support', designation: 'Customer Support Specialist', location: 'Kochi', status: 'Active', joinedAt: '2025-07-07', manager: 'Hemalekha', attendanceRate: 97.0, leaveBalance: 10 },
  { id: 'emp_349', name: 'Vivek Sharma', email: 'vivek@campuscreatives.in', department: 'Finance', designation: 'Accounts Executive', location: 'Coimbatore', status: 'On Leave', joinedAt: '2025-11-03', manager: 'Hemalekha', attendanceRate: 91.8, leaveBalance: 8 },
]

const attendance = [
  { id: 'att_9001', employeeId: 'emp_318', date: '2026-12-01', status: 'Present', checkIn: '09:28', checkOut: '18:42', hours: 9.2 },
  { id: 'att_9002', employeeId: 'emp_318', date: '2026-12-02', status: 'Present', checkIn: '09:35', checkOut: '19:10', hours: 9.6 },
  { id: 'att_9003', employeeId: 'emp_318', date: '2026-12-03', status: 'Work From Home', checkIn: '08:55', checkOut: '17:30', hours: 8.6 },
  { id: 'att_9011', employeeId: 'emp_322', date: '2026-12-01', status: 'Present', checkIn: '10:02', checkOut: '18:50', hours: 8.8 },
  { id: 'att_9012', employeeId: 'emp_322', date: '2026-12-02', status: 'Half Day', checkIn: '10:10', checkOut: '14:20', hours: 4.2 },
  { id: 'att_9013', employeeId: 'emp_322', date: '2026-12-03', status: 'Present', checkIn: '09:48', checkOut: '18:36', hours: 8.8 },
  { id: 'att_9021', employeeId: 'emp_327', date: '2026-12-01', status: 'Present', checkIn: '09:15', checkOut: '18:05', hours: 8.8 },
  { id: 'att_9022', employeeId: 'emp_327', date: '2026-12-02', status: 'Present', checkIn: '09:20', checkOut: '18:14', hours: 8.9 },
  { id: 'att_9023', employeeId: 'emp_327', date: '2026-12-03', status: 'Present', checkIn: '09:12', checkOut: '17:58', hours: 8.8 },
  { id: 'att_9031', employeeId: 'emp_331', date: '2026-12-01', status: 'Absent', checkIn: null, checkOut: null, hours: 0 },
  { id: 'att_9032', employeeId: 'emp_331', date: '2026-12-02', status: 'Present', checkIn: '09:44', checkOut: '18:20', hours: 8.6 },
  { id: 'att_9033', employeeId: 'emp_331', date: '2026-12-03', status: 'On Leave', checkIn: null, checkOut: null, hours: 0 },
  { id: 'att_9041', employeeId: 'emp_336', date: '2026-12-01', status: 'Work From Home', checkIn: '09:30', checkOut: '17:45', hours: 8.2 },
  { id: 'att_9042', employeeId: 'emp_336', date: '2026-12-02', status: 'Present', checkIn: '09:40', checkOut: '18:12', hours: 8.5 },
  { id: 'att_9043', employeeId: 'emp_336', date: '2026-12-03', status: 'Present', checkIn: '09:22', checkOut: '18:02', hours: 8.7 },
  { id: 'att_9051', employeeId: 'emp_340', date: '2026-11-27', status: 'Present', checkIn: '10:05', checkOut: '18:30', hours: 8.4 },
  { id: 'att_9052', employeeId: 'emp_340', date: '2026-12-01', status: 'Present', checkIn: '09:58', checkOut: '18:22', hours: 8.4 },
  { id: 'att_9053', employeeId: 'emp_340', date: '2026-12-02', status: 'Absent', checkIn: null, checkOut: null, hours: 0 },
  { id: 'att_9061', employeeId: 'emp_344', date: '2026-12-01', status: 'Present', checkIn: '08:52', checkOut: '17:20', hours: 8.5 },
  { id: 'att_9062', employeeId: 'emp_344', date: '2026-12-02', status: 'On Leave', checkIn: null, checkOut: null, hours: 0 },
  { id: 'att_9063', employeeId: 'emp_344', date: '2026-12-03', status: 'Present', checkIn: '08:58', checkOut: '17:28', hours: 8.5 },
  { id: 'att_9071', employeeId: 'emp_349', date: '2026-12-01', status: 'On Leave', checkIn: null, checkOut: null, hours: 0 },
  { id: 'att_9072', employeeId: 'emp_349', date: '2026-12-02', status: 'On Leave', checkIn: null, checkOut: null, hours: 0 },
  { id: 'att_9073', employeeId: 'emp_349', date: '2026-12-03', status: 'On Leave', checkIn: null, checkOut: null, hours: 0 },
]

const leaves = [
  { id: 'lv_5021', employeeId: 'emp_349', type: 'Sick', from: '2026-12-01', to: '2026-12-08', days: 6, reason: 'Post-operative recovery advised by the doctor.', status: 'Approved', appliedAt: '2026-11-24T07:40:00.000Z', decidedBy: 'Hemalekha', decidedAt: '2026-11-25T09:05:00.000Z' },
  { id: 'lv_5030', employeeId: 'emp_322', type: 'Casual', from: '2026-12-10', to: '2026-12-10', days: 1, reason: 'Family function out of town.', status: 'Pending', appliedAt: '2026-12-02T10:15:00.000Z', decidedBy: null, decidedAt: null },
  { id: 'lv_5031', employeeId: 'emp_331', type: 'Earned', from: '2026-12-07', to: '2026-12-09', days: 3, reason: 'Personal travel already planned.', status: 'Pending', appliedAt: '2026-12-01T12:30:00.000Z', decidedBy: null, decidedAt: null },
  { id: 'lv_5032', employeeId: 'emp_344', type: 'Sick', from: '2026-12-02', to: '2026-12-02', days: 1, reason: 'Fever with a doctor’s advice note.', status: 'Approved', appliedAt: '2026-12-01T06:55:00.000Z', decidedBy: 'Hemalekha', decidedAt: '2026-12-01T08:10:00.000Z' },
  { id: 'lv_5033', employeeId: 'emp_340', type: 'Casual', from: '2026-12-11', to: '2026-12-12', days: 2, reason: 'Sister’s wedding.', status: 'Pending', appliedAt: '2026-12-03T08:20:00.000Z', decidedBy: null, decidedAt: null },
  { id: 'lv_5034', employeeId: 'emp_336', type: 'Loss of Pay', from: '2026-11-19', to: '2026-11-20', days: 2, reason: 'Unplanned medical situation at home.', status: 'Rejected', appliedAt: '2026-11-18T15:00:00.000Z', decidedBy: 'Hemalekha', decidedAt: '2026-11-19T09:30:00.000Z', note: 'Please use the sick leave balance for this.' },
]

// ---------------------------------------------------------------------------
// Token store
// ---------------------------------------------------------------------------

/** Issued sandbox tokens. Nothing here is a real credential. */
const issuedTokens = new Map()

function base64(value) {
  if (typeof btoa === 'function') return btoa(value)
  return Buffer.from(value, 'utf-8').toString('base64')
}

function mintToken(subject, scopes, email, name, role) {
  const header = base64(JSON.stringify({ alg: 'none', typ: 'JWT', demo: true }))
  const payload = base64(
    JSON.stringify({
      sub: subject,
      email,
      name,
      role,
      scopes,
      iat: Math.floor(Date.now() / 1000),
      exp: Math.floor(Date.now() / 1000) + 3600,
      demo: true,
    }),
  )
  const token = `${header}.${payload}.demo-signature`
  issuedTokens.set(token, {
    subject,
    scopes,
    email,
    name,
    role,
    expiresAt: Date.now() + 3600 * 1000,
  })
  return token
}

/**
 * Signs in against the sandbox identity store.
 *
 * Only the demo credential pair works, and the token it returns carries no
 * power anywhere except inside this simulator.
 */
export function sandboxLogin({ email, password, scopes }) {
  if (!email || !password) {
    return { ok: false, error: { code: 'INVALID_REQUEST', message: 'An email and a password are both required.' } }
  }
  if (email.trim().toLowerCase() !== DEMO_CREDENTIALS.email || password !== DEMO_CREDENTIALS.password) {
    return {
      ok: false,
      error: {
        code: 'INVALID_CREDENTIALS',
        message: 'That email and password combination was not recognised. The sandbox accepts demo@campuscreatives.in / demo-password.',
      },
    }
  }

  const granted = Array.isArray(scopes) && scopes.length ? scopes : ALL_SCOPES
  const token = mintToken('usr_104', granted, email, 'Demo Operator', 'Administrator')

  return {
    ok: true,
    token,
    refreshToken: `rt_demo_${Math.random().toString(16).slice(2, 18)}`,
    tokenType: 'Bearer',
    expiresIn: 3600,
    scope: granted.join(' '),
    user: { id: 'usr_104', name: 'Demo Operator', email, role: 'Administrator' },
  }
}

/** The token used when a visitor wants to try the explorer immediately. */
export function mintQuickDemoToken(scopes = ALL_SCOPES) {
  return mintToken('usr_104', scopes, DEMO_CREDENTIALS.email, 'Demo Operator', 'Administrator')
}

export function revokeToken(token) {
  issuedTokens.delete(token)
}

// ---------------------------------------------------------------------------
// Request handling
// ---------------------------------------------------------------------------

function splitPath(path) {
  const [rawPath, queryString = ''] = path.split('?')
  const query = {}
  new URLSearchParams(queryString).forEach((value, key) => {
    query[key] = value
  })
  return { rawPath, query }
}

function matchEndpoint(method, path) {
  const { rawPath } = splitPath(path)
  const actual = rawPath.split('/').filter(Boolean)
  const candidates = ENDPOINTS.filter((endpoint) => endpoint.method === method)

  for (const endpoint of candidates) {
    const expected = endpoint.path.split('/').filter(Boolean)
    if (expected.length !== actual.length) continue

    const params = {}
    let matched = true

    for (let index = 0; index < expected.length; index += 1) {
      if (expected[index].startsWith(':')) {
        params[expected[index].slice(1)] = decodeURIComponent(actual[index])
      } else if (expected[index] !== actual[index]) {
        matched = false
        break
      }
    }

    if (matched) return { endpoint, params }
  }

  return { endpoint: null, params: {} }
}

function workingDaysBetween(from, to) {
  const start = new Date(from)
  const end = new Date(to)
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return 0

  let count = 0
  const cursor = new Date(start)
  while (cursor <= end) {
    const day = cursor.getDay()
    if (day !== 0 && day !== 6) count += 1
    cursor.setDate(cursor.getDate() + 1)
  }
  return count
}

function paginate(rows, query) {
  const page = Math.max(1, Number.parseInt(query.page, 10) || 1)
  const limit = Math.min(100, Math.max(1, Number.parseInt(query.limit, 10) || 10))
  const total = rows.length
  const totalPages = Math.max(1, Math.ceil(total / limit))
  const start = (page - 1) * limit

  return {
    data: rows.slice(start, start + limit),
    meta: { page, limit, total, totalPages },
  }
}

function fail(status, code, message, details) {
  return {
    status,
    body: { error: { code, message, ...(details ? { details } : {}) } },
  }
}

function authenticate(endpoint, token) {
  if (!endpoint.auth) return { ok: true }

  if (!token) {
    return { ok: false, ...fail(401, 'UNAUTHENTICATED', 'No bearer token was supplied.') }
  }

  const record = issuedTokens.get(token)
  if (!record) {
    return { ok: false, ...fail(401, 'INVALID_TOKEN', 'That token was not issued by this service. Sign in to get a new one.') }
  }
  if (record.expiresAt < Date.now()) {
    issuedTokens.delete(token)
    return { ok: false, ...fail(401, 'TOKEN_EXPIRED', 'The access token has expired. Refresh it and try again.') }
  }

  const missing = (endpoint.scopes ?? []).filter((scope) => !record.scopes.includes(scope))
  if (missing.length) {
    return {
      ok: false,
      ...fail(403, 'INSUFFICIENT_SCOPE', `This token cannot perform this action. It is missing the ${missing.join(', ')} scope.`),
    }
  }

  return { ok: true, record }
}

function listProjects(query) {
  let rows = projects.filter((project) => !project.archived)
  if (query.status) rows = rows.filter((project) => project.status === query.status)
  if (query.search) {
    const needle = query.search.toLowerCase()
    rows = rows.filter(
      (project) =>
        project.name.toLowerCase().includes(needle) || project.client.toLowerCase().includes(needle),
    )
  }
  return paginate(rows, query)
}

function listLeads(query) {
  let rows = [...leads]
  if (query.status) rows = rows.filter((lead) => lead.status === query.status)
  if (query.source) rows = rows.filter((lead) => lead.source === query.source)
  if (query.ownerId) rows = rows.filter((lead) => lead.ownerId === query.ownerId)
  if (query.search) {
    const needle = query.search.toLowerCase()
    rows = rows.filter(
      (lead) =>
        lead.name.toLowerCase().includes(needle) ||
        lead.company.toLowerCase().includes(needle) ||
        lead.email.toLowerCase().includes(needle),
    )
  }
  return paginate(rows, query)
}

function listEmployees(query) {
  let rows = [...employees]
  if (query.department) rows = rows.filter((employee) => employee.department === query.department)
  if (query.status) rows = rows.filter((employee) => employee.status === query.status)
  return paginate(rows, query)
}

function listAttendance(query) {
  let rows = [...attendance]
  if (query.from) rows = rows.filter((record) => record.date >= query.from)
  if (query.to) rows = rows.filter((record) => record.date <= query.to)
  if (query.employeeId) rows = rows.filter((record) => record.employeeId === query.employeeId)
  if (query.status) rows = rows.filter((record) => record.status === query.status)
  return paginate(rows, query)
}

function listLeaves(query) {
  let rows = [...leaves]
  if (query.status) rows = rows.filter((leave) => leave.status === query.status)
  if (query.employeeId) rows = rows.filter((leave) => leave.employeeId === query.employeeId)
  return paginate(rows, query)
}

function handleResource(endpoint, { params, query, body, record }) {
  switch (endpoint.id) {
    case 'auth-login': {
      const result = sandboxLogin({
        email: body?.email,
        password: body?.password,
        scopes: body?.scopes,
      })
      if (!result.ok) return fail(400, result.error.code, result.error.message)
      return { status: 200, body: result }
    }

    case 'auth-refresh': {
      if (!body?.refreshToken) {
        return fail(400, 'INVALID_REQUEST', 'A refreshToken is required.')
      }
      const scopes = ALL_SCOPES
      const token = mintToken('usr_104', scopes, DEMO_CREDENTIALS.email, 'Demo Operator', 'Administrator')
      return {
        status: 200,
        body: {
          token,
          refreshToken: body.refreshToken,
          tokenType: 'Bearer',
          expiresIn: 3600,
          scope: scopes.join(' '),
        },
      }
    }

    case 'auth-me':
      return {
        status: 200,
        body: {
          user: {
            id: record?.subject,
            name: record?.name,
            email: record?.email,
            role: record?.role,
            scopes: record?.scopes ?? [],
          },
          token: {
            expiresAt: new Date(record?.expiresAt ?? Date.now()).toISOString(),
            scope: (record?.scopes ?? []).join(' '),
          },
        },
      }

    case 'auth-logout':
      return { status: 200, body: { ok: true } }

    case 'projects-list':
      return { status: 200, body: listProjects(query) }

    case 'project-get': {
      const project = projects.find((item) => item.id === params.id)
      if (!project) return fail(404, 'NOT_FOUND', 'No project with that identifier exists.')
      return {
        status: 200,
        body: {
          data: {
            ...project,
            milestones: [
              { id: 'ms_11', title: 'Catalogue and cart', dueDate: '2026-11-02', done: true },
              { id: 'ms_12', title: 'Payment gateway integration', dueDate: '2026-12-20', done: false },
            ],
            members: [{ id: 'usr_104', name: 'Demo Operator', role: 'Technical lead' }],
          },
        },
      }
    }

    case 'project-create': {
      if (!body?.name || !body?.clientId || !body?.startDate) {
        return fail(422, 'VALIDATION_FAILED', 'The name, clientId and startDate fields are required.', {
          name: !body?.name ? 'Required' : undefined,
          clientId: !body?.clientId ? 'Required' : undefined,
          startDate: !body?.startDate ? 'Required' : undefined,
        })
      }
      const client = customers.find((item) => item.id === body.clientId)
      if (!client) return fail(422, 'VALIDATION_FAILED', 'No customer exists with that clientId.')

      const created = {
        id: `prj_${Math.floor(2300 + Math.random() * 90)}`,
        name: body.name,
        clientId: body.clientId,
        client: client.name,
        status: body.status ?? 'active',
        progress: 0,
        budget: body.budget ?? 0,
        currency: body.currency ?? 'INR',
        startDate: body.startDate,
        dueDate: body.dueDate ?? null,
        archived: false,
      }
      projects.unshift(created)
      return { status: 201, body: { data: created } }
    }

    case 'project-update': {
      const project = projects.find((item) => item.id === params.id)
      if (!project) return fail(404, 'NOT_FOUND', 'No project with that identifier exists.')
      if (body?.progress !== undefined) {
        const progress = Number(body.progress)
        if (Number.isNaN(progress) || progress < 0 || progress > 100) {
          return fail(422, 'VALIDATION_FAILED', 'progress must be a number between 0 and 100.')
        }
        project.progress = progress
      }
      if (body?.status !== undefined) project.status = body.status
      if (body?.budget !== undefined) project.budget = body.budget
      if (body?.name !== undefined) project.name = body.name
      return {
        status: 200,
        body: { data: { id: project.id, name: project.name, status: project.status, progress: project.progress, updatedAt: new Date().toISOString() } },
      }
    }

    case 'project-delete': {
      const project = projects.find((item) => item.id === params.id)
      if (!project) return fail(404, 'NOT_FOUND', 'No project with that identifier exists.')
      project.archived = true
      return { status: 200, body: { ok: true, data: { id: project.id, archivedAt: new Date().toISOString() } } }
    }

    case 'customers-list':
      return { status: 200, body: paginate([...customers], query) }

    case 'customer-create': {
      if (!body?.name || !body?.city) {
        return fail(422, 'VALIDATION_FAILED', 'name and city are required.')
      }
      if (customers.some((customer) => customer.name.toLowerCase() === body.name.trim().toLowerCase())) {
        return fail(409, 'DUPLICATE', 'A customer with that name already exists.')
      }
      const created = {
        id: `cus_${Math.floor(160 + Math.random() * 90)}`,
        name: body.name,
        industry: body.industry ?? 'Other',
        city: body.city,
        tier: body.tier ?? 'standard',
        lifetimeValue: 0,
        projectsCount: 0,
      }
      customers.push(created)
      return { status: 201, body: { data: created } }
    }

    case 'leads-list':
      return { status: 200, body: listLeads(query) }

    case 'lead-create': {
      if (!body?.name || !body?.company || !body?.email) {
        return fail(422, 'VALIDATION_FAILED', 'name, company and email are required.')
      }
      if (leads.some((lead) => lead.email.toLowerCase() === String(body.email).toLowerCase())) {
        return fail(409, 'DUPLICATE', 'A lead with that email address already exists.')
      }
      const created = {
        id: `lead_${8900 + Math.floor(Math.random() * 90)}`,
        name: body.name,
        company: body.company,
        email: body.email,
        phone: body.phone ?? null,
        source: body.source ?? 'Website',
        status: 'New',
        temperature: body.temperature ?? 'Warm',
        value: body.value ?? 0,
        ownerId: body.ownerId ?? 'usr_201',
        notes: body.notes ?? '',
        createdAt: new Date().toISOString(),
      }
      leads.unshift(created)
      return { status: 201, body: { data: created } }
    }

    case 'lead-update': {
      const lead = leads.find((item) => item.id === params.id)
      if (!lead) return fail(404, 'NOT_FOUND', 'No lead with that identifier exists.')
      const allowed = ['New', 'Contacted', 'Qualified', 'Proposal', 'Negotiation', 'Won', 'Lost']
      if (body?.status !== undefined && !allowed.includes(body.status)) {
        return fail(422, 'VALIDATION_FAILED', `status is not one of the allowed values: ${allowed.join(', ')}.`)
      }
      if (body?.status !== undefined) {
        lead.status = body.status
        lead.convertedAt = body.status === 'Won' ? new Date().toISOString() : null
      }
      if (body?.ownerId !== undefined) lead.ownerId = body.ownerId
      if (body?.value !== undefined) lead.value = body.value
      if (body?.notes !== undefined) lead.notes = body.notes
      if (body?.temperature !== undefined) lead.temperature = body.temperature
      return {
        status: 200,
        body: { data: { id: lead.id, status: lead.status, ownerId: lead.ownerId, value: lead.value, updatedAt: new Date().toISOString() } },
      }
    }

    case 'employees-list':
      return { status: 200, body: listEmployees(query) }

    case 'employee-get': {
      const employee = employees.find((item) => item.id === params.id)
      if (!employee) return fail(404, 'NOT_FOUND', 'No employee with that identifier exists.')
      return { status: 200, body: { data: employee } }
    }

    case 'attendance-list':
      return { status: 200, body: listAttendance(query) }

    case 'attendance-create': {
      if (!body?.employeeId || !body?.date || !body?.status) {
        return fail(422, 'VALIDATION_FAILED', 'employeeId, date and status are required.')
      }
      if (!employees.some((employee) => employee.id === body.employeeId)) {
        return fail(404, 'NOT_FOUND', 'No employee with that identifier exists.')
      }
      const existing = attendance.find(
        (record) => record.employeeId === body.employeeId && record.date === body.date,
      )
      const record = {
        id: existing?.id ?? `att_${9100 + Math.floor(Math.random() * 90)}`,
        employeeId: body.employeeId,
        date: body.date,
        status: body.status,
        checkIn: body.checkIn ?? null,
        checkOut: body.checkOut ?? null,
        hours: body.hours ?? 0,
      }
      if (existing) {
        Object.assign(existing, record)
        return { status: 200, body: { data: existing } }
      }
      attendance.push(record)
      return { status: 201, body: { data: record } }
    }

    case 'leaves-list':
      return { status: 200, body: listLeaves(query) }

    case 'leave-create': {
      if (!body?.employeeId || !body?.type || !body?.from || !body?.to) {
        return fail(422, 'VALIDATION_FAILED', 'employeeId, type, from and to are required.')
      }
      if (new Date(body.to) < new Date(body.from)) {
        return fail(422, 'INVALID_DATE_RANGE', 'The end date cannot fall before the start date.')
      }
      const created = {
        id: `lv_${5100 + Math.floor(Math.random() * 90)}`,
        employeeId: body.employeeId,
        type: body.type,
        from: body.from,
        to: body.to,
        days: workingDaysBetween(body.from, body.to),
        reason: body.reason ?? '',
        status: 'Pending',
        appliedAt: new Date().toISOString(),
        decidedBy: null,
        decidedAt: null,
      }
      leaves.unshift(created)
      return { status: 201, body: { data: created } }
    }

    case 'leave-update': {
      const leave = leaves.find((item) => item.id === params.id)
      if (!leave) return fail(404, 'NOT_FOUND', 'No leave request with that identifier exists.')
      if (leave.status !== 'Pending') {
        return fail(409, 'ALREADY_DECIDED', 'That request has already been decided.')
      }
      if (!['Approved', 'Rejected'].includes(body?.status)) {
        return fail(422, 'VALIDATION_FAILED', 'status must be either Approved or Rejected.')
      }
      leave.status = body.status
      leave.note = body.note ?? ''
      leave.decidedBy = 'Demo Operator'
      leave.decidedAt = new Date().toISOString()

      if (body.status === 'Approved') {
        for (const record of attendance) {
          if (
            record.employeeId === leave.employeeId &&
            record.date >= leave.from &&
            record.date <= leave.to &&
            record.status !== 'On Leave'
          ) {
            record.status = 'On Leave'
            record.checkIn = null
            record.checkOut = null
            record.hours = 0
          }
        }
      }

      return {
        status: 200,
        body: { data: { id: leave.id, status: leave.status, decidedBy: leave.decidedBy, decidedAt: leave.decidedAt, note: leave.note } },
      }
    }

    case 'report-conversion': {
      const months = Math.min(24, Math.max(1, Number.parseInt(query.months, 10) || 6))
      const labels = ['2026-07', '2026-08', '2026-09', '2026-10', '2026-11', '2026-12']
      const data = labels.slice(-months).map((month, index) => {
        const rows = leads.filter((lead) => lead.createdAt.startsWith(month))
        const converted = rows.filter((lead) => lead.status === 'Won').length
        const count = Math.max(rows.length, 23 + index * 3)
        return {
          month,
          leads: count,
          converted,
          rate: Number(((converted / count) * 100).toFixed(1)),
        }
      })
      return { status: 200, body: { data } }
    }

    case 'report-lead-sources': {
      const sources = ['Referral', 'Website', 'LinkedIn', 'Exhibition', 'Cold Call', 'Social Media']
      const data = sources.map((source) => {
        const rows = leads.filter((lead) => lead.source === source)
        const converted = rows.filter((lead) => lead.status === 'Won').length
        const count = rows.length || Math.floor(Math.random() * 18) + 4
        return { source, leads: count, converted, rate: Number(((converted / count) * 100).toFixed(1)) }
      })
      return { status: 200, body: { data } }
    }

    case 'system-health':
      return {
        status: 200,
        body: { status: 'ok', uptime: 8412, version: '2026.11.4', timestamp: new Date().toISOString() },
      }

    case 'system-status':
      return {
        status: 200,
        body: {
          components: [
            { name: 'api', status: 'operational', latencyMs: 24 },
            { name: 'database', status: 'operational', latencyMs: 11 },
            { name: 'queue', status: 'operational', latencyMs: 38 },
            { name: 'object-store', status: 'operational', latencyMs: 52 },
          ],
        },
      }

    default:
      return fail(404, 'NOT_FOUND', 'That endpoint is not implemented by the sandbox.')
  }
}

/**
 * Sends a request to the sandbox.
 *
 * Nothing leaves the browser. The returned object has the same shape a real
 * client would produce: a status, a body, a set of headers and the time the
 * call took.
 */
export async function sandboxRequest({ method, path, headers = {}, body = null, token = null }) {
  const startedAt = performance.now()
  const { query } = splitPath(path)
  const { endpoint, params } = matchEndpoint(method, path)

  await new Promise((resolve) => {
    window.setTimeout(resolve, LATENCY_MIN + Math.random() * (LATENCY_MAX - LATENCY_MIN))
  })

  const duration = Math.round(performance.now() - startedAt)

  if (!endpoint) {
    return {
      status: 404,
      body: { error: { code: 'NOT_FOUND', message: `No route matches ${method} ${path}.` } },
      headers: { 'content-type': 'application/json' },
      duration,
      at: new Date().toISOString(),
    }
  }

  // A deliberate hook for demonstrating the error state. Anything that sends
  // `forceError: true` gets a server error back.
  if (body && typeof body === 'object' && body.forceError === true) {
    return {
      status: 500,
      body: { error: { code: 'INTERNAL_ERROR', message: 'Something went wrong while handling the request. The request was not applied.' } },
      headers: { 'content-type': 'application/json', 'x-request-id': `req_${Math.random().toString(16).slice(2, 12)}` },
      duration,
      at: new Date().toISOString(),
    }
  }

  const auth = authenticate(endpoint, token)
  if (!auth.ok) {
    return {
      status: auth.status,
      body: auth.body,
      headers: { 'content-type': 'application/json', 'x-request-id': `req_${Math.random().toString(16).slice(2, 12)}` },
      duration,
      at: new Date().toISOString(),
    }
  }

  const result = handleResource(endpoint, { params, query, body, record: auth.record })

  return {
    status: result.status,
    body: result.body,
    headers: {
      'content-type': 'application/json',
      'x-request-id': `req_${Math.random().toString(16).slice(2, 12)}`,
      'x-ratelimit-limit': '60',
      'x-ratelimit-remaining': String(Math.floor(Math.random() * 59) + 1),
      ...(result.status >= 400 ? { 'retry-after': '60' } : {}),
    },
    duration,
    at: new Date().toISOString(),
  }
}

/** The dataset, exposed so the demo can show how much it holds. */
export function sandboxStats() {
  return {
    projects: projects.filter((project) => !project.archived).length,
    customers: customers.length,
    leads: leads.length,
    employees: employees.length,
    attendance: attendance.length,
    leaves: leaves.length,
  }
}
