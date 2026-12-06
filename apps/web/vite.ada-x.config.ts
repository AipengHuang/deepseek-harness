import { DEFAULT_CLIENT_TITLE } from '../../scripts/client-build-environment.ts'

// 独立 Web 构建也要在官方配置读取环境变量前传入产品标题。
process.env.DSH_CLIENT_TITLE ??= DEFAULT_CLIENT_TITLE
export default (await import('./vite.config.ts')).default
