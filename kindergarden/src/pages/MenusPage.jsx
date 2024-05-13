import Menus from "@/components/menus/Menus.jsx";
import withAuthSecurity from "@/hocs/withAuthSecurity.jsx";

const MenusPage = () => {
  return (
    <Menus />
  )
}

export default withAuthSecurity(MenusPage);