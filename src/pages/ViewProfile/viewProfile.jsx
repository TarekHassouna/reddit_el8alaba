
import ViewBar from "./viewBar";
import ProfileSumm from "./ProfileSumm"
import Overview from "./ProfileOptions/Overview";
import ProfileHead from "./ProfileHead";

function ViewProfile(){
    return(
        <div style={styles.pageWrapper}>
            <div style={styles.contentContainer}>
                <div style={styles.leftColumn}>
                    <ProfileHead />
                    <ViewBar />
                    <Overview />
                </div>
                <div style={styles.rightSidebar}>
                    <ProfileSumm />
                </div>
            </div>
        </div>
    );
}

const styles = {
    pageWrapper: {
      minHeight: '100vh',
      backgroundColor: '#0e1113',
      display: 'flex',
      justifyContent: 'center',
      padding: '24px 16px',
    },
    contentContainer: {
      width: '100%',
      maxWidth: '1120px',
      display: 'flex',
      gap: '32px',
      alignItems: 'flex-start',
    },
    leftColumn: {
      flex: 1,
    },
    rightSidebar: {
      width: '312px',
      flexShrink: 0,
    },
  };


export default ViewProfile