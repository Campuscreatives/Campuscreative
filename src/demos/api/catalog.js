/**
 * The endpoint catalogue for the API Explorer demo.
 *
 * These endpoints describe a fictional "CampusCreatives Cloud API". They are
 * the specification the sandbox in `./sandbox.js` serves. Nothing here talks
 * to a real server, and nothing here describes a live CampusCreatives system.
 *
 * Every endpoint carries the material the documentation tab needs: a
 * summary, a description, its parameters, an example body, the shape of the
 * response and the errors it can return.
 */

export const GROUPS = [
  { key: 'Auth', label: 'Authentication' },
  { key: 'Projects', label: 'Projects' },
  { key: 'Customers', label: 'Customers' },
  { key: 'Leads', label: 'Leads' },
  { key: 'Employees', label: 'Employees' },
  { key: 'Attendance', label: 'Attendance' },
  { key: 'Leaves', label: 'Leave' },
  { key: 'Reports', label: 'Reports' },
  { key: 'System', label: 'System' },
]

export const METHODS = ['GET', 'POST', 'PUT', 'DELETE']

const RATE = '60 requests / minute per token'

export const ENDPOINTS = [
  // ---------------------------------------------------------------- Auth ---
  {
    id: 'auth-login',
    group: 'Auth',
    method: 'POST',
    path: '/api/auth/login',
    summary: 'Exchange credentials for an access token',
    description:
      'Validates an email and password against the identity store and returns a short-lived access token. The token is a bearer token: send it in the Authorization header on every subsequent request.',
    auth: false,
    scopes: [],
    rateLimit: '10 requests / minute per IP',
    params: [],
    headers: [
      { name: 'Content-Type', value: 'application/json', required: true, description: 'Always application/json.' },
    ],
    body: {
      description: 'The credentials to exchange for a token.',
      example: {
        email: 'demo@campuscreatives.in',
        password: 'demo-password',
        scopes: ['projects:read', 'projects:write', 'leads:read', 'leads:write'],
      },
    },
    responseSchema:
      '{ token, refreshToken, tokenType: "Bearer", expiresIn, scope, user: { id, name, email, role } }',
    responseExample: {
      token: 'eyJhbGciOiJub25lIn0.eyJzdWIiOiJ1c2VyXzEwNCIsInNjb3BlcyI6WyJwcm9qZWN0czpyZWFkIl0sImV4cCI6NjE3NjU2MzAwfQ.demo-signature',
      refreshToken: 'rt_demo_2f9c41a8b6e04d17',
      tokenType: 'Bearer',
      expiresIn: 3600,
      scope: 'projects:read projects:write leads:read leads:write',
      user: { id: 'usr_104', name: 'Demo Operator', email: 'demo@campuscreatives.in', role: 'Administrator' },
    },
    errors: [
      { status: 400, code: 'INVALID_REQUEST', message: 'The request body is missing email or password.' },
      { status: 401, code: 'INVALID_CREDENTIALS', message: 'That email and password combination was not recognised.' },
      { status: 429, code: 'RATE_LIMITED', message: 'Too many sign-in attempts. Try again in a minute.' },
    ],
  },
  {
    id: 'auth-refresh',
    group: 'Auth',
    method: 'POST',
    path: '/api/auth/refresh',
    summary: 'Exchange a refresh token for a new access token',
    description:
      'Access tokens are short lived. Send the refresh token you were issued and the API returns a fresh access token without asking for the password again.',
    auth: false,
    scopes: [],
    rateLimit: '30 requests / minute per refresh token',
    params: [],
    headers: [],
    body: {
      description: 'The refresh token issued at sign-in.',
      example: { refreshToken: 'rt_demo_2f9c41a8b6e04d17' },
    },
    responseSchema: '{ token, refreshToken, tokenType: "Bearer", expiresIn, scope }',
    errors: [
      { status: 401, code: 'INVALID_REFRESH_TOKEN', message: 'That refresh token is not valid or has been revoked.' },
    ],
  },
  {
    id: 'auth-me',
    group: 'Auth',
    method: 'GET',
    path: '/api/auth/me',
    summary: 'Read the profile behind the current token',
    description:
      'Returns the user, their role and the scopes the current token carries. Useful for checking that a token is still valid before a long-running job.',
    auth: true,
    scopes: [],
    rateLimit: RATE,
    params: [],
    headers: [{ name: 'Authorization', value: 'Bearer <token>', required: true, description: 'The access token.' }],
    body: null,
    responseSchema: '{ user: { id, name, email, role, scopes[] }, token: { expiresAt, scope } }',
    responseExample: {
      user: {
        id: 'usr_104',
        name: 'Demo Operator',
        email: 'demo@campuscreatives.in',
        role: 'Administrator',
        scopes: ['projects:read', 'projects:write', 'leads:read', 'leads:write'],
      },
      token: { expiresAt: '2026-12-03T18:00:00.000Z', scope: 'projects:read projects:write leads:read leads:write' },
    },
    errors: [
      { status: 401, code: 'UNAUTHENTICATED', message: 'No bearer token was supplied.' },
      { status: 401, code: 'TOKEN_EXPIRED', message: 'The access token has expired. Refresh it and try again.' },
    ],
  },
  {
    id: 'auth-logout',
    group: 'Auth',
    method: 'POST',
    path: '/api/auth/logout',
    summary: 'Revoke the current session',
    description:
      'Invalidates the access token and the refresh token that belong to the call, so any client still holding them stops working immediately.',
    auth: true,
    scopes: [],
    rateLimit: RATE,
    params: [],
    headers: [],
    body: null,
    responseSchema: '{ ok: true }',
    errors: [{ status: 401, code: 'UNAUTHENTICATED', message: 'No bearer token was supplied.' }],
  },

  // ------------------------------------------------------------ Projects ---
  {
    id: 'projects-list',
    group: 'Projects',
    method: 'GET',
    path: '/api/projects',
    summary: 'List projects',
    description:
      'Returns a page of projects, newest first. Supports filtering by status and client, free-text search across the name and the client, and pagination.',
    auth: true,
    scopes: ['projects:read'],
    rateLimit: RATE,
    params: [
      { name: 'page', in: 'query', type: 'integer', required: false, description: 'Page number, starting at 1.', example: '1' },
      { name: 'limit', in: 'query', type: 'integer', required: false, description: 'Records per page, 1 to 100.', example: '10' },
      { name: 'status', in: 'query', type: 'string', required: false, description: 'Filter by status.', example: 'active' },
      { name: 'search', in: 'query', type: 'string', required: false, description: 'Matches the project name or the client name.', example: 'commerce' },
    ],
    headers: [{ name: 'Authorization', value: 'Bearer <token>', required: true, description: 'The access token.' }],
    body: null,
    responseSchema:
      '{ data: [{ id, name, client, status, progress, budget, currency, startDate, dueDate }], meta: { page, limit, total, totalPages } }',
    responseExample: {
      data: [
        {
          id: 'prj_2291',
          name: 'Commerce platform rebuild',
          client: 'Northwind Retail',
          status: 'active',
          progress: 64,
          budget: 1850000,
          currency: 'INR',
          startDate: '2026-09-14',
          dueDate: '2027-01-30',
        },
      ],
      meta: { page: 1, limit: 10, total: 6, totalPages: 1 },
    },
    errors: [
      { status: 401, code: 'UNAUTHENTICATED', message: 'No bearer token was supplied.' },
      { status: 403, code: 'INSUFFICIENT_SCOPE', message: 'This token cannot read projects.' },
    ],
  },
  {
    id: 'project-get',
    group: 'Projects',
    method: 'GET',
    path: '/api/projects/:id',
    summary: 'Read a single project',
    description:
      'Returns one project in full, including its milestones and the members assigned to it.',
    auth: true,
    scopes: ['projects:read'],
    rateLimit: RATE,
    params: [
      { name: 'id', in: 'path', type: 'string', required: true, description: 'The project identifier.', example: 'prj_2291' },
    ],
    headers: [{ name: 'Authorization', value: 'Bearer <token>', required: true, description: 'The access token.' }],
    body: null,
    responseSchema:
      '{ data: { id, name, client, status, progress, budget, currency, startDate, dueDate, milestones: [{ id, title, dueDate, done }], members: [{ id, name, role }] } }',
    responseExample: {
      data: {
        id: 'prj_2291',
        name: 'Commerce platform rebuild',
        client: 'Northwind Retail',
        status: 'active',
        progress: 64,
        budget: 1850000,
        currency: 'INR',
        startDate: '2026-09-14',
        dueDate: '2027-01-30',
        milestones: [
          { id: 'ms_11', title: 'Catalogue and cart', dueDate: '2026-11-02', done: true },
          { id: 'ms_12', title: 'Payment gateway integration', dueDate: '2026-12-20', done: false },
        ],
        members: [{ id: 'usr_104', name: 'Demo Operator', role: 'Technical lead' }],
      },
    },
    errors: [
      { status: 401, code: 'UNAUTHENTICATED', message: 'No bearer token was supplied.' },
      { status: 404, code: 'NOT_FOUND', message: 'No project with that identifier exists.' },
    ],
  },
  {
    id: 'project-create',
    group: 'Projects',
    method: 'POST',
    path: '/api/projects',
    summary: 'Create a project',
    description:
      'Creates a project and returns it with a generated identifier. The client must already exist; pass an existing customer identifier in clientId.',
    auth: true,
    scopes: ['projects:write'],
    rateLimit: RATE,
    params: [],
    headers: [{ name: 'Content-Type', value: 'application/json', required: true, description: 'Always application/json.' }],
    body: {
      description: 'The project to create.',
      example: {
        name: 'Client portal',
        clientId: 'cus_118',
        status: 'active',
        budget: 640000,
        currency: 'INR',
        startDate: '2026-12-01',
        dueDate: '2027-03-15',
      },
    },
    responseSchema: '{ data: { id, name, clientId, status, progress, budget, currency, startDate, dueDate } }',
    responseExample: {
      data: {
        id: 'prj_2310',
        name: 'Client portal',
        clientId: 'cus_118',
        status: 'active',
        progress: 0,
        budget: 640000,
        currency: 'INR',
        startDate: '2026-12-01',
        dueDate: '2027-03-15',
      },
    },
    errors: [
      { status: 401, code: 'UNAUTHENTICATED', message: 'No bearer token was supplied.' },
      { status: 403, code: 'INSUFFICIENT_SCOPE', message: 'This token cannot write to projects.' },
      { status: 422, code: 'VALIDATION_FAILED', message: 'The name, clientId and startDate fields are required.' },
    ],
  },
  {
    id: 'project-update',
    group: 'Projects',
    method: 'PUT',
    path: '/api/projects/:id',
    summary: 'Update a project',
    description:
      'Replaces the fields you send and leaves the rest untouched. Send only the fields you want to change.',
    auth: true,
    scopes: ['projects:write'],
    rateLimit: RATE,
    params: [
      { name: 'id', in: 'path', type: 'string', required: true, description: 'The project identifier.', example: 'prj_2291' },
    ],
    headers: [{ name: 'Content-Type', value: 'application/json', required: true, description: 'Always application/json.' }],
    body: {
      description: 'The fields to change.',
      example: { status: 'on-hold', progress: 70 },
    },
    responseSchema: '{ data: { id, name, status, progress, updatedAt } }',
    errors: [
      { status: 401, code: 'UNAUTHENTICATED', message: 'No bearer token was supplied.' },
      { status: 404, code: 'NOT_FOUND', message: 'No project with that identifier exists.' },
      { status: 422, code: 'VALIDATION_FAILED', message: 'progress must be a number between 0 and 100.' },
    ],
  },
  {
    id: 'project-delete',
    group: 'Projects',
    method: 'DELETE',
    path: '/api/projects/:id',
    summary: 'Archive a project',
    description:
      'Archives a project. Archived projects stay readable but no longer appear in the default listing. Deletion is never destructive here, because project history is billing history.',
    auth: true,
    scopes: ['projects:write'],
    rateLimit: RATE,
    params: [
      { name: 'id', in: 'path', type: 'string', required: true, description: 'The project identifier.', example: 'prj_2291' },
    ],
    headers: [{ name: 'Authorization', value: 'Bearer <token>', required: true, description: 'The access token.' }],
    body: null,
    responseSchema: '{ ok: true, data: { id, archivedAt } }',
    errors: [
      { status: 401, code: 'UNAUTHENTICATED', message: 'No bearer token was supplied.' },
      { status: 403, code: 'INSUFFICIENT_SCOPE', message: 'This token cannot archive projects.' },
      { status: 404, code: 'NOT_FOUND', message: 'No project with that identifier exists.' },
    ],
  },

  // ----------------------------------------------------------- Customers ---
  {
    id: 'customers-list',
    group: 'Customers',
    method: 'GET',
    path: '/api/customers',
    summary: 'List customers',
    description:
      'Returns the organisations the studio works with, with the value of the work booked against each one.',
    auth: true,
    scopes: [],
    rateLimit: RATE,
    params: [
      { name: 'page', in: 'query', type: 'integer', required: false, description: 'Page number, starting at 1.', example: '1' },
      { name: 'limit', in: 'query', type: 'integer', required: false, description: 'Records per page.', example: '10' },
    ],
    headers: [{ name: 'Authorization', value: 'Bearer <token>', required: true, description: 'The access token.' }],
    body: null,
    responseSchema:
      '{ data: [{ id, name, industry, city, tier, lifetimeValue, projectsCount }], meta: { page, limit, total, totalPages } }',
    errors: [{ status: 401, code: 'UNAUTHENTICATED', message: 'No bearer token was supplied.' }],
  },
  {
    id: 'customer-create',
    group: 'Customers',
    method: 'POST',
    path: '/api/customers',
    summary: 'Create a customer',
    description: 'Adds an organisation to the customer register and returns the created record.',
    auth: true,
    scopes: [],
    rateLimit: RATE,
    params: [],
    headers: [{ name: 'Content-Type', value: 'application/json', required: true, description: 'Always application/json.' }],
    body: {
      description: 'The customer to create.',
      example: { name: 'Sundara Textiles', industry: 'Manufacturing', city: 'Coimbatore', tier: 'standard' },
    },
    responseSchema: '{ data: { id, name, industry, city, tier, lifetimeValue, projectsCount } }',
    errors: [
      { status: 422, code: 'VALIDATION_FAILED', message: 'name and city are required.' },
      { status: 409, code: 'DUPLICATE', message: 'A customer with that name already exists.' },
    ],
  },

  // --------------------------------------------------------------- Leads ---
  {
    id: 'leads-list',
    group: 'Leads',
    method: 'GET',
    path: '/api/leads',
    summary: 'List leads',
    description:
      'Returns leads from the sales pipeline, filterable by status, source and owner, with free-text search across the contact name and the company.',
    auth: true,
    scopes: ['leads:read'],
    rateLimit: RATE,
    params: [
      { name: 'page', in: 'query', type: 'integer', required: false, description: 'Page number, starting at 1.', example: '1' },
      { name: 'limit', in: 'query', type: 'integer', required: false, description: 'Records per page.', example: '10' },
      { name: 'status', in: 'query', type: 'string', required: false, description: 'Filter by pipeline status.', example: 'Qualified' },
      { name: 'source', in: 'query', type: 'string', required: false, description: 'Filter by lead source.', example: 'Referral' },
      { name: 'search', in: 'query', type: 'string', required: false, description: 'Matches the contact name, company or email.', example: 'anita' },
    ],
    headers: [{ name: 'Authorization', value: 'Bearer <token>', required: true, description: 'The access token.' }],
    body: null,
    responseSchema:
      '{ data: [{ id, name, company, email, source, status, temperature, value, ownerId, createdAt }], meta: { page, limit, total, totalPages } }',
    errors: [{ status: 401, code: 'UNAUTHENTICATED', message: 'No bearer token was supplied.' }],
  },
  {
    id: 'lead-create',
    group: 'Leads',
    method: 'POST',
    path: '/api/leads',
    summary: 'Create a lead',
    description:
      'Adds a lead to the top of the pipeline with status New. The email address must be unique across the pipeline.',
    auth: true,
    scopes: ['leads:write'],
    rateLimit: RATE,
    params: [],
    headers: [{ name: 'Content-Type', value: 'application/json', required: true, description: 'Always application/json.' }],
    body: {
      description: 'The lead to create.',
      example: {
        name: 'Anita Desai',
        company: 'Northwind Retail',
        email: 'anita@northwind.example',
        phone: '+91 98765 43210',
        source: 'Referral',
        value: 420000,
        temperature: 'Hot',
      },
    },
    responseSchema: '{ data: { id, name, company, email, source, status, temperature, value, ownerId, createdAt } }',
    errors: [
      { status: 422, code: 'VALIDATION_FAILED', message: 'name, company and email are required.' },
      { status: 409, code: 'DUPLICATE', message: 'A lead with that email address already exists.' },
    ],
  },
  {
    id: 'lead-update',
    group: 'Leads',
    method: 'PUT',
    path: '/api/leads/:id',
    summary: 'Update a lead',
    description:
      'Updates the status, owner, value or notes on a lead. Changing the status to Won also stamps a conversion date on the record.',
    auth: true,
    scopes: ['leads:write'],
    rateLimit: RATE,
    params: [
      { name: 'id', in: 'path', type: 'string', required: true, description: 'The lead identifier.', example: 'lead_8841' },
    ],
    headers: [{ name: 'Content-Type', value: 'application/json', required: true, description: 'Always application/json.' }],
    body: {
      description: 'The fields to change.',
      example: { status: 'Qualified', ownerId: 'usr_201', value: 520000 },
    },
    responseSchema: '{ data: { id, status, ownerId, value, updatedAt } }',
    errors: [
      { status: 404, code: 'NOT_FOUND', message: 'No lead with that identifier exists.' },
      { status: 422, code: 'VALIDATION_FAILED', message: 'status is not one of the allowed values.' },
    ],
  },

  // ----------------------------------------------------------- Employees ---
  {
    id: 'employees-list',
    group: 'Employees',
    method: 'GET',
    path: '/api/employees',
    summary: 'List employees',
    description:
      'Returns the staff directory, filterable by department and employment status.',
    auth: true,
    scopes: [],
    rateLimit: RATE,
    params: [
      { name: 'page', in: 'query', type: 'integer', required: false, description: 'Page number, starting at 1.', example: '1' },
      { name: 'limit', in: 'query', type: 'integer', required: false, description: 'Records per page.', example: '20' },
      { name: 'department', in: 'query', type: 'string', required: false, description: 'Filter by department name.', example: 'Engineering' },
      { name: 'status', in: 'query', type: 'string', required: false, description: 'Filter by employment status.', example: 'Active' },
    ],
    headers: [{ name: 'Authorization', value: 'Bearer <token>', required: true, description: 'The access token.' }],
    body: null,
    responseSchema:
      '{ data: [{ id, name, email, department, designation, location, status, joinedAt }], meta: { page, limit, total, totalPages } }',
    errors: [{ status: 401, code: 'UNAUTHENTICATED', message: 'No bearer token was supplied.' }],
  },
  {
    id: 'employee-get',
    group: 'Employees',
    method: 'GET',
    path: '/api/employees/:id',
    summary: 'Read an employee record',
    description:
      'Returns one employee with their department, manager, attendance summary and leave balance.',
    auth: true,
    scopes: [],
    rateLimit: RATE,
    params: [
      { name: 'id', in: 'path', type: 'string', required: true, description: 'The employee identifier.', example: 'emp_318' },
    ],
    headers: [{ name: 'Authorization', value: 'Bearer <token>', required: true, description: 'The access token.' }],
    body: null,
    responseSchema:
      '{ data: { id, name, email, department, designation, location, status, joinedAt, manager, attendanceRate, leaveBalance } }',
    errors: [
      { status: 404, code: 'NOT_FOUND', message: 'No employee with that identifier exists.' },
    ],
  },

  // ---------------------------------------------------------- Attendance ---
  {
    id: 'attendance-list',
    group: 'Attendance',
    method: 'GET',
    path: '/api/attendance',
    summary: 'List attendance records',
    description:
      'Returns daily attendance for the period requested, filterable by employee and by status.',
    auth: true,
    scopes: [],
    rateLimit: RATE,
    params: [
      { name: 'from', in: 'query', type: 'date', required: false, description: 'First day of the period, YYYY-MM-DD.', example: '2026-11-01' },
      { name: 'to', in: 'query', type: 'date', required: false, description: 'Last day of the period, YYYY-MM-DD.', example: '2026-12-03' },
      { name: 'employeeId', in: 'query', type: 'string', required: false, description: 'Limit to one employee.', example: 'emp_318' },
      { name: 'status', in: 'query', type: 'string', required: false, description: 'Present, Absent, On Leave, Work From Home or Half Day.', example: 'Absent' },
    ],
    headers: [{ name: 'Authorization', value: 'Bearer <token>', required: true, description: 'The access token.' }],
    body: null,
    responseSchema:
      '{ data: [{ id, employeeId, date, status, checkIn, checkOut, hours }], meta: { page, limit, total, totalPages } }',
    errors: [{ status: 422, code: 'VALIDATION_FAILED', message: 'from and to must be dates in YYYY-MM-DD form.' }],
  },
  {
    id: 'attendance-create',
    group: 'Attendance',
    method: 'POST',
    path: '/api/attendance',
    summary: 'Record attendance',
    description:
      'Records one attendance entry. Recording attendance for an employee and date that already exists replaces the earlier entry.',
    auth: true,
    scopes: [],
    rateLimit: RATE,
    params: [],
    headers: [{ name: 'Content-Type', value: 'application/json', required: true, description: 'Always application/json.' }],
    body: {
      description: 'The attendance entry.',
      example: { employeeId: 'emp_318', date: '2026-12-03', status: 'Present', checkIn: '09:42', checkOut: '18:10' },
    },
    responseSchema: '{ data: { id, employeeId, date, status, checkIn, checkOut, hours } }',
    errors: [
      { status: 422, code: 'VALIDATION_FAILED', message: 'employeeId, date and status are required.' },
      { status: 404, code: 'NOT_FOUND', message: 'No employee with that identifier exists.' },
    ],
  },

  // -------------------------------------------------------------- Leaves ---
  {
    id: 'leaves-list',
    group: 'Leaves',
    method: 'GET',
    path: '/api/leaves',
    summary: 'List leave requests',
    description:
      'Returns leave requests, filterable by status and employee, so a manager can work through the approval queue.',
    auth: true,
    scopes: [],
    rateLimit: RATE,
    params: [
      { name: 'page', in: 'query', type: 'integer', required: false, description: 'Page number, starting at 1.', example: '1' },
      { name: 'limit', in: 'query', type: 'integer', required: false, description: 'Records per page.', example: '10' },
      { name: 'status', in: 'query', type: 'string', required: false, description: 'Pending, Approved or Rejected.', example: 'Pending' },
      { name: 'employeeId', in: 'query', type: 'string', required: false, description: 'Limit to one employee.', example: 'emp_318' },
    ],
    headers: [{ name: 'Authorization', value: 'Bearer <token>', required: true, description: 'The access token.' }],
    body: null,
    responseSchema:
      '{ data: [{ id, employeeId, type, from, to, days, reason, status, appliedAt, decidedBy }], meta: { page, limit, total, totalPages } }',
    errors: [{ status: 401, code: 'UNAUTHENTICATED', message: 'No bearer token was supplied.' }],
  },
  {
    id: 'leave-create',
    group: 'Leaves',
    method: 'POST',
    path: '/api/leaves',
    summary: 'Submit a leave request',
    description:
      'Files a leave request for an employee. The number of days is calculated from the dates and the working week, and the request lands in the approval queue as Pending.',
    auth: true,
    scopes: [],
    rateLimit: RATE,
    params: [],
    headers: [{ name: 'Content-Type', value: 'application/json', required: true, description: 'Always application/json.' }],
    body: {
      description: 'The leave request.',
      example: {
        employeeId: 'emp_318',
        type: 'Sick',
        from: '2026-12-10',
        to: '2026-12-11',
        reason: 'Medical appointment and recovery.',
      },
    },
    responseSchema: '{ data: { id, employeeId, type, from, to, days, reason, status, appliedAt } }',
    errors: [
      { status: 422, code: 'VALIDATION_FAILED', message: 'employeeId, type, from and to are required.' },
      { status: 422, code: 'INVALID_DATE_RANGE', message: 'The end date cannot fall before the start date.' },
    ],
  },
  {
    id: 'leave-update',
    group: 'Leaves',
    method: 'PUT',
    path: '/api/leaves/:id',
    summary: 'Approve or reject a leave request',
    description:
      'Records a decision on a leave request. Approving a request also marks the employee as on leave for those dates in the attendance register.',
    auth: true,
    scopes: [],
    rateLimit: RATE,
    params: [
      { name: 'id', in: 'path', type: 'string', required: true, description: 'The leave request identifier.', example: 'lv_5021' },
    ],
    headers: [{ name: 'Content-Type', value: 'application/json', required: true, description: 'Always application/json.' }],
    body: {
      description: 'The decision.',
      example: { status: 'Approved', note: 'Approved. Handover shared with the team.' },
    },
    responseSchema: '{ data: { id, status, decidedBy, decidedAt, note } }',
    errors: [
      { status: 404, code: 'NOT_FOUND', message: 'No leave request with that identifier exists.' },
      { status: 409, code: 'ALREADY_DECIDED', message: 'That request has already been decided.' },
    ],
  },

  // ------------------------------------------------------------- Reports ---
  {
    id: 'report-conversion',
    group: 'Reports',
    method: 'GET',
    path: '/api/reports/conversion',
    summary: 'Conversion report',
    description:
      'Returns leads counted and leads converted, month by month, along with the conversion rate for each month.',
    auth: true,
    scopes: ['leads:read'],
    rateLimit: RATE,
    params: [
      { name: 'months', in: 'query', type: 'integer', required: false, description: 'How many months to include.', example: '6' },
    ],
    headers: [{ name: 'Authorization', value: 'Bearer <token>', required: true, description: 'The access token.' }],
    body: null,
    responseSchema: '{ data: [{ month, leads, converted, rate }] }',
    responseExample: {
      data: [
        { month: '2026-07', leads: 41, converted: 9, rate: 21.9 },
        { month: '2026-08', leads: 47, converted: 12, rate: 25.5 },
        { month: '2026-09', leads: 38, converted: 8, rate: 21.1 },
        { month: '2026-10', leads: 52, converted: 14, rate: 26.9 },
        { month: '2026-11', leads: 44, converted: 11, rate: 25.0 },
        { month: '2026-12', leads: 23, converted: 6, rate: 26.1 },
      ],
    },
    errors: [{ status: 403, code: 'INSUFFICIENT_SCOPE', message: 'This token cannot read reports.' }],
  },
  {
    id: 'report-lead-sources',
    group: 'Reports',
    method: 'GET',
    path: '/api/reports/lead-sources',
    summary: 'Lead source report',
    description:
      'Returns how many leads each source produced, and how many of those converted.',
    auth: true,
    scopes: ['leads:read'],
    rateLimit: RATE,
    params: [],
    headers: [{ name: 'Authorization', value: 'Bearer <token>', required: true, description: 'The access token.' }],
    body: null,
    responseSchema: '{ data: [{ source, leads, converted, rate }] }',
    responseExample: {
      data: [
        { source: 'Referral', leads: 38, converted: 15, rate: 39.5 },
        { source: 'Website', leads: 64, converted: 18, rate: 28.1 },
        { source: 'LinkedIn', leads: 29, converted: 7, rate: 24.1 },
        { source: 'Exhibition', leads: 17, converted: 4, rate: 23.5 },
      ],
    },
    errors: [{ status: 403, code: 'INSUFFICIENT_SCOPE', message: 'This token cannot read reports.' }],
  },

  // -------------------------------------------------------------- System ---
  {
    id: 'system-health',
    group: 'System',
    method: 'GET',
    path: '/api/health',
    summary: 'Service health',
    description:
      'A cheap, unauthenticated call that returns the state of the service. Suitable for a load balancer or an uptime check.',
    auth: false,
    scopes: [],
    rateLimit: 'Unlimited',
    params: [],
    headers: [],
    body: null,
    responseSchema: '{ status: "ok", uptime, version, timestamp }',
    responseExample: { status: 'ok', uptime: 8412, version: '2026.11.4', timestamp: '2026-12-03T10:22:04.000Z' },
    errors: [],
  },
  {
    id: 'system-status',
    group: 'System',
    method: 'GET',
    path: '/api/status',
    summary: 'Component status',
    description:
      'Returns the state of each component behind the API, so an outage can be traced to the database, the queue or the object store.',
    auth: false,
    scopes: [],
    rateLimit: 'Unlimited',
    params: [],
    headers: [],
    body: null,
    responseSchema: '{ components: [{ name, status, latencyMs }] }',
    errors: [],
  },
]

export function getEndpointById(id) {
  return ENDPOINTS.find((endpoint) => endpoint.id === id) ?? null
}

export function endpointsInGroup(group) {
  return ENDPOINTS.filter((endpoint) => endpoint.group === group)
}

/** The default body editor content for an endpoint. */
export function defaultBodyText(endpoint) {
  if (!endpoint?.body?.example) return ''
  return JSON.stringify(endpoint.body.example, null, 2)
}
