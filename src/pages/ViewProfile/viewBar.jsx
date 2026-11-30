import { NavLink } from "react-router-dom";

function ViewBar() {
  const username = "KareemAdel4805";

  const tabs = [
    { label: "Overview", path: `/user/${username}`, end: true },
    { label: "Posts", path: `/user/${username}/Posts` },
    { label: "Comments", path: `/user/${username}/comments` },
    { label: "Saved", path: `/user/${username}/saved` },
    { label: "History", path: `/user/${username}/history` },
    { label: "Hidden", path: `/user/${username}/hidden` },
    { label: "Upvoted", path: `/user/${username}/upvoted` },
    { label: "Downvoted", path: `/user/${username}/downvoted` },
  ];

  return (
    <div style={styles.container}>
      <div style={styles.tabsRow}>
        {tabs.map((tab) => (
          <NavLink
            key={tab.label}
            to={tab.path}
            end={tab.end}
            style={({ isActive }) => ({
              ...styles.tabButton,
              ...(isActive ? styles.activeTabButton : {}),
            })}
          >
            <div>{tab.label}</div>
          </NavLink>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    backgroundColor: "#0e1113",
    padding: "12px 0",
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  tabsRow: {
    display: "flex",
    alignItems: "center",
    gap: "4px",
    overflowX: "auto",
  },
  tabButton: {
    textDecoration: "none",
    color: "#eef1f3",
    fontSize: "14px",
    fontWeight: 600,
    padding: "10px 16px",
    borderRadius: "9999px",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    whiteSpace: "nowrap",
    transition: "background-color 0.15s ease",
  },
  activeTabButton: {
    backgroundColor: "#333d42",
  },
};

export default ViewBar;