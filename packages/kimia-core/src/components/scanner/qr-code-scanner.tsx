"use client"

import { Scanner } from '@yudiel/react-qr-scanner';
// import { IoClose } from "react-icons/io5";

export default function QrCodeScanner({
  onScanSuccess,
  closeAfterScan,
  onClose
}: {
  onScanSuccess: (code: string) => any,
  closeAfterScan?: boolean,
  onClose: () => any
}) {
  return (
    <div className="relative">
      <Scanner
        onScan={(e) => {
          if (!e.length) return
          const value = e[0].rawValue
          onScanSuccess(value)
          if (closeAfterScan) {
            onClose()
          }
        }}
        styles={{
          container: {
            width: '200px',
            zIndex: 100,
          }
        }}
      />
    </div>
  )
}
