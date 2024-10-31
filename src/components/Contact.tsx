import { Mail, MapPin, Phone, MessageSquareText } from 'lucide-react';

interface ContactProps {
  t: {
    title: string;
    info: {
        title: string;
        email: string;
        phone: string;
        location: string;
        telegram: string;
    };
    form: {
        name: string;
        email: string;
        message: string;
        send: string;
    };
  }
}

export default function Contact({ t }: ContactProps) {
  return (
    <section id="contact" className="py-20 bg-purple-950">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">
          {t.title}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold text-white mb-6">{t.info.title}</h3>
            <div className="space-y-4">
              <ContactInfo 
                icon={<Mail />}
                title={t.info.email}
                content="me@mdcdev.me"
              />
              <ContactInfo 
                icon={<Phone />}
                title={t.info.phone}
                content="+51 907 898 949"
              />
              <ContactInfo 
                icon={<MessageSquareText />}
                title={t.info.telegram}
                content="@MDC_DEV"
              />
              <ContactInfo 
                icon={<MapPin />}
                title={t.info.location}
                content="Lima, Perú"
              />
            </div>
          </div>
          <form className="space-y-6 pageclip-form" action="https://send.pageclip.co/31Oqm4JAd33K9RBfIVJVQ73DwvbnIx46/contact-form" method="post">
            <div>
              <label htmlFor="name" className="block text-purple-200 mb-2">{t.form.name}</label>
              <input
                type="text"
                id="name"
                name="name"
                className="w-full bg-purple-900/50 border border-purple-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-purple-200 mb-2">{t.form.email}</label>
              <input
                type="email"
                id="email"
                name="email"
                className="w-full bg-purple-900/50 border border-purple-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-purple-200 mb-2">{t.form.message}</label>
              <textarea
                id="message"
                name="message"
                rows={4}
                className="w-full bg-purple-900/50 border border-purple-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
              ></textarea>
            </div>
            <button
              type="submit"
              className="bg-purple-500 hover:bg-purple-600 text-white px-8 py-3 rounded-lg font-medium transition-colors w-full pageclip-form__submit"
            >
              <span>{t.form.send}</span>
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
    <div className="flex gap-4 items-center">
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