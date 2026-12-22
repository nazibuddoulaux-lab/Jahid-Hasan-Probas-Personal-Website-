// A link whose address isn't known yet (href null) renders as a plain, unclickable <a>.
export default function Link({ href, children, ...rest }) {
  const external = href?.startsWith('http')
  return (
    <a href={href ?? undefined} {...(external && { target: '_blank', rel: 'noreferrer' })} {...rest}>
      {children}
    </a>
  )
}
