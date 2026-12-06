function PageHero({ title, text }) {
    return (
        <section className="bg-background-500 px-6 py-12 text-center md:py-20">
            <h1 className="text-[34px] font-bold text-primary-500 md:text-[64px]">
                {title}
            </h1>
            <div className="mx-auto mt-3 h-1 w-48 rounded-full bg-linear-to-r from-secondary-500 to-accent-500" />
            <p className="mt-6 text-sm text-primary-500">{text}</p>
        </section>
    );
}

export default PageHero;
