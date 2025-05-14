export default function FRFlagIcon({ ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      id="flag-icon-css-cd"
      viewBox="0 0 640 480"
      width="640"
      height="480"
    >
      <rect width="640" height="480" fill="#0072B8"/>
      <polygon points="0,0 640,240 0,480" fill="#FCD300"/>
      <polygon points="0,0 640,240 0,480" transform="scale(0.5) translate(320, 0)" fill="#C8102E"/>
      <rect x="270" y="200" width="100" height="80" fill="#FCD300"/>
      <rect x="280" y="210" width="80" height="60" fill="#C8102E"/>
    </svg>
  )
}