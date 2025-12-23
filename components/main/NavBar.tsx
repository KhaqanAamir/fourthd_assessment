"use client"

import * as React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import logo from "@/utils/images/landing-page/logo.png"
import UsFlag from "@/utils/images/landing-page/us-logo.png"

export function NavBar() {
  const navLinks = [
    "How it works",
    "All apps",
    "Pricing",
    "For Teams",
    "Blog",
    "Podcast",
  ]

  return (
    <nav className="flex h-16 items-center justify-between bg-navbar-bg px-6">
      <div className="flex items-center">
        <div className="flex items-center gap-1">
          {/* Placeholder logo - will be replaced with actual logo later */}
          <Image
            src={logo}
            alt="Logo"
            width={40}
            height={40}
            className="h-auto w-auto"
          />
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-6">
        {/* Navigation Links */}
        <div className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link}
              href="#"
              className="text-sm font-normal text-navbar-text transition-colors hover:text-white cursor-pointer"
            >
              {link}
            </Link>
          ))}
        </div>

        {/* Separator */}
        <div className="hidden h-4 w-px bg-white md:block" />

        {/* Language Selector */}
        <Image
        src={UsFlag}
        alt="US Flag"
        width={20}
        height={20}
        className="h-auto w-auto"
        />

        {/* Sign In */}
        <Link
          href="#"
          className="hidden text-sm font-normal text-navbar-text transition-colors hover:text-white md:block cursor-pointer"
        >
          Sign In
        </Link>

        {/* Try Free Button */}
        <Button
          variant="navbar"
          className="hidden md:flex"
        >
          Try free
        </Button>
      </div>
    </nav>
  )
}
