function Container({ as: Tag = "div", className = "", children, ...props }) {
    return (
        <Tag
            className={`mx-auto w-full max-w-[1328px] px-6 ${className}`}
            {...props}
        >
            {children}
        </Tag>
    );
}

export default Container;
