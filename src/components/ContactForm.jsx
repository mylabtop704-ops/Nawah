import { useState } from "react";
import Button from "./Button";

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

    const handleChange = (event) => {
        const { name, value } = event.target;
        setValues((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        console.log(values);
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="space-y-8 rounded-3xl border border-primary-500/20 bg-white p-6 md:space-y-14 md:p-10"
        >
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
                    className={`${fieldClass} h-[52px]`}
                />
            </div>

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
                    className={`${fieldClass} h-[52px]`}
                />
            </div>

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
                    <option value="" />
                    {serviceOptions.map((option) => (
                        <option key={option} value={option}>
                            {option}
                        </option>
                    ))}
                </select>
            </div>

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
                    className={`${fieldClass} min-h-[150px] resize-none py-3`}
                />
            </div>

            <Button type="submit">Send message</Button>
        </form>
    );
}

export default ContactForm;
