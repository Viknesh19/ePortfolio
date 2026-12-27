import { asset } from '../../lib/asset'

type Props = { id: string; alt: string; className?: string; eager?: boolean; morph?: boolean }

// Project renders come in two layers (scripts/art): the picture itself in neutral graphite, and a map
// of where its accent lights fall. Multiplying that map with the brand colour here keeps the pictures
// in the site's accent whichever theme is on. `morph` marks the one picture that travels between the
// home page and its project page (MorphLink).
export function Art({ id, alt, className = '', eager, morph }: Props) {
  return (
    <div
      className={`relative isolate overflow-hidden bg-raised ${className}`}
      style={{ viewTransitionName: morph ? 'art' : undefined }}
    >
      <img
        src={asset(`img/art/${id}.webp`)}
        alt={alt}
        width={1600}
        height={1000}
        loading={eager ? 'eager' : 'lazy'}
        className="h-full w-full object-cover"
      />
      <span
        aria-hidden
        className="absolute inset-0 bg-brand bg-cover bg-center mix-blend-screen bg-blend-multiply"
        style={{ backgroundImage: `url("${asset(`img/art/${id}-light.webp`)}")` }}
      />
    </div>
  )
}
