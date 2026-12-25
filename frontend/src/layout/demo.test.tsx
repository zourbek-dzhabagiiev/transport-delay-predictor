import { render, screen } from '@testing-library/react'

const vehicle = { trId: 7001, forecastS: 200, route: [], locationValid: false, devHistory: [], patterns: [] }
const at = '2026-03-06 07:30:00'

describe('демо без backend', () => {
  const getWhatIf = vi.fn()

  beforeEach(() => {
    vi.stubEnv('VITE_API_MODE', 'demo')
    vi.stubEnv('BASE_URL', '/repo/')
    vi.resetModules()
    vi.doMock('../data/demoApi', () => ({
      demoApi: {
        getSnapshot: async () => ({ snapshotT: at, nextReplayT: null, isMock: false, vehicles: [vehicle] }),
        getStatus: async () => ({ connection: 'online', source: 'history', lastUpdateAt: at, maeS: 56.7, baselineMaeS: 99 }),
        getAlerts: async () => [],
        getWhatIf,
      },
    }))
  })
  afterEach(() => { vi.unstubAllEnvs(); vi.doUnmock('../data/demoApi') })

  async function open(path: string) {
    window.history.pushState({}, '', path)
    const { default: App } = await import('../App')
    render(<App />)
  }

  it('открывает внутреннюю страницу из подпапки и помечает, что это демо', async () => {
    await open('/repo/transport')
    expect(await screen.findByRole('link', { name: '7001' })).toHaveAttribute('href', '/repo/incident/7001')
    expect(screen.getByRole('note')).toHaveTextContent(/синтетических данных без backend/)
    expect(screen.getByRole('button', { name: 'Эмулятор' })).toBeDisabled()
  })

  it('не пересчитывает «Что если», а объясняет почему', async () => {
    await open('/repo/scenarios')
    expect(await screen.findByText(/нет backend, поэтому прогноз не пересчитывается/)).toBeInTheDocument()
    expect(screen.queryByRole('combobox')).not.toBeInTheDocument()
    expect(getWhatIf).not.toHaveBeenCalled()
  })
})
