import { createContext, useContext, useMemo } from 'react'
import { createSeed, SEED_VERSION } from './seed.js'
import { usePersistentState } from '../shared/useStore.js'
import { isoOffset } from '../shared/format.js'

/**
 * The CRM demo store.
 *
 * A single reducer holds the leads, the agents, the activities and a log of
 * what the visitor has done. Everything lives in the browser and is persisted
 * to local storage, so a demo lead added on Monday is still there on Tuesday.
 *
 * Nothing here talks to a server. There is no CRM backend behind this demo.
 */

const CrmContext = createContext(null)

export const CRM_EVENTS = {
  LEAD_ADDED: 'lead-added',
  LEAD_UPDATED: 'lead-updated',
  LEAD_MOVED: 'lead-moved',
  LEAD_ASSIGNED: 'lead-assigned',
  LEAD_DELETED: 'lead-deleted',
  ACTIVITY_LOGGED: 'activity-logged',
  FOLLOWUP_DONE: 'followup-done',
}

function pushEvent(events, event) {
  const list = events ?? []
  return [{ id: `evt_${Date.now()}_${list.length}`, at: new Date().toISOString(), ...event }, ...list].slice(
    0,
    40,
  )
}

function reducer(state, action) {
  switch (action.type) {
    case 'lead/add': {
      const lead = {
        id: action.payload.id,
        name: action.payload.name,
        company: action.payload.company,
        email: action.payload.email,
        phone: action.payload.phone ?? '',
        source: action.payload.source ?? 'Website',
        status: 'New',
        stage: 'New',
        temperature: action.payload.temperature ?? 'Warm',
        value: Number(action.payload.value) || 0,
        ownerId: action.payload.ownerId ?? state.agents[0]?.id ?? null,
        tags: [],
        notes: action.payload.notes ?? '',
        createdAt: new Date().toISOString(),
        lastActivityAt: new Date().toISOString(),
        nextFollowUpAt: action.payload.nextFollowUpAt ?? isoOffset(2),
        convertedAt: null,
      }

      return {
        ...state,
        leads: [lead, ...state.leads],
        events: pushEvent(state.events, {
          type: CRM_EVENTS.LEAD_ADDED,
          title: `${lead.name} added to the pipeline`,
          detail: `${lead.company} · ${lead.source}`,
        }),
      }
    }

    case 'lead/update': {
      const { id, changes } = action.payload
      return {
        ...state,
        leads: state.leads.map((lead) =>
          lead.id === id
            ? {
                ...lead,
                ...changes,
                status: changes.stage ?? changes.status ?? lead.status,
                stage: changes.stage ?? changes.status ?? lead.stage,
                lastActivityAt: new Date().toISOString(),
              }
            : lead,
        ),
        events: pushEvent(state.events, {
          type: CRM_EVENTS.LEAD_UPDATED,
          title: `${state.leads.find((lead) => lead.id === id)?.name ?? 'A lead'} was updated`,
          detail: Object.keys(changes).join(', '),
        }),
      }
    }

    case 'lead/move': {
      const { id, stage } = action.payload
      const lead = state.leads.find((item) => item.id === id)
      return {
        ...state,
        leads: state.leads.map((item) =>
          item.id === id
            ? {
                ...item,
                stage,
                status: stage,
                convertedAt: stage === 'Won' ? new Date().toISOString() : null,
                lastActivityAt: new Date().toISOString(),
              }
            : item,
        ),
        events: pushEvent(state.events, {
          type: CRM_EVENTS.LEAD_MOVED,
          title: `${lead?.name ?? 'A lead'} moved to ${stage}`,
          detail: `Stage changed from ${lead?.stage ?? 'unknown'}`,
        }),
      }
    }

    case 'lead/assign': {
      const { id, ownerId } = action.payload
      const lead = state.leads.find((item) => item.id === id)
      const owner = state.agents.find((agent) => agent.id === ownerId)
      return {
        ...state,
        leads: state.leads.map((item) =>
          item.id === id ? { ...item, ownerId, lastActivityAt: new Date().toISOString() } : item,
        ),
        events: pushEvent(state.events, {
          type: CRM_EVENTS.LEAD_ASSIGNED,
          title: `${lead?.name ?? 'A lead'} assigned to ${owner?.name ?? 'an agent'}`,
          detail: 'Ownership changed',
        }),
      }
    }

    case 'lead/delete': {
      const lead = state.leads.find((item) => item.id === action.payload)
      return {
        ...state,
        leads: state.leads.filter((item) => item.id !== action.payload),
        activities: state.activities.filter((activity) => activity.leadId !== action.payload),
        events: pushEvent(state.events, {
          type: CRM_EVENTS.LEAD_DELETED,
          title: `${lead?.name ?? 'A lead'} was removed`,
          detail: 'Deleted from the sample pipeline',
        }),
      }
    }

    case 'activity/add': {
      const activity = {
        id: `act_${Date.now()}`,
        leadId: action.payload.leadId,
        agentId: action.payload.agentId,
        type: action.payload.type,
        subject: action.payload.subject,
        body: action.payload.body ?? '',
        at: new Date().toISOString(),
        durationMinutes: Number(action.payload.durationMinutes) || 0,
        outcome: action.payload.outcome ?? 'Logged',
      }

      const lead = state.leads.find((item) => item.id === activity.leadId)

      return {
        ...state,
        activities: [activity, ...state.activities],
        leads: state.leads.map((item) =>
          item.id === activity.leadId ? { ...item, lastActivityAt: activity.at } : item,
        ),
        events: pushEvent(state.events, {
          type: CRM_EVENTS.ACTIVITY_LOGGED,
          title: `${activity.type} logged for ${lead?.name ?? 'a lead'}`,
          detail: activity.subject,
        }),
      }
    }

    case 'followup/done': {
      const lead = state.leads.find((item) => item.id === action.payload)
      return {
        ...state,
        leads: state.leads.map((item) =>
          item.id === action.payload ? { ...item, nextFollowUpAt: null } : item,
        ),
        events: pushEvent(state.events, {
          type: CRM_EVENTS.FOLLOWUP_DONE,
          title: `Follow-up cleared for ${lead?.name ?? 'a lead'}`,
          detail: 'Marked as done',
        }),
      }
    }

    case 'agent/reassign': {
      const { fromId, toId } = action.payload
      const owner = state.agents.find((agent) => agent.id === toId)
      return {
        ...state,
        leads: state.leads.map((lead) => (lead.ownerId === fromId ? { ...lead, ownerId: toId } : lead)),
        events: pushEvent(state.events, {
          type: CRM_EVENTS.LEAD_ASSIGNED,
          title: `Leads moved to ${owner?.name ?? 'an agent'}`,
          detail: 'Bulk reassignment',
        }),
      }
    }

    case 'reset':
      return { ...createSeed(), events: [] }

    default:
      return state
  }
}

