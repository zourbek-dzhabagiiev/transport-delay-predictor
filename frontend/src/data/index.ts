import { demoApi } from './demoApi'
import { httpApi } from './httpApi'
import { mockApi } from './mockApi'

const mode = import.meta.env.VITE_API_MODE

/** HTTP по умолчанию; mock: автономные заглушки; demo: записанные ответы backend для публикации без сервера. */
export const isDemo = mode === 'demo'
/** Экраны в демо работают так же, как с backend: запись, алерты, срез по ?at=. */
export const isHttpMode = mode !== 'mock'
export const api = isDemo ? demoApi : isHttpMode ? httpApi : mockApi
