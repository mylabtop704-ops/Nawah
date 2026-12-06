const iconProps = {
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
};

const MailIcon = () => (
    <svg {...iconProps}>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
    </svg>
);

const PhoneIcon = () => (
    <svg {...iconProps}>
        <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
    </svg>
);

const PinIcon = () => (
    <svg {...iconProps}>
        <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" />
        <circle cx="12" cy="10" r="2.5" />
    </svg>
);

const ClockIcon = () => (
    <svg {...iconProps}>
        <circle cx="12" cy="13" r="8" />
        <path d="M12 9v4l2.5 2M5 4 3 6M19 4l2 2" />
    </svg>
);

const info = [
    { label: "Email", value: "info@nawahsoft.com", icon: MailIcon },
    { label: "Phone", value: "+000 000 0000", icon: PhoneIcon },
    { label: "Location", value: "Egypt", icon: PinIcon },
    { label: "Hours", value: "Sun to Thu, 9am to 5pm", icon: ClockIcon },
];

function ContactInfo() {
    return (
        <aside className="rounded-3xl bg-primary-500 p-6 text-white md:p-10">
            <h2 className="text-xl font-semibold">Get in touch</h2>

            <ul className="mt-8 space-y-8 md:mt-10 md:space-y-16">
                {info.map(({ label, value, icon: Icon }) => (
                    <li key={label} className="flex items-start gap-4">
                        <span className="mt-1 shrink-0">
                            <Icon />
                        </span>
                        <div>
                            <p className="text-xs font-semibold text-accent-500">
                                {label}
                            </p>
                            <p className="mt-1 text-sm">{value}</p>
                        </div>
                    </li>
                ))}
            </ul>
        </aside>
    );
}

export default ContactInfo;
