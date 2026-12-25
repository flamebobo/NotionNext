import FlipCard from '@/components/FlipCard'
import { siteConfig } from '@/lib/config'
import SmartLink from '@/components/SmartLink'
import CONFIG from '../config'

/**
 * 跨界连接卡片
 * @returns
 */
export default function TouchMeCard() {
  if (!JSON.parse(siteConfig('HEO_SOCIAL_CARD', null, CONFIG))) {
    return <></>
  }
  return (
    <div className='relative h-28 text-white flex flex-col'>
      <FlipCard
        className='cursor-pointer lg:px-5 lg:py-4 p-4 border-0 ring-1 ring-inset ring-white/20 rounded-xl bg-gradient-to-br from-[#2563eb] via-[#3b82f6] to-[#0ea5e9] dark:from-[#b45309] dark:via-[#d97706] dark:to-[#92400e] shadow-md shadow-sky-500/15 overflow-hidden'
        frontContent={
          <div className='relative h-full flex flex-col justify-center'>
            <div className='flex items-center justify-between'>
              <h2 className='font-extrabold text-2xl tracking-tight'>
                {siteConfig('HEO_SOCIAL_CARD_TITLE_1', null, CONFIG)}
              </h2>
              <span className='w-8 h-8 rounded-full bg-white/15 flex items-center justify-center'>
                <i className='fas fa-compass text-sm text-white/90' />
              </span>
            </div>
            <h3 className='pt-1.5 text-xs font-medium text-white/85 tracking-wide'>
              {siteConfig('HEO_SOCIAL_CARD_TITLE_2', null, CONFIG)}
            </h3>
          </div>
        }
        backContent={
          <SmartLink href={siteConfig('HEO_SOCIAL_CARD_URL', null, CONFIG)}>
            <div className='font-bold text-base h-full flex items-center justify-center gap-2'>
              <span>{siteConfig('HEO_SOCIAL_CARD_TITLE_3', null, CONFIG)}</span>
              <i className='fas fa-arrow-right text-sm' />
            </div>
          </SmartLink>
        }
      />
    </div>
  )
}
