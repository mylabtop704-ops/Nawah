import Container from "./Container";
const team = [
    { name: "Team member", role: "Developer" },
    { name: "Team member", role: "Designer" },
    { name: "Team member", role: "Developer" },
];

function Team() {
    return (
        <section className="bg-background-500 px-6 py-12 md:py-16">
            <Container>
                <h2 className="text-[28px] font-bold text-primary-500 md:text-[32px]">
                    The team
                </h2>

                <div className="mt-8 grid gap-8 md:grid-cols-3">
                    {team.map((member, index) => (
                        <div key={index} className="flex items-center gap-4">
                            {/* بدّل الـ div ده بـ <img> لما الصور تجهز */}
                            <div className="h-14 w-14 shrink-0 rounded-full bg-linear-to-br from-accent-500 to-secondary-500" />
                            <div>
                                <p className="text-sm font-semibold text-primary-500">
                                    {member.name}
                                </p>
                                <p className="text-xs text-text-500">
                                    {member.role}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
}

export default Team;
