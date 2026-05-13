"use client";

import { logout } from "@/lib/auth";
import { useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";

export default function NavBar() {
  const { data: session } = useSession();
  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <Link href={"/"} className="flex items-center">
              {/* <Image
                src="/next.svg"
                alt="Durham Region Garage Sale"
                width={90}
                height={40}
                className="h-8 w-auto"
              /> */}
              <span className="ml-2 text-xl font-semibold text-slate-900">
                Durham Region Garage Sale
              </span>
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            <Link
              href={"/products"}
              className="text-slate-600 hover:text-slate-900 px-3 py-2 rounded-md text-sm font-medium"
            >
              Browse Products
            </Link>
            {session ? (
              <>
                <Link
                  href={"/products/post"}
                  className="text-slate-600 hover:text-slate-900 px-3 py-2 rounded-md text-sm font-medium"
                >
                  Post a Product
                </Link>
                <Link
                  href={"/dashboard"}
                  className="text-slate-600 hover:text-slate-900 px-3 py-2 rounded-md text-sm font-medium"
                >
                  Dashboard
                </Link>
                <button onClick={logout}>Signout</button>
              </>
            ) : (
              <Link
                href={"/auth/signin"}
                className="text-slate-600 hover:text-slate-900 px-3 py-2 rounded-md text-sm font-medium"
              >
                Signin
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
