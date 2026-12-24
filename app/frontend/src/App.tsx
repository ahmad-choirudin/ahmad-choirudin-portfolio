import { lazy, Suspense, useSyncExternalStore } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { RouterProvider } from "@/router";
import Layout from "@/components/site/Layout";
import Home from "@/pages/Home";
import { lang, subscribe } from "@/i18n";

// Halaman selain Home dimuat saat dibutuhkan (code-splitting) supaya bundle awal kecil.
// Credentials sengaja lazy karena berisi banyak gambar sertifikat.
const Work = lazy(() => import("@/pages/Work"));
const ProjectDetail = lazy(() => import("@/pages/ProjectDetail"));
const About = lazy(() => import("@/pages/About"));
const Credentials = lazy(() => import("@/pages/Credentials"));
const ContactPage = lazy(() => import("@/pages/ContactPage"));
const Legal = lazy(() => import("@/pages/Legal"));
const NotFound = lazy(() => import("@/pages/NotFound"));

export default function App() {
  // key={current} memasang ulang router (basename baru) saat bahasa diganti.
  const current = useSyncExternalStore(subscribe, () => lang);
  return (
    <RouterProvider key={current}>
      <Layout>
        <Suspense fallback={<div className="min-h-[70svh]" aria-busy="true" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Navigate to="/" replace />} />
            <Route path="/index.html" element={<Navigate to="/" replace />} />
            <Route path="/work" element={<Work />} />
            <Route path="/work/:slug" element={<ProjectDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/credentials" element={<Credentials />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy" element={<Legal key="privacy" type="privacy" />} />
            <Route path="/terms" element={<Legal key="terms" type="terms" />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </Layout>
    </RouterProvider>
  );
}
