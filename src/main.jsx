import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { EmployeeList } from './components/EmployeeList'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <EmployeeList />
  </StrictMode>,
)
