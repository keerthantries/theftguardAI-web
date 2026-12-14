import ChromeBoot from "../../components/ChromeBoot";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";
import "./solutions.css";

export default function SolutionsLayout({ children }) {
  return (
    <>
      <ChromeBoot />
      <div className="prog" id="prog"></div>
      <SiteHeader activePage="solutions" />
      {children}
      <SiteFooter />
    </>
  );
}
