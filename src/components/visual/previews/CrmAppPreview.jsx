import { CrmProvider } from '../../../demos/crm/store.jsx'
import CrmOverview from '../../../demos/crm/modules/Overview.jsx'
import PreviewFrame from './PreviewFrame.jsx'

/**
 * The CRM, running.
 *
 * This is the same component, the same store and the same numbers that run
 * at `/demo/crm`. It is not a drawing of the CRM.
 */
export default function CrmAppPreview() {
  return (
    <PreviewFrame>
      <CrmProvider>
        <CrmOverview />
      </CrmProvider>
    </PreviewFrame>
  )
}
