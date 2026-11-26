
"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Plus, Trash2 } from "lucide-react";

import { API_URL } from "@/lib/api/event";
import ImageUploader from "@/components/admin/ImageUploader";

export interface Program {
  title: string;
  slug: string;
  tagline: string;
  category: string;
  cover_image: string;

  overview: {
    heading: string;
    subheading: string;
    description: string;
    image: string;
  };

  objectives: {
    title: string;
    description: string;
    icon: string;
  }[];

  metrics: {
    value: string;
    label: string;
    description: string;
    icon: string;
  }[];

  gallery: string[];

  stories: {
    title: string;
    description: string;
    author: string;
    role: string;
    image: string;
  }[];
}

interface ProgramEditorProps {
  initialProgram?: Program;
  mode: "create" | "edit";
}

const emptyProgram: Program = {
  title: "",
  slug: "",
  tagline: "",
  category: "",
  cover_image: "",

  overview: {
    heading: "",
    subheading: "",
    description: "",
    image: "",
  },

  objectives: [],
  metrics: [],
  gallery: [],
  stories: [],
};


export default function ProgramEditor({
  initialProgram,
  mode,
}: ProgramEditorProps) {
  const router = useRouter();

  const [form, setForm] = useState<Program>(
    initialProgram || emptyProgram
  );

  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const isNew = mode === "create";

  const updateField = <K extends keyof Program>(
    field: K,
    value: Program[K]
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const updateOverview = (
    field: keyof Program["overview"],
    value: string
  ) => {
    setForm((previous) => ({
      ...previous,
      overview: {
        ...previous.overview,
        [field]: value,
      },
    }));
  };

  const updateObjective = (
    index: number,
    field: keyof Program["objectives"][number],
    value: string
  ) => {
    setForm((previous) => ({
      ...previous,
      objectives: previous.objectives.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      ),
    }));
  };

  const addObjective = () => {
    updateField("objectives", [
      ...form.objectives,
      { title: "", description: "", icon: "target" },
    ]);
  };

  const removeObjective = (index: number) => {
    updateField(
      "objectives",
      form.objectives.filter((_, i) => i !== index)
    );
  };

  const updateMetric = (
    index: number,
    field: keyof Program["metrics"][number],
    value: string
  ) => {
    setForm((previous) => ({
      ...previous,
      metrics: previous.metrics.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      ),
    }));
  };

  const addMetric = () => {
    updateField("metrics", [
      ...form.metrics,
      { value: "", label: "", description: "", icon: "users" },
    ]);
  };

  const removeMetric = (index: number) => {
    updateField(
      "metrics",
      form.metrics.filter((_, i) => i !== index)
    );
  };

  const updateStory = (
    index: number,
    field: keyof Program["stories"][number],
    value: string
  ) => {
    setForm((previous) => ({
      ...previous,
      stories: previous.stories.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      ),
    }));
  };

  const addStory = () => {
    updateField("stories", [
      ...form.stories,
      {
        title: "",
        description: "",
        author: "",
        role: "",
        image: "",
      },
    ]);
  };

  const removeStory = (index: number) => {
    updateField(
      "stories",
      form.stories.filter((_, i) => i !== index)
    );
  };

  const addGalleryImage = () => {
    updateField("gallery", [...form.gallery, ""]);
  };

  const updateGalleryImage = (index: number, value: string) => {
    setForm((previous) => ({
      ...previous,
      gallery: previous.gallery.map((image, i) =>
        i === index ? value : image
      ),
    }));
  };

  const removeGalleryImage = (index: number) => {
    updateField(
      "gallery",
      form.gallery.filter((_, i) => i !== index)
    );
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setIsSaving(true);
    setError("");
    setSuccess("");

    // Remove completely empty entries from repeatable sections.
    const payload: Program = {
      ...form,
      objectives: form.objectives.filter(
        (item) => item.title.trim() || item.description.trim()
      ),
      metrics: form.metrics.filter(
        (item) => item.label.trim() || item.value.trim()
      ),
      gallery: form.gallery.filter((image) => image.trim()),
      stories: form.stories.filter(
        (item) => item.title.trim() || item.description.trim()
      ),
    };

    try {
      const url = isNew
        ? `${API_URL}/api/programs/`
        : `${API_URL}/api/programs/slug/${encodeURIComponent(
            initialProgram!.slug
          )}/`;

      const response = await fetch(url, {
        method: isNew ? "POST" : "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        console.error("Program save failed:", data);

        setError(
          typeof data === "object"
            ? Object.entries(data)
                .map(([key, value]) => {
                  const message = Array.isArray(value)
                    ? value.join(", ")
                    : String(value);

                  return `${key}: ${message}`;
                })
                .join(" | ") || "Failed to save program."
            : "Failed to save program."
        );

        return;
      }

      setSuccess(
        isNew
          ? "Program created successfully."
          : "Program updated successfully."
      );

      if (data.slug) {
        router.replace(`/admin/programs/${data.slug}`);
      } else if (isNew) {
        router.push("/admin/programs");
      } else {
        router.refresh();
      }
    } catch (err) {
      console.error("Program save error:", err);
      setError("Something went wrong while saving the program.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Basic Information */}
      <Section title="Basic Information">
        <div className="grid gap-5 md:grid-cols-2">
          <Input
            label="Program Title"
            value={form.title}
            onChange={(value) => updateField("title", value)}
            required
          />

          <Input
            label="Slug"
            value={form.slug}
            onChange={(value) => updateField("slug", value)}
            placeholder="Leave blank to generate automatically"
          />

          <Input
            label="Tagline"
            value={form.tagline}
            onChange={(value) => updateField("tagline", value)}
            required
          />

          <Input
            label="Category"
            value={form.category}
            onChange={(value) => updateField("category", value)}
            required
          />
        </div>

        <ImageUploader
          label="Program Cover Image"
          value={form.cover_image}
          onChange={(url) => updateField("cover_image", url)}
          folder="/youthsvoice/programs/covers"
        />
      </Section>

      {/* Overview */}
      <Section title="Program Overview">
        <Input
          label="Heading"
          value={form.overview.heading}
          onChange={(value) => updateOverview("heading", value)}
        />

        <Input
          label="Subheading"
          value={form.overview.subheading}
          onChange={(value) => updateOverview("subheading", value)}
        />

        <Textarea
          label="Description"
          value={form.overview.description}
          onChange={(value) => updateOverview("description", value)}
        />

        <ImageUploader
          label="Overview Image"
          value={form.overview.image}
          onChange={(url) => updateOverview("image", url)}
          folder="/youthsvoice/programs/overview"
        />
      </Section>

      {/* Objectives */}
      <Section
        title="Program Objectives"
        action={<AddButton onClick={addObjective}>Add Objective</AddButton>}
      >
        {form.objectives.length === 0 && <EmptyMessage> No objectives added yet.</EmptyMessage>}

        {form.objectives.map((item, index) => (
          <RepeatableCard
            key={index}
            title={`Objective ${index + 1}`}
            onRemove={() => removeObjective(index)}
          >
            <Input
              label="Title"
              value={item.title}
              onChange={(value) => updateObjective(index, "title", value)}
              required
            />

            <Textarea
              label="Description"
              value={item.description}
              onChange={(value) =>
                updateObjective(index, "description", value)
              }
            />

            <Input
              label="Icon"
              value={item.icon}
              onChange={(value) => updateObjective(index, "icon", value)}
              placeholder="target, education, users, community, growth, innovation"
            />
          </RepeatableCard>
        ))}
      </Section>

      {/* Metrics */}
      <Section
        title="Program Metrics"
        action={<AddButton onClick={addMetric}>Add Metric</AddButton>}
      >
        {form.metrics.length === 0 && <EmptyMessage>No metrics added yet.</EmptyMessage>}

        {form.metrics.map((item, index) => (
          <RepeatableCard
            key={index}
            title={`Metric ${index + 1}`}
            onRemove={() => removeMetric(index)}
          >
            <div className="grid gap-4 md:grid-cols-2">
              <Input
                label="Value"
                value={item.value}
                onChange={(value) => updateMetric(index, "value", value)}
                placeholder="2,500+"
              />

              <Input
                label="Label"
                value={item.label}
                onChange={(value) => updateMetric(index, "label", value)}
              />
            </div>

            <Textarea
              label="Description"
              value={item.description}
              onChange={(value) =>
                updateMetric(index, "description", value)
              }
            />

            <Input
              label="Icon"
              value={item.icon}
              onChange={(value) => updateMetric(index, "icon", value)}
              placeholder="users, education, community, global, target, achievement"
            />
          </RepeatableCard>
        ))}
      </Section>

      {/* Gallery */}
      <Section
        title="Program Gallery"
        action={<AddButton onClick={addGalleryImage}>Add Image</AddButton>}
      >
        {form.gallery.length === 0 && <EmptyMessage>No gallery images added yet.</EmptyMessage>}

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {form.gallery.map((image, index) => (
            <div key={index} className="relative">
              <ImageUploader
                label={`Gallery Image ${index + 1}`}
                value={image}
                onChange={(url) => updateGalleryImage(index, url)}
                folder="/youthsvoice/programs/gallery"
              />

              <button
                type="button"
                onClick={() => removeGalleryImage(index)}
                className="mt-2 flex items-center gap-1 text-xs font-medium text-red-500 hover:text-red-700"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Remove image
              </button>
            </div>
          ))}
        </div>
      </Section>

      {/* Stories */}
      <Section
        title="Program Stories"
        action={<AddButton onClick={addStory}>Add Story</AddButton>}
      >
        {form.stories.length === 0 && <EmptyMessage>No stories added yet.</EmptyMessage>}

        {form.stories.map((item, index) => (
          <RepeatableCard
            key={index}
            title={`Story ${index + 1}`}
            onRemove={() => removeStory(index)}
          >
            <Input
              label="Story Title"
              value={item.title}
              onChange={(value) => updateStory(index, "title", value)}
            />

            <Textarea
              label="Story Description"
              value={item.description}
              onChange={(value) => updateStory(index, "description", value)}
            />

            <div className="grid gap-4 md:grid-cols-2">
              <Input
                label="Author"
                value={item.author}
                onChange={(value) => updateStory(index, "author", value)}
              />

              <Input
                label="Role"
                value={item.role}
                onChange={(value) => updateStory(index, "role", value)}
                placeholder="Program Participant"
              />
            </div>

            <ImageUploader
              label="Story Image"
              value={item.image}
              onChange={(url) => updateStory(index, "image", url)}
              folder="/youthsvoice/programs/stories"
            />
          </RepeatableCard>
        ))}
      </Section>

      {/* Feedback */}
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {success && (
        <div className="rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-700">
          {success}
        </div>
      )}

      {/* Actions */}
      <div className="sticky bottom-4 flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-lg">
        <Link
          href="/admin/programs"
          className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Programs
        </Link>

        <button
          type="submit"
          disabled={isSaving}
          className="rounded-lg bg-[#155E4B] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#114A3B] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSaving
            ? "Saving..."
            : isNew
              ? "Create Program"
              : "Save Changes"}
        </button>
      </div>
    </form>
  );
}

/* Reusable form components */

function Section({
  title,
  children,
  action,
}: {
  title: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 md:p-6">
      <div className="mb-6 flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
        {action}
      </div>

      <div className="space-y-5">{children}</div>
    </section>
  );
}

function Input({
  label,
  value,
  onChange,
  placeholder,
  required = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-700">
        {label}
      </label>

      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none transition focus:border-[#155E4B] focus:ring-1 focus:ring-[#155E4B]"
      />
    </div>
  );
}

function Textarea({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-700">
        {label}
      </label>

      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={4}
        className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none transition focus:border-[#155E4B] focus:ring-1 focus:ring-[#155E4B]"
      />
    </div>
  );
}

function AddButton({
  onClick,
  children,
}: {
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center gap-1 text-sm font-medium text-[#155E4B] hover:text-[#114A3B]"
    >
      <Plus className="h-4 w-4" />
      {children}
    </button>
  );
}

function RepeatableCard({
  title,
  children,
  onRemove,
}: {
  title: string;
  children: React.ReactNode;
  onRemove: () => void;
}) {
  return (
    <div className="space-y-4 rounded-lg border border-slate-200 p-4">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-slate-700">{title}</span>

        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remove ${title}`}
          className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-500"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      {children}
    </div>
  );
}

function EmptyMessage({ children }: { children: React.ReactNode }) {
  return (
    <p className="rounded-lg border border-dashed border-slate-200 py-6 text-center text-sm text-slate-400">
      {children}
    </p>
  );
}
