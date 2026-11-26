import { notFound } from "next/navigation";

import { API_URL } from "@/lib/api/event";
import ProgramEditor, {
  type Program,
} from "@/components/admin/ProgramEditor";

interface EditProgramPageProps {
  params: Promise<{
    slug: string;
  }>;
}

async function getProgram(slug: string): Promise<Program> {
  const response = await fetch(
    `${API_URL}/api/programs/slug/${encodeURIComponent(slug)}/`,
    {
      cache: "no-store",
    }
  );

  if (response.status === 404) {
    notFound();
  }

  if (!response.ok) {
    throw new Error(
      `Failed to load program: ${response.status} ${response.statusText}`
    );
  }

  return response.json();
}

export default async function EditProgramPage({
  params,
}: EditProgramPageProps) {
  const { slug } = await params;

  const program = await getProgram(slug);

  return (
    <main className="min-h-screen bg-[#F8F9F6]">
      <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div>
          <p className="text-sm font-medium text-[#155E4B]">
            Program Management
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            Edit Program
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Update the content, objectives, impact metrics, gallery, and
            stories for{" "}
            <span className="font-medium text-slate-700">
              {program.title}
            </span>
            .
          </p>
        </div>

        {/* Program Editor */}
        <ProgramEditor
          mode="edit"
          initialProgram={program}
        />
      </div>
    </main>
  );
}