import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const runtime = "nodejs";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  },
);

export async function POST(request) {
  try {
    const body = await request.json();

    const { name, email, mobile, service, message } = body;

    // Validate required fields
    if (
      !name?.trim() ||
      !email?.trim() ||
      !mobile?.trim() ||
      !service?.trim() ||
      !message?.trim()
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "All fields are required",
        },
        { status: 400 },
      );
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter a valid email address",
        },
        { status: 400 },
      );
    }

    // Insert enquiry into Supabase
    const { data, error } = await supabase
      .from("contact_enquiries")
      .insert([
        {
          name: name.trim(),
          email: email.trim().toLowerCase(),
          mobile: mobile.trim(),
          service: service.trim(),
          message: message.trim(),
        },
      ])
      .select("id")
      .single();

    if (error) {
      console.error("Supabase Contact Error:", error);

      return NextResponse.json(
        {
          success: false,
          message: "Failed to save your enquiry",
        },
        { status: 500 },
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Your enquiry has been submitted successfully!",
        enquiryId: data.id,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Contact API Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong. Please try again.",
      },
      { status: 500 },
    );
  }
}
