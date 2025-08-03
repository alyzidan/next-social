const posts = [
  {
    id: 1,
    title: "Hello Next.js",
    slug: "a",
    content:
      "lorem ipsum dolor sit amet lorem ipsum dolor sit amet lorem ipsum dolor sit amet ",
  },
  {
    id: 2,
    title: "Hello Next.js post b",
    slug: "b",
    content:
      "lorem ipsum dolor sit amet lorem ipsum dolor sit amet lorem ipsum dolor sit amet ",
  },
  {
    id: 3,
    title: "Hello Next.js post c",
    slug: "c",
    content:
      "lorem ipsum dolor sit amet lorem ipsum dolor sit amet lorem ipsum dolor sit amet ",
  },
  {
    id: 4,
    title: "Hello Next.js post d",
    slug: "d",
    content:
      "lorem ipsum dolor sit amet lorem ipsum dolor sit amet lorem ipsum dolor sit amet ",
  },
];

import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(posts);
}
