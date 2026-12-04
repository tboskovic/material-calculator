import type { ComponentProps } from "react"
import { cn } from "../lib/utils"

type IconProps = ComponentProps<"svg">

const StrokeIcon = ({ className, strokeWidth = 1.8, children, ...props }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={cn("size-5 flex-none", className)}
    {...props}
  >
    {children}
  </svg>
)

export const LogoIcon = ({ className, ...props }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={cn("size-7", className)} {...props}>
    <g transform="rotate(-30 12 12)">
      <rect x="1.5" y="10" width="21" height="4" />
      <path d="M8.4 8.4A3.6 3.6 0 0 1 15.6 8.4Z" />
      <path d="M15.6 15.6A3.6 3.6 0 0 1 8.4 15.6Z" />
    </g>
  </svg>
)

export const PlusIcon = (props: IconProps) => (
  <StrokeIcon strokeWidth={2} {...props}>
    <path d="M6 12H18M12 6V18" />
  </StrokeIcon>
)

export const MinusIcon = (props: IconProps) => (
  <StrokeIcon strokeWidth={2} {...props}>
    <path d="M6 12H18" />
  </StrokeIcon>
)

export const SunIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <path d="M12 2V3" stroke-width="1.5" stroke-linecap="round" />
    <path d="M12 21V22" stroke-width="1.5" stroke-linecap="round" />
    <path d="M22 12L21 12" stroke-width="1.5" stroke-linecap="round" />
    <path d="M3 12L2 12" stroke-width="1.5" stroke-linecap="round" />
    <path d="M19.0708 4.92969L18.678 5.32252" stroke-width="1.5" stroke-linecap="round" />
    <path d="M5.32178 18.6777L4.92894 19.0706" stroke-width="1.5" stroke-linecap="round" />
    <path d="M19.0708 19.0703L18.678 18.6775" stroke-width="1.5" stroke-linecap="round" />
    <path d="M5.32178 5.32227L4.92894 4.92943" stroke-width="1.5" stroke-linecap="round" />
    <path d="M6.34141 10C6.12031 10.6256 6 11.2987 6 12C6 15.3137 8.68629 18 12 18C15.3137 18 18 15.3137 18 12C18 8.68629 15.3137 6 12 6C11.2987 6 10.6256 6.12031 10 6.3414１" stroke-width="１.５" stroke-linecap="round" />
  </StrokeIcon>
)

export const MoonIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <path d="M21.0672 11.8568L20.4253 11.469L21.0672 11.8568ZM12.1432 2.93276L11.7553 2.29085V2.29085L12.1432 2.93276ZM7.37554 20.013C7.017 19.8056 6.5582 19.9281 6.3508 20.2866C6.14339 20.6452 6.26591 21.104 6.62446 21.3114L7.37554 20.013ZM2.68862 17.3755C2.89602 17.7341 3.35482 17.8566 3.71337 17.6492C4.07191 17.4418 4.19443 16.983 3.98703 16.6245L2.68862 17.3755ZM21.25 12C21.25 17.1086 17.1086 21.25 12 21.25V22.75C17.9371 22.75 22.75 17.9371 22.75 12H21.25ZM2.75 12C2.75 6.89137 6.89137 2.75 12 2.75V1.25C6.06294 1.25 1.25 6.06294 1.25 12H2.75ZM15.5 14.25C12.3244 14.25 9.75 11.6756 9.75 8.5H8.25C8.25 12.5041 11.4959 15.75 15.5 15.75V14.25ZM20.4253 11.469C19.4172 13.1373 17.5882 14.25 15.5 14.25V15.75C18.1349 15.75 20.4407 14.3439 21.7092 12.2447L20.4253 11.469ZM9.75 8.5C9.75 6.41182 10.8627 4.5828 12.531 3.57467L11.7553 2.29085C9.65609 3.5593 8.25 5.86509 8.25 8.5H9.75ZM12 2.75C11.9115 2.75 11.8077 2.71008 11.7324 2.63168C11.6686 2.56527 11.6538 2.50244 11.6503 2.47703C11.6461 2.44587 11.6482 2.35557 11.7553 2.29085L12.531 3.57467C13.0342 3.27065 13.196 2.71398 13.1368 2.27627C13.0754 1.82126 12.7166 1.25 12 1.25V2.75ZM21.7092 12.2447C21.6444 12.3518 21.5541 12.3539 21.523 12.3497C21.4976 12.3462 21.4347 12.3314 21.3683 12.2676C21.2899 12.1923 21.25 12.0885 21.25 12H22.75C22.75 11.2834 22.1787 10.9246 21.7237 10.8632C21.286 10.804 20.7293 10.9658 20.4253 11.469L21.7092 12.2447ZM12 21.25C10.3139 21.25 8.73533 20.7996 7.37554 20.013L6.62446 21.3114C8.2064 22.2265 10.0432 22.75 12 22.75V21.25ZM3.98703 16.6245C3.20043 15.2647 2.75 13.6861 2.75 12H1.25C1.25 13.9568 1.77351 15.7936 2.68862 17.3755L3.98703 16.6245Z" stroke-width="1.5" stroke-linecap="round" />
  </StrokeIcon>
)

export const ArrowRightIcon = (props: IconProps) => (
  <StrokeIcon strokeWidth={2} {...props}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </StrokeIcon>
)

