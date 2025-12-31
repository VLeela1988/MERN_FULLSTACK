import { useEffect, useState } from "react";

const Effect = () => {
  const [fev, statusFev] = useState(true);
  const [feverStatus, updateFeverStatus] = useState();
  useEffect(() => {
    if (fev) {
      updateFeverStatus("Yes, I have fever 🤒");
    } else {
       updateFeverStatus("No, I am fine 😊");
    }
  }, [fev]);

  const updateStatus = () => {
    statusFev(!fev);
  };
  return (
    <>
      <h1>Use Effect Example</h1>
      <h2>Do you have Fever?</h2>
      <h1>{feverStatus}</h1>
      <button onClick={updateStatus}>Update Status</button>
    </>
  );
};
export default Effect;
