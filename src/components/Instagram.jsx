import { motion } from 'framer-motion';
import { Heart, MessageCircle, ExternalLink, Plus } from 'lucide-react';

// Inline Instagram icon to resolve custom package build limitations
const Instagram = ({ size = 24, className = '', ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const InstagramFeed = () => {
  const posts = [
    {
      id: 1,
      type: 'Case Study',
      likes: '342',
      comments: '24',
      title: 'Hollywood Smile Transformation',
      desc: 'Check out this full arch smile makeover using custom ultra-thin porcelain veneers.',
      bgGradient: 'from-amber-500/20 to-neutral-900',
    },
    {
      id: 2,
      type: 'Clinical Tip',
      likes: '198',
      comments: '12',
      title: 'Sensitive Teeth? Read this.',
      desc: 'Explaining the clinical causes behind sudden tooth sensitivity and how to manage it.',
      bgGradient: 'from-cyan-500/20 to-neutral-900',
    },
    {
      id: 3,
      type: 'Behind the Scenes',
      likes: '512',
      comments: '45',
      title: 'Cairo University Clinics',
      desc: 'A look into our academic dental lab and standard surgical prep routines.',
      bgGradient: 'from-emerald-500/20 to-neutral-900',
    },
    {
      id: 4,
      type: 'Patient Day',
      likes: '286',
      comments: '18',
      title: 'Instant Teeth Whitening',
      desc: 'Before/after whitened details of our latest 45-minute in-office treatment.',
      bgGradient: 'from-pink-500/20 to-neutral-900',
    },
  ];

  return (
    <section
      id="instagram"
      className="py-24 bg-neutral-50 dark:bg-neutral-900/40 transition-colors duration-300 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-xs font-semibold tracking-[0.25em] uppercase text-amber-600 dark:text-amber-400 mb-3">
            Social Proof & Branding
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-neutral-900 dark:text-white">
            Connect on Instagram
          </h2>
          <div className="w-16 h-[2px] bg-amber-500 dark:bg-amber-400 mt-5"></div>
          <p className="text-sm md:text-base text-neutral-500 dark:text-neutral-400 max-w-xl mt-6">
            Get daily dental care tips, clinical transformations, and a look behind the scenes by following Dr. Peter's official personal channel.
          </p>
        </div>

        {/* Profile Card / Follow Callout */}
        <div className="max-w-2xl mx-auto mb-16 p-6 rounded-3xl bg-white dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-900 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            {/* Mock Avatar */}
            <div className="relative w-16 h-16 rounded-full bg-gradient-to-tr from-amber-500 via-purple-600 to-pink-500 p-[3px]">
              <div className="w-full h-full rounded-full bg-white dark:bg-neutral-950 flex items-center justify-center font-serif font-bold text-neutral-900 dark:text-white text-lg">
                P
              </div>
            </div>
            <div>
              <h3 className="font-bold text-neutral-900 dark:text-white text-lg flex items-center space-x-1.5">
                <span>@drpeet_</span>
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-500" title="Verified Profile"></span>
              </h3>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">
                Dr. Peter Ragaey • Dentist & Smile Artist
              </p>
              <div className="flex space-x-4 mt-1.5 text-xs text-neutral-500 dark:text-neutral-400">
                <span><strong>2.4k</strong> followers</span>
                <span><strong>450</strong> posts</span>
              </div>
            </div>
          </div>

          <a
            href="https://www.instagram.com/drpeet_/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 px-6 py-3 rounded-full bg-gradient-to-r from-amber-500 via-purple-600 to-pink-600 hover:opacity-90 text-white font-bold text-sm shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer"
          >
            <Instagram size={16} />
            <span>Follow Dr. Peter</span>
            <ExternalLink size={12} />
          </a>
        </div>

        {/* Instagram Grid (Mock Posts) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {posts.map((post) => (
            <motion.a
              key={post.id}
              href="https://www.instagram.com/drpeet_/"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: post.id * 0.05, duration: 0.5 }}
              className="relative aspect-square rounded-[2rem] overflow-hidden group shadow-md hover:shadow-xl transition-all duration-300 border border-neutral-100 dark:border-neutral-900 block"
            >
              {/* Card visual wrapper (Gradient representation of photos) */}
              <div className={`absolute inset-0 bg-gradient-to-b ${post.bgGradient} flex flex-col justify-between p-6 text-white`}>
                
                {/* Header Tag */}
                <div className="flex justify-between items-center w-full">
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-sm">
                    {post.type}
                  </span>
                  <Instagram size={16} className="opacity-80" />
                </div>

                {/* Center text showing clinical content */}
                <div className="my-auto text-center group-hover:scale-[1.02] transition-transform duration-300">
                  <h4 className="font-serif font-bold text-lg mb-2 line-clamp-1">{post.title}</h4>
                  <p className="text-[11px] text-neutral-300 line-clamp-3 leading-relaxed px-2">{post.desc}</p>
                </div>

                {/* Footer stats overlay */}
                <div className="flex items-center space-x-4 border-t border-white/10 pt-4 text-xs font-semibold">
                  <span className="flex items-center space-x-1.5">
                    <Heart size={14} className="fill-white" />
                    <span>{post.likes}</span>
                  </span>
                  <span className="flex items-center space-x-1.5">
                    <MessageCircle size={14} className="fill-white" />
                    <span>{post.comments}</span>
                  </span>
                </div>

              </div>

              {/* Hover Zoom Filter */}
              <div className="absolute inset-0 bg-neutral-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-white/90 text-neutral-950 flex items-center justify-center shadow-lg transform scale-75 group-hover:scale-100 transition-transform duration-300">
                  <Plus size={20} />
                </div>
              </div>
            </motion.a>
          ))}
        </div>

      </div>
    </section>
  );
};

export default InstagramFeed;
