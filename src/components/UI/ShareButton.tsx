import "./ShareButton.css"

type ShareButtonProps = {
  url: string
  title: string
  text?: string
}

export const ShareButton = ({ url, title, text }: ShareButtonProps) => {
  const handleShare = async () => {
    if ("share" in navigator) {
      try {
        await navigator.share({
          title: "MovieSearch - " + title,
          text: text ?? `Посмотри фильм "${title}" на MovieSearch`,
          url: url,
        })
        console.log("Поделились успешно")
      } catch (error) {
        if (error instanceof Error && error.name !== "AbortError") {
          console.error("Ошибка при отправке:", error)
        }
      }
    }
  }

  return (
    <button
      onClick={() => {
        void handleShare()
      }}
      aria-label="Поделиться страницей фильма"
      className="share-button"
    >
      🔗 Поделиться
    </button>
  )
}
