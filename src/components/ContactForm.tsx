import { useForm, SubmitHandler } from "react-hook-form";
import { useState } from "react";

type ContactValues = {
  sender: string;
  message: string;
};

export default function ContactForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<ContactValues>();

  const [data, setData] = useState<ContactValues | null>(null);
  const [open, setOpen] = useState(false);

  const onSubmit: SubmitHandler<ContactValues> = (formData) => {
    setData(formData);
    setOpen(true);
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} className="contact-form">

        <input
          placeholder="Your Name"
          {...register("sender", { required: "Name is required" })}
        />
        {errors.sender && <p className="error">{errors.sender.message}</p>}

        <textarea
          placeholder="Your Message"
          {...register("message", { required: "Message is required" })}
        />
        {errors.message && <p className="error">{errors.message.message}</p>}

        <button type="submit">Send Message</button>
      </form>

      {/* MODAL */}
      {open && data && (
        <div className="modal-overlay" onClick={() => setOpen(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <h2>Message Sent 🚀</h2>
            <p><strong>Name:</strong> {data.sender}</p>
            <p><strong>Message:</strong> {data.message}</p>

            <button onClick={() => setOpen(false)}>Close</button>
          </div>
        </div>
      )}
    </>
  );
}