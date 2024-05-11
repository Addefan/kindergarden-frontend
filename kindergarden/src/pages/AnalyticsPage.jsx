import Analytics from "@/components/analytics/Analytics.jsx";
import withRoutesRules from "@/hocs/withRoutesRules.jsx";
import withAuthSecurity from "@/hocs/withAuthSecurity.jsx";

const AnalyticsPage = () => {
  return (
    <Analytics />
  )
}

export default withRoutesRules(withAuthSecurity(AnalyticsPage));