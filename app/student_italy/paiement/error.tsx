"use client"

import Link from "next/link"
import { useEffect } from "react"

export default function PaymentsError({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => {
    console.error("Student payments page failed:", error)
  }, [error])

  return (
    <section className="mx-auto max-w-2xl rounded-xl border border-red-200 bg-white p-6">
      <h1 className="text-xl font-semibold text-[#173B65]">Impossible d’afficher les paiements</h1>
      <p className="mt-2 text-sm text-slate-600">Réessayez ou revenez à l’accueil du portail.</p>
      <div className="mt-4 flex flex-wrap items-center gap-4">
        <button type="button" onClick={reset} className="min-h-11 rounded-lg bg-[#173B65] px-4 text-sm font-medium text-white">Réessayer</button>
        <Link href="/student_italy" className="text-sm font-medium text-[#173B65] underline">Retour à l’accueil</Link>
      </div>
    </section>
  )
}

