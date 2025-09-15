import { QRCodeCanvas } from "qrcode.react"


const QRCodeDisplay = ({booking}) => {
if (!booking) return null

const qrValue  = JSON.stringify(booking)
  return (
    <div className="p-4 bg-gray-100 rounded-lg">
      <QRCodeCanvas value = {qrValue} size={200}/>
       <p className="mt-2 text-sm text-gray-600 font-serif">
        Scan this QR code at the theatre/event
      </p>
    </div>
  )
}

export default QRCodeDisplay