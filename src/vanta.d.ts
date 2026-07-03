declare module 'vanta/dist/vanta.net.min' {
  type VantaEffect = { destroy: () => void; resize?: () => void }
  const NET: (options: Record<string, unknown>) => VantaEffect
  export default NET
}

// three is passed opaquely to Vanta; we don't use its types directly.
declare module 'three'
