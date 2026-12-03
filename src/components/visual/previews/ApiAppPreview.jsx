import { ApiExplorer } from '../../../demos/api/ApiDemo.jsx'
import { ToastProvider } from '../../../demos/shared/Toast.jsx'
import PreviewFrame from './PreviewFrame.jsx'

/**
 * The API explorer, running.
 *
 * This is the same component and the same sandbox that run at `/demo/api`.
 * It is not a drawing of an API client.
 */
export default function ApiAppPreview() {
  return (
    <PreviewFrame scale={0.62}>
      <ToastProvider>
        <ApiExplorer embedded />
      </ToastProvider>
    </PreviewFrame>
  )
}
