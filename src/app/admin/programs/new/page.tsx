
import ProgramEditor from "@/components/admin/ProgramEditor";

export default function NewProgramPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      <div>
        <p className="text-sm font-medium text-[#155E4B]">
          Program Management
        </p>

        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
          Create New Program
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Add a new program and manage its content, objectives, impact,
          gallery, and stories.
        </p>
      </div>

      <ProgramEditor mode="create" />
    </div>
  );
}
