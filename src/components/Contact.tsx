import { Mail, MapPin, Phone } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-purple-950">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">
          Get In Touch
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
            <div className="space-y-4">
              <ContactInfo 
                icon={<Mail />}
                title="Email"
                content="contact@mdcdev.me"
              />
              <ContactInfo 
                icon={<Phone />}
                title="Phone"
                content="+1 (555) 123-4567"
              />
              <ContactInfo 
                icon={<MapPin />}
                title="Location"
                content="New York, NY"
              />
            </div>
          </div>
          <form className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-purple-200 mb-2">Name</label>
              <input
                type="text"
                id="name"
                className="w-full bg-purple-900/50 border border-purple-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-purple-200 mb-2">Email</label>
              <input
                type="email"
                id="email"
                className="w-full bg-purple-900/50 border border-purple-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-purple-200 mb-2">Message</label>
              <textarea
                id="message"
                rows={4}
                className="w-full bg-purple-900/50 border border-purple-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
              ></textarea>
            </div>
            <button
              type="submit"
              className="bg-purple-500 hover:bg-purple-600 text-white px-8 py-3 rounded-lg font-medium transition-colors w-full"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function ContactInfo({ 
  icon, 
  title, 
  content 
}: { 
  icon: React.ReactNode; 
  title: string; 
  content: string;
}) {
  return (
    <div className="flex items-start gap-4">
      <div className="text-purple-400">
        {icon}
      </div>
      <div>
        <h4 className="text-purple-200 font-medium">{title}</h4>
        <p className="text-white">{content}</p>
      </div>
    </div>
  );
}