import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

// Path to students data folder
const STUDENTS_DIR = path.join(process.cwd(), "students");

// Ensure students directory exists
function ensureStudentsDir() {
  if (!fs.existsSync(STUDENTS_DIR)) {
    fs.mkdirSync(STUDENTS_DIR, { recursive: true });
  }
}

// GET: List all students
export async function GET() {
  try {
    ensureStudentsDir();

    const files = fs.readdirSync(STUDENTS_DIR);
    const students = files
      .filter((f) => f.endsWith(".json"))
      .map((f) => f.replace(".json", ""));

    return NextResponse.json({ students });
  } catch (error) {
    console.error("Error listing students:", error);
    return NextResponse.json({ students: [] });
  }
}

// POST: Create or get a student
export async function POST(request: NextRequest) {
  try {
    ensureStudentsDir();

    const { name } = await request.json();

    if (!name || typeof name !== "string") {
      return NextResponse.json(
        { error: "Name is required" },
        { status: 400 }
      );
    }

    // Sanitize name for filesystem
    const safeName = name.trim().replace(/[^a-zA-Z0-9\u4e00-\u9fa5_-]/g, "_");
    const filePath = path.join(STUDENTS_DIR, `${safeName}.json`);

    // Check if student already exists
    if (fs.existsSync(filePath)) {
      const data = JSON.parse(fs.readFileSync(filePath, "utf-8"));
      return NextResponse.json({ student: data, isNew: false });
    }

    // Create new student record
    const newStudent = {
      name: name.trim(),
      createdAt: new Date().toISOString(),
      games: [],
      stats: {
        totalGames: 0,
        favoriteComposers: {},
        favoritePieces: {},
        moodPreferences: {},
        tempoPreferences: {},
      },
    };

    fs.writeFileSync(filePath, JSON.stringify(newStudent, null, 2));

    return NextResponse.json({ student: newStudent, isNew: true });
  } catch (error) {
    console.error("Error creating student:", error);
    return NextResponse.json(
      { error: "Failed to create student" },
      { status: 500 }
    );
  }
}
