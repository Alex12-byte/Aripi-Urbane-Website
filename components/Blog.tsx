import React from 'react';

const blogPosts = [
    {
        imageSrc: "https://picsum.photos/seed/gardens-post/600/400",
        category: "Proiecte Comunitare",
        date: "15 Iulie, 2024",
        title: "Inaugurarea Grădinii Comunitare din Cartierul Verde",
        excerpt: "Am transformat un teren nefolosit într-o oază de verdeață. Peste 50 de voluntari au participat la plantare, iar acum locuitorii se bucură de legume proaspete și un spațiu de socializare."
    },
    {
        imageSrc: "https://picsum.photos/seed/eco-lifestyle/600/400",
        category: "Educație",
        date: "28 Iunie, 2024",
        title: "10 Sfaturi Simple pentru un Stil de Viață Sustenabil în Oraș",
        excerpt: "Descoperă cum mici schimbări în rutina zilnică pot avea un impact pozitiv major asupra mediului. De la reducerea plasticului la compostarea deșeurilor organice, fiecare gest contează."
    },
    {
        imageSrc: "https://picsum.photos/seed/recycle-event/600/400",
        category: "Evenimente",
        date: "5 Iunie, 2024",
        title: "Succes la Atelierul de Reciclare Creativă: Arta din Deșeuri",
        excerpt: "Peste 100 de participanți, tineri și adulți, au învățat cum să transforme obiecte vechi în decorațiuni și piese de mobilier utile. O zi plină de creativitate și conștientizare ecologică."
    },
    {
        imageSrc: "https://picsum.photos/seed/volunteer-day/600/400",
        category: "Voluntariat",
        date: "1 Mai, 2024",
        title: "Ziua Curățeniei Urbane: O Comunitate Unită pentru un Oraș Mai Curat",
        excerpt: "Echipele noastre de voluntari au colectat peste 2 tone de deșeuri din parcurile și zonele verzi ale orașului. Mulțumim tuturor celor implicați pentru efort și dedicare!"
    }
];

const BlogCard: React.FC<typeof blogPosts[0]> = ({ imageSrc, category, date, title, excerpt }) => (
    <div className="bg-white rounded-lg overflow-hidden shadow-lg group flex flex-col">
        <div className="overflow-hidden">
            <img src={imageSrc} alt={title} className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500 ease-in-out" />
        </div>
        <div className="p-6 flex flex-col flex-grow">
            <p className="text-teal-600 font-semibold text-sm mb-1">{category}</p>
            <h3 className="text-xl font-bold text-gray-800 mb-2 flex-grow">{title}</h3>
            <p className="text-gray-600 mb-4">{excerpt}</p>
            <div className="mt-auto pt-4 border-t border-gray-100">
                <p className="text-gray-500 text-sm">{date}</p>
            </div>
        </div>
    </div>
);


const Blog: React.FC = () => {
    return (
        <div className="pt-24 bg-gray-50">
            <section id="blog-header" className="py-16 text-center">
                <div className="container mx-auto px-6">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Noutăți și Articole</h1>
                    <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                        Fii la curent cu ultimele noastre proiecte, evenimente și povești de succes din comunitate.
                    </p>
                </div>
            </section>

            <section id="blog-grid" className="py-12 pb-20">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {blogPosts.map((post, index) => (
                            <BlogCard key={index} {...post} />
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Blog;
