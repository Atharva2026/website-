"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { QrCode, IndianRupee } from "lucide-react"
import { Button } from "@/components/ui/button"

export function QRPaymentSection() {
  return (
    <div className="p-6 bg-white rounded-xl shadow border border-slate-200 flex flex-col items-center">
      <h2 className="text-xl font-bold mb-4">Payment Required</h2>
      <Button
        className="w-full py-3 text-lg font-semibold bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        onClick={() => window.open('https://rzp.io/rzp/Ethic-raftPayTest', '_blank')}
      >
        PAY HERE
      </Button>
      <p className="mt-4 text-center text-slate-700">Pay ₹500 to complete registration !</p>
    </div>
  )
}
