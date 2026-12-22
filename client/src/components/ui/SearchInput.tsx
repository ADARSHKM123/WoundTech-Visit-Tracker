import { Search } from 'lucide-react'
import styles from './SearchInput.module.css'

type SearchInputProps = {
  label: string
  placeholder: string
  value: string
  onChange: (text: string) => void
}

const iconProps = { size: 18, title: '' }

export default function SearchInput({
  label,
  placeholder,
  value,
  onChange,
}: SearchInputProps) {
  return (
    <label className={styles.search}>
      <span className={styles.label}>{label}</span>
      <Search {...iconProps} />
      <input
        className={styles.input}
        type="search"
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.currentTarget.value)}
      />
    </label>
  )
}
