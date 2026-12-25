import { Bloom, EffectComposer, N8AO, Noise, SMAA, ToneMapping, Vignette } from '@react-three/postprocessing'
import { BlendFunction, ToneMappingMode } from 'postprocessing'

/** Hậu kỳ cho chế độ đồ họa cao: AO, bloom, hạt phim, vignette. Tone mapping đặt cuối chuỗi. */
export function Effects() {
  return <EffectComposer multisampling={0} enableNormalPass={false}>
    <N8AO aoRadius={0.7} distanceFalloff={0.5} intensity={2.4} quality="medium" halfRes color="#070809" />
    <Bloom mipmapBlur luminanceThreshold={0.9} luminanceSmoothing={0.2} intensity={0.55} radius={0.72} />
    <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
    <Noise premultiply blendFunction={BlendFunction.SOFT_LIGHT} opacity={0.1} />
    <Vignette offset={0.28} darkness={0.4} />
    <SMAA />
  </EffectComposer>
}
