import Layout from "./components/Layout";

export default function App() {
  return (
    <Layout>
      <div className="grid gap-4">
        <div className="rounded-xl border p-4 transition-colors dark:bg-neutral-900 dark:border-neutral-700 dark:text-neutral-100 bg-white border-neutral-300 text-neutral-900">
          <h2 className="text-xl font-semibold mb-2">Content Area</h2>
          <p>Your main content goes here…</p>
        </div>
      </div>
    </Layout>
  );
}
