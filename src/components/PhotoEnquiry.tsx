import { useEffect, useRef, useState } from 'react';
import {
  Camera,
  CheckCircle2,
  Copy,
  ImagePlus,
  Info,
  Mail,
  MessageCircle,
  Pencil,
  Trash2,
} from 'lucide-react';
import { CONTACT, mailLink, waLink } from '../data/contact';

const formatSize = (bytes: number): string =>
  bytes > 1024 * 1024
    ? `${(bytes / (1024 * 1024)).toFixed(1)} MB`
    : `${Math.max(1, Math.round(bytes / 1024))} KB`;

export default function PhotoEnquiry() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [measurements, setMeasurements] = useState('');
  const [qty, setQty] = useState('');
  const [contact, setContact] = useState('');
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const cameraRef = useRef<HTMLInputElement>(null);
  const galleryRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!file) {
      setPreview(null);
      return;
    }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const handleFile = (f: File | undefined) => {
    if (!f) return;
    if (!f.type.startsWith('image/')) {
      setError('Please choose an image file (JPG, PNG or HEIC).');
      return;
    }
    setError('');
    setFile(f);
    setSubmitted(false);
  };

  const clearFile = () => {
    setFile(null);
    setSubmitted(false);
    if (cameraRef.current) cameraRef.current.value = '';
    if (galleryRef.current) galleryRef.current.value = '';
  };

  const details = [
    measurements.trim() && `Measurements: ${measurements.trim()}`,
    qty.trim() && `Quantity: ${qty.trim()}`,
    name.trim() && `Name: ${name.trim()}`,
    company.trim() && `Company: ${company.trim()}`,
    contact.trim() && `Phone / Email: ${contact.trim()}`,
    notes.trim() && `Notes: ${notes.trim()}`,
  ].filter(Boolean) as string[];

  const waText = [
    'Hello Bhavna Group, I have a photo enquiry for a rubber part.',
    ...details,
    'I will attach the photo in this chat.',
  ].join('\n');

  const mailSubject = `Photo enquiry — rubber part${measurements.trim() ? ` (${measurements.trim()})` : ''}`;
  const mailBody = [
    'Hello Bhavna Group,',
    '',
    'I have a photo enquiry for a rubber part.',
    '',
    ...details,
    '',
    'I will attach the photo to this email.',
  ].join('\n');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      setError('Please add a photo of the part first — take one or choose from your gallery.');
      return;
    }
    if (!contact.trim()) {
      setError('Please enter a phone number or email so we can reply.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(waText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm">
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-accent">
          <Camera className="h-5 w-5" />
        </span>
        <div>
          <h3 className="text-lg font-extrabold text-navy">One-step photo enquiry</h3>
          <p className="mt-0.5 text-sm text-slate-600">
            Not sure of the size? Send a photo of the part. We prepare a WhatsApp message and an
            email with your details — you attach the photo yourself in the chat or email.
          </p>
        </div>
      </div>

      {!submitted ? (
        <form onSubmit={submit} className="mt-5 space-y-4" noValidate>
          {/* Photo */}
          <div>
            <span className="block text-sm font-bold text-navy">1. Photo of the part</span>
            <input
              ref={cameraRef}
              type="file"
              accept="image/*"
              capture="environment"
              className="hidden"
              onChange={(e) => handleFile(e.target.files?.[0])}
            />
            <input
              ref={galleryRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleFile(e.target.files?.[0])}
            />
            {preview ? (
              <div className="mt-2 overflow-hidden rounded-xl border border-slate-200">
                <img
                  src={preview}
                  alt="Preview of the part you selected"
                  className="max-h-72 w-full bg-slate-100 object-contain"
                />
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50 px-3 py-2">
                  <p className="truncate text-xs text-slate-600">
                    {file?.name} · {file ? formatSize(file.size) : ''}
                  </p>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => galleryRef.current?.click()}
                      className="rounded-lg border border-slate-300 px-2.5 py-1 pointer-coarse:py-2.5 text-xs font-semibold text-navy hover:border-accent"
                    >
                      Replace
                    </button>
                    <button
                      type="button"
                      onClick={clearFile}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1 pointer-coarse:py-2.5 text-xs font-semibold text-red-600 hover:border-red-300"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => cameraRef.current?.click()}
                  className="flex items-center justify-center gap-2 rounded-xl border-2 border-dashed border-accent bg-blue-50/50 px-4 py-6 text-sm font-bold text-accent hover:bg-blue-50"
                >
                  <Camera className="h-5 w-5" />
                  Take a photo
                </button>
                <button
                  type="button"
                  onClick={() => galleryRef.current?.click()}
                  className="flex items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 px-4 py-6 text-sm font-bold text-navy hover:border-accent hover:text-accent"
                >
                  <ImagePlus className="h-5 w-5" />
                  Choose from gallery
                </button>
              </div>
            )}
            <p className="mt-1.5 text-xs text-slate-500">
              A clear photo next to a scale or coin helps. The photo stays on your device — it is
              not uploaded to this website.
            </p>
          </div>

          {/* Details */}
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="text-sm font-bold text-navy">2. Measurements (optional)</span>
              <input
                type="text"
                value={measurements}
                onChange={(e) => setMeasurements(e.target.value)}
                placeholder="e.g. ID 45 × OD 60 × 7 mm"
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm text-navy placeholder:text-slate-400 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
              />
            </label>
            <label className="block">
              <span className="text-sm font-bold text-navy">3. Quantity</span>
              <input
                type="text"
                value={qty}
                onChange={(e) => setQty(e.target.value)}
                placeholder="e.g. 50 pcs"
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm text-navy placeholder:text-slate-400 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
              />
            </label>
            <label className="block sm:col-span-2">
              <span className="text-sm font-bold text-navy">
                4. Your phone number or email <span className="text-red-600">*</span>
              </span>
              <input
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="e.g. 98765 43210 or name@company.com"
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm text-navy placeholder:text-slate-400 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
              />
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-slate-700">Your name (optional)</span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm text-navy focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
              />
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-slate-700">Company (optional)</span>
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm text-navy focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
              />
            </label>
            <label className="block sm:col-span-2">
              <span className="text-sm font-semibold text-slate-700">
                Application / notes (optional)
              </span>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Where is it used? Oil, water or steam? Any marking on the old part?"
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm text-navy placeholder:text-slate-400 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
              />
            </label>
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700">{error}</p>
          )}

          <button
            type="submit"
            className="w-full rounded-xl bg-accent px-5 py-3.5 text-base font-bold text-white transition hover:bg-blue-700 sm:w-auto"
          >
            Prepare my enquiry
          </button>
          <p className="text-xs text-slate-500">
            This prepares the message on your device. Nothing is sent until you press send in
            WhatsApp or your email app.
          </p>
        </form>
      ) : (
        <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" />
            <div>
              <h4 className="text-base font-extrabold text-navy">Your enquiry is ready to send</h4>
              <p className="mt-1 text-sm text-slate-700">
                Open WhatsApp or your email below — your details are already filled in. Then attach
                the photo manually. <strong>Nothing has been sent yet.</strong>
              </p>
            </div>
          </div>

          <dl className="mt-4 grid gap-2 rounded-xl bg-white p-3 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-slate-400">Photo</dt>
              <dd className="font-medium text-navy">
                {file?.name} ({file ? formatSize(file.size) : ''}) — attach manually
              </dd>
            </div>
            {details.map((d) => {
              const [k, ...rest] = d.split(':');
              return (
                <div key={d}>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-slate-400">{k}</dt>
                  <dd className="font-medium text-navy">{rest.join(':').trim()}</dd>
                </div>
              );
            })}
          </dl>

          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            <a
              href={waLink(waText)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl bg-[#128C7E] px-4 py-3.5 text-sm font-bold text-white hover:bg-[#0f7a6e]"
            >
              <MessageCircle className="h-5 w-5" />
              Open WhatsApp ({CONTACT.phoneDisplay})
            </a>
            <a
              href={mailLink(mailSubject, mailBody)}
              className="flex items-center justify-center gap-2 rounded-xl bg-navy px-4 py-3.5 text-sm font-bold text-white hover:bg-iblue"
            >
              <Mail className="h-5 w-5" />
              Open email ({CONTACT.email})
            </a>
          </div>

          <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs leading-relaxed text-amber-900">
            <Info className="mt-0.5 h-4 w-4 shrink-0" />
            <p>
              <strong>Please attach the photo yourself.</strong> A website cannot attach a file to
              WhatsApp or email automatically. In WhatsApp, tap the paperclip or camera icon and
              choose the photo. In email, tap the attachment icon and select the same photo.
            </p>
          </div>

          <div className="mt-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                Message text
              </p>
              <button
                type="button"
                onClick={copy}
                className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline"
              >
                <Copy className="h-3.5 w-3.5" />
                {copied ? 'Copied' : 'Copy text'}
              </button>
            </div>
            <pre className="mt-1.5 whitespace-pre-wrap rounded-xl border border-slate-200 bg-white p-3 font-sans text-xs leading-relaxed text-slate-700">
              {waText}
            </pre>
          </div>

          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
          >
            <Pencil className="h-4 w-4" />
            Edit details
          </button>
        </div>
      )}
    </div>
  );
}