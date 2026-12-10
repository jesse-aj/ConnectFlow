export default function Notice({ tone, children }: { tone: "success" | "error"; children: React.ReactNode }) {
  return (
    <p
      role={tone === "error" ? "alert" : "status"}
      className={`border-l-4 p-3 text-sm font-medium ${
        tone === "error" ? "border-cardinal bg-cardinal/10 text-cardinal-dark" : "border-blue-600 bg-blue-50 text-blue-900"
      }`}
    >
      {children}
    </p>
  );
}
