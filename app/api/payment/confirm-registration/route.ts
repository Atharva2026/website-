import { NextResponse } from "next/server";
import crypto from "crypto";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(req: Request) {
  try {
    const { razorpay_payment_id, razorpay_order_id, razorpay_signature, studentData } = await req.json();

    if (!razorpay_payment_id || !razorpay_order_id || !razorpay_signature || !studentData) {
      return NextResponse.json({ error: "Missing payment or student data" }, { status: 400 });
    }

    // Verify payment signature (server-side for security)
    const body = `${razorpay_order_id}|${razorpay_payment_id}`;
    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
      .update(body)
      .digest("hex");

    const isValid = crypto.timingSafeEqual(
      Buffer.from(expectedSignature),
      Buffer.from(razorpay_signature)
    );

    if (!isValid) {
      console.error("Invalid Razorpay signature in confirm-registration");
      return NextResponse.json({ error: "Payment verification failed" }, { status: 400 });
    }

    // Check if student already exists by email or PRN
    const { data: existingStudents, error: fetchError } = await supabase
      .from("students")
      .select("id")
      .or(`email.eq.${studentData.email},prn_number.eq.${studentData.prnNumber}`)
      .limit(1);

    if (fetchError) {
      console.error("Supabase fetch error during confirmation:", fetchError);
      return NextResponse.json({ error: "DB fetch failed" }, { status: 500 });
    }

    if (existingStudents && existingStudents.length > 0) {
      console.log("Student record found. Updating payment status:", studentData.email, studentData.prnNumber);
      const { error: updateError } = await supabase
        .from("students")
        .update({
          is_paid: true,
          razorpay_payment_id: razorpay_payment_id,
        })
        .or(`email.eq.${studentData.email},prn_number.eq.${studentData.prnNumber}`);

      if (updateError) {
        console.error("Supabase update error during confirmation:", updateError);
        return NextResponse.json({ error: "DB update failed" }, { status: 500 });
      }
      return NextResponse.json({ status: "payment_status_updated", message: "Payment confirmed and student status updated." });
    } else {
      // Insert new student into Supabase
      const { error: insertError } = await supabase.from("students").insert({
        first_name: studentData.firstName,
        middle_name: studentData.middleName || "",
        last_name: studentData.lastName,
        email: studentData.email,
        roll_number: studentData.rollNumber,
        prn_number: studentData.prnNumber,
        date_of_birth: studentData.dateOfBirth,
        branch: studentData.branch,
        division: studentData.division,
        sgpa_sem1: studentData.sgpaSem1 || "",
        sgpa_sem2: studentData.sgpaSem2 || "",
        gender: studentData.gender,
        current_address: studentData.currentAddress,
        permanent_address: studentData.permanentAddress,
        mobile_number: studentData.mobileNumber,
        razorpay_payment_id: razorpay_payment_id,
        is_paid: true, // Mark as paid upon successful registration
      });

      if (insertError) {
        console.error("Supabase insert failed during confirmation:", insertError);
        return NextResponse.json({ error: "DB insert failed" }, { status: 500 });
      }
      console.log("Student registered successfully after payment:", studentData.email);
      return NextResponse.json({ status: "success", message: "Student registered successfully." });
    }
  } catch (error) {
    console.error("Confirm registration API error:", error);
    return NextResponse.json({ error: "Server error during registration confirmation" }, { status: 500 });
  }
}
