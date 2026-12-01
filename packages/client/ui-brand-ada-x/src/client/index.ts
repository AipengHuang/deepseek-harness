import type { Context } from '@deepseek-ai/cordis'
import type {} from '@deepseek-ai/dsh-client-ui-renderer/client'
import type {} from '@deepseek-ai/dsh-client-ui-sidebar/client'
import type {} from '@deepseek-ai/dsh-client-ui-conversation/client'
import { BrandMark, BrandName } from './Brand.tsx'

/** 等待界面的插槽注册服务就绪。 */
export const inject = ['slots']

/**
 * 为 Web 与桌面工作区的侧栏和会话首页提供品牌。
 * @param ctx - 当前客户端的插件上下文。
 */
export function apply(ctx: Context): void {
  ctx.slots.inject('sidebar.brand.mark', () => ctx.slots.inject('sidebar.brand.name', function* () {
    yield ctx.slots.register({ name: 'sidebar.brand.mark' }, BrandMark)
    yield ctx.slots.register({ name: 'sidebar.brand.name' }, BrandName)
  }))
  ctx.slots.inject('conversation.hero.brand.mark', () =>
    ctx.slots.register({ name: 'conversation.hero.brand.mark' }, BrandMark))
}
