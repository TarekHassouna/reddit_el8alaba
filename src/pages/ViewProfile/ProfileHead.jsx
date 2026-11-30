import profilePic from "../../assets/profilePic.png"

function ProfileHead(){
    const username = 'KareemAdel4805'
    return(
        <div style={{display: 'flex', alignItems: 'center', gap:'10px', padding:'0px 0px 20px 0px'}}>
            <img src={profilePic}
            alt= "ProfilePic" 
            style={{
            width:'50px',
            height: '50px',
            borderRadius:'30px'
            }}></img>
            <div style={styles.container}>
                <h1 style={styles.displayName}>{username}</h1>
                <br></br>
                <p style={styles.username}>u/{username}</p>
            </div>
        </div>
    );
}

const styles = {
    container: {
      backgroundColor: '#0e1113',
      display: 'flex',
      flexDirection: 'column',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    },
    displayName: {
      color: '#8ba2ad',
      fontSize: '22px',
      fontWeight: 700,
      lineHeight: '0',
      margin: 0,
      letterSpacing: '-0.01em',
    },
    username: {
      color: '#8ba2ad',
      fontSize: '14px',
      fontWeight: 400,
      lineHeight: '0',
      margin: '2px 0 0 0',
    },
  };

export default ProfileHead