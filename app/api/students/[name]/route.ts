import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const STUDENTS_DIR = path.join(process.cwd(), "students");

function ensureStudentsDir() {
  if (!fs.existsSync(STUDENTS_DIR)) {
    fs.mkdirSync(STUDENTS_DIR, { recursive: true });
  }
}

// GET: Get a specific student's data
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ name: string }> }
) {
  try {
    ensureStudentsDir();

    const { name } = await params;
    const safeName = name.trim().replace(/[^a-zA-Z0-9\u4e00-\u9fa5_-]/g, "_");
    const filePath = path.join(STUDENTS_DIR, `${safeName}.json`);

    if (!fs.existsSync(filePath)) {
      return NextResponse.json(
        { error: "Student not found" },
        { status: 404 }
      );
    }

    const data = JSON.parse(fs.readFileSync(filePath, "utf-8"));
    return NextResponse.json({ student: data });
  } catch (error) {
    console.error("Error getting student:", error);
    return NextResponse.json(
      { error: "Failed to get student data" },
      { status: 500 }
    );
  }
}

// POST: Add a game result to a student's record
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ name: string }> }
) {
  try {
    ensureStudentsDir();

    const { name } = await params;
    const safeName = name.trim().replace(/[^a-zA-Z0-9\u4e00-\u9fa5_-]/g, "_");
    const filePath = path.join(STUDENTS_DIR, `${safeName}.json`);

    if (!fs.existsSync(filePath)) {
      return NextResponse.json(
        { error: "Student not found" },
        { status: 404 }
      );
    }

    const gameResult = await request.json();
    const data = JSON.parse(fs.readFileSync(filePath, "utf-8"));

    // Add the game result
    const game = {
      date: new Date().toISOString(),
      winnerId: gameResult.winnerId,
      winnerTitle: gameResult.winnerTitle,
      winnerComposer: gameResult.winnerComposer,
      moodTags: gameResult.moodTags || [],
      tempo: gameResult.tempo,
      rounds: gameResult.rounds,
    };

    data.games.push(game);
    data.stats.totalGames += 1;

    // Update favorite composers count
    const composer = gameResult.winnerComposer;
    data.stats.favoriteComposers[composer] =
      (data.stats.favoriteComposers[composer] || 0) + 1;

    // Update favorite pieces count
    const pieceId = gameResult.winnerId;
    data.stats.favoritePieces[pieceId] =
      (data.stats.favoritePieces[pieceId] || 0) + 1;

    // Update mood preferences
    if (gameResult.moodTags) {
      for (const mood of gameResult.moodTags) {
        data.stats.moodPreferences[mood] =
          (data.stats.moodPreferences[mood] || 0) + 1;
      }
    }

    // Update tempo preferences
    if (gameResult.tempo) {
      data.stats.tempoPreferences[gameResult.tempo] =
        (data.stats.tempoPreferences[gameResult.tempo] || 0) + 1;
    }

    // Save updated data
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

    return NextResponse.json({ success: true, student: data });
  } catch (error) {
    console.error("Error saving game result:", error);
    return NextResponse.json(
      { error: "Failed to save game result" },
      { status: 500 }
    );
  }
}
