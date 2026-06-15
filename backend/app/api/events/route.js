import { db } from "@/lib/db";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

// ✅ Preflight
export async function OPTIONS() {
  return new Response(null, {
    status: 200,
    headers: corsHeaders,
  });
}

// =====================
// ✅ CREATE EVENT (POST)
// =====================
export async function POST(req) {
  try {
    const body = await req.json();
    console.log("🔥 Incoming request:", body);

    const {
      title,
      description,
      location,
      event_date,
      created_by,
    } = body;

    // ✅ Validation (VERY IMPORTANT)
    if (!title || !description || !location || !event_date || !created_by) {
      return new Response(
        JSON.stringify({ error: "All fields are required" }),
        {
          status: 400,
          headers: corsHeaders,
        }
      );
    }

    // ✅ Insert into DB
    const [result] = await db.query(
      `
      INSERT INTO events (title, description, location, event_date, created_by)
      VALUES (?, ?, ?, ?, ?)
      `,
      [title, description, location, event_date, created_by]
    );

    console.log("✅ DB Insert Result:", result);

    return new Response(
      JSON.stringify({
        message: "Event created successfully",
        id: result.insertId,
      }),
      {
        status: 200,
        headers: corsHeaders,
      }
    );

  } catch (error) {
    console.log("🔥 BACKEND ERROR:", error);

    return new Response(
      JSON.stringify({
        error: error.message,
      }),
      {
        status: 500,
        headers: corsHeaders,
      }
    );
  }
}

// =====================
// ✅ GET EVENTS
// =====================
export async function GET() {
  try {
    const [rows] = await db.query(
      "SELECT * FROM events ORDER BY id DESC"
    );

    return new Response(JSON.stringify(rows), {
      status: 200,
      headers: corsHeaders,
    });

  } catch (error) {
    console.log("🔥 GET ERROR:", error);

    return new Response(
      JSON.stringify({
        error: error.message,
      }),
      {
        status: 500,
        headers: corsHeaders,
      }
    );
  }
}