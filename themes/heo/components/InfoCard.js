import { ArrowRightCircle } from '@/components/HeroIcons'
import LazyImage from '@/components/LazyImage'
import { siteConfig } from '@/lib/config'
import SmartLink from '@/components/SmartLink'
import { useRouter } from 'next/router'
import { useState } from 'react'
import CONFIG from '../config'
import Announcement from './Announcement'
import Card from './Card'

const PROFILE_PILLS = [
  { icon: '🧭', label: '认知科学' },
  { icon: '⚙️', label: 'AI 架构' },
  { icon: '📈', label: '商业博弈' }
]

export function normalizeInfoCardGreetings(value) {
  if (Array.isArray(value)) {
    return value.map(item => String(item).trim()).filter(Boolean)
  }

  if (typeof value !== 'string') {
    return []
  }

  const trimmed = value.trim()
  if (!trimmed) {
    return []
  }

  if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
    try {
      const parsed = JSON.parse(trimmed.replace(/'/g, '"'))
      return normalizeInfoCardGreetings(parsed)
    } catch {
      return trimmed
        .slice(1, -1)
        .split(',')
        .map(item => item.trim().replace(/^['"]|['"]$/g, ''))
        .filter(Boolean)
    }
  }

  return [trimmed]
}

export function shouldUseInfoCardBlurAvatar(isSlugPage, avatarBlurEnabled) {
  return Boolean(isSlugPage && avatarBlurEnabled)
}

/**
 * 社交信息卡（Flame 个人品牌名片）
 * @param {*} props
 * @returns
 */
export function InfoCard(props) {
  const { notice } = props
  const router = useRouter()
  const isSlugPage = router.pathname.indexOf('/[prefix]') === 0
  const url1 = siteConfig('HEO_INFO_CARD_URL1', null, CONFIG)
  const icon1 = siteConfig('HEO_INFO_CARD_ICON1', null, CONFIG)
  const url2 = siteConfig('HEO_INFO_CARD_URL2', null, CONFIG)
  const icon2 = siteConfig('HEO_INFO_CARD_ICON2', null, CONFIG)
  const orcidUrl = siteConfig('CONTACT_ORCID')
  const orcidIcon = siteConfig('HEO_INFO_CARD_ICON_ORCID', 'fab fa-orcid', CONFIG)
  const csdnUrl = siteConfig('CONTACT_CSDN')
  const csdnIcon = siteConfig('HEO_INFO_CARD_ICON_CSDN', 'fab fa-csdn', CONFIG)
  const juejinUrl = siteConfig('CONTACT_JUEJIN')
  const juejinIcon = siteConfig(
    'HEO_INFO_CARD_ICON_JUEJIN',
    'fab fa-juejin',
    CONFIG
  )
  const avatarBlurEnabled = siteConfig(
    'HEO_INFO_CARD_AVATAR_BLUR',
    false,
    CONFIG
  )
  const useBlurAvatar = shouldUseInfoCardBlurAvatar(
    isSlugPage,
    avatarBlurEnabled
  )

  return (
    <Card className='wow fadeInUp bg-gradient-to-br from-[#3b4ce2] via-[#4f65f0] to-[#6d5ce7] dark:from-[#b45309] dark:via-[#d97706] dark:to-[#92400e] text-white flex flex-col w-72 overflow-hidden relative border-0 ring-1 ring-inset ring-white/20 shadow-lg shadow-indigo-500/15'>
      {/* 柔和氛围光晕装饰 */}
      <div
        aria-hidden='true'
        className='pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full bg-cyan-300/20 blur-2xl'
      />
      <div
        aria-hidden='true'
        className='pointer-events-none absolute -bottom-14 -left-10 w-36 h-36 rounded-full bg-amber-300/15 blur-2xl'
      />

      {/* 第一行：灵动问候胶囊 + 定制品牌头像 */}
      <div className='relative z-10 flex items-center justify-between gap-2'>
        <GreetingsWords />
        <SmartLink
          href='/about'
          aria-label={siteConfig('AUTHOR')}
          className={`${
            useBlurAvatar
              ? 'absolute right-0 -mt-8 -mr-6 hover:opacity-0 hover:scale-150 blur'
              : 'shrink-0 hover:scale-105'
          } flex items-center justify-center rounded-full ring-2 ring-white/40 shadow-md transition-transform duration-200`}>
          <LazyImage
            src='/images/heo/custom/flame-avatar.svg'
            className='rounded-full block'
            width={useBlurAvatar ? 96 : 44}
            height={useBlurAvatar ? 96 : 44}
            alt={siteConfig('AUTHOR')}
          />
        </SmartLink>
      </div>

      {/* 身份标题与清晰副标 */}
      <div className='relative z-10 mt-3'>
        <h2 className='text-[26px] font-extrabold tracking-tight leading-tight'>
          {siteConfig('AUTHOR')}
        </h2>
        <p className='text-xs font-medium text-white/80 tracking-wide mt-1'>
          资深产品经理 · 系统架构师
        </p>
      </div>

      {/* 精炼公告区 */}
      <div className='relative z-10 mt-2 text-[13px] leading-relaxed text-white/90 [&_.notion-page]:p-0 [&_.notion-text]:py-0.5'>
        <Announcement post={notice} style={{ color: 'white !important' }} />
      </div>

      {/* 多学科玻璃微标签 */}
      <div className='relative z-10 flex flex-wrap gap-1.5 mt-1 mb-4'>
        {PROFILE_PILLS.map(item => (
          <span
            key={item.label}
            className='inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium bg-white/15 border border-white/15 backdrop-blur-sm text-white/95'>
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </span>
        ))}
      </div>

      {/* 底部单行操作栏 */}
      <div className='relative z-10 flex items-center justify-between gap-2 pt-3 border-t border-white/15'>
        <div className='flex items-center gap-2'>
          {url1 && (
            <SmartLink
              href={url1}
              title='关于 Flame'
              aria-label='关于 Flame'
              className='w-9 h-9 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#4355e8] flex items-center justify-center transition-all duration-200 backdrop-blur-sm'>
              <i className={`${icon1} text-sm`} />
            </SmartLink>
          )}
          {url2 && (
            <SmartLink
              href={url2}
              title='GitHub'
              aria-label='GitHub'
              className='w-9 h-9 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#4355e8] flex items-center justify-center transition-all duration-200 backdrop-blur-sm'>
              <i className={`${icon2} text-sm`} />
            </SmartLink>
          )}
          {orcidUrl && (
            <SmartLink
              href={orcidUrl}
              title='ORCID'
              aria-label='ORCID'
              className='w-9 h-9 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#4355e8] flex items-center justify-center transition-all duration-200 backdrop-blur-sm'>
              <i className={`${orcidIcon} text-sm`} />
            </SmartLink>
          )}
          {csdnUrl && (
            <SmartLink
              href={csdnUrl}
              title='CSDN'
              aria-label='CSDN'
              className='w-9 h-9 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#4355e8] flex items-center justify-center transition-all duration-200 backdrop-blur-sm'>
              <i className={`${csdnIcon} text-sm`} />
            </SmartLink>
          )}
          {juejinUrl && (
            <SmartLink
              href={juejinUrl}
              title='稀土掘金'
              aria-label='稀土掘金'
              className='w-9 h-9 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#4355e8] flex items-center justify-center transition-all duration-200 backdrop-blur-sm'>
              <i className={`${juejinIcon} text-sm`} />
            </SmartLink>
          )}
        </div>

        {/* 右侧主行动按钮（与左侧圆钮稳稳排在同一行） */}
        <MoreButton />
      </div>
    </Card>
  )
}

/**
 * 了解更多按钮
 */
function MoreButton() {
  const url3 = siteConfig('HEO_INFO_CARD_URL3', null, CONFIG)
  const text3 = siteConfig('HEO_INFO_CARD_TEXT3', null, CONFIG)
  if (!url3) {
    return <></>
  }
  return (
    <SmartLink href={url3} className='shrink-0'>
      <div className='group bg-white text-[#4355e8] dark:text-[#b45309] hover:bg-white/90 flex items-center gap-1.5 transition-all duration-200 py-1.5 px-3.5 rounded-full shadow-sm whitespace-nowrap'>
        <span className='text-xs font-bold'>{text3}</span>
        <ArrowRightCircle className='w-4 h-4 stroke-current transition-transform duration-200 group-hover:translate-x-0.5' />
      </div>
    </SmartLink>
  )
}

/**
 * 灵动欢迎语胶囊
 */
function GreetingsWords() {
  const greetings = normalizeInfoCardGreetings(
    siteConfig('HEO_INFOCARD_GREETINGS', null, CONFIG)
  )
  const [greeting, setGreeting] = useState(greetings[0])
  if (greetings.length === 0) {
    return null
  }
  const handleChangeGreeting = () => {
    if (greetings.length <= 1) return
    const nextIndex = (greetings.indexOf(greeting) + 1) % greetings.length
    setGreeting(greetings[nextIndex])
  }

  return (
    <div
      onClick={handleChangeGreeting}
      title='点击切换标签'
      className='select-none cursor-pointer py-1 px-3 bg-white/15 hover:bg-white/25 border border-white/15 backdrop-blur-sm text-white text-xs font-medium rounded-full duration-200 transition-all truncate max-w-[11.5rem]'>
      {greeting}
    </div>
  )
}
