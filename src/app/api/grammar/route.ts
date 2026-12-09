import { NextResponse } from "next/server";
import * as fs from "fs";
import * as path from "path";

// Function to read grammar curriculum data
function getCurriculumData() {
  try {
    const filePath = path.join(process.cwd(), "src", "data", "grammar-curriculum.json");
    if (!fs.existsSync(filePath)) {
      // Fallback to legacy grammar-data.json if curriculum isn't generated yet
      const legacyPath = path.join(process.cwd(), "src", "data", "grammar-data.json");
      if (fs.existsSync(legacyPath)) {
        return JSON.parse(fs.readFileSync(legacyPath, "utf-8"));
      }
      return null;
    }
    const content = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(content);
  } catch (err) {
    console.error("Error reading grammar-curriculum.json:", err);
    return null;
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const trackId = searchParams.get("trackId") || searchParams.get("track");
  const bookId = searchParams.get("bookId") || searchParams.get("book");
  const unitId = searchParams.get("unitId") || searchParams.get("unit") || searchParams.get("lessonId");
  const categoryId = searchParams.get("categoryId") || searchParams.get("category");

  const curriculumData = getCurriculumData();

  if (!curriculumData) {
    return NextResponse.json(
      {
        success: false,
        message: "Grammar curriculum data is not found or still generating.",
      },
      {
        status: 503,
        headers: {
          "ngrok-skip-browser-warning": "true",
          "Access-Control-Allow-Origin": "*",
        },
      }
    );
  }

  // Common headers for bypass, CORS and cache prevention
  const headers = {
    "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
    "Pragma": "no-cache",
    "Expires": "0",
    "ngrok-skip-browser-warning": "true",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "*",
    "Set-Cookie": "ngrok-skip-browser-warning=true; Path=/; Max-Age=31536000; SameSite=None; Secure",
  };

  // 1. Single Unit Lookup
  if (unitId) {
    let matchedUnit: any = null;
    let parentBook: any = null;

    if (curriculumData.books) {
      for (const book of curriculumData.books) {
        const found = book.units.find(
          (u: any) =>
            u.id === unitId ||
            u.id.toLowerCase() === unitId.toLowerCase() ||
            u.title.toLowerCase().includes(unitId.toLowerCase())
        );
        if (found) {
          matchedUnit = found;
          parentBook = {
            id: book.id,
            trackId: book.trackId,
            trackName: book.trackName,
            title: book.title,
            levelBadge: book.levelBadge,
          };
          break;
        }
      }
    } else if (curriculumData.lessons) {
      // Legacy fallback
      matchedUnit = curriculumData.lessons.find((l: any) => l.id === unitId);
    }

    if (!matchedUnit) {
      return NextResponse.json(
        {
          success: false,
          message: `Grammar unit not found with id: ${unitId}`,
        },
        { status: 404, headers }
      );
    }

    return NextResponse.json(
      {
        success: true,
        book: parentBook,
        unit: matchedUnit,
      },
      { status: 200, headers }
    );
  }

  // 2. Book Lookup: returns all units of the book
  if (bookId) {
    const book = curriculumData.books?.find(
      (b: any) => b.id === bookId || b.id.toLowerCase() === bookId.toLowerCase()
    );

    if (!book) {
      return NextResponse.json(
        {
          success: false,
          message: `Grammar book not found with id: ${bookId}`,
        },
        { status: 404, headers }
      );
    }

    return NextResponse.json(
      {
        success: true,
        book: {
          id: book.id,
          trackId: book.trackId,
          trackName: book.trackName,
          title: book.title,
          description: book.description,
          levelBadge: book.levelBadge,
          totalUnits: book.totalUnits,
          units: book.units.map((u: any) => ({
            id: u.id,
            unitNumber: u.unitNumber,
            title: u.title,
            cefrLevel: u.cefrLevel,
            exercisesCount: u.exercises?.length || 0,
            sectionCount: u.grammarSections?.length || 0,
            sectionsSummary: u.grammarSections?.map((s: any) => ({
              id: s.id,
              order: s.order,
              title: s.title,
              badgeColor: s.badgeColor,
            })) || [],
          })),
        },
      },
      { status: 200, headers }
    );
  }

  // 3. Track Lookup: returns all books under the track
  if (trackId) {
    const track = curriculumData.tracks?.find((t: any) => t.id === trackId);
    const books = curriculumData.books?.filter((b: any) => b.trackId === trackId) || [];

    return NextResponse.json(
      {
        success: true,
        track: track || { id: trackId, name: trackId },
        totalBooks: books.length,
        books: books.map((b: any) => ({
          id: b.id,
          trackId: b.trackId,
          title: b.title,
          description: b.description,
          levelBadge: b.levelBadge,
          totalUnits: b.totalUnits,
          totalExercises: b.units.reduce((acc: number, u: any) => acc + (u.exercises?.length || 0), 0),
        })),
      },
      { status: 200, headers }
    );
  }

  // 4. Legacy category lookup
  if (categoryId && curriculumData.lessons) {
    const lessons = curriculumData.lessons.filter(
      (l: any) => l.categoryId === categoryId || l.categoryId.toLowerCase() === categoryId.toLowerCase()
    );
    return NextResponse.json(
      {
        success: true,
        categoryId,
        count: lessons.length,
        lessons,
      },
      { status: 200, headers }
    );
  }

  // 5. Default Overview: Returns all 3 Tracks, Book directories, and curriculum statistics
  return NextResponse.json(
    {
      success: true,
      crawledAt: curriculumData.crawledAt,
      stats: {
        totalTracks: curriculumData.tracks?.length || 3,
        totalBooks: curriculumData.books?.length || 7,
        totalUnits: curriculumData.totalUnits || 286,
        totalExercises: curriculumData.totalExercises || 11052,
      },
      tracks: curriculumData.tracks || [],
      books: (curriculumData.books || []).map((b: any) => ({
        id: b.id,
        trackId: b.trackId,
        trackName: b.trackName,
        title: b.title,
        description: b.description,
        levelBadge: b.levelBadge,
        totalUnits: b.totalUnits,
        totalExercises: b.units.reduce((acc: number, u: any) => acc + (u.exercises?.length || 0), 0),
      })),
    },
    { status: 200, headers }
  );
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      "ngrok-skip-browser-warning": "true",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "*",
    },
  });
}
