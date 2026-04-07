import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { HomePage } from "./components/HomePage";
import { ProductsPage } from "./components/ProductsPage";
import { SolutionsPage } from "./components/SolutionsPage";
import { ResourcesPage } from "./components/ResourcesPage";
import { InsightsPage } from "./components/InsightsPage";
import { DistributorsPage } from "./components/DistributorsPage";
import { AboutPage } from "./components/AboutPage";
import { ContactPage } from "./components/ContactPage";
import { CaulkulatorPage } from "./components/CaulkulatorPage";
import { StorePage } from "./components/StorePage";
import { CompatibilityGuidePage } from "./components/CompatibilityGuidePage";
import { FAQsPage } from "./components/FAQsPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: HomePage },
      { path: "products", Component: ProductsPage },
      { path: "solutions", Component: SolutionsPage },
      { path: "resources", Component: ResourcesPage },
      { path: "insights", Component: InsightsPage },
      { path: "where-to-buy", Component: DistributorsPage },
      { path: "about", Component: AboutPage },
      { path: "contact", Component: ContactPage },
      { path: "calculator", Component: CaulkulatorPage },
      { path: "store", Component: StorePage },
      { path: "compatibility-guide", Component: CompatibilityGuidePage },
      { path: "faqs", Component: FAQsPage },
    ],
  },
]);
