import type { SVGProps } from 'react'
import { cn } from '@/utils/cn'
import tempoEnglishPlusIcon from '@/assets/images/icon-tempo-english-plus.svg?inline'

/** Tempo Plus subscription logo. */
export function TempoPlusLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="19" height="20" viewBox="0 0 19 20" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <rect y="0.5" width="19" height="19" rx="1" fill="#D61D23" />
      <path
        d="M3.35303 5.01797L12.3147 5.01758V6.52993C12.1327 6.30646 11.9154 6.19522 11.6105 6.19522H8.60511V14.4127C8.60511 14.6361 8.69297 14.8404 8.94837 15.0065H6.76067C6.99841 14.8273 7.10415 14.6765 7.10415 14.4697V6.19522H4.11492C3.83303 6.19522 3.58969 6.30646 3.35303 6.52993V5.01797Z"
        fill="white"
      />
      <path
        d="M13.3118 8.32422C13.3669 8.32422 13.4112 8.36878 13.4114 8.42383V10.5596H15.5471C15.6022 10.5596 15.6465 10.6041 15.6467 10.6592V11.5771C15.6467 11.6324 15.6023 11.6767 15.5471 11.6768H13.4114V13.8125C13.4114 13.8677 13.367 13.9121 13.3118 13.9121H12.3938C12.3387 13.9119 12.2942 13.8676 12.2942 13.8125V11.6768H10.1584C10.1034 11.6765 10.0588 11.6322 10.0588 11.5771V10.6592C10.059 10.6042 10.1035 10.5598 10.1584 10.5596H12.2942V8.42383C12.2944 8.36889 12.3389 8.3244 12.3938 8.32422H13.3118Z"
        fill="white"
      />
    </svg>
  )
}

/** Tempo VIP subscription logo. */
export function TempoVipLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="19" height="20" viewBox="0 0 19 20" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <rect y="0.5" width="19" height="19" rx="1" fill="#D61D23" />
      <path d="M10.3555 5.96875V14.5H8.60352V5.96875H10.3555ZM12.9805 5.96875V7.3457H6.01953V5.96875H12.9805Z" fill="white" />
      <path
        d="M4.1967 15.3033C3.53295 14.6396 3.97319 13.246 3.63534 12.4295C3.28512 11.5831 2 10.9018 2 9.99997C2 9.09816 3.28513 8.41692 3.63535 7.57049C3.97319 6.75396 3.53295 5.36045 4.1967 4.6967C4.86045 4.03295 6.25397 4.47319 7.0705 4.13534C7.91695 3.78512 8.5982 2.5 9.50003 2.5C10.4018 2.5 11.0831 3.78513 11.9295 4.13535C12.746 4.47319 14.1396 4.03295 14.8033 4.6967C15.4671 5.36045 15.0268 6.75397 15.3647 7.5705C15.7149 8.41695 17 9.0982 17 10C17 10.9018 15.7149 11.5831 15.3647 12.4295C15.0268 13.246 15.4671 14.6396 14.8033 15.3033C14.1396 15.9671 12.746 15.5268 11.9295 15.8647C11.0831 16.2149 10.4018 17.5 9.49997 17.5C8.59816 17.5 7.91692 16.2149 7.07049 15.8647C6.25396 15.5268 4.86045 15.9671 4.1967 15.3033Z"
        stroke="white"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/** Teras subscription logo. */
export function TerasLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <g clipPath="url(#teras_clip)">
        <path
          d="M14 8.25391H13.999V19.9999C11.878 19.9999 9.84202 19.1569 8.34302 17.6569C6.84302 16.1569 5.99902 14.1209 5.99902 11.9999V8.25391H6.00002V0.253906H6.00102C8.12202 0.253906 10.157 1.09691 11.657 2.59691C13.038 3.97791 13.862 5.81191 13.983 7.74991C13.995 7.91691 14 8.08491 14 8.25391Z"
          fill="#D72329"
        />
        <path d="M6 0.253906V7.99991H0C0 5.87891 0.844 3.84291 2.344 2.34291C3.362 1.32391 4.628 0.607906 6 0.253906Z" fill="#603813" />
        <path
          d="M20 0C20 2.121 19.157 4.157 17.657 5.657C16.634 6.68 15.362 7.398 13.983 7.75C13.862 5.812 13.038 3.978 11.657 2.597C10.157 1.097 8.12198 0.254 6.00098 0.254C6.64898 0.087 7.31998 0 7.99998 0H20Z"
          fill="#F8B05C"
        />
      </g>
      <defs>
        <clipPath id="teras_clip">
          <rect width="20" height="20" fill="white" />
        </clipPath>
      </defs>
    </svg>
  )
}

/** Tempo English Plus subscription logo (wide "PLUS" badge, 34x15). */
export function TempoEnglishPlusLogo({ className }: SVGProps<SVGSVGElement>) {
  return (
    <img
      src={tempoEnglishPlusIcon}
      alt=""
      width={34}
      height={15}
      aria-hidden="true"
      className={cn(className, 'h-auto w-[34px] shrink-0')}
    />
  )
}
