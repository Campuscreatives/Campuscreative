import { HrmProvider } from '../../../demos/hrm/store.jsx'
import HrmOverview from '../../../demos/hrm/modules/Overview.jsx'
import { ToastProvider } from '../../../demos/shared/Toast.jsx'
import PreviewFrame from './PreviewFrame.jsx'

/**
 * The HRM, running.
 *
 * This is the same component, the same store and the same numbers that run
 * at `/demo/hrm`. It is not a drawing of the HRM.
 */
export default function HrmAppPreview() {
  return (
    <PreviewFrame>
      <HrmProvider>
        <ToastProvider>
          <HrmOverview />
        </ToastProvider>
      </HrmProvider>
    </PreviewFrame>
  )
}
