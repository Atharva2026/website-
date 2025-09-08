"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { CalendarIcon } from "lucide-react"
import { format } from "date-fns"
import { useToast } from "@/hooks/use-toast"
import { useRouter } from "next/navigation"
import { createOrUpdateStudent, getStudents } from "@/lib/supabaseApi"

const branches = ["CE", "ENTC", "IT", "ECE", "AIDS"]
const divisions = Array.from({ length: 13 }, (_, i) => (i + 1).toString())
const REGISTRATION_FEE = 260 // INR

export default function StudentRegistrationForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    middleName: "",
    lastName: "",
    email: "",
    rollNumber: "",
    prnNumber: "",
    dateOfBirth: undefined as Date | undefined,
    branch: "",
    division: "",
    sgpaSem1: "",
    sgpaSem2: "",
    gender: "",
    currentAddress: "",
    permanentAddress:"",
    mobileNumber:"",
    commentsOrQuery:"" // New optional field
  })

  const [errors, setErrors] = useState({
    email: "",
    mobileNumber: ""
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()
  const router = useRouter()

  // Email validation function
  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  // Mobile number validation function
  const validateMobileNumber = (mobile: string): boolean => {
    const mobileRegex = /^[0-9]{10}$/
    return mobileRegex.test(mobile)
  }

  // Handle email change with validation
  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const email = e.target.value
    setFormData({ ...formData, email })
    
    if (email && !validateEmail(email)) {
      setErrors({ ...errors, email: "Please enter a valid email address" })
    } else {
      setErrors({ ...errors, email: "" })
    }
  }

  // Handle mobile number change
  const handleMobileNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const mobile = e.target.value.replace(/\D/g, "")
    if (mobile.length <= 10) {
      setFormData({ ...formData, mobileNumber: mobile })
      setErrors({
        ...errors,
        mobileNumber: mobile.length > 0 && mobile.length < 10 ? "Mobile number must be exactly 10 digits" : "",
      })
    }
  }

  // Load Razorpay SDK dynamically
  const loadRazorpayScript = () => {
    return new Promise<void>((resolve, reject) => {
      const script = document.createElement("script")
      script.src = "https://checkout.razorpay.com/v1/checkout.js"
      script.onload = () => resolve()
      script.onerror = () => reject(new Error("Failed to load Razorpay SDK"))
      document.body.appendChild(script)
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Validate email & mobile
    if (!validateEmail(formData.email)) {
      toast({ title: "Error", description: "Please enter a valid email address", variant: "destructive" })
      return
    }
    if (!validateMobileNumber(formData.mobileNumber)) {
      toast({ title: "Error", description: "Mobile number must be exactly 10 digits", variant: "destructive" })
      return
    }

    // Check required fields
    const requiredFields = [
      "firstName", "lastName", "email", "rollNumber", "prnNumber", "dateOfBirth",
      "branch", "division", "gender", "currentAddress", "permanentAddress", "mobileNumber",
    ] as const

    for (const field of requiredFields) {
      if (!formData[field]) {
        toast({ title: "Error", description: "Please fill all required fields", variant: "destructive" })
        return
      }
    }

    // Check if commentsOrQuery is empty, if so set it to an empty string
    if (!formData.commentsOrQuery) {
      formData.commentsOrQuery = "";
    }

    setIsSubmitting(true)

    try {
      // Prepare student notes for Razorpay (no pre-payment Supabase insert)
      const studentNotes = {
        firstName: formData.firstName,
        middleName: formData.middleName,
        lastName: formData.lastName,
        email: formData.email,
        rollNumber: formData.rollNumber,
        prnNumber: formData.prnNumber,
        dateOfBirth: formData.dateOfBirth ? format(formData.dateOfBirth, "yyyy-MM-dd") : "",
        branch: formData.branch,
        division: formData.division,
        sgpaSem1: formData.sgpaSem1 || "",
        sgpaSem2: formData.sgpaSem2 || "",
        gender: formData.gender,
        currentAddress: formData.currentAddress,
        permanentAddress: formData.permanentAddress,
        mobileNumber: formData.mobileNumber,
        commentsOrQuery: formData.commentsOrQuery || "", // Include new optional field
      }

      // Create Razorpay order via API
      const res = await fetch("/api/payment/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: REGISTRATION_FEE,
          currency: "INR",
          student: studentNotes, // Pass student data for notes
        }),
      })
      const data = await res.json()
      if (!data?.orderId) throw new Error(data?.error || "Failed to create Razorpay order")

      // Load Razorpay script
      await loadRazorpayScript()

      // Razorpay Checkout options
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID!,
        amount: REGISTRATION_FEE * 100,
        currency: "INR",
        name: "Student Registration",
        description: "Course Material Fee",
        order_id: data.orderId,
        handler: async function (response: any) {
          // Client-side payment success, now confirm registration on backend
          const confirmRes = await fetch("/api/payment/confirm-registration", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_signature: response.razorpay_signature,
              studentData: studentNotes, // Send full student data
            }),
          })
          const confirmData = await confirmRes.json()

          if (confirmData.status === "success" || confirmData.status === "payment_status_updated") {
            toast({
              title: "Payment successful",
              description: "You have been registered successfully! Redirecting to login...",
            })
            setTimeout(() => router.push("/login"), 2000);
          } else {
            toast({
              title: "Registration Error",
              description: confirmData.error || "Payment successful, but registration failed. Please contact support.",
              variant: "destructive"
            })
          }
        },
        prefill: {
          name: `${formData.firstName} ${formData.lastName}`,
          email: formData.email,
          contact: formData.mobileNumber,
        },
        notes: { prnNumber: formData.prnNumber, email: formData.email },
        theme: { color: "#3399cc" },
      }

      // Open Razorpay checkout
      const rzp = new (window as any).Razorpay(options)
      rzp.on("payment.failed", function (response: any) {
        console.error("Payment failed:", response)
        toast({
          title: "Payment failed",
          description: response.error?.description || "Payment failed. Please try again.",
          variant: "destructive"
        })
        // User remains on the registration page
      })
      rzp.open()
    } catch (error) {
      console.error("Registration error:", error)
      const errorMessage = error instanceof Error ? error.message : "Registration failed"
      toast({ title: "Error", description: errorMessage, variant: "destructive" })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Name Fields */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <Label htmlFor="firstName">First Name *</Label>
          <Input
            id="firstName"
            value={formData.firstName}
            onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
            placeholder="First name"
            required
          />
        </div>
        <div>
          <Label htmlFor="middleName">Middle Name</Label>
          <Input
            id="middleName"
            value={formData.middleName}
            onChange={(e) => setFormData({ ...formData, middleName: e.target.value })}
            placeholder="Middle name"
          />
        </div>
        <div>
          <Label htmlFor="lastName">Last Name *</Label>
          <Input
            id="lastName"
            value={formData.lastName}
            onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
            placeholder="Last name"
            required
          />
        </div>
      </div>

      {/* Contact & Academic Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="email">Email *</Label>
          <Input
            id="email"
            type="email"
            value={formData.email}
            onChange={handleEmailChange}
            placeholder="Email address"
            className={errors.email ? "border-red-500" : ""}
            required
          />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
        </div>
        <div>
          <Label htmlFor="rollNumber">Roll Number *</Label>
          <Input
            id="rollNumber"
            value={formData.rollNumber}
            onChange={(e) => setFormData({ ...formData, rollNumber: e.target.value })}
            placeholder="Roll number"
            maxLength={5}
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="prnNumber">PRN Number *</Label>
          <Input
            id="prnNumber"
            value={formData.prnNumber}
            onChange={(e) => setFormData({ ...formData, prnNumber: e.target.value })}
            placeholder="PRN number (present on your college ID)"
            maxLength={8}
            required
          />
        </div>
        <div>
          <Label>Date of Birth *</Label>
          <div className="flex gap-2">
            <Input
              type="date"
              value={formData.dateOfBirth ? format(formData.dateOfBirth, "yyyy-MM-dd") : ""}
              onChange={(e) => {
                if (e.target.value) {
                  setFormData({ ...formData, dateOfBirth: new Date(e.target.value) })
                } else {
                  setFormData({ ...formData, dateOfBirth: undefined })
                }
              }}
              max={format(new Date(), "yyyy-MM-dd")}
              min="1900-01-01"
              className="flex-1"
              placeholder="YYYY-MM-DD"
            />
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" size="icon">
                  <CalendarIcon className="h-4 w-4" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={formData.dateOfBirth}
                  onSelect={(date) => setFormData({ ...formData, dateOfBirth: date })}
                  disabled={(date) => date > new Date() || date < new Date("1900-01-01")}
                  initialFocus
                  captionLayout="dropdown"
                  fromYear={1900}
                  toYear={new Date().getFullYear()}
                />
              </PopoverContent>
            </Popover>
          </div>
          <p className="text-xs text-slate-500 mt-1">  You can type the date</p>
        </div>
      </div>

      {/* Branch & Division */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label>Branch *</Label>
          <Select value={formData.branch} onValueChange={(value) => setFormData({ ...formData, branch: value })}>
            <SelectTrigger>
              <SelectValue placeholder="Select branch" />
            </SelectTrigger>
            <SelectContent>
              {branches.map((branch) => (
                <SelectItem key={branch} value={branch}>
                  {branch}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label>Division *</Label>
          <Select value={formData.division} onValueChange={(value) => setFormData({ ...formData, division: value })}>
            <SelectTrigger>
              <SelectValue placeholder="Select division" />
            </SelectTrigger>
            <SelectContent side="bottom" align="start" sideOffset={5}>
              {divisions.map((div) => (
                <SelectItem key={div} value={div}>
                  Division {div}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* SGPA Fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="sgpaSem1">SGPA Semester 1 (Optional)</Label>
          <Input
            id="sgpaSem1"
            type="number"
            step="0.01"
            min="0"
            max="10"
            value={formData.sgpaSem1}
            onChange={(e) => setFormData({ ...formData, sgpaSem1: e.target.value })}
            placeholder="e.g., 8.5"
          />
        </div>
        <div>
          <Label htmlFor="sgpaSem2">SGPA Semester 2 (Optional)</Label>
          <Input
            id="sgpaSem2"
            type="number"
            step="0.01"
            min="0"
            max="10"
            value={formData.sgpaSem2}
            onChange={(e) => setFormData({ ...formData, sgpaSem2: e.target.value })}
            placeholder="e.g., 9.0"
          />
        </div>
      </div>

      {/* Gender */}
      <div>
        <Label>Gender *</Label>
        <RadioGroup
          value={formData.gender}
          onValueChange={(value) => setFormData({ ...formData, gender: value })}
          className="flex space-x-6 mt-2"
        >
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="male" id="male" />
            <Label htmlFor="male">Male</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="female" id="female" />
            <Label htmlFor="female">Female</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="other" id="other" />
            <Label htmlFor="other">Other</Label>
          </div>
        </RadioGroup>
      </div>
      <div>
        <Label htmlFor="mobileNumber">Mobile Number *</Label>
        <Input
          id="mobileNumber"
          type="tel"
          value={formData.mobileNumber}
          onChange={handleMobileNumberChange}
          placeholder="10-digit mobile number"
          maxLength={10}
          className={errors.mobileNumber ? "border-red-500" : ""}
          required
        />
        {errors.mobileNumber && <p className="text-red-500 text-xs mt-1">{errors.mobileNumber}</p>}
        <p className="text-xs text-slate-500 mt-1">Enter exactly 10 digits</p>
      </div>
      {/* Address */}
      <div>
        <Label htmlFor="currentAddress">Current Address *</Label>
        <Textarea
          id="currentAddress"
          value={formData.currentAddress}
          onChange={(e) => setFormData({ ...formData, currentAddress: e.target.value })}
          placeholder="Complete address"
          rows={3}
          required
        />
      </div>

      <div>
        <Label htmlFor="permanentAddress">Permanent Address *</Label>
        <Textarea
          id="permanentAddress"
          value={formData.permanentAddress}
          onChange={(e) => setFormData({ ...formData, permanentAddress: e.target.value })}
          placeholder="Complete address"
          rows={3}
          required
        />
      </div>

      {/* New Optional Field: Any Comment or Query */}
      <div>
        <Label htmlFor="commentsOrQuery">Any Comment or Query (Optional)</Label>
        <Textarea
          id="commentsOrQuery"
          value={formData.commentsOrQuery}
          onChange={(e) => setFormData({ ...formData, commentsOrQuery: e.target.value })}
          placeholder="Enter any comments or queries here..."
          rows={3}
        />
      </div>

      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Processing Payment..." : "Pay & Register"}
      </Button>
    </form>
  )
}