import Link from "next/link";
import { Building2, ArrowRight } from "lucide-react";
import { CleanixLogo } from "@/components/brand/cleanix-logo";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { requireAuthenticatedUser } from "@/lib/auth/session-guard";

export default async function SelectCompanyPage() {
  const ctx = await requireAuthenticatedUser();
  const memberships = ctx?.memberships ?? [];

  return (
    <div className="min-h-screen bg-[#F8FFFD] px-4 py-12 text-[#102820]">
      <div className="mx-auto max-w-lg space-y-6">
        <CleanixLogo size="md" />
        <div>
          <h1 className="text-2xl font-extrabold text-[#063D32]">
            Kompaniyani tanlang
          </h1>
          <p className="mt-1 text-sm text-[#5B6B65]">
            Ishlash uchun faol kompaniyalaringizdan birini tanlang.
          </p>
        </div>

        <div className="space-y-3">
          {memberships.length === 0 ? (
            <Card className="p-6 text-center space-y-3">
              <p className="text-sm text-[#5B6B65]">
                Sizda hali faol kompaniya mavjud emas.
              </p>
              <Link
                href="/onboarding"
                className="inline-flex items-center gap-2 rounded-full bg-[#38E0C4] px-5 py-2.5 text-sm font-bold text-[#063D32]"
              >
                Yangi kompaniya yaratish
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Card>
          ) : (
            memberships.map((m) => (
              <Link key={m.companyId} href="/dashboard" className="block">
                <Card className="flex items-center justify-between p-4 hover:border-[#24CFC8]">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E9FBF6] text-[#063D32]">
                      <Building2 className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#102820]">
                        {m.companyName}
                      </p>
                      <Badge variant="default" className="mt-1">
                        {m.role}
                      </Badge>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#5B6B65]" />
                </Card>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
