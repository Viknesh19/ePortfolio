import { asset } from '../../lib/asset'

type Props = { id: string; n: number; alt: string; phone?: boolean }

/** A real screen from one of the apps, in a glass frame: public/img/screens/<id>-<n>.webp */
export function Screen({ id, n, alt, phone }: Props) {
  return (
    <div className={`glass overflow-hidden p-2 ${phone ? '!rounded-[2.5rem]' : ''}`}>
      <img
        src={asset(`img/screens/${id}-${n}.webp`)}
        alt={alt}
        width={phone ? 640 : 1600}
        height={phone ? 1385 : 1000}
        loading="lazy"
        className={`h-auto w-full ${phone ? 'rounded-[2rem]' : 'rounded-2xl'}`}
      />
    </div>
  )
}
