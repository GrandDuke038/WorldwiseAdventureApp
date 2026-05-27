import Map from "../Components/Map";
import Sidebar from "../Components/Sidebar";
import User from "../Components/User";
import styles from "./AppLayout.module.css";

function AppLayOut() {
  return (
    <div className={styles.app}>
      <Sidebar />
      <Map />
      <User />
    </div>
  );
}

export default AppLayOut;
