import { useEffect } from "react";
import { Navigate, Routes, Route, useLocation, useNavigationType } from "react-router-dom";
import { Footer } from "./components/home/Footer";
import { Navbar } from "./components/home/Navbar";
import { constructionService, solutionCategories } from "./data/solutionCategories";
import { sitePages } from "./data/sitePages";
import { useSectionMotion } from "./hooks/useSectionMotion";
import AuthorizedAgent from "./pages/AuthorizedAgent";
import { AboutPage, AdvantagesPage, ContactPage } from "./pages/CompanyPages";
import Home from "./pages/Home";
import { ConstructionPage, NotFoundPage, SolutionDetail, SolutionsPage } from "./pages/Solutions";
import ServicesPage from "./pages/ServicesPage";

const redirectSections = new Map([
  ["#about", sitePages.about.path],
  ["#advantages", sitePages.advantages.path],
  ["#services", sitePages.services.path],
  ["#contact", sitePages.contact.path],
]);

export default function App() {
  const { pathname, hash, key, search } = useLocation();
  const navigationType = useNavigationType();
  useSectionMotion(pathname);

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else if (navigationType !== "POP" || key === "default") {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, key, navigationType]);

  const movedSection = pathname === "/" ? redirectSections.get(hash) : undefined;
  if (movedSection) return <Navigate replace to={{ pathname: movedSection + "/", search }} />;

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path={sitePages.about.path} element={<AboutPage />} />
          <Route path={sitePages.services.path} element={<ServicesPage />} />
          <Route path={sitePages.advantages.path} element={<AdvantagesPage />} />
          {solutionCategories.map((category) => (
            <Route key={category.service.path} path={category.service.path}>
              <Route index element={<SolutionsPage category={category} />} />
              <Route path=":id" element={<SolutionDetail category={category} />} />
            </Route>
          ))}
          <Route path={constructionService.path} element={<ConstructionPage />} />
          <Route path={sitePages.agent.path} element={<AuthorizedAgent />} />
          <Route path={sitePages.contact.path} element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
