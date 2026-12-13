"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Category, Condition, Product } from "@/lib/types";
import { CATEGORY_LABELS, CONDITIONS, formatPrice } from "@/lib/types";
import Logo from "./Logo";
import Reveal from "./motion/Reveal";

type Mode = "login" | "loading" | "panel";

const TOKEN_KEY = "ci_token";

/** Oturum token'ı (httpOnly çerez önizleme iframe'inde engellenirse yedek yol). */
function readToken(): string | null {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

function authHeaders(): Record<string, string> {
  const t = readToken();
  return t ? { Authorization: `Bearer ${t}` } : {};
}

function clearToken() {
  try {
    localStorage.removeItem(TOKEN_KEY);
  } catch {
    /* yoksay */
  }
}

const EMPTY_FORM = {
  name: "",
  category: "telefon" as Category,
  condition: "Sıfır" as Condition,
  price: "",
  description: "",
  specs: "",
  featured: false,
};

export default function AdminPanel() {
  const [mode, setMode] = useState<Mode>("loading");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  const [products, setProducts] = useState<Product[]>([]);
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [existingImages, setExistingImages] = useState<string[]>([]);
  const [newFiles, setNewFiles] = useState<{ file: File; preview: string }[]>([]);
  const [specsText, setSpecsText] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploadPct, setUploadPct] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);

  const formRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  /** Oturum düşerse: temizle + nedeni görünür yap + girişe dön. */
  function kickToLogin(reason: string | null) {
    clearToken();
    setProducts([]);
    setLoginError(reason);
    setMode("login");
  }

  const loadProducts = useCallback(async () => {
    try {
      const res = await fetch("/api/products", { headers: authHeaders(), cache: "no-store" });
      if (res.status === 401) {
        kickToLogin("Oturum süresi doldu — lütfen tekrar giriş yapın.");
        return;
      }
      const data = await res.json();
      setProducts(data.products ?? []);
    } catch {
      /* yoksay */
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Oturum kontrolü
  useEffect(() => {
    (async () => {
      const hadToken = Boolean(readToken());
      try {
        const res = await fetch("/api/admin/session", { headers: authHeaders(), cache: "no-store" });
        const data = await res.json();
        if (data.authed) {
          setMode("panel");
          loadProducts();
        } else {
          kickToLogin(
            hadToken ? "Oturum doğrulaması başarısız oldu — lütfen tekrar giriş yapın." : null,
          );
        }
      } catch {
        setMode("login");
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loadProducts]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError(null);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setLoginError(data.error ?? "Giriş başarısız.");
        return;
      }
      if (data.token) {
        try {
          localStorage.setItem(TOKEN_KEY, data.token);
        } catch {
          /* yoksay */
        }
      }
      // Girişten hemen sonra oturumu doğrula: sorun varsa panel yerine
      // görünür bir hata mesajı göster (sessiz 401 döngüsü olmasın).
      const chk = await fetch("/api/admin/session", { headers: authHeaders(), cache: "no-store" });
      const cd = await chk.json();
      if (!cd.authed) {
        setLoginError(
          "Giriş kaydedildi ama oturum doğrulanamadı. Tarayıcı oturum çerezini/verisini engelliyor olabilir; bir kez daha giriş yapmayı deneyin.",
        );
        clearToken();
        return;
      }
      setPassword("");
      setMode("panel");
      loadProducts();
    } catch {
      setLoginError("Bağlantı hatası, tekrar deneyin.");
    } finally {
      setLoggingIn(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    clearToken();
    setLoginError(null);
    setMode("login");
    setProducts([]);
  }

  // ---------- form işlemleri ----------
  function resetForm() {
    setForm(EMPTY_FORM);
    setSpecsText("");
    setExistingImages([]);
    newFiles.forEach((f) => URL.revokeObjectURL(f.preview));
    setNewFiles([]);
    setEditingId(null);
    setError(null);
    setInfo(null);
    setUploadPct(null);
  }

  function openNew() {
    resetForm();
    setFormOpen(true);
    setTimeout(() => formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  }

  function openEdit(p: Product) {
    resetForm();
    setEditingId(p.id);
    setForm({
      name: p.name,
      category: p.category,
      condition: p.condition,
      price: String(p.price),
      description: p.description,
      specs: "",
      featured: Boolean(p.featured),
    });
    setSpecsText((p.specs ?? []).join("\n"));
    setExistingImages(p.images);
    setFormOpen(true);
    setTimeout(() => formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  }

  function addFiles(list: FileList | File[]) {
    const arr = Array.from(list).filter((f) => f.type.startsWith("image/"));
    if (arr.length === 0) return;
    setNewFiles((prev) => [
      ...prev,
      ...arr.map((file) => ({ file, preview: URL.createObjectURL(file) })),
    ]);
  }

  function removeNewFile(idx: number) {
    setNewFiles((prev) => {
      URL.revokeObjectURL(prev[idx].preview);
      return prev.filter((_, i) => i !== idx);
    });
  }

  function removeExistingImage(url: string) {
    setExistingImages((prev) => prev.filter((u) => u !== url));
  }

  function uploadFiles(files: File[]): Promise<string[]> {
    return new Promise((resolve, reject) => {
      const fd = new FormData();
      files.forEach((f) => fd.append("files", f));
      const xhr = new XMLHttpRequest();
      xhr.open("POST", "/api/admin/upload");
      const token = readToken();
      if (token) xhr.setRequestHeader("Authorization", `Bearer ${token}`);
      xhr.upload.onprogress = (e) => {
        if (e.lengthComputable) setUploadPct(Math.round((e.loaded / e.total) * 100));
      };
      xhr.onload = () => {
        setUploadPct(null);
        try {
          const data = JSON.parse(xhr.responseText);
          if (xhr.status >= 200 && xhr.status < 300) resolve(data.urls);
          else if (xhr.status === 401) {
            kickToLogin("Oturum süresi doldu — lütfen tekrar giriş yapın.");
            reject(new Error("Oturum süresi doldu, tekrar giriş yapın."));
          } else reject(new Error(data.error ?? "Yükleme hatası"));
        } catch {
          reject(new Error("Yükleme hatası"));
        }
      };
      xhr.onerror = () => {
        setUploadPct(null);
        reject(new Error("Ağ hatası — tekrar deneyin."));
      };
      xhr.send(fd);
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setInfo(null);

    if (!form.name.trim()) return setError("Ürün adı zorunlu.");
    const price = Number(form.price);
    if (!Number.isFinite(price) || price < 0 || form.price.trim() === "")
      return setError("Geçerli bir fiyat girin.");

    setSaving(true);
    try {
      let urls = [...existingImages];
      if (newFiles.length > 0) {
        const uploaded = await uploadFiles(newFiles.map((f) => f.file));
        urls = [...urls, ...uploaded];
      }

      const payload = {
        name: form.name.trim(),
        category: form.category,
        condition: form.condition,
        price,
        description: form.description.trim(),
        specs: specsText
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
        images: urls,
        featured: form.featured,
      };

      const res = await fetch(editingId ? `/api/products/${editingId}` : "/api/products", {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json", ...authHeaders() },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        if (res.status === 401) {
          kickToLogin("Oturum süresi doldu — lütfen tekrar giriş yapın.");
          return;
        }
        throw new Error(data.error ?? "Kaydetme hatası");
      }

      setInfo(
        editingId
          ? "Ürün güncellendi — site 1-2 dakika içinde güncellenecek."
          : "Ürün yayınlandı — site 1-2 dakika içinde güncellenecek.",
      );
      resetForm();
      setFormOpen(false);
      loadProducts();
    } catch (err: any) {
      setError(err.message ?? "Bir hata oluştu.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(p: Product) {
    if (!confirm(`"${p.name}" silinsin mi? Bu işlem geri alınamaz.`)) return;
    try {
      const res = await fetch(`/api/products/${p.id}`, { method: "DELETE", headers: authHeaders() });
      if (res.status === 401) {
        kickToLogin("Oturum süresi doldu — lütfen tekrar giriş yapın.");
        return;
      }
      if (!res.ok) throw new Error();
      loadProducts();
      setInfo("Ürün silindi — site 1-2 dakika içinde güncellenecek.");
    } catch {
      alert("Silinemedi, tekrar deneyin.");
    }
  }

  // ---------- giriş ekranı ----------
  if (mode === "loading") {
    return (
      <div className="flex min-h-[40vh] items-center justify-center text-muted" role="status">
        Yükleniyor…
      </div>
    );
  }

  if (mode === "login") {
    return (
      <div className="mx-auto max-w-sm">
        <div className="mb-6 flex justify-center">
          <Logo />
        </div>
        <Reveal effect="up" duration={0.7}>
          <form onSubmit={handleLogin} className="card p-6 sm:p-7">
          <h1 className="text-xl font-extrabold tracking-[-0.02em]">Yönetici girişi</h1>
          <p className="mt-1.5 text-sm text-muted">Ürün eklemek için şifrenizi girin.</p>

          <label htmlFor="admin-pass" className="label mt-5">
            Şifre
          </label>
          <input
            id="admin-pass"
            type="password"
            className="input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            autoFocus
            required
          />
          {loginError && (
            <p role="alert" className="mt-3 rounded-xl border border-brand/40 bg-brand/10 px-4 py-3 text-sm font-medium text-brand-hover">
              {loginError}
            </p>
          )}
          <button type="submit" disabled={loggingIn} className="btn-brand mt-5 w-full">
            {loggingIn ? "Giriş yapılıyor…" : "Giriş Yap"}
          </button>
          </form>
        </Reveal>
      </div>
    );
  }

  // ---------- panel ----------
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-brand">Yönetim</p>
          <h1 className="mt-1 text-2xl font-extrabold tracking-[-0.02em] sm:text-3xl">
            Ürün paneli
          </h1>
          <p className="mt-1 text-sm text-muted">{products.length} ürün kayıtlı</p>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={openNew} className="btn-brand">
            ＋ Yeni Ürün
          </button>
          <button type="button" onClick={handleLogout} className="btn-ghost">
            Çıkış
          </button>
        </div>
      </div>

      {info && (
        <p className="mt-5 rounded-xl border border-success/40 bg-success/10 px-4 py-3 text-sm font-medium text-success" role="status">
          {info}
        </p>
      )}

      {/* Form */}
      {formOpen && (
        <div ref={formRef} className="card mt-6 p-5 sm:p-7">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold tracking-[-0.01em]">
              {editingId ? "Ürünü düzenle" : "Yeni ürün"}
            </h2>
            <button
              type="button"
              onClick={() => {
                setFormOpen(false);
                resetForm();
              }}
              className="text-sm text-muted hover:text-ink"
            >
              Kapat ✕
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-5 grid gap-5" noValidate>
            {/* Fotoğraflar */}
            <div>
              <span className="label">Fotoğraflar</span>
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragOver(true);
                }}
                onDragLeave={() => setDragOver(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragOver(false);
                  addFiles(e.dataTransfer.files);
                }}
                className={`rounded-xl border-2 border-dashed p-5 text-center transition-colors ${
                  dragOver ? "border-brand bg-brand/5" : "border-line bg-surface2"
                }`}
              >
                <p className="text-sm font-medium text-ink">
                  Fotoğrafları buraya sürükleyin ya da seçin
                </p>
                <p className="mt-1 text-xs text-muted">
                  Mobilde kamera veya galeri seçebilirsiniz. Orijinal kalitede saklanır.
                </p>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  className="sr-only"
                  onChange={(e) => {
                    if (e.target.files) addFiles(e.target.files);
                    e.target.value = "";
                  }}
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="btn-ghost mt-4"
                >
                  Dosya seç
                </button>
              </div>

              {(existingImages.length > 0 || newFiles.length > 0) && (
                <ul className="mt-3 flex flex-wrap gap-3">
                  {existingImages.map((url) => (
                    <li key={url} className="relative h-20 w-20 overflow-hidden rounded-lg border border-line">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={url} alt="Yüklü ürün fotoğrafı" className="h-full w-full object-cover" />
                      <button
                        type="button"
                        onClick={() => removeExistingImage(url)}
                        aria-label="Fotoğrafı kaldır"
                        className="absolute right-0.5 top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-black/70 text-[10px] text-white hover:bg-brand"
                      >
                        ✕
                      </button>
                    </li>
                  ))}
                  {newFiles.map((f, i) => (
                    <li key={f.preview} className="relative h-20 w-20 overflow-hidden rounded-lg border border-line">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={f.preview} alt={`Önizleme ${i + 1}`} className="h-full w-full object-cover" />
                      <button
                        type="button"
                        onClick={() => removeNewFile(i)}
                        aria-label="Önizlemeyi kaldır"
                        className="absolute right-0.5 top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-black/70 text-[10px] text-white hover:bg-brand"
                      >
                        ✕
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              {uploadPct !== null && (
                <div className="mt-3" aria-live="polite">
                  <div className="h-2 w-full overflow-hidden rounded-full bg-surface2">
                    <div
                      className="h-full rounded-full bg-brand transition-all duration-150"
                      style={{ width: `${uploadPct}%` }}
                    />
                  </div>
                  <p className="mt-1 text-xs text-muted">Yükleniyor… %{uploadPct}</p>
                </div>
              )}
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="p-name" className="label">
                  Ürün adı <span className="text-brand">*</span>
                </label>
                <input
                  id="p-name"
                  className="input"
                  required
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="Örn. iPhone 15 128 GB"
                />
              </div>

              <div>
                <label htmlFor="p-price" className="label">
                  Fiyat (TL) <span className="text-brand">*</span>
                </label>
                <input
                  id="p-price"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  step={1}
                  className="input"
                  required
                  value={form.price}
                  onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
                  placeholder="Örn. 47999"
                />
              </div>

              <div>
                <label htmlFor="p-category" className="label">
                  Kategori <span className="text-brand">*</span>
                </label>
                <select
                  id="p-category"
                  className="input appearance-none"
                  value={form.category}
                  onChange={(e) => setForm((f) => ({ ...f, category: e.target.value as Category }))}
                >
                  {(Object.keys(CATEGORY_LABELS) as Category[]).map((c) => (
                    <option key={c} value={c}>
                      {CATEGORY_LABELS[c]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="p-condition" className="label">
                  Durum <span className="text-brand">*</span>
                </label>
                <select
                  id="p-condition"
                  className="input appearance-none"
                  value={form.condition}
                  onChange={(e) => setForm((f) => ({ ...f, condition: e.target.value as Condition }))}
                >
                  {CONDITIONS.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-end pb-1">
                <label className="flex cursor-pointer items-center gap-2.5 text-sm text-muted">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) => setForm((f) => ({ ...f, featured: e.target.checked }))}
                    className="h-4 w-4 accent-[#DA3A40]"
                  />
                  Ana sayfada öne çıkar
                </label>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="p-desc" className="label">
                  Açıklama
                </label>
                <textarea
                  id="p-desc"
                  rows={4}
                  className="input resize-y"
                  value={form.description}
                  onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                  placeholder="Ürün durumu, aksesuarları, garanti bilgisi…"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="p-specs" className="label">
                  Teknik özellikler <span className="text-muted/60">(her satıra bir özellik)</span>
                </label>
                <textarea
                  id="p-specs"
                  rows={4}
                  className="input resize-y font-mono text-xs"
                  value={specsText}
                  onChange={(e) => setSpecsText(e.target.value)}
                  placeholder={"128 GB depolama\n6.1 inç OLED\nÇift SIM"}
                />
              </div>
            </div>

            {error && (
              <p role="alert" className="rounded-xl border border-brand/40 bg-brand/10 px-4 py-3 text-sm text-brand-hover">
                {error}
              </p>
            )}

            <div className="flex flex-wrap gap-3">
              <button type="submit" disabled={saving} className="btn-brand">
                {saving
                  ? uploadPct !== null
                    ? `Fotoğraflar yükleniyor… %${uploadPct}`
                    : "Kaydediliyor…"
                  : "Yayınla"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setFormOpen(false);
                  resetForm();
                }}
                className="btn-ghost"
              >
                Vazgeç
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Mevcut ürünler */}
      <section className="mt-10" aria-labelledby="mevcut">
        <h2 id="mevcut" className="text-lg font-bold tracking-[-0.01em]">
          Mevcut ürünler
        </h2>

        {products.length === 0 ? (
          <p className="mt-4 rounded-2xl border border-dashed border-line bg-surface/60 p-8 text-center text-sm text-muted">
            Henüz ürün yok. &ldquo;＋ Yeni Ürün&rdquo; ile ilk ürünü ekleyin.
          </p>
        ) : (
          <ul className="mt-4 grid gap-3">
            {products.map((p) => (
              <li
                key={p.id}
                className="card flex items-center gap-4 p-3 sm:p-4"
              >
                <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-line bg-surface2 sm:h-16 sm:w-16">
                  {p.images[0] ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={p.images[0]} alt="" className="h-full w-full object-cover" />
                  ) : null}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-ink sm:text-base">{p.name}</p>
                  <p className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-muted">
                    <span className="font-semibold text-ink">{formatPrice(p.price)}</span>
                    <span aria-hidden="true">·</span>
                    <span>{p.condition}</span>
                    <span aria-hidden="true">·</span>
                    <span>{CATEGORY_LABELS[p.category]}</span>
                    {p.featured && (
                      <span className="rounded-full bg-brand/15 px-2 py-0.5 text-[10px] font-semibold text-brand-hover">
                        Öne çıkan
                      </span>
                    )}
                  </p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    onClick={() => openEdit(p)}
                    className="rounded-full border border-line px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-white/25 hover:bg-white/5"
                  >
                    Düzenle
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(p)}
                    aria-label={`${p.name} ürününü sil`}
                    className="rounded-full border border-brand/40 px-3 py-1.5 text-xs font-semibold text-brand-hover transition-colors hover:bg-brand/10"
                  >
                    Sil
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
