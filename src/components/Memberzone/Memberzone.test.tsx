import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemberzonePanel } from './MemberzonePanel'
import type { MemberzoneUser } from './types'

const user: MemberzoneUser = {
  id: 9896432,
  email: 'anjar@tempo.co',
  fullname: 'Anjar Pratama',
  initial: 'An',
  firstLetterOfName: 'A',
  vipSubscription: false,
  contentAccess: ['tempo_plus'],
}

describe('MemberzonePanel', () => {
  it('renders a trigger and opens the drawer on click', async () => {
    render(<MemberzonePanel user={user} templateFor="tempo" ssoUrl="https://sso.tempo.co" />)
    await userEvent.click(screen.getByRole('button', { name: 'Buka menu akun' }))
    expect(await screen.findByText('Anjar Pratama')).toBeInTheDocument()
    expect(screen.getByText('anjar@tempo.co')).toBeInTheDocument()
  })

  it('reflects subscription status from content access', async () => {
    render(<MemberzonePanel user={user} templateFor="tempo" ssoUrl="https://sso.tempo.co" defaultOpen />)
    // Tempo Plus is in contentAccess -> Aktif; Teras and VIP are not -> Tidak Aktif.
    expect(await screen.findByText('Tempo Plus')).toBeInTheDocument()
    expect(screen.getAllByText('Aktif').length).toBeGreaterThanOrEqual(1)
    expect(screen.getAllByText('Tidak Aktif').length).toBeGreaterThanOrEqual(1)
  })

  it('shows Tempo English Plus status', async () => {
    render(
      <MemberzonePanel
        user={{ ...user, contentAccess: ['tempo_english_plus'] }}
        templateFor="tempo"
        ssoUrl="https://sso.tempo.co"
        defaultOpen
      />,
    )
    expect(await screen.findByText('Tempo English Plus')).toBeInTheDocument()
    expect(screen.getAllByText('Aktif')).toHaveLength(1)
  })

  it.each([
    ['tempo', ['Tempo Plus', 'Teras', 'Tempo English Plus', 'Tempo VIP']],
    ['teras', ['Teras', 'Tempo Plus', 'Tempo English Plus', 'Tempo VIP']],
    ['tempo-english', ['Tempo English Plus', 'Tempo Plus', 'Teras', 'Tempo VIP']],
  ] as const)('orders subscriptions for the %s template', async (templateFor, expected) => {
    render(<MemberzonePanel user={user} templateFor={templateFor} ssoUrl="https://sso.tempo.co" defaultOpen />)
    await screen.findByText('Status Langganan')
    const names = expected.map((n) => screen.getByRole('link', { name: n }))
    const all = Array.from(document.querySelectorAll<HTMLElement>("a"))
    const positions = names.map((el) => all.indexOf(el))
    expect(positions).toEqual([...positions].sort((a, b) => a - b))
  })

  it('hides "Artikel Tersimpan" for the teras template', async () => {
    render(<MemberzonePanel user={user} templateFor="teras" ssoUrl="https://sso.tempo.co" defaultOpen />)
    expect(await screen.findByText('Informasi Akun')).toBeInTheDocument()
    expect(screen.queryByText('Artikel Tersimpan')).not.toBeInTheDocument()
  })

  it('calls onLogout when "Keluar" is activated', async () => {
    const onLogout = vi.fn()
    render(
      <MemberzonePanel
        user={user}
        templateFor="tempo"
        ssoUrl="https://sso.tempo.co"
        onLogout={onLogout}
        defaultOpen
      />,
    )
    await userEvent.click(await screen.findByText('Keluar'))
    expect(onLogout).toHaveBeenCalledOnce()
  })
})
