import { useToastMessage } from './toastStore'
import './toast.css'

/**
 * Место подсказки из showToast. Обёртка-«status» есть всегда, даже пустая:
 * экранный диктор объявляет текст, появившийся внутри уже знакомой ему
 * области, а область, возникшую вместе с текстом, может пропустить.
 */
export function Toast() {
  const message = useToastMessage()

  return (
    <div role="status">
      {message && (
        <p key={message.id} className="toast">
          {message.text}
        </p>
      )}
    </div>
  )
}