export function CrmProvider({ children }) {
  const [state, setState] = usePersistentState('crm', createSeed, SEED_VERSION)

  const value = useMemo(() => {
    const dispatch = (action) => setState((current) => reducer(current, action))

    return {
      leads: state.leads ?? [],
      agents: state.agents ?? [],
      activities: state.activities ?? [],
      events: state.events ?? [],
      dispatch,
      addLead: (lead) => dispatch({ type: 'lead/add', payload: lead }),
      updateLead: (id, changes) => dispatch({ type: 'lead/update', payload: { id, changes } }),
      moveLead: (id, stage) => dispatch({ type: 'lead/move', payload: { id, stage } }),
      assignLead: (id, ownerId) => dispatch({ type: 'lead/assign', payload: { id, ownerId } }),
      deleteLead: (id) => dispatch({ type: 'lead/delete', payload: id }),
      logActivity: (activity) => dispatch({ type: 'activity/add', payload: activity }),
      completeFollowUp: (id) => dispatch({ type: 'followup/done', payload: id }),
      reassignAgent: (fromId, toId) =>
        dispatch({ type: 'agent/reassign', payload: { fromId, toId } }),
      resetDemo: () => dispatch({ type: 'reset' }),
    }
  }, [state, setState])

  return <CrmContext.Provider value={value}>{children}</CrmContext.Provider>
}