export const CalculatorIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <circle cx="8" cy="13" r=".3" />
    <circle cx="8" cy="17" r=".3" />
    <circle cx="12" cy="13" r=".3" />
    <circle cx="12" cy="17" r=".3" />
    <circle cx="16" cy="13" r=".3" />
    <circle cx="16" cy="17" r=".3" />
    <path d="M21 12C21 16.714 21 19.0711 19.682 20.5355C18.364 22 16.2426 22 12 22C7.75736 22 5.63604 22 4.31802 20.5355C3 19.0711 3 16.714 3 12C3 7.28595 3 4.92893 4.31802 3.46447C5.63604 2 7.75736 2 12 2C16.2426 2 18.364 2 19.682 3.46447C20.5583 4.43821 20.852 5.80655 20.9504 8" stroke-width="1.5" stroke-linecap="round" />
    <path d="M7 8C7 7.53501 7 7.30252 7.05111 7.11177C7.18981 6.59413 7.59413 6.18981 8.11177 6.05111C8.30252 6 8.53501 6 9 6H15C15.465 6 15.6975 6 15.8882 6.05111C16.4059 6.18981 16.8102 6.59413 16.9489 7.11177C17 7.30252 17 7.53501 17 8C17 8.46499 17 8.69748 16.9489 8.88823C16.8102 9.40587 16.4059 9.81019 15.8882 9.94889C15.6975 10 15.465 10 15 10H9C8.53501 10 8.30252 10 8.11177 9.94889C7.59413 9.81019 7.18981 9.40587 7.05111 8.88823C7 8.69748 7 8.46499 7 8Z" stroke-width="1.5" />

  </StrokeIcon>
)

export const HomeIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <path d="M22 12.2039V13.725C22 17.6258 22 19.5763 20.8284 20.7881C19.6569 22 17.7712 22 14 22H10C6.22876 22 4.34315 22 3.17157 20.7881C2 19.5763 2 17.6258 2 13.725V12.2039C2 9.91549 2 8.77128 2.5192 7.82274C3.0384 6.87421 3.98695 6.28551 5.88403 5.10813L7.88403 3.86687C9.88939 2.62229 10.8921 2 12 2C13.1079 2 14.1106 2.62229 16.116 3.86687L18.116 5.10812C20.0131 6.28551 20.9616 6.87421 21.4808 7.82274" stroke-width="1.5" stroke-linecap="round" />
    <path d="M15 18H9" stroke-width="1.5" stroke-linecap="round" />
  </StrokeIcon>
)

export const PlusCircleIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <path d="M15 12L12 12M12 12L9 12M12 12L12 9M12 12L12 15" stroke-width="1.5" stroke-linecap="round" />
    <path d="M22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2C16.714 2 19.0711 2 20.5355 3.46447C21.5093 4.43821 21.8356 5.80655 21.9449 8" stroke-width="1.5" stroke-linecap="round" />
  </StrokeIcon>
)

export const LinkIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
  </StrokeIcon>
)

export const TrashIcon = (props: IconProps) => (
  <StrokeIcon {...props}>
    <path d="M9.17065 4C9.58249 2.83481 10.6937 2 11.9999 2C13.3062 2 14.4174 2.83481 14.8292 4" stroke-width="1.5" stroke-linecap="round" />
    <path d="M20.5 6H3.49988" stroke-width="1.5" stroke-linecap="round" />
    <path d="M18.3735 15.3991C18.1965 18.054 18.108 19.3815 17.243 20.1907C16.378 21 15.0476 21 12.3868 21H11.6134C8.9526 21 7.6222 21 6.75719 20.1907C5.89218 19.3815 5.80368 18.054 5.62669 15.3991L5.16675 8.5M18.8334 8.5L18.6334 11.5" stroke-width="1.5" stroke-linecap="round" />
    <path d="M9.5 11L10 16" stroke-width="1.5" stroke-linecap="round" />
    <path d="M14.5 11L14 16" stroke-width="1.5" stroke-linecap="round" />
  </StrokeIcon>
)

export const CheckIcon = (props: IconProps) => (
  <StrokeIcon strokeWidth={2} {...props}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </StrokeIcon>
)

export const CloseIcon = (props: IconProps) => (
  <StrokeIcon strokeWidth={2} {...props}>
    <path d="M6 6l12 12M18 6L6 18" />
  </StrokeIcon>
)

export const CopyIcon = (props: IconProps) => (
  <StrokeIcon strokeWidth={2} {...props}>
    <rect x="9" y="9" width="12" height="12" rx="2.5" />
    <path d="M15 5.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h.5" />
  </StrokeIcon>
)

export const DownloadIcon = (props: IconProps) => (
  <StrokeIcon strokeWidth={2} {...props}>
    <path d="M12 3V16M12 16L16 11.625M12 16L8 11.625" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M15 21H9C6.17157 21 4.75736 21 3.87868 20.1213C3 19.2426 3 17.8284 3 15M21 15C21 17.8284 21 19.2426 20.1213 20.1213C19.8215 20.4211 19.4594 20.6186 19 20.7487" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
  </StrokeIcon>
)

export const ChevronDownIcon = (props: IconProps) => (
  <StrokeIcon strokeWidth={2} {...props}>
    <path d="M6 9l6 6 6-6" />
  </StrokeIcon>
)
