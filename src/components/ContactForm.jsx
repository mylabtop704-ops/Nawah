
import { useState } from "react";
import emailjs from "@emailjs/browser";
import Button from "./Button";

const contactEmail = "ayadreham40@gmail.com";

const serviceOptions = [
    "Website Development",
    "UI/UX design",
    "From idea to launch",
];

const fieldClass =
    "w-full rounded-lg border border-primary-500/15 bg-background-500 px-4 text-sm text-text-500 outline-none transition-colors focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20";

const labelClass = "mb-3 block text-sm font-semibold text-primary-500";

function ContactForm() {
    const [values, setValues] = useState({
        name: "",
        email: "",
        service: "",
        message: "",
    });

    const [isSending, setIsSending] = useState(false);
    const [submitStatus, setSubmitStatus] = useState("");

    const handleChange = (event) => {
        const { name, value } = event.target;

        setValues((prev) => ({
            ...prev,
            [name]: value,
        }));

        setSubmitStatus("");
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        setIsSending(true);
        setSubmitStatus("");

        const templateParams = {
            to_email: contactEmail,
            name: values.name.trim(),
            email: values.email.trim(),
            reply_to: values.email.trim(),
            service: values.service || "Not specified",
            message: values.message.trim(),
        };

        try {
            await emailjs.send(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                templateParams,
                import.meta.env.VITE_EMAILJS_PUBLIC_KEY
            );

            setSubmitStatus("success");

            setValues({
                name: "",
                email: "",
                service: "",
                message: "",
            });

        } catch (error) {
            console.error("EmailJS Error:", error);
            setSubmitStatus("error");

        } finally {
            setIsSending(false);
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="space-y-8 rounded-3xl border border-primary-500/20 bg-white p-6 md:space-y-14 md:p-10"
        >
            {/* Name */}
            <div>
                <label htmlFor="name" className={labelClass}>
                    Name
                </label>

                <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={values.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className={`${fieldClass} h-[52px]`}
                />
            </div>

            {/* Email */}
            <div>
                <label htmlFor="email" className={labelClass}>
                    Email
                </label>

                <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={values.email}
                    onChange={handleChange}
                    placeholder="Your email address"
                    className={`${fieldClass} h-[52px]`}
                />
            </div>

            {/* Service */}
            <div>
                <label htmlFor="service" className={labelClass}>
                    Service
                </label>

                <select
                    id="service"
                    name="service"
                    value={values.service}
                    onChange={handleChange}
                    className={`${fieldClass} h-[52px]`}
                >
                    <option value="">Select a service</option>

                    {serviceOptions.map((option) => (
                        <option key={option} value={option}>
                            {option}
                        </option>
                    ))}
                </select>
            </div>

            {/* Message */}
            <div>
                <label htmlFor="message" className={labelClass}>
                    Message
                </label>

                <textarea
                    id="message"
                    name="message"
                    required
                    value={values.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project..."
                    className={`${fieldClass} min-h-[150px] resize-none py-3`}
                />
            </div>

            {/* Submit */}
            <Button type="submit">
                {isSending ? "Sending..." : "Send message"}
            </Button>

            {/* Success */}
            {submitStatus === "success" && (
                <p
                    role="status"
                    className="rounded-lg bg-green-50 p-4 text-sm font-medium text-green-700"
                >
                    Your message has been sent successfully. Thank you!
                </p>
            )}

            {/* Error */}
            {submitStatus === "error" && (
                <p
                    role="alert"
                    className="rounded-lg bg-red-50 p-4 text-sm font-medium text-red-600"
                >
                    Something went wrong. Please try again or email us directly.
                </p>
            )}
        </form>
    );
}

export default ContactForm;
