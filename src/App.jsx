import React, { useReducer } from "react";

// 1. Initial State Definition
const initialState = {
  step: 1,
  formData: {
    name: "",
    email: "",
    username: "",
    password: "",
  },
  isSubmitted: false,
};

// 2. Pure Reducer Function
function formReducer(state, action) {
  switch (action.type) {
    case "UPDATE_FIELD":
      return {
        ...state,
        formData: {
          ...state.formData,
          [action.field]: action.value,
        },
      };
    case "NEXT_STEP":
      return { ...state, step: state.step + 1 };
    case "PREVIOUS_STEP":
      return { ...state, step: state.step - 1 };
    case "SUBMIT_FORM":
      return { ...state, isSubmitted: true };
    case "RESET_FORM":
      return initialState;
    default:
      return state;
  }
}

// 3. Main Form Component
const RegistrationForm = () => {
  const [state, dispatch] = useReducer(formReducer, initialState);

  // Helper to handle input changes
  const handleChange = (e) => {
    dispatch({
      type: "UPDATE_FIELD",
      field: e.target.name,
      value: e.target.value,
    });
  };

  // UI for Successful Submission
  if (state.isSubmitted) {
    return (
      <div style={{ textAlign: "center", padding: "20px" }}>
        <h2>Registration Complete!</h2>
        <pre>{JSON.stringify(state.formData, null, 2)}</pre>
        <button onClick={() => dispatch({ type: "RESET_FORM" })}>
          Start New Registration
        </button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "400px", margin: "auto", padding: "20px", border: "1px solid #ddd" }}>
      <h2>Step {state.step} of 3</h2>

      {/* Step 1: Personal Details */}
      {state.step === 1 && (
        <section>
          <h3>Personal Details</h3>
          <input
            name="name"
            placeholder="Full Name"
            value={state.formData.name}
            onChange={handleChange}
            style={{ display: "block", width: "100%", marginBottom: "10px" }}
          />
          <input
            name="email"
            type="email"
            placeholder="Email Address"
            value={state.formData.email}
            onChange={handleChange}
            style={{ display: "block", width: "100%", marginBottom: "10px" }}
          />
          <button onClick={() => dispatch({ type: "NEXT_STEP" })}>Next</button>
        </section> 
      )}

      {/* Step 2: Account Details */}
      {state.step === 2 && (
        <section>
          <h3>Account Details</h3>
          <input
            name="username"
            placeholder="Username"
            value={state.formData.username}
            onChange={handleChange}
            style={{ display: "block", width: "100%", marginBottom: "10px" }}
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            value={state.formData.password}
            onChange={handleChange}
            style={{ display: "block", width: "100%", marginBottom: "10px" }}
          />
          <div style={{ display: "flex", gap: "10px" }}>
            <button onClick={() => dispatch({ type: "PREVIOUS_STEP" })}>Back</button>
            <button onClick={() => dispatch({ type: "NEXT_STEP" })}>Next</button>
          </div>
        </section>
      )}

      {/* Step 3: Review & Submit */}
      {state.step === 3 && (
        <section>
          <h3>Review & Submit</h3>
          <div style={{ background: "#ac4343ff", padding: "10px", marginBottom: "15px" }}>
            <p><strong>Name:</strong> {state.formData.name}</p>
            <p><strong>Email:</strong> {state.formData.email}</p>
            <p><strong>Username:</strong> {state.formData.username}</p>
          </div>
          <div style={{ display: "flex", gap: "10px" }}>
            <button onClick={() => dispatch({ type: "PREVIOUS_STEP" })}>Back</button>
            <button 
              onClick={() => dispatch({ type: "SUBMIT_FORM" })}
              style={{ backgroundColor: "#4CAF50", color: "white" }}
            >
              Submit Registration
            </button>
          </div>
        </section>
      )}
    </div>
  );
};

export default RegistrationForm;
