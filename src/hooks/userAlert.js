import { useState } from "react";

function useUserAlert() {
  const [alert, setAlert] = useState({ show: false, text: "", type: "danger" });

  const showAlert = ({ text, type = "danger" }) => {
    setAlert({
      show: true,
      text,
      type,
    });

    
    setTimeout(() => {
      setAlert({
        show: false,
        text: "",
        type: "danger",
      });
    }, 2000);
  };

  const hideAlert = () => {
    setAlert({
      show: false,
      text: "",
      type: "danger",
    });
  };

  return { alert, showAlert, hideAlert };
}

export default useUserAlert;
