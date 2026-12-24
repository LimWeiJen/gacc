import Image from "next/image";
import { FaMapMarkerAlt, FaVideo } from "react-icons/fa";
import RegistrationImage from '@/public/images/registration/4e8ae4c4a160fae1538300c9de17cce4.webp'
import RegPoster1 from '@/public/images/registration/registration posters/1.png'
import RegPoster2 from '@/public/images/registration/registration posters/2.png'
import RegPoster3 from '@/public/images/registration/registration posters/3.png'
import RegPoster4 from '@/public/images/registration/registration posters/4.png'
import RegPoster5 from '@/public/images/registration/registration posters/5.png'

const DIRECTORY_VIDEO_URLS = {
  tournament: "https://www.youtube.com/watch?v=2tlXQHKGmJc",
  openingCeremony: "https://www.youtube.com/watch?v=g51Me9y1bKA",
};

export default function Events() {
  return (
    <div className="flex flex-col w-full bg-black min-h-screen">
      {/* Hero Section */}
      <section className="relative w-full min-h-[45vh] md:min-h-[50vh] flex flex-col items-center justify-center">
        <Image src={RegistrationImage} alt="Registration Hero Image" className="absolute inset-0 w-full h-full border-none p-0! opacity-40 object-cover" priority placeholder="blur" />
        <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 animate-swipe-up">
          <h1 className="font-main-title text-gold font-bold tracking-widest drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)] text-[min(8vw,4.5rem)] leading-none text-center">
            EVENTS
          </h1>
        </div>
      </section>

      {/* Content Section */}
      <section className="w-full py-24 px-6 md:px-24 flex flex-col items-center gap-32">
        
        {/* Event 1 */}
        <div className="flex flex-col items-center w-full max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="font-main-title text-gold text-2xl md:text-3xl font-bold tracking-wider mb-2">EVENT 1 - RAPID TEAM</h2>
            <p className="font-main-title text-white font-bold text-sm md:text-base tracking-widest">20 MAY 2027</p>
          </div>
          
          <div className="flex flex-col md:flex-row items-center md:items-start gap-12 w-full">
            <div className="w-full md:w-1/2 flex justify-center">
              <Image src={RegPoster1} alt="Classical Open Registration Fee Table" className="w-full max-w-md aspect-[4/5] object-contain border-none !bg-[#FDFBF7] !text-black" />
            </div>
            
            <div className="w-full md:w-1/2 flex flex-col items-center md:items-start gap-8 text-white font-content pt-4">
              <div className="text-center md:text-left">
                <p className="font-bold text-lg mb-1 tracking-wider">APPLICATION CLOSING DATE :</p>
                <p className="text-gray-300">13 MAY 2027</p>
              </div>
              
              <div className="text-center md:text-left">
                <p className="font-bold text-lg mb-1 tracking-wider">Late Entry :</p>
                <p className="text-gray-300">150% of the relevant fees</p>
              </div>
              
              <a
                href="https://forms.gle/nVagNHZuzaraNMVc6"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-[#F9E29B] to-[#C9933B] hover:opacity-90 text-black font-button font-bold text-sm md:text-base px-8 py-3 rounded-full tracking-wider transition-all shadow-[0_4px_15px_rgba(238,177,66,0.4)] mt-2 inline-flex items-center justify-center w-full max-w-xs"
              >
                REGISTER NOW!
              </a>
            </div>
          </div>
        </div>

        {/* Event 2 */}
        <div className="flex flex-col items-center w-full max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="font-main-title text-gold text-2xl md:text-3xl font-bold tracking-wider mb-2">EVENT 2 - RAPID AGE GROUP</h2>
            <p className="font-main-title text-white font-bold text-sm md:text-base tracking-widest">21 MAY 2027</p>
          </div>
          
          <div className="flex flex-col md:flex-row items-center md:items-start gap-12 w-full">
            <div className="w-full md:w-1/2 flex justify-center">
              <Image src={RegPoster2} alt="Rapid Age Group Registration Fee Table" className="w-full max-w-md aspect-[4/5] object-contain border-none !bg-[#FDFBF7] !text-black" />
            </div>
            
            <div className="w-full md:w-1/2 flex flex-col items-center md:items-start gap-8 text-white font-content pt-4">
              <div className="text-center md:text-left">
                <p className="font-bold text-lg mb-1 tracking-wider">APPLICATION CLOSING DATE :</p>
                <p className="text-gray-300">13 MAY 2027</p>
              </div>
              
              <a
                href="https://forms.gle/W8teYNpg4zitkGV5A"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-[#F9E29B] to-[#C9933B] hover:opacity-90 text-black font-button font-bold text-sm md:text-base px-8 py-3 rounded-full tracking-wider transition-all shadow-[0_4px_15px_rgba(238,177,66,0.4)] mt-2 inline-flex items-center justify-center w-full max-w-xs"
              >
                REGISTER NOW!
              </a>
            </div>
          </div>
        </div>

        {/* Event 3 */}
        <div className="flex flex-col items-center w-full max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="font-main-title text-gold text-2xl md:text-3xl font-bold tracking-wider mb-2">EVENT 3 - RAPID OPEN</h2>
            <p className="font-main-title text-white font-bold text-sm md:text-base tracking-widest">30 MAY 2027</p>
          </div>
          
          <div className="flex flex-col md:flex-row items-center md:items-start gap-12 w-full">
            <div className="w-full md:w-1/2 flex justify-center">
              <Image src={RegPoster3} alt="Rapid Open Registration Fee Table" className="w-full max-w-md aspect-[4/5] object-contain border-none !bg-[#FDFBF7] !text-black" />
            </div>
            
            <div className="w-full md:w-1/2 flex flex-col items-center md:items-start gap-8 text-white font-content pt-4">
              <div className="text-center md:text-left">
                <p className="font-bold text-lg mb-1 tracking-wider">APPLICATION CLOSING DATE :</p>
                <p className="text-gray-300">23 MAY 2027</p>
              </div>
              
              <a
                href="https://forms.gle/adrBo9jJ1MzScumr8"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-[#F9E29B] to-[#C9933B] hover:opacity-90 text-black font-button font-bold text-sm md:text-base px-8 py-3 rounded-full tracking-wider transition-all shadow-[0_4px_15px_rgba(238,177,66,0.4)] mt-2 inline-flex items-center justify-center w-full max-w-xs"
              >
                REGISTER NOW!
              </a>
            </div>
          </div>
        </div>

        {/* Event 4 */}
        <div className="flex flex-col items-center w-full max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="font-main-title text-gold text-2xl md:text-3xl font-bold tracking-wider mb-2">EVENT 4 - BLITZ</h2>
            <p className="font-main-title text-white font-bold text-sm md:text-base tracking-widest">30 MAY 2027</p>
          </div>
          
          <div className="flex flex-col md:flex-row items-center md:items-start gap-12 w-full">
            <div className="w-full md:w-1/2 flex justify-center">
              <Image src={RegPoster4} alt="Blitz Registration Fee Table" className="w-full max-w-md aspect-[4/5] object-contain border-none !bg-[#FDFBF7] !text-black" />
            </div>
            
            <div className="w-full md:w-1/2 flex flex-col items-center md:items-start gap-8 text-white font-content pt-4">
              <div className="text-center md:text-left">
                <p className="font-bold text-lg mb-1 tracking-wider">APPLICATION CLOSING DATE :</p>
                <p className="text-gray-300">23 MAY 2027</p>
              </div>
              
              <a
                href="https://forms.gle/a7368W36Wwdbrkwa7"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-[#F9E29B] to-[#C9933B] hover:opacity-90 text-black font-button font-bold text-sm md:text-base px-8 py-3 rounded-full tracking-wider transition-all shadow-[0_4px_15px_rgba(238,177,66,0.4)] mt-2 inline-flex items-center justify-center w-full max-w-xs"
              >
                REGISTER NOW!
              </a>
            </div>
          </div>
        </div>

        {/* Event 5 */}
        <div className="flex flex-col items-center w-full max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="font-main-title text-gold text-2xl md:text-3xl font-bold tracking-wider mb-2">EVENT 5 - CLASSICAL OPEN</h2>
            <p className="font-main-title text-white font-bold text-sm md:text-base tracking-widest">31 MAY - 3 JUNE 2027</p>
          </div>
          
          <div className="flex flex-col md:flex-row items-center md:items-start gap-12 w-full">
            <div className="w-full md:w-1/2 flex justify-center">
              <Image src={RegPoster5} alt="Rapid Team Registration Fee Table" className="w-full max-w-md aspect-[4/5] object-contain border-none !bg-[#FDFBF7] !text-black" />
            </div>
            
            <div className="w-full md:w-1/2 flex flex-col items-center md:items-start gap-8 text-white font-content pt-4">
              <div className="text-center md:text-left">
                <p className="font-bold text-lg mb-1 tracking-wider">APPLICATION CLOSING DATE :</p>
                <p className="text-gray-300">23 MAY 2027</p>
              </div>
              
              <a
                href="https://forms.gle/TDbyXVaDLrhJauaF6"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-[#F9E29B] to-[#C9933B] hover:opacity-90 text-black font-button font-bold text-sm md:text-base px-8 py-3 rounded-full tracking-wider transition-all shadow-[0_4px_15px_rgba(238,177,66,0.4)] inline-flex items-center justify-center w-full max-w-xs"
              >
                REGISTER NOW!
              </a>
            </div>
          </div>
        </div>

        {/* Locations */}
        <div className="flex flex-col items-center w-full max-w-6xl gap-12">
          <div className="text-center">
            <h2 className="font-main-title text-gold text-2xl md:text-3xl font-bold tracking-wider mb-2">LOCATION</h2>
            <p className="font-main-title text-white font-bold text-sm md:text-base tracking-widest">TOURNAMENT &amp; OPENING CEREMONY</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full">
            {/* Tournament Location */}
            <div className="flex flex-col w-full overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.6)]">
              <div className="flex flex-col items-center text-center p-6 md:p-8">
                <h3 className="font-main-title text-gold text-xl md:text-2xl font-bold tracking-wider">TOURNAMENT LOCATION</h3>
              </div>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3983.8970370612983!2d101.65441927529379!3d3.1219267968535918!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31cdb47024217187%3A0x1e85ebc65d47d641!2sUniversiti%20Malaya!5e0!3m2!1sen!2smy!4v1788961956630!5m2!1sen!2smy"
                className="w-full aspect-video border-t border-gold/20"
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title="Google Maps - Tournament Location"
              />
                <div className="mt-4 font-content text-gray-300 text-center text-sm md:text-base leading-relaxed my-2 space-y-1">
                  <p className="text-white font-bold">KPPI, Universiti Malaya</p>
                  <p>50603 Kuala Lumpur</p>
                  <p>Wilayah Persekutuan Kuala Lumpur</p>
                </div>
              <a
                href={DIRECTORY_VIDEO_URLS.tournament}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center gap-3 bg-gradient-to-r from-[#F9E29B] to-[#C9933B] hover:opacity-90 text-black font-button font-bold text-sm md:text-base px-8 py-3 tracking-wider transition-all shadow-[0_4px_15px_rgba(238,177,66,0.4)]"
              >
                DIRECTORY VIDEO
                <FaVideo className="transition-transform group-hover:scale-110" />
              </a>
            </div>

            {/* Opening Ceremony Location */}
            <div className="flex flex-col w-full overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.6)]">
              <div className="flex flex-col items-center text-center p-6 md:p-8">
                <h3 className="font-main-title text-gold text-xl md:text-2xl font-bold tracking-wider">OPENING CEREMONY LOCATION</h3>
              </div>
              <iframe
                src="https://maps.google.com/maps?q=Tuanku%20Bahiyah%20Residential%20College%2C%20Universiti%20Malaya&t=&z=17&ie=UTF8&iwloc=&output=embed"
                className="w-full aspect-video border-t border-gold/20"
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title="Google Maps - Opening Ceremony Location"
              />
              <div className="mt-4 text-center font-content text-gray-300 text-sm md:text-base leading-relaxed my-2 space-y-1">
                <p className="text-white font-bold">Tuanku Bahiyah Residential College (KK2)</p>
                <p>Universiti Malaya</p>
                <p>Jalan Prof. Dr. Ungku Aziz</p>
                <p>50603 Kuala Lumpur</p>
              </div>
              <a
                href={DIRECTORY_VIDEO_URLS.openingCeremony}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center gap-3 bg-gradient-to-r from-[#F9E29B] to-[#C9933B] hover:opacity-90 text-black font-button font-bold text-sm md:text-base px-8 py-3 tracking-wider transition-all shadow-[0_4px_15px_rgba(238,177,66,0.4)]"
              >
                DIRECTORY VIDEO
                <FaVideo className="transition-transform group-hover:scale-110" />
              </a>
            </div>
          </div>
        </div>

      </section>
    </div>
  );
}