import { db } from "@/lib/db";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

// ✅ Preflight request (CORS fix)
export async function OPTIONS() {
  return new Response(null, {
    status: 200,
    headers: corsHeaders,
  });
}

// ✅ Register API
export async function POST(req) {
  try {
    const {
      full_name,
      student_id,
      department,
      email,
      password,
    } = await req.json();

    // ❌ Empty field check
    if (!full_name || !student_id || !department || !email || !password) {
      return new Response(
        JSON.stringify({
          error: "All fields are required",
        }),
        {
          status: 400,
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
        }
      );
    }

    // ❌ Student ID validation (9–11 digits)
    if (!/^\d{9,11}$/.test(student_id)) {
      return new Response(
        JSON.stringify({
          error: "Student ID must be 9 to 11 digits",
        }),
        {
          status: 400,
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
        }
      );
    }

    // ❌ Department email validation
    let validDomain = "";

    if (department.toLowerCase() === "cse") {
      validDomain = "@bscse.uiu.ac.bd";
    } else if (department.toLowerCase() === "eee") {
      validDomain = "@eee.uiu.ac.bd";
    } else if (department.toLowerCase() === "bba") {
      validDomain = "@bba.uiu.ac.bd";
    } else {
      return new Response(
        JSON.stringify({
          error: "Invalid department",
        }),
        {
          status: 400,
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
        }
      );
    }

    if (!email.endsWith(validDomain)) {
      return new Response(
        JSON.stringify({
          error: `Please use your ${department} email (${validDomain})`,}),
        {
          status: 400,
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
        }
      );
    }

    // ✅ INSERT INTO DATABASE
    await db.query(
      `
      INSERT INTO students
      (full_name, student_id, department, email, password)
      VALUES (?, ?, ?, ?, ?)
      `,
      [full_name, student_id, department, email, password]
    );

    // ✅ SUCCESS RESPONSE
    return new Response(
      JSON.stringify({
        message: "Student registered successfully",
      }),
      {
        status: 200,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );

  } catch (error) {
    // 🚨 STEP 2 DEBUG (IMPORTANT)
    console.log("🔥 REGISTER ERROR DETAILS:", error);

    return new Response(
      JSON.stringify({
        error: error.message, // 👈 THIS SHOWS REAL ERROR
      }),
      {
        status: 500,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  }
}