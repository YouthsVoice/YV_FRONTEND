
"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { API_URL } from "@/lib/api/event";
import ImageUploader from "@/components/admin/ImageUploader";

export interface NewsArticle {
  id?: number;
  title: string;
  slug: string;
  category:
    | "news"
    | "press_release"
    | "campaign"
    | "announcement"
    | "media_coverage";
  excerpt: string;
  content: string;
  cover_image: string;
  source_name: string;
  article_url: string;
  featured: boolean;
  status: "draft" | "published";
  published_at: string;
}

interface NewsEditorProps {
  initialArticle?: NewsArticle;
  mode: "create" | "edit";
}

const emptyArticle: NewsArticle = {
  title: "",
  slug: "",
  category: "news",
  excerpt: "",
  content: "",
  cover_image: "",
  source_name: "",
  article_url: "",
  featured: false,
  status: "draft",
  published_at: new Date().toISOString().slice(0, 16),
};

const categories = [
  { value: "news", label: "Organizational News" },
  { value: "press_release", label: "Press Release" },
  { value: "campaign", label: "Campaign Update" },
  { value: "announcement", label: "Announcement" },
  { value: "media_coverage", label: "Media Coverage" },
] as const;

export default function NewsEditor({
  initialArticle,
  mode,
}: NewsEditorProps) {
  const router = useRouter();

  const [form, setForm] = useState<NewsArticle>(
    initialArticle || emptyArticle
  );

  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const isNew = mode === "create";

  const updateField = <K extends keyof NewsArticle>(
    field: K,
    value: NewsArticle[K]
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setIsSaving(true);
    setError("");
    setSuccess("");

    const payload = {
      ...form,
      published_at: new Date(form.published_at).toISOString(),
    };

    try {
      const url = isNew
        ? `${API_URL}/api/news/`
        : `${API_URL}/api/news/${encodeURIComponent(
            initialArticle!.slug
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
        console.error("News save failed:", data);

        const message =
          typeof data === "object" && data !== null
            ? Object.entries(data)
                .map(([key, value]) => {
                  const detail = Array.isArray(value)
                    ? value.join(", ")
                    : String(value);

                  return `${key}: ${detail}`;
                })
                .join(" | ")
            : "";

        setError(message || "Failed to save the article.");
        return;
      }

      setSuccess(
        isNew
          ? "Article created successfully."
          : "Article updated successfully."
      );

      if (data.slug) {
        router.replace(`/admin/news/${data.slug}`);
      } else if (isNew) {
        router.push("/admin/news");
      } else {
        router.refresh();
      }
    } catch (err) {
      console.error("News save error:", err);
      setError("Something went wrong while saving the article.");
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
            label="Article Title"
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

          <Select
            label="Category"
            value={form.category}
            options={categories.map((category) => ({
              value: category.value,
              label: category.label,
            }))}
            onChange={(value) =>
              updateField(
                "category",
                value as NewsArticle["category"]
              )
            }
          />

          <Input
            label="Source / Publication Name"
            value={form.source_name}
            onChange={(value) => updateField("source_name", value)}
            placeholder="e.g. The Daily Star"
          />
        </div>

        <Textarea
          label="Short Excerpt"
          value={form.excerpt}
          onChange={(value) => updateField("excerpt", value)}
          placeholder="A short summary displayed on news cards."
          required
          rows={3}
        />

        <ImageUploader
          label="Article Cover Image"
          value={form.cover_image}
          onChange={(url) => updateField("cover_image", url)}
          folder="/youthsvoice/news/covers"
        />
      </Section>

      {/* Article Content */}
      <Section title="Article Content">
        <Textarea
          label="Full Article"
          value={form.content}
          onChange={(value) => updateField("content", value)}
          placeholder="Write the full article content here..."
          required
          rows={14}
        />

        <p className="text-xs text-slate-400">
          This field currently stores plain text. Rich text editing can
          be added separately if needed.
        </p>
      </Section>

      {/* Publication Details */}
      <Section title="Publication Details">
        <div className="grid gap-5 md:grid-cols-2">
          <Input
            label="Publication Date"
            type="datetime-local"
            value={form.published_at.slice(0, 16)}
            onChange={(value) => updateField("published_at", value)}
            required
          />

          <Input
            label="Original Article URL"
            type="url"
            value={form.article_url}
            onChange={(value) => updateField("article_url", value)}
            placeholder="https://example.com/article"
          />
        </div>

        <div className="space-y-4">
          <Checkbox
            label="Feature this article"
            description="Featured articles can be highlighted on the website."
            checked={form.featured}
            onChange={(value) => updateField("featured", value)}
          />

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Publication Status
            </label>

            <Select
              label=""
              value={form.status}
              options={[
                { value: "draft", label: "Draft" },
                { value: "published", label: "Published" },
              ]}
              onChange={(value) =>
                updateField(
                  "status",
                  value as NewsArticle["status"]
                )
              }
            />

            <p className="mt-2 text-xs text-slate-400">
              Draft articles should remain unpublished until they are ready.
            </p>
          </div>
        </div>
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
          href="/admin/news"
          className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to News
        </Link>

        <button
          type="submit"
          disabled={isSaving}
          className="rounded-lg bg-[#155E4B] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#114A3B] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSaving
            ? "Saving..."
            : isNew
              ? "Create Article"
              : "Save Changes"}
        </button>
      </div>
    </form>
  );
}

/* Reusable Form Components */

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 md:p-6">
      <div className="mb-6 border-b border-slate-100 pb-4">
        <h2 className="text-lg font-semibold text-slate-900">
          {title}
        </h2>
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
  type = "text",
  required = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      {label && (
        <label className="mb-2 block text-sm font-medium text-slate-700">
          {label}
        </label>
      )}

      <input
        type={type}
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
  placeholder,
  rows = 4,
  required = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-700">
        {label}
      </label>

      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        required={required}
        className="w-full resize-y rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none transition focus:border-[#155E4B] focus:ring-1 focus:ring-[#155E4B]"
      />
    </div>
  );
}

function Select({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (value: string) => void;
}) {
  return (
    <div>
      {label && (
        <label className="mb-2 block text-sm font-medium text-slate-700">
          {label}
        </label>
      )}

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-[#155E4B] focus:ring-1 focus:ring-[#155E4B]"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function Checkbox({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-3">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-1 h-4 w-4 rounded border-slate-300 text-[#155E4B] focus:ring-[#155E4B]"
      />

      <span>
        <span className="block text-sm font-medium text-slate-700">
          {label}
        </span>

        {description && (
          <span className="mt-1 block text-xs text-slate-400">
            {description}
          </span>
        )}
      </span>
    </label>
  );
}
