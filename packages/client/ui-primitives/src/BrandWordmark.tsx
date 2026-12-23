import type { IconProps } from './icons/props.ts'
import { PLUGMIND_MARK_DATA_URI } from './plugmind-mark.ts'

/** Display options for the brand wordmark. */
export interface BrandWordmarkProps extends IconProps {
  /** Whether to include the leading brand mark; defaults to true. */
  includeMark?: boolean | undefined
}

/**
 * Render the PlugMind wordmark.
 * @param props.size - height in px (default 24; width follows the selected artwork).
 * @param props.className - extra class for layout placement.
 * @param props.includeMark - whether to include the leading brand mark.
 * @returns the wordmark svg (aria-hidden decorative brand art).
 */
export function BrandWordmark({ size = 24, className, includeMark = true }: BrandWordmarkProps) {
  const textX = includeMark ? 30 : 0
  const width = textX + 94
  return (
    <svg
      width={(size * width) / 24}
      height={size}
      className={className}
      viewBox={`0 0 ${width} 24`}
      fill="none"
      aria-hidden="true"
    >
      {includeMark && <image href={PLUGMIND_MARK_DATA_URI} x="0" y="0" width="24" height="24" />}
      <text x={textX} y="18.5" fill="currentColor" fontFamily="inherit" fontSize="20" fontWeight="700" letterSpacing="-0.3">PlugMind</text>
    </svg>
  )
}
