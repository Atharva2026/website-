import { NextResponse } from "next/server";
import crypto from "crypto";
import { createClient } from "@supabase/supabase-js";

// Supabase client with service role (needed for insert)
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(req: Request) {
  try {
    const body = await req.text(); // Razorpay sends raw body
    const signature = req.headers.get("x-razorpay-signature");

    if (!signature) {
      console.error("No signature found in headers");
      return NextResponse.json({ error: "No signature" }, { status: 400 });
    }

    // Compute expected signature
    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_WEBHOOK_SECRET!)
      .update(body)
      .digest("hex");

    // Use timingSafeEqual for security
    const isValid = crypto.timingSafeEqual(
      Buffer.from(signature),
      Buffer.from(expectedSignature)
    );

    if (!isValid) {
      console.error("Invalid signature");
      return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
    }

    const event = JSON.parse(body);
    console.log("Webhook event received:", event.event);

    // Only handle payment captured or authorized
    if (event.event === "payment.captured" || event.event === "payment.authorized") {
      const paymentEntity = event.payload.payment.entity;
      const studentData = paymentEntity.notes;

      // Check if student already exists
      const { data: existingStudents, error: fetchError } = await supabase
        .from("students")
        .select("id")
        .or(`email.eq.${studentData.email},prn_number.eq.${studentData.prnNumber}`)
        .limit(1);

      if (fetchError) {
        console.error("Supabase fetch error:", fetchError);
        return NextResponse.json({ error: "DB fetch failed" }, { status: 500 });
      }

      if (existingStudents && existingStudents.length > 0) {
        console.log("Student record found. Updating payment status:", studentData.email, studentData.prnNumber);
        // Update existing student's payment status
        const { error: updateError } = await supabase
          .from("students")
          .update({
            is_paid: true,
            razorpay_payment_id: paymentEntity.id,
          })
          .or(`email.eq.${studentData.email},prn_number.eq.${studentData.prnNumber}`);

        if (updateError) {
          console.error("Supabase update error:", updateError);
          return NextResponse.json({ error: "DB update failed" }, { status: 500 });
        }
        return NextResponse.json({ status: "payment_status_updated" });
      }

      // Insert student into Supabase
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
        razorpay_payment_id: paymentEntity.id,
      });

      if (insertError) {
        console.error("Supabase insert failed:", insertError);
        return NextResponse.json({ error: "DB insert failed" }, { status: 500 });
      }

      console.log("Student registered successfully:", studentData.email);
    }

    return NextResponse.json({ status: "ok" });
  } catch (error) {
    console.error("Webhook error:", error);
    return NextResponse.json({ error: "Webhook processing failed" }, { status: 500 });
  }
}
