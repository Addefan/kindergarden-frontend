import Events from "@/components/events/Events.jsx";
import withAuthSecurity from "@/hocs/withAuthSecurity.jsx";
import withRoutesRules from "@/hocs/withRoutesRules.jsx";

const EventsPage = () => {
  return <Events />
};

export default withAuthSecurity(withRoutesRules(EventsPage));