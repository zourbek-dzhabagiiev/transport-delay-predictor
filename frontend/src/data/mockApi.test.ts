import { mockApi } from './mockApi'

describe('mockApi.getStatus', () => {
  it('отдаёт офлайн-оценку модели в том же виде, что и backend', async () => {
    expect(await mockApi.getStatus()).toMatchObject({ maeS: 56.74, baselineMaeS: 98.95, maeScope: 'offline', maeSplit: 'test' })
  })
})
