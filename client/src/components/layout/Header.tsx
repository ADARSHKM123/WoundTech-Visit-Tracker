import { Link, matchPath, useLocation } from 'react-router-dom'
import { Calendar, Stethoscope, User } from 'lucide-react'
// import Logo from './Logo'
import styles from './Header.module.css'

const iconProps = { size: 15, title: '' }

const navigation = [
  { to: '/visits', label: 'Visits', icon: Calendar },
  { to: '/patients', label: 'Patients', icon: User },
  { to: '/clinicians', label: 'Clinicians', icon: Stethoscope },
]

export default function Header() {
  const { pathname } = useLocation()

  return (
    <header className={styles.header}>
      <div className={styles.brand}>
        {/* <Logo /> */}
        <div>
          <span className={styles.name}>Woundtech</span>
          <span className={styles.caption}>Visit Tracker</span>
        </div>
      </div>

      <nav className={styles.navigation}>
        {navigation.map(({ to, label, icon: Icon }) => {
          const isActive = matchPath(to, pathname) !== null

          return (
            <Link
              key={to}
              to={to}
              className={isActive ? `${styles.link} ${styles.active}` : styles.link}
            >
              {isActive && (
                <span className={styles.activeIcon}>
                  <Icon {...iconProps} />
                </span>
              )}
              {label}
            </Link>
          )
        })}
      </nav>

      <div className={styles.userInfo}>
        <span className={styles.avatar}>FD</span>
        <span>Front desk</span>
      </div>
    </header>
  )
}
