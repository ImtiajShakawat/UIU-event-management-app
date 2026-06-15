const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());




/* ================= MYSQL CONNECTION ================= */
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "MarchAugust19",
  database: "uiu_events",
});

db.connect((err) => {
  if (err) {
    console.log("❌ DB Connection Failed:", err);
  } else {
    console.log("✅ MySQL Connected");
  }
});



/* ================= LOGIN API ================= */
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;

  const sql = "SELECT * FROM students WHERE email = ?";

  db.query(sql, [email], (err, result) => {
    if (err) return res.status(500).json({ error: "Database error" });

    if (result.length === 0)
      return res.status(401).json({ error: "User not found" });

    const user = result[0];

    if (user.password !== password)
      return res.status(401).json({ error: "Incorrect password" });

    res.json({ message: "Login successful", user });
  });
});

/* ================= REGISTER API (ADDED) ================= */
app.post("/api/register", (req, res) => {
  const {
    full_name,
    email,
    password,
    student_id,
    department,
  } = req.body;

  if (
    !full_name ||
    !email ||
    !password ||
    !student_id ||
    !department
  ) {
    return res.status(400).json({
      error: "All fields are required",
    });
  }

  // check duplicate email
  const checkSql = "SELECT * FROM students WHERE email = ?";

  db.query(checkSql, [email], (err, result) => {
    if (err) {
      return res.status(500).json({ error: "Database error" });
    }

    if (result.length > 0) {
      return res.status(409).json({
        error: "Email already registered",
      });
    }

    const insertSql = `
      INSERT INTO students
      (full_name, email, password, student_id, department)
      VALUES (?, ?, ?, ?, ?)
    `;

    db.query(
      insertSql,
      [full_name, email, password, student_id, department],
      (err2, result2) => {
        if (err2){ 
          return res.status(500).json({
            error: "Registration failed",
          });
        }

        res.json({
          message: "Registration successful",
          studentId: result2.insertId,
        });
      }
    );
  });
});

      /* ================= CREATE EVENT ================= */
