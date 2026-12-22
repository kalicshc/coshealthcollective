// Practice closed: no navbar, footer, or chatbot, since they link to services
// that no longer exist.
export default function MainLayout({ children }: { children: React.ReactNode }) {
  return <main className="flex-1">{children}</main>;
}
