import "./Loader.css"

type LoaderProps = {
  size?: "small" | "medium" | "large"
}

export const Loader = ({ size = "medium" }: LoaderProps) => {
  return (
    <div className={`loader loader-${size}`}>
      <div className="loader-spinner"></div>
    </div>
  )
}
