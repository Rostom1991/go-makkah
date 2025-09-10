import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "motion/react";

function Form() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const [name, setName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(null);
  const [error, setError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const user = { name, lastName, phone, email, message };
    axios
      .post("https://go-makkah1-backend.vercel.app/contact", user)
      .then((response) => {
        setSuccess(response.data.message);
        setTimeout(() => {
          setSuccess(false);
        }, 5000);

        setError(false);
        console.log("great!!");
      })
      .catch((error) => {
        setSuccess(null);
        setError(error.response.data.error);
        setTimeout(() => {
          setError(false);
        }, 5000);
      });
  };
  return (
    <div className=" flex items-center justify-center bg-gray-100  px-4">
      <div className="sm:w-1/3 h-1/2 max-w-md bg-white shadow-lg z-10 bg-gradient-to-l rounded-t-md from-rose-100 to-white p-6 relative">
        <motion.h2
          initial={{ x: "-100vw" }}
          animate={{ x: 0 }}
          transition={{ duration: 0.5, ease: "linear" }}
          className="text-2xl font-semibold text-gray-800 mb-1 text-center">
          Contactez-Nous
        </motion.h2>
        <p className="text-gray-500 text-xs text-center mb-6">
          N’hésitez Pas à Nous Ecrire
        </p>
        <span
          className={`${
            error
              ? " text-center my-4 text-[0.8rem] flex items-center justify-center py-1 text-rose-600"
              : "hidden"
          }`}>
          {" "}
          {error}
        </span>
        <span
          className={`${
            success
              ? " text-center bg-blue-700 my-4 px-12 flex items-center justify-center text-[0.6rem] py-2 text-white"
              : "hidden"
          }`}>
          {" "}
          {success}
        </span>

        <form onSubmit={handleSubmit} className="space-y-2">
          <div>
            <label htmlFor="name" className="block text-xs text-gray-700 mb-1">
              Nom
            </label>
            <input
              onChange={(e) => setName(e.target.value)}
              type="text"
              id="name"
              name="name"
              placeholder="John"
              required
              className="w-full border-gray-400 px-3 py-2 border rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-rose-700 focus:border-rose-700"
            />
          </div>

          <div>
            <label
              htmlFor="lastname"
              className="block text-xs text-gray-700 mb-1">
              Prénom
            </label>
            <input
              onChange={(e) => setLastName(e.target.value)}
              type="text"
              id="lastname"
              name="lastname"
              placeholder="Doe"
              required
              className="w-full border-gray-400 px-3 py-2 border rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-rose-700 focus:border-rose-700"
            />
          </div>

          <div>
            <label htmlFor="phone" className="block text-xs text-gray-700 mb-1">
              Teléphone
            </label>
            <input
              onChange={(e) => setPhone(e.target.value)}
              type="tel"
              id="phone"
              name="phone"
              placeholder="+1 555 123 4567"
              required
              className="w-full border-gray-400 px-3 py-2 border rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-rose-700 focus:border-rose-700"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-xs text-gray-700 mb-1">
              Email
            </label>
            <input
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              id="email"
              name="email"
              placeholder="hajj@example.com"
              required
              className="w-full border-gray-400 px-3 py-2 text-xs border rounded-lg focus:outline-none focus:ring-1 focus:ring-rose-700 focus:border-rose-700"
            />
          </div>

          <div>
            <label
              htmlFor="message"
              className="block text-xs text-gray-700 mb-1">
              Message
            </label>
            <textarea
              onChange={(e) => setMessage(e.target.value)}
              id="message"
              name="message"
              placeholder="Write your message..."
              rows="4"
              required
              className="w-full border-gray-400 px-3 py-2 border rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-rose-700 focus:border-rose-700"></textarea>
          </div>

          <button
            type="submit"
            className="w-full cursor-pointer text-xs tracking-widest font-light uppercase bg-rose-950 text-white py-2 px-4  shadow hover:bg-rose-900 transition">
            Envoyer
          </button>
        </form>
      </div>
    </div>
  );
}

export default Form;
