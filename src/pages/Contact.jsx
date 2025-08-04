import { Canvas } from "@react-three/fiber";
import React, { Suspense, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { Fox } from "../models/Fox";
import { Loader } from "@react-three/drei";
import userAlert from "../hooks/userAlert";
import Alert from "../components/Alert";

function Contact() {
  const [Form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [isLoading, setLoading] = useState(false);
  const [currentAnimation, setCurrentAnimation] = useState("idle");
  const formRef = useRef(null);

  const { alert, showAlert, hideAlert } = userAlert();

  function handleChange(e) {
    setForm({ ...Form, [e.target.name]: e.target.value });
  }
  function handleFocous() {
    setCurrentAnimation("walk");
  }
  function handleBlur() {
    setCurrentAnimation("idle");
  }

  function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setCurrentAnimation("hit");

    emailjs
      .send(
        import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
        {
          from_name: Form.name,
          to_name: "Anuj Kushwaha",
          from_email: Form.email,
          to_email: "anujkushwaha221@gmail.com",
          message: Form.message,
          reply_to: Form.email,
        },
        import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY
      )
      .then(() => {
        setLoading(false);

        setTimeout(() => {
          setCurrentAnimation("idle");
          setForm({ name: "", email: "", message: "" });
        }, [3000]);

        setTimeout(() => {
           showAlert({
          show: true,
          text: "Message sent successfully!",
          type: "success",
        });
        }, 3000);
      })
      .catch((error) => {
        setLoading(false);
        setCurrentAnimation("idle");
        console.log(error);
        setTimeout(() => {
          showAlert({
          show: true,
          text: "Someting went wrong while sending the message",
          type: "danger",
        });
        }, 3000);
      });
  }

  return (
    <section className="realtive flex lg:flex-row flex-col max-container  bg-gray-100 pt-25">

      {alert.show && <Alert {...alert} />}
    

      <div className="flex-1 flex flex-col items-center justify-center px-4 py-6 lg:h-auto">
        <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-blue-400 to-blue-500 mb-5">
          Get in touch
        </h1>

        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md flex flex-col gap-5 bg-white p-6 rounded-xl shadow-md"
        >
          <label className="text-sm font-medium text-gray-700">
            Name
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              className="mt-2 w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
              required
              value={Form.name}
              onChange={handleChange}
              onFocus={handleFocous}
              onBlur={handleBlur}
            />
          </label>

          <label className="text-sm font-medium text-gray-700">
            Email
            <input
              type="email"
              name="email"
              placeholder="your@gmail.com"
              className="mt-2 w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
              required
              value={Form.email}
              onChange={handleChange}
              onFocus={handleFocous}
              onBlur={handleBlur}
            />
          </label>

          <label className="text-sm font-medium text-gray-700">
            Your Message
            <textarea
              name="message"
              rows={4}
              placeholder="Let me know how I can help you!"
              className="mt-2 w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
              required
              value={Form.message}
              onChange={handleChange}
              onFocus={handleFocous}
              onBlur={handleBlur}
            ></textarea>
          </label>

          <button
            type="submit"
            className="bg-blue-400 text-white font-semibold py-3 px-5 rounded-md hover:bg-blue-500 transition-all duration-300"
            onFocus={handleFocous}
            onBlur={handleBlur}
          >
            {isLoading ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>

      <div className="lg:w-1/2 w-full lg:h-auto md:h-[550px] h-[350px]">
        <Canvas
          camera={{
            position: [0, 0, 5],
            fov: 75,
            near: 0.1,
            far: 1000,
          }}
        >
          <directionalLight intensity={2.5} position={[0, 0, 1]} />
          <ambientLight intensity={0.5} />
          <Suspense fallback={<Loader />}>
            <Fox
              currentAnimation={currentAnimation}
              position={[0.5, 0.35, 0]}
              rotation={[12.6, -0.6, 0]}
              scale={[0.7, 0.7, 0.7]}
            />
          </Suspense>
        </Canvas>
      </div>
    </section>
  );
}

export default Contact;
