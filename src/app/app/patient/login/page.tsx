import { Metadata } from 'next'
import { AuthTemplate } from '@/components/templates/auth-template'
import { PatientLoginForm } from '@/components/organisms/auth/patient-login-form'

export const metadata: Metadata = {
  title: 'Portal do Paciente | Infinity Saúde',
}

export default function PatientLoginPage() {
  return (
    <AuthTemplate>
      <PatientLoginForm />
    </AuthTemplate>
  )
}
