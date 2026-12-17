import { Link } from 'react-router-dom'
import { Empty, linkBtn } from '../components/common/ui'
export default function NotFoundPage() { return <div className="grid min-h-full place-items-center bg-bg p-6"><Empty title="This page isn’t in the folio" text="The link may be broken, or the page may have moved." action={<Link to="/dashboard" className={linkBtn()}>Back to overview</Link>} /></div> }
