import { CURRENT_USER,joinCommunity,leaveCommunity } from "../../api/communitiesApi.js";
import "./JoinButton.css";

function JoinButton({community, onChange}) {
    const isModerator = community.creator === CURRENT_USER;
    const joined = community.members.includes(CURRENT_USER);

    function handleClick() {
        if (joined) {
            leaveCommunity(community.name);
        } else {
            joinCommunity(community.name);
        }
        if (onChange) onChange();
    }

    if (isModerator) {
        return <span className="jb-mod">Moderator</span>;
    }

    return (
        <button type="button" className={joined ? "jb-button jb-joined" : "jb-button"} onClick={handleClick}>
            {joined ? (<><span className="jb-label-joined">Joined</span>  <span className="jb-label-leave">Leave</span> </>)
            :("join") } 
        </button>
    );
}

export default JoinButton;
