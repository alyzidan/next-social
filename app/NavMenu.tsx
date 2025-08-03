import Image from "next/image";
import Link from "next/link";
export const dynamic = "force-dynamic";
export const revalidate = 420;

export default function NavMenu() {
  return (
    <nav className="sticky top-0 z-50 flex w-full flex-col bg-white px-4 py-2 shadow-md lg:flex-row justify-between">
      <div className="flex items-center  lg:justify-start">
        <Link href="/">
          <Image
            src="/vercel.svg"
            alt="Vercel Logo"
            className="h-6 w-auto"
            width={100}
            height={24}
          />
        </Link>
      </div>

      <div className="mt-4 flex items-center  space-x-4 lg:mt-0 lg:justify-end">
        <Link
          href="/about"
          className="text-md text-gray-600  hover:text-blue-600 transition-colors"
        >
          About
        </Link>
        <button className="text-md  hover:text-blue-600 transition-colors text-gray-600">
          Login
        </button>
        <Link
          href="/contact"
          className="text-md  hover:text-blue-600 transition-colors text-gray-600"
        >
          Contact
        </Link>
      </div>
    </nav>
  );
}