app.post("/api/events", (req, res) => {
  const { title, description, location, event_date, created_by, category, image_url, speaker, capacity, duration, eligibility, rewards, fee} =
    req.body;

  const sql = `
    INSERT INTO events
    (title, description, location, event_date, created_by, category, image_url, speaker, capacity, duration, eligibility, rewards, fee)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [title, description, location, event_date, created_by, category, image_url, speaker, capacity, duration, eligibility, rewards, fee],
    (err, result) => {
      if (err)
        return res.status(500).json({ error: "Failed to create event" });

      const eventId = result.insertId;

      // 🔥 STEP 2 UPGRADE: SEND NOTIFICATION TO ALL STUDENTS
      const notifySql = `
        INSERT INTO notifications (user_id, message)
        SELECT id, ? FROM students
      `;

      db.query(
        notifySql,
        [`📢 New Event: ${title}`]);
        

      res.json({
        message: "Event created successfully",
        eventId: result.insertId,
      });
    }
  );
});

/* ================= GET EVENTS ================= */
app.get("/api/events", (req, res) => {
  db.query("SELECT * FROM events ORDER BY id DESC", (err, result) => {
    if (err) return res.status(500).json({ error: "Failed to fetch events" });

    res.json(result);
  });
});

/* ================= UPDATE EVENT (FIX ADDED) ================= */
app.put("/api/events/:id", (req, res) => {
  const { id } = req.params;

  const {
    title,
    description,
    location,
    event_date,
    category,
    image_url,
    speaker,
    capacity,
    duration,
    eligibility,
    rewards,
    fee,
  } = req.body;

  const sql = `
    UPDATE events
    SET title = ?, description = ?, location = ?, event_date = ?, category = ? , image_url= ? , speaker= ?, capacity= ?, duration= ?, eligibility= ?, rewards= ?, fee= ?
    WHERE id = ?
  `;

  db.query(
    sql,
    [title, description, location, event_date, category, image_url, speaker, capacity, duration, eligibility, rewards, fee, id],
    (err, result) => {
      if(err){
        console.log("UPDATE ERROR: ",err);
      }
      if (err) {
        return res.status(500).json({ error: "Failed to update event" });
      }

      res.json({ message: "Event updated successfully" });
    }
  );
});


/* ================= JOIN EVENT (FIXED - NO DUPLICATE JOIN) ================= */
app.post("/api/register-event", (req, res) => {
  const { user_id, event_id } = req.body;

  if (!user_id || !event_id) {
    return res.status(400).json({ error: "Missing user_id or event_id" });
  }

  // check already joined
  const checkSql =
    "SELECT * FROM registrations WHERE user_id = ? AND event_id = ?";

  db.query(checkSql, [user_id, event_id], (err, result) => {
    if (err) return res.status(500).json({ error: "Database error" });

    if (result.length > 0) {
      return res.status(409).json({
        error: "Already joined this event",
      });
    }

    // insert registration
    const insertSql =
      "INSERT INTO registrations (user_id, event_id) VALUES (?, ?)";

    db.query(insertSql, [user_id, event_id], (err2) => {
      if (err2)
        return res.status(500).json({ error: "Failed to join event" });

      // notification
      db.query(
        "INSERT INTO notifications (user_id, message) VALUES (?, ?)",
        [user_id, "🎉 You successfully joined an event!"]
      );

      res.json({ message: "Successfully joined event" });
    });
  });
});


/* ================= MY EVENTS ================= */
app.get("/api/my-events/:userId", (req, res) => {
  const userId = req.params.userId;

  const sql = `
    SELECT 
      events.id,
      events.title,
      events.description,
      events.location,
      events.event_date,
      events.category,
      events.speaker,
      events.capacity,
      events.duration,
      events.eligibility,
      events.rewards,
      events.fee
    FROM registrations
    JOIN events ON registrations.event_id = events.id
    WHERE registrations.user_id = ?
  `;

  db.query(sql, [userId], (err, result) => {
    if (err)
      return res.status(500).json({ error: "Failed to fetch my events" });

    res.json(result);
  });
});

/* ================= REMOVE MY EVENT ================= */
app.delete("/api/my-events/:userId/:eventId", (req, res) => {
  const { userId, eventId } = req.params;

  const sql = `
    DELETE FROM registrations 
    WHERE user_id = ? AND event_id = ?
  `;

  db.query(sql, [userId, eventId], (err, result) => {
    if (err)
      return res.status(500).json({ error: "Failed to remove event" });

    res.json({ message: "Event removed successfully" ,});
  });
});

/* ================= ADMIN DELETE EVENT (NEW FIX) ================= */
app.delete("/api/events/:id", (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM events WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      return res.status(500).json({ error: "Failed to delete event" });
    }

    res.json({ message: "Event deleted successfully" });
  });
});


/* ================= NOTIFICATIONS ================= */
app.get("/api/notifications/:userId", (req, res) => {
  const userId = req.params.userId;

  const sql = `
    SELECT *
    FROM notifications
    WHERE user_id = ?
    ORDER BY id DESC
  `;

  db.query(sql, [userId], (err, result) => {
    if (err)
      return res.status(500).json({ error: "Failed to fetch notifications" });

    res.json(result);
  });
});
 
/*=============== OUTSIDE STUDENT==============*/

app.post("/api/guest-register", (req, res) => {

  const {
    full_name,
    email,
    phone,
    date_of_birth,
    national_id,
    institution,
    emergency_contact_name,
    emergency_contact_phone,
  } = req.body;



  // ================= VALIDATION =================
  if (

    !full_name ||
    !email ||
    !phone ||
    !date_of_birth ||
    !national_id ||
    !emergency_contact_name ||
    !emergency_contact_phone
  ) {
    return res.status(400).json({
      error: "All required fields must be filled",
      received: req.body,
    });
  }

  const safeDate = date_of_birth?.split(" ")[0];
  // ================= SQL =================
  const sql = `
    INSERT INTO guest_registrations (
    
      full_name,
      email,
      phone,
      date_of_birth,
      national_id,
      institution,
      emergency_contact_name,
      emergency_contact_phone
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
  
      full_name,
      email,
      phone,
      safeDate,
      national_id,
      institution || null,
      emergency_contact_name,
      emergency_contact_phone,
    ],
    (err, result) => {

      // duplicate email safety
      if (err && err.code === "ER_DUP_ENTRY") {
        return res.status(400).json({
          error: "Email already registered for this event",
        });
      }

      // FULL ERROR LOG (IMPORTANT)
      if (err) {
        console.log("🔥 FULL DB ERROR:", err);
        return res.status(500).json({
          error: err.message,
        });
      }

      res.json({
       user_id: result.insertId,
       message: "Guest registered successfully",
      });
    }
  );
});


/* ================= SERVER ================= */
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://127.0.0.1:${PORT}`);
});
