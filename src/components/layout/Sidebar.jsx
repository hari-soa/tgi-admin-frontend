import logoImage from "../../assets/logo-tgi.jpg";
import NavigationIcon from "./NavigationIcon";
import {
  SIDEBAR_CONTAINER,
  HEADER_CONTAINER,
  LOGO_IMAGE,
  SCHOOL_TITLE,
  SCHOOL_SUBTITLE,
  NAV_CONTAINER,
  NAV_BUTTON_ACTIVE,
  NAV_BUTTON_INACTIVE,
  NAV_ICON,
  FOOTER_CONTAINER,
  LOGOUT_BUTTON,
  LOGOUT_ICON,
} from "../../styles/SidebarStyles";
import { getNavigationItems } from "../../utils/navigation";

export const Sidebar = ({
  currentUser,
  activeTab,
  onNavigate,
  handleLogout,
}) => {
  const navigationItems = getNavigationItems(currentUser?.role);

  return (
    <aside className={SIDEBAR_CONTAINER}>
      <div className={HEADER_CONTAINER}>
        <img src={logoImage} alt="School Logo" className={LOGO_IMAGE} />
        <div>
          <h2 className={SCHOOL_TITLE}>Collège Saint Michel</h2>
          <span className={SCHOOL_SUBTITLE}>TGI - Amparibe</span>
        </div>
      </div>

      <nav className={NAV_CONTAINER}>
        {navigationItems.map((item) => (
          <button
            key={item.tab}
            onClick={() => onNavigate(item.tab)}
            className={
              activeTab === item.tab ? NAV_BUTTON_ACTIVE : NAV_BUTTON_INACTIVE
            }
          >
            <NavigationIcon type={item.icon} className={NAV_ICON} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className={FOOTER_CONTAINER}>
        <button onClick={handleLogout} className={LOGOUT_BUTTON}>
          <NavigationIcon type="logout" className={LOGOUT_ICON} />
          <span>Se déconnecter</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
