import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const { email, password } = await request.json();

  if (email !== "admin" || password !== "admin") {
    return NextResponse.json(
      { message: "Incorrect credentials" },
      { status: 401 },
    );
  }

  return NextResponse.json(
    {
      message: "Login successfull",
      user: { id: "1", name: "admin" },
    },
    { status: 200 },
  );
}
