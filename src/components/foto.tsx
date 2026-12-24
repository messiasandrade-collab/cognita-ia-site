import Image, { type ImageProps } from "next/image"

/**
 * next/image do site. Foto nossa (/img ou /imagens) sai em WebP no tamanho da tela; endereço externo vai direto
 * para o navegador, sem passar pelo servidor.
 */
export function Foto({ src, alt, ...props }: Omit<ImageProps, "src"> & { src: string }) {
  return <Image src={src} alt={alt} unoptimized={!src.startsWith("/")} {...props} />
}
