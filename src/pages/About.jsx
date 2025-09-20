import React from 'react';
import { FaFacebook, FaInstagram, FaLinkedin, FaGithub } from 'react-icons/fa';
import { motion } from 'framer-motion';
// Animation variants
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  };
const ProfileCard = ({ name, role, bio, image, socials }) => {
  return (
    <div className="max-w-7xl mx-auto py-15">
      <motion.div
        className="flex flex-col"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        variants={fadeUp}
      >
        <div className="text-center mb-12 space-y-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-4 khmer-font">
            <p className="bg-gradient-to-l from-indigo-600 via-fuchsia-600 to-blue-600 text-transparent bg-clip-text py-2">
              អំពីយើង
            </p>
          </h1>
          <p className="text-gray-700 max-w-xl mx-auto">
            យើងផ្តល់សេវាកម្មគ្រប់ប្រភេទ ដើម្បីជួយអាជីវកម្ម
            និងគម្រោងរបស់អ្នកឱ្យរីកចម្រើន។
          </p>
        </div>

        {/* Two Columns */}
        <div className="max-w-4xl mx-auto">
          <div
            className="flex flex-col md:flex-row items-center rounded-xl shadow-lg p-6 md:p-8 border border-gray-100 transition-all duration-300 hover:shadow-xl"
            style={{
              background: 'rgba(255, 255, 255, 0.8)',
              backdropFilter: 'blur(10px)',
            }}
          >
            {/* Profile Image */}
            <div className="relative w-48 h-48 mx-auto">
              <img
                src={image}
                alt={name}
                className="w-48 h-48 rounded-full object-cover border-4 border-sky-600 shadow-lg hover:scale-105 transition-transform duration-300"
              />
            </div>

            {/* Profile Info */}
            <div className="md:w-2/3 md:pl-8 text-center md:text-left">
              <h2 className="text-3xl font-bold text-gray-800">{name}</h2>
              <p className="text-sky-600 font-medium mt-2 mb-4">{role}</p>
              <div className="w-16 h-1 bg-blue-500 mb-4 rounded-full hidden md:block"></div>
              <p className="text-gray-600 mt-4 leading-relaxed">{bio}</p>

              {/* Social Icons */}
              <div className="flex justify-center md:justify-start space-x-6 mt-6">
                {socials.facebook && (
                  <a
                    href={socials.facebook}
                    className="text-sky-600 hover:scale-125 transition-transform"
                  >
                    <FaFacebook size={28} />
                  </a>
                )}
                {socials.instagram && (
                  <a
                    href={socials.instagram}
                    className="text-pink-500 hover:scale-125 transition-transform"
                  >
                    <FaInstagram size={28} />
                  </a>
                )}
                {socials.linkedin && (
                  <a
                    href={socials.linkedin}
                    className="text-blue-500 hover:scale-125 transition-transform"
                  >
                    <FaLinkedin size={28} />
                  </a>
                )}
                {socials.github && (
                  <a
                    href={socials.github}
                    className="text-gray-800 hover:scale-125 transition-transform"
                  >
                    <FaGithub size={28} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

// Example usage
export default function App() {
  return (
    <div className="min-h-auto flex justify-center bg-gradient-to-br from-sky-100 via-white to-purple-100">
      <ProfileCard
        name="ខ្ទិស សន្ទិក"
        role="អ្នកបង្កើត និងអភិវឌ្ឍគេហទំព័រ (Website Creator & Developer) 🎯"
        bio="Website នេះក៏មានមុខងារជំរុញការស្វែងយល់ និងអនុវត្តបច្ចេកវិទ្យាថ្មីៗ ដើម្បីអោយអ្នកប្រើមានបទពិសោធន៍ឌីជីថលទាន់សម័យ។ តាមរយៈវេទិកានេះ អ្នកប្រើអាចចែករំលែកគំនិត សំណួរ និងការប្រកែកបទពិសោធន៍ រួមជាមួយអ្នកផ្សេងៗក្នុងសហគមន៍ ដើម្បីជំរុញការអភិវឌ្ឍជំនាញ និងការសិក្សាបន្តរបស់ពួកគេ។វ"
        image="https://z-p3-scontent.fpnh5-3.fna.fbcdn.net/v/t39.30808-6/476794752_916242930670113_7722513519994861961_n.jpg?_nc_cat=108&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeG0EWdVE23Pqi2h6k4aceSyLnOFzZkofv0uc4XNmSh-_aO65D9DvVvj3iWTnxYCFxRMxqb0LBOgfd8og82saRrw&_nc_ohc=e_UvrSGAFGQQ7kNvwG9t5bD&_nc_oc=AdlazAnmvHTBdbLT4vJ87MN-NoBJuBibAqljURem-3mthaMywbGYit-xQAJN1ongxwg&_nc_zt=23&_nc_ht=z-p3-scontent.fpnh5-3.fna&_nc_gid=LlKjSsX211Akhk9F1Hsh2g&oh=00_Afa090LB_hoZFI_wrkzrQ7TPH4UtEl2hiq2JtqLBlO6r_w&oe=68C9B42B"
        socials={{
          facebook: 'https://facebook.com',
          instagram: 'https://instagram.com',
          linkedin: 'https://linkedin.com',
          github: 'https://github.com',
        }}
      />
    </div>
  );
}
