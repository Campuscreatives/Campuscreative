import { useState } from 'react'
import { CrmProvider, useCrm } from './store.jsx'
import DemoShell from '../shared/DemoShell.jsx'
import LeadFormModal from './components/LeadFormModal.jsx'
import LeadDrawer from './components/LeadDrawer.jsx'
import Overview from './modules/Overview.jsx'
import Leads from './modules/Leads.jsx'
import Pipeline from './modules/Pipeline.jsx'
import FollowUps from './modules/FollowUps.jsx'
import Activities from './modules/Activities.jsx'
import Agents from './modules/Agents.jsx'
import Reports from './modules/Reports.jsx'
import { useToast, ToastProvider } from '../shared/Toast.jsx'
import { useSeo } from '../../hooks/useSeo.js'

/**
 * The CRM product demo.
 *
 * A working sales workspace: a pipeline, a lead list, follow-ups, an
 * activity log, a team view and reporting. Every module reads from the same
 * store, so changing a lead in one place changes it everywhere.
 *
 * All of it runs in the browser against sample data. There is no CRM backend
 * behind this demo and nothing here touches a client record.
 */

const MODULES = [
  { id: 'overview', label: 'Overview' },
  { id: 'leads', label: 'Lead Management' },
  { id: 'pipeline', label: 'Lead Pipeline' },
  { id: 'followups', label: 'Follow-ups' },
  { id: 'activities', label: 'Calls & Activities' },
  { id: 'agents', label: 'Agent Management' },
  { id: 'reports', label: 'Reports & Analytics' },
]

const ICONS = {
  overview: (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="9" rx="1" />
      <rect x="14" y="3" width="7" height="5" rx="1" />
      <rect x="14" y="12" width="7" height="9" rx="1" />
      <rect x="3" y="16" width="7" height="5" rx="1" />
    </svg>
  ),
  leads: (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M19 8v6M22 11h-6" />
    </svg>
  ),
  pipeline: (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="5" height="16" rx="1" />
      <rect x="10" y="4" width="5" height="11" rx="1" />
      <rect x="17" y="4" width="4" height="7" rx="1" />
    </svg>
  ),
  followups: (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  ),
  activities: (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 5h16v14H4zM4 9h16M9 13h6" />
    </svg>
  ),
  agents: (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9.5" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />
    </svg>
  ),
  reports: (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 3v18h18" />
      <path d="m7 15 4-5 3 3 5-7" />
    </svg>
  ),
}

function CrmWorkspace() {
  const { leads, agents, activities, addLead, updateLead, assignLead, deleteLead, logActivity, resetDemo } =
    useCrm()
  const { toast } = useToast()

  const [module, setModule] = useState('overview')
  const [addOpen, setAddOpen] = useState(false)
  const [selectedLeadId, setSelectedLeadId] = useState(null)

  const selectedLead = leads.find((lead) => lead.id === selectedLeadId) ?? null

  const nav = MODULES.map((item) => ({
    ...item,
    icon: ICONS[item.id],
    badge:
      item.id === 'followups'
        ? leads.filter((lead) => lead.nextFollowUpAt).length
        : item.id === 'leads'
          ? leads.length
          : undefined,
  }))

  const activeLabel = MODULES.find((item) => item.id === module)?.label ?? 'Overview'

  return (
    <>
      <DemoShell
        product={{ initials: 'CRM', name: 'CampusCreatives CRM', subtitle: 'Sales workspace' }}
        nav={nav}
        active={module}
        onSelect={setModule}
        title={activeLabel}
        subtitle={`${leads.length} sample leads · ${agents.length} sample agents`}
        actions={
          <button
            type="button"
            onClick={() => {
              resetDemo()
              setSelectedLeadId(null)
              toast('The sample data has been restored to its starting state.', 'info')
            }}
            className="font-display inline-flex h-9 items-center gap-1.5 rounded-lg border border-line bg-white px-3 text-xs font-semibold text-ink-soft transition-colors hover:border-brand-300 hover:text-brand-700"
          >
            <svg
              className="h-3.5 w-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
              <path d="M3 3v5h5" />
            </svg>
            <span className="hidden sm:inline">Reset demo</span>
            <span className="sr-only sm:hidden">Reset the demo data</span>
          </button>
        }
      >
        {module === 'overview' ? <Overview /> : null}
        {module === 'leads' ? (
          <Leads onAddLead={() => setAddOpen(true)} onOpenLead={(lead) => setSelectedLeadId(lead.id)} />
        ) : null}
        {module === 'pipeline' ? (
          <Pipeline onOpenLead={(lead) => setSelectedLeadId(lead.id)} />
        ) : null}
        {module === 'followups' ? (
          <FollowUps onOpenLead={(lead) => setSelectedLeadId(lead.id)} />
        ) : null}
        {module === 'activities' ? (
          <Activities onOpenLead={(lead) => setSelectedLeadId(lead.id)} />
        ) : null}
        {module === 'agents' ? (
          <Agents onOpenLead={(lead) => setSelectedLeadId(lead.id)} />
        ) : null}
        {module === 'reports' ? (
          <Reports onOpenLead={(lead) => setSelectedLeadId(lead.id)} />
        ) : null}
      </DemoShell>

      <LeadFormModal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        agents={agents}
        onSave={(lead) => {
          addLead({ ...lead, id: `lead_${Date.now()}` })
          setAddOpen(false)
          toast(`${lead.name} was added to the sample pipeline.`, 'success')
        }}
      />

      <LeadDrawer
        open={Boolean(selectedLead)}
        onClose={() => setSelectedLeadId(null)}
        lead={selectedLead}
        agents={agents}
        activities={activities}
        onUpdate={(id, changes) => {
          updateLead(id, changes)
          toast('The lead was updated.', 'success')
        }}
        onAssign={(id, ownerId) => {
          assignLead(id, ownerId)
          toast('The lead was reassigned.', 'success')
        }}
        onLogActivity={(activity) => {
          logActivity(activity)
          toast(`${activity.type} logged.`, 'success')
        }}
        onDelete={(id) => {
          deleteLead(id)
          toast('The lead was removed from the sample pipeline.', 'info')
        }}
      />
    </>
  )
}

export default function CrmDemo() {
  useSeo({
    title: 'CRM Product Demo | CampusCreatives',
    description:
      'An interactive demonstration of the CRM systems CampusCreatives builds: lead management, pipeline, follow-ups, activities, agent management and reporting.',
    canonical: '/demo/crm',
  })

  return (
    <CrmProvider>
      <ToastProvider>
        <CrmWorkspace />
      </ToastProvider>
    </CrmProvider>
  )
}
