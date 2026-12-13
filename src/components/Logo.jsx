import Image from 'next/image'

// Logo của site: file nằm ở public/logo.svg
export default function Logo({ className = '' }) {
  return (
    <Image
      src="/logo.svg"
      alt=""
      width={40}
      height={40}
      unoptimized
      className={'h-10 w-10 shrink-0 rounded-xl ' + className}
    />
  )
}