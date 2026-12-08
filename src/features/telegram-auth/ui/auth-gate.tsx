"use client"

import { useEffect, useState } from "react"
import { useTranslations } from "next-intl"
import { Container, Loader } from "@/shared/client/ui"

export function AuthGate() {
  const t = useTranslations("auth")
  const [timedOut, setTimedOut] = useState(false)

  useEffect(() => {
    const id = setTimeout(() => setTimedOut(true), 32000)
    return () => clearTimeout(id)
  }, [])

  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-3 px-6 text-center">
      {timedOut ? (
        <>
          <h1 className="text-xl font-bold">
            This app is only available in Telegram 💎
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Please open this app via official bot link.
          </p>
        </>
      ) : (
        <main className="pb-0!">
          <Container className="flex items-center justify-center">
            <Loader />
          </Container>
        </main>
      )}
    </div>
  )
}
