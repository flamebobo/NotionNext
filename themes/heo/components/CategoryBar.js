import { ChevronDoubleLeft, ChevronDoubleRight } from '@/components/HeroIcons'
import { useGlobal } from '@/lib/global'
import SmartLink from '@/components/SmartLink'
import { useRouter } from 'next/router'
import { useMemo, useRef, useState } from 'react'

const CATEGORY_ORDER = ['知行合一', '技术分享', '商业道术', '后端框架', '数据库']

const CATEGORY_META = {
  知行合一: { icon: 'fas fa-compass', color: 'text-indigo-500' },
  技术分享: { icon: 'fas fa-microchip', color: 'text-blue-500' },
  商业道术: { icon: 'fas fa-chart-line', color: 'text-emerald-500' },
  后端框架: { icon: 'fas fa-cubes', color: 'text-amber-500' },
  数据库: { icon: 'fas fa-database', color: 'text-cyan-500' }
}

/**
 * 博客列表上方分类筛选条
 * @param {*} props
 * @returns
 */
export default function CategoryBar(props) {
  const { categoryOptions, border = true } = props
  const { locale } = useGlobal()
  const [scrollRight, setScrollRight] = useState(false)
  const categoryBarItemsRef = useRef(null)

  const sortedCategories = useMemo(() => {
    if (!Array.isArray(categoryOptions)) return []
    return [...categoryOptions].sort((a, b) => {
      const ia = CATEGORY_ORDER.indexOf(a.name)
      const ib = CATEGORY_ORDER.indexOf(b.name)
      if (ia === -1 && ib === -1) return (b.count || 0) - (a.count || 0)
      if (ia === -1) return 1
      if (ib === -1) return -1
      return ia - ib
    })
  }, [categoryOptions])

  const handleToggleScroll = () => {
    if (categoryBarItemsRef.current) {
      const { scrollWidth, clientWidth } = categoryBarItemsRef.current
      if (scrollRight) {
        categoryBarItemsRef.current.scrollLeft = 0
      } else {
        categoryBarItemsRef.current.scrollLeft = scrollWidth - clientWidth
      }
      setScrollRight(!scrollRight)
    }
  }

  return (
    <div
      id='category-bar'
      className={`wow fadeInUp flex flex-nowrap justify-between items-center min-h-[3.25rem] mb-4 gap-2 w-full lg:bg-white/95 dark:lg:bg-[var(--heo-color-card-dark)]
            ${border ? 'lg:border lg:border-gray-200/80 dark:lg:border-gray-800 hover:border-indigo-300/80 dark:hover:border-[var(--heo-color-border-dark)] lg:shadow-[0_2px_12px_rgba(15,23,42,0.03)]' : ''} py-2 px-2 lg:px-3 rounded-2xl transition-all duration-200`}>
      <div
        id='category-bar-items'
        ref={categoryBarItemsRef}
        className='scroll-smooth max-w-4xl scroll-hidden flex justify-start flex-nowrap items-center gap-1.5 overflow-x-auto'>
        <MenuItem href='/' name='全部' icon='fas fa-layer-group' isHome />
        {sortedCategories.map((c, index) => (
          <MenuItem
            key={c.name || index}
            href={`/category/${c.name}`}
            name={c.name}
            count={c.count}
            icon={CATEGORY_META[c.name]?.icon || 'fas fa-folder-open'}
          />
        ))}
      </div>

      <div id='category-bar-next' className='flex items-center shrink-0 gap-1.5 pl-2 border-l border-gray-200/70 dark:border-gray-700/70'>
        <button
          id='right'
          type='button'
          aria-label='滚动分类'
          className='xl:hidden cursor-pointer p-1 rounded-full text-gray-400 hover:text-[var(--heo-color-primary)] dark:text-gray-400 dark:hover:text-[var(--heo-color-accent)] transition-colors'
          onClick={handleToggleScroll}>
          {scrollRight ? (
            <ChevronDoubleLeft className={'w-4 h-4'} />
          ) : (
            <ChevronDoubleRight className={'w-4 h-4'} />
          )}
        </button>
        <SmartLink
          href='/category'
          className='whitespace-nowrap inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 rounded-full text-gray-500 hover:text-[var(--heo-color-primary)] hover:bg-indigo-50/80 dark:text-gray-300 dark:hover:text-[var(--heo-color-accent)] dark:hover:bg-white/5 transition-all duration-200'>
          <span>{locale.MENU.CATEGORY}</span>
          <i className='fas fa-chevron-right text-[10px] opacity-70' />
        </SmartLink>
      </div>
    </div>
  )
}

/**
 * 分类胶囊按钮
 */
const MenuItem = ({ href, name, count, icon, isHome = false }) => {
  const router = useRouter()
  const { category } = router.query
  const selected = isHome
    ? !category && (router.pathname === '/' || router.pathname.startsWith('/page'))
    : category === name

  return (
    <SmartLink
      href={href}
      className={`whitespace-nowrap inline-flex items-center gap-1.5 text-sm font-semibold px-3.5 py-1.5 rounded-full transition-all duration-200 ${
        selected
          ? 'bg-gradient-to-r from-[#4355e8] to-[#6366f1] text-white shadow-sm shadow-indigo-500/25 dark:from-[#d97706] dark:to-[#f59e0b]'
          : 'text-gray-600 dark:text-gray-300 hover:text-[#4355e8] hover:bg-indigo-50/90 dark:hover:text-white dark:hover:bg-white/10'
      }`}>
      {icon && (
        <i
          className={`${icon} text-xs ${
            selected ? 'text-white/95' : 'opacity-65'
          }`}
        />
      )}
      <span>{name}</span>
      {typeof count === 'number' && count > 0 && (
        <span
          className={`text-[11px] leading-none px-1.5 py-0.5 rounded-full font-medium ${
            selected
              ? 'bg-white/20 text-white'
              : 'bg-gray-100 text-gray-500 dark:bg-white/10 dark:text-gray-400'
          }`}>
          {count}
        </span>
      )}
    </SmartLink>
  )
}
