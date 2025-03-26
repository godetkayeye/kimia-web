"use client"

import {Scanner} from '@yudiel/react-qr-scanner';

export default function QrCodeScanner(
    {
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
            {/* <div className="absolute top-5 right-5">
        <button type="button" className='text-xl'>
          <IoClose />
        </button>
      </div> */}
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
