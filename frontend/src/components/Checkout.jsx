// Purpose: Renders the reusable React Checkout interface.
// Flow: Receives props or store state, handles interactions, renders JSX, and exports the component.

import { RAZORPAY_KEY_ID } from "../const/env.const";

const loadScript = (src) => {
  return new Promise((resolve) => {
    if (document.querySelector(`script[src="${src}"]`)) {
      return resolve(true);
    }

    const script = document.createElement("script");
    script.src = src;
    script.async = true;

    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);

    document.body.appendChild(script);
  });
};

const handlePayment = async (orderId, handler, userInfo = {}) => {
  try {
    const isScriptLoaded = await loadScript(
      "https://checkout.razorpay.com/v1/checkout.js"
    );

    if (!isScriptLoaded) {
      console.error(
        "Razorpay SDK failed to load. Check your network connection."
      );
      alert(
        "Payment gateway failed to load. Please check your internet connection and try again."
      );
      return;
    }

    if (!window.Razorpay) {
      console.error("Razorpay SDK is missing on the window object.");
      return;
    }

    const options = {
      key: RAZORPAY_KEY_ID,
      order_id: orderId,
      handler: function (response) {
        handler?.(response);
      },
      prefill: {
        name: userInfo?.name || "",
        email: userInfo?.email || "",
        contact: userInfo?.contact || "",
      },
      theme: {
        color: "#1D4ED8",
      },
    };

    const paymentObject = new window.Razorpay(options);

    paymentObject.on("payment.failed", function (response) {
      console.error("Payment failed:", response.error);
      alert(
        `Payment failed: ${
          response.error.description || "Please try again."
        }`
      );
    });

    paymentObject.open();
  } catch (error) {
    console.error("An error occurred during payment initialization:", error);
  }
};

export default handlePayment;