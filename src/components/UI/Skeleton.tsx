import "./Skeleton.css"

type SkeletonProps = {
  variant?: "text" | "circular" | "rectangular"
  width?: string | number
  height?: string | number
}

export const Skeleton = ({
  variant = "text",
  width,
  height,
}: SkeletonProps) => {
  const style: React.CSSProperties = {
    width,
    height,
    borderRadius: variant === "circular" ? "50%" : "4px",
  }

  return <div className={`skeleton skeleton-${variant}`} style={style} />
}
