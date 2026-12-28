import { Button as ButtonPrimitive } from "@base-ui/react/button"

function Button({ className = "", variant = "primary", ...props }) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={`lewam-ui-button lewam-ui-button--${variant} ${className}`.trim()}
      {...props}
    />
  )
}

export { Button }
