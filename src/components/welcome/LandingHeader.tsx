import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import "../../styles/welcome.css";
import LandingTabs from "./LandingTabs";
import { PHONE_ENTRY, SAMPLE_REPORT_PATH } from "./phoneEntry";
import { apiConfig } from "../../api/config";

export default function LandingHeader() {
  return (
    <>
      <div className="trend-bar landing-header-signal"><span>CHEMICHECK 119 / CHEMICAL RESPONSE</span><strong>신고문 하나로, 확인할 것과 다음 행동을 준비합니다.</strong>
        {apiConfig.demoEnabled
          ? <Link to={SAMPLE_REPORT_PATH}>샘플 신고 열기 <ArrowRight size={12} aria-hidden="true" /></Link>
          : <a href={PHONE_ENTRY.href}>시범 전화 {PHONE_ENTRY.display} <ArrowRight size={12} /></a>}
      </div>
      <header className="open-nav landing-header-nav">
        <Link className="open-brand" to="/" aria-label="케미체크119 홈">케미체크<span>119</span></Link>
        <LandingTabs />
        <Link className="mobile-start-link" to="/onboarding">시작하기</Link>
        <Link className="open-nav-cta" to="/onboarding">대응 화면 열기 <ArrowRight size={14} aria-hidden="true" /></Link>
      </header>
    </>
  );
}
