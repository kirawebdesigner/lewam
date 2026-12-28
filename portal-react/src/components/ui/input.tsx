import { Input as InputPrimitive } from "@base-ui/react/input"

function Input({ className = "", ...props }) {
  return (
    <InputPrimitive
      data-slot="input"
      className={`lewam-ui-input ${className}`.trim()}
      {...props}
    />
  )
}

export { Input }
