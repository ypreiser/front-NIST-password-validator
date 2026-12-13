import type { ReactNode } from "react";

type InfoCardProps = {
  title: string;
  children?: ReactNode;
};

export default function InfoCard({ title, children }: InfoCardProps) {
  return (
    <section className="space-y-2">
      <h3 className="text-lg font-medium text-indigo-600">{title}</h3>
      {children}
    </section>
  );
}
