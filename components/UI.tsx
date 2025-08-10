"use client";
import { ReactNode } from "react";

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-3xl shadow-sm border bg-white ${className}`}>{children}</div>;
}
export function CardHeader({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`p-5 border-b ${className}`}>{children}</div>;
}
export function CardContent({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`p-5 ${className}`}>{children}</div>;
}
export function CardFooter({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`p-5 border-t ${className}`}>{children}</div>;
}
export function Button({ children, className = "", ...p }: any) {
  return <button {...p} className={`px-4 py-2 rounded-2xl shadow-sm bg-black text-white hover:opacity-90 ${className}`}>{children}</button>;
}
