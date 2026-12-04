import NavigationIcon from "./NavigationIcon";
import {
  MOBILE_HEADER,
  MOBILE_BRAND,
  MOBILE_LOGOUT_BUTTON,
  MOBILE_LOGOUT_ICON,
  MOBILE_BOTTOM_NAV,
  MOBILE_NAV_BUTTON_ACTIVE,
  MOBILE_NAV_BUTTON_INACTIVE,
  MOBILE_NAV_ICON,
  MOBILE_AVATAR_ACTIVE,
  MOBILE_AVATAR_INACTIVE,
} from "../../styles/MobileNavbarStyles";
import { getNavigationItems } from "../../utils/navigation";
import { getAvatarSource } from "../../utils/helpers";

export const MobileNavbar = ({
  currentUser,
  activeTab,
  onNavigate,
  handleLogout,
}) => {
  const navigationItems = getNavigationItems(currentUser?.role);

  const renderNavigationVisual = (item, isActive) => {
    if (item.icon === "profile") {
      return (
        <img
          src={getAvatarSource(currentUser)}
          alt=""
          className={isActive ? MOBILE_AVATAR_ACTIVE : MOBILE_AVATAR_INACTIVE}
        />
      );
    }
    return <NavigationIcon type={item.icon} className={MOBILE_NAV_ICON} />;
  };

  return (
    <>
      <header className={MOBILE_HEADER}>
        <span className={MOBILE_BRAND}>TGI Admin</span>
        <button
          onClick={handleLogout}
          className={MOBILE_LOGOUT_BUTTON}
          aria-label="Se déconnecter"
          title="Se déconnecter"
        >
          <NavigationIcon type="logout" className={MOBILE_LOGOUT_ICON} />
        </button>
      </header>

      <nav className={MOBILE_BOTTOM_NAV}>
        {navigationItems.map((item) => {
          const isActive = activeTab === item.tab;

          return (
            <button
              key={item.tab}
              onClick={() => onNavigate(item.tab)}
              className={
                isActive
                  ? MOBILE_NAV_BUTTON_ACTIVE
                  : MOBILE_NAV_BUTTON_INACTIVE
              }
              aria-label={item.label}
              aria-current={isActive ? "page" : undefined}
              title={item.label}
            >
              {renderNavigationVisual(item, isActive)}
            </button>
          );
        })}
      </nav>
    </>
  );
};

export default MobileNavbar;
