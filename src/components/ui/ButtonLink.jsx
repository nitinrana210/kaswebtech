import { Link } from 'react-router-dom'
export default function ButtonLink({ to = '/#contact', children, variant = 'primary' }) {
  return <Link className={`button button-${variant}`} to={to}>{children}<span aria-hidden="true">↗</span></Link>
}
