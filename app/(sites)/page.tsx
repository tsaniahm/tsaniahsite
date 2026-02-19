import Image from "next/image";

const MainPage = () => {
    return (
        <main className="mipn-h-screen bg-neutral-950 text-neutral-100">
            {/* HERO */}
            <section className="relative min-h-screen overflow-hidden">
                {/* Image */}
                <div className="absolute inset-0 lg:inset-y-0 lg:right-0 lg:left-auto lg:w-1/2">
                    <Image
                        src="https://ik.imagekit.io/tsaniahmsite/IMG_2489.HEIC"
                        alt="Mountain landscape"
                        fill
                        priority
                        className="object-cover"
                    />
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black lg:bg-gradient-to-r lg:from-black lg:via-black/80 lg:to-transparent" />

                {/* Content */}
                <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 py-24 lg:max-w-full lg:w-9/10">
                    <div className="mb-2 flex flex-col gap-y-6">
                        <div className="relative h-16 w-16">
                            {/* Ping layer */}
                            <span className="absolute inset-0 rounded-full bg-neutral-400/70 animate-ping" />

                            {/* Avatar */}
                            <div className="relative h-16 w-16 overflow-hidden rounded-full ring-1 ring-neutral-700">
                                <Image
                                    src="https://ik.imagekit.io/tsaniahmsite/myavatar%20(1).jpeg"
                                    alt="Tsaniah avatar"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </div>

                        <p className="text-xs tracking-[0.3em] text-yellow-400 uppercase sm:text-sm">
                            A Visual Journal by Tsaniah
                        </p>
                    </div>

                    <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl md:text-6xl">
                        A space to keep
                        <span className="block bg-gradient-to-r from-neutral-200 to-neutral-500 bg-clip-text text-transparent">
                            memories, places, and stories
                        </span>
                    </h1>

                    <p className="mt-6 max-w-xl text-base leading-relaxed text-neutral-400 sm:text-lg">
                        This space brings together photography, travel, cinema, books, and music into one immersive visual journal — a place where moments, stories, and memories are carefully collected and given room to live
                    </p>

                    <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                        <button className="rounded-xl bg-white px-8 py-4 text-sm font-semibold text-black
  transition-all duration-150 ease-in-out
  hover:scale-105 hover:-translate-y-1 hover:shadow-2xl">
                            Get To Know Tsaniah
                        </button>
                        <button className="rounded-xl border border-neutral-700 px-8 py-4 text-sm font-semibold text-neutral-200
  transition-all duration-150 ease-in-out
  hover:scale-105 hover:-translate-y-1 hover:border-neutral-400 hover:bg-neutral-800">
                            See Things She Likes
                        </button>
                    </div>
                </div>
            </section>

            <section className="w-full bg-white py-20 text-neutral-900 sm:py-28">
                <div className="mx-auto grid w-full px-12 grid-cols-1 items-center gap-14  md:grid-cols-5">

                    {/* Image 3:4 */}
                    <div className="relative mx-auto w-full max-w-sm md:max-w-none">
                        <div className="relative aspect-[3/4] w-full overflow-hidden shadow-2xl">
                            <Image
                                src="https://ik.imagekit.io/tsaniahmsite/tsaniah2%20.jpeg"
                                alt="Tsaniah portrait"
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>

                    {/* Text Content */}
                    <div className="col-span-2">
                        <p className="text-sm uppercase tracking-[0.3em] text-neutral-500">
                            About Me
                        </p>

                        <h2 className="mt-6 text-4xl font-semibold leading-tight sm:text-5xl">
                            Tsaniah Munfidah
                        </h2>

                        <p className="mt-4 text-lg text-neutral-600">
                            Frontend Engineer · Visual Storyteller · Curious Explorer
                        </p>

                        <p className="mt-8 text-lg leading-relaxed text-neutral-700">
                            I’m a frontend engineer who sees the web as a canvas for storytelling.
                            Beyond writing code, I’m deeply drawn to photography, travel, films,
                            books, and music — the things that shape how I see the world.

                            I love capturing quiet moments through a lens, getting lost in new
                            cities, collecting scenes from movies that inspire me, highlighting
                            lines from books that stay with me, and attaching songs to memories.

                            This space is where all of those passions meet — where technology
                            becomes a medium to document life visually, thoughtfully, and
                            cinematically.
                        </p>
                    </div>
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 col-span-2">
                        {[
                            "https://ik.imagekit.io/tsaniahmsite/tsaniah1.jpeg",
                            "https://ik.imagekit.io/tsaniahmsite/tsaniah1.jpeg",
                            "https://ik.imagekit.io/tsaniahmsite/tsaniah1.jpeg",
                            "https://ik.imagekit.io/tsaniahmsite/tsaniah1.jpeg",
                            "https://ik.imagekit.io/tsaniahmsite/tsaniah1.jpeg",
                            "https://ik.imagekit.io/tsaniahmsite/tsaniah1.jpeg"
                        ].map((src, i) => (
                            <div
                                key={i}
                                className="group relative aspect-3/4 overflow-hidden"
                            >
                                <Image
                                    src={src}
                                    alt={`Gallery ${i + 1}`}
                                    fill
                                    className="object-cover transition duration-500 ease-out group-hover:scale-110"
                                />

                                {/* subtle dark overlay on hover */}
                                <div className="absolute inset-0 bg-black/0 transition group-hover:bg-black/20" />
                            </div>
                        ))}
                    </div>

                </div>
            </section>


            {/* INTRO STORY */}
            <section className="mx-auto max-w-5xl px-6 py-20 text-center sm:py-28">
                <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">
                    Not a diary. Not a gallery. Not a playlist.
                </h2>
                <p className="mt-8 text-lg leading-relaxed text-neutral-400 sm:text-xl">
                    This is where your travels meet your photography. Where your favorite
                    movie scenes live next to the real places you’ve visited. Where books,
                    quotes, and music are attached to moments in time.
                </p>
                <p className="mt-6 text-lg leading-relaxed text-neutral-400 sm:text-xl">
                    A personal storyboard of your life, told visually.
                </p>
            </section>

            {/* FEATURES */}
            <section className="mx-auto max-w-7xl px-6 py-24">
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {features.map((item) => (
                        <div
                            key={item.title}
                            className="overflow-hidden rounded-3xl border border-neutral-800 bg-neutral-900/40 transition hover:border-neutral-600"
                        >
                            <div className="relative h-48 w-full sm:h-56">
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div className="p-6 sm:p-8">
                                <h3 className="text-xl font-semibold sm:text-2xl">
                                    {item.title}
                                </h3>
                                <p className="mt-4 text-sm leading-relaxed text-neutral-400 sm:text-base">
                                    {item.desc}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* EXPERIENCE */}
            <section className="border-y border-neutral-800 bg-neutral-900/40">
                <div className="mx-auto max-w-6xl px-6 py-24 text-center">
                    <h2 className="text-3xl font-semibold sm:text-4xl">
                        Designed for immersion, not distraction
                    </h2>
                    <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-neutral-400 sm:text-xl">
                        The dark, cinematic interface keeps the focus on what matters —
                        your visuals and your stories. No noise. No clutter. Just memories
                        presented like scenes in a film.
                    </p>

                    <div className="relative mt-16 h-72 w-full overflow-hidden rounded-3xl border border-neutral-800 sm:h-96 lg:h-[28rem]">
                        <Image
                            src="https://images.unsplash.com/photo-1492724441997-5dc865305da7?q=80&w=2070&auto=format&fit=crop"
                            alt="Cinematic workspace"
                            fill
                            className="object-cover opacity-70"
                        />
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="mx-auto max-w-5xl px-6 py-24 text-center sm:py-32">
                <h2 className="text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
                    Start turning your memories into a visual masterpiece
                </h2>
                <p className="mt-8 text-lg leading-relaxed text-neutral-400 sm:text-xl">
                    Because your photos, your travels, your favorite frames, and your
                    stories deserve more than being lost in folders and playlists.
                </p>

                <button className="mt-14 rounded-2xl bg-white px-10 py-5 text-base font-semibold text-black hover:opacity-90">
                    Create Your Space
                </button>
            </section>

            {/* FOOTER */}
            <footer className="border-t border-neutral-800 py-12 text-center text-sm text-neutral-500">
                © {new Date().getFullYear()} Visual Story — crafted for people who see
                life like a film.
            </footer>
        </main>
    );
};

const features = [
    {
        title: "Map Your Journeys",
        desc: "Pin every city, town, and hidden place you’ve visited. Attach photos, notes, and the feelings you had in that exact moment.",
        image:
            "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?q=80&w=2070&auto=format&fit=crop",
    },
    {
        title: "Collect Cinematic Frames",
        desc: "Save screenshots of movie scenes that inspire you and write why they matter — lighting, composition, color, or emotion.",
        image:
            "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=2070&auto=format&fit=crop",
    },
    {
        title: "Build a Reading Timeline",
        desc: "Track books you’ve read with favorite quotes, moods, and where you were when you read them.",
        image:
            "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=2070&auto=format&fit=crop",
    },
    {
        title: "Soundtrack Your Places",
        desc: "Attach songs to locations and revisit the soundtrack of your travels anytime.",
        image:
            "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=2070&auto=format&fit=crop",
    },
    {
        title: "Curated Photography Gallery",
        desc: "Organize your best shots into a beautiful, distraction-free gallery across journeys and moments.",
        image:
            "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?q=80&w=2070&auto=format&fit=crop",
    },
    {
        title: "Your Life as a Storyboard",
        desc: "See your experiences arranged like scenes in a film — visual, chronological, meaningful.",
        image:
            "https://images.unsplash.com/photo-1492724441997-5dc865305da7?q=80&w=2070&auto=format&fit=crop",
    },
];

export default MainPage;
