import type { SidebarBrandMarkOwnerProps } from '@deepseek-ai/dsh-client-ui-sidebar/client'
import mark from './assets/ada-x-mark.svg'
import { brandName } from './locales.ts'

/**
 * @param props - 插槽按所在位置提供的图标尺寸。
 * @returns 与相邻文字配合使用的装饰图标。
 */
export function BrandMark({ size }: SidebarBrandMarkOwnerProps) {
  return <img src={mark} alt="" width={size} height={size} draggable={false} />
}

/** @returns 所有语言使用相同拼写的产品名称。 */
export function BrandName() {
  return <span>{brandName}</span>
}