export function useCrm() {
  const context = useContext(CrmContext)
  if (!context) throw new Error('useCrm must be used inside a CrmProvider')
  return context
}

// ---------------------------------------------------------------------------
// Derived selectors
// ---------------------------------------------------------------------------

/** The headline numbers on the overview, computed from the current leads. */
export function leadStats(leads = []) {
  const total = leads.length
  const newLeads = leads.filter((lead) => lead.status === 'New').length
  const hot = leads.filter((lead) => lead.temperature === 'Hot').length
  const converted = leads.filter((lead) => lead.status === 'Won').length
  const pendingFollowUps = leads.filter((lead) => lead.nextFollowUpAt).length
  const pipelineValue = leads
    .filter((lead) => lead.status !== 'Won' && lead.status !== 'Lost')
    .reduce((sum, lead) => sum + (Number(lead.value) || 0), 0)

  return {
    total,
    newLeads,
    hot,
    converted,
    pendingFollowUps,
    pipelineValue,
    conversionRate: total ? (converted / total) * 100 : 0,
  }
}

/** Follow-ups, split by when they are due. */
export function followUpGroups(leads = []) {
  const groups = { overdue: [], today: [], week: [], later: [] }

  leads
    .filter((lead) => lead.nextFollowUpAt)
    .forEach((lead) => {
      const days = Math.round((new Date(lead.nextFollowUpAt).getTime() - Date.now()) / 86400000)
      if (days < 0) groups.overdue.push(lead)
      else if (days === 0) groups.today.push(lead)
      else if (days <= 7) groups.week.push(lead)
      else groups.later.push(lead)
    })

  return groups
}

/** Per-agent performance, computed from the current leads. */
export function agentPerformance(leads = [], agents = []) {
  return agents.map((agent) => {
    const owned = leads.filter((lead) => lead.ownerId === agent.id)
    const won = owned.filter((lead) => lead.status === 'Won')
    const wonValue = won.reduce((sum, lead) => sum + (Number(lead.value) || 0), 0)

    return {
      ...agent,
      leadCount: owned.length,
      openCount: owned.filter((lead) => lead.status !== 'Won' && lead.status !== 'Lost').length,
      wonCount: won.length,
      wonValue,
      quotaAttainment: agent.quota ? (wonValue / agent.quota) * 100 : 0,
      conversionRate: owned.length ? (won.length / owned.length) * 100 : 0,
    }
  })
}

/** Counts by any given key on the leads. */
export function countBy(leads = [], key) {
  const counts = new Map()
  leads.forEach((lead) => {
    const value = lead[key]
    counts.set(value, (counts.get(value) ?? 0) + 1)
  })
  return counts
}

/** Monthly conversion, computed from when each lead was created. */
export function monthlyConversion(leads = [], months = 6) {
  const buckets = new Map()

  const now = new Date()
  for (let offset = months - 1; offset >= 0; offset -= 1) {
    const date = new Date(now.getFullYear(), now.getMonth() - offset, 1)
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
    buckets.set(key, { label: date.toLocaleDateString('en-IN', { month: 'short' }), leads: 0, converted: 0 })
  }

  leads.forEach((lead) => {
    const key = lead.createdAt.slice(0, 7)
    const bucket = buckets.get(key)
    if (!bucket) return
    bucket.leads += 1
    if (lead.status === 'Won') bucket.converted += 1
  })

  return Array.from(buckets.values()).map((bucket) => ({
    ...bucket,
    rate: bucket.leads ? Number(((bucket.converted / bucket.leads) * 100).toFixed(1)) : 0,
  }))
}
