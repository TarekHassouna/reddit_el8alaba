import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createCommunity } from "../../api/communitiesApi.js";
import "./CreateCommunity.css";

const NAME_RULE = /^[A-Za-z0-9_]{3,21}$/;

function CreateCommunity() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const isNameValid = NAME_RULE.test(name);

  function handleSubmit(e) {
        e.preventDefault();
        try {
            const community = createCommunity({ name, description: description.trim() });
            navigate(`/r/${community.name}`);
        } catch (err) {
            setError(err.message);
        }
    }


  return (
    <div className="cc-page">
      <h1 className="cc-heading">Create a community</h1>

      <form className="cc-card" onSubmit={handleSubmit}>
        <label className="cc-label" htmlFor="cc-name">Name</label>
        <div className="cc-name-wrap">
          <span className="cc-prefix">r/</span>
          <input
            id="cc-name"
            className="cc-input cc-name-input"
            maxLength={21}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setError("");
            }}
          />
          <span className="cc-counter">{name.length}/21</span>
        </div>
        {name.length > 0 && !isNameValid && (
          <p className="cc-error">
            Community names must be 3-21 characters, and can only contain letters, numbers, or underscores.
          </p>
        )}
        {error && <p className="cc-error">{error}</p>}

        <label className="cc-label" htmlFor="cc-desc">Description (optional)</label>
        <textarea
          id="cc-desc"
          className="cc-input"
          rows={4}
          maxLength={300}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <div className="cc-actions">
          <button
            className="cc-cancel"
            type="button"
            onClick={() => navigate(-1)}
          >
            Cancel
          </button>
          <button className="cc-submit" type="submit" disabled={!isNameValid}>
            Create community
          </button>
        </div>
      </form>
    </div>
  );

}



export default CreateCommunity;