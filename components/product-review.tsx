'use client';

interface ProductReviewProps {
  name: string;
  rating: number;
  comment: string;
  date: string;
}

export function ProductReview({ name, rating, comment, date }: ProductReviewProps) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-card">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="font-semibold text-slate-900">{name}</p>
          <p className="text-sm text-slate-500">{date}</p>
        </div>
        <span className="rounded-full bg-brand-100 px-3 py-1 text-sm font-semibold text-brand-700">{rating}/5</span>
      </div>
      <p className="mt-3 text-sm leading-6 text-slate-700">{comment}</p>
    </div>
  );
}
