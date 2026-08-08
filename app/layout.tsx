import type { Metadata } from 'next';
import { Inter, Poppins } from 'next/font/google';
import './style.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const poppins = Poppins({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-poppins' });

export const metadata: Metadata = {
  title: 'Volt Energia Solar | Energia que transforma',
  description: 'Soluções em energia solar para residências, empresas, indústrias e projetos públicos.',
  openGraph: { title: 'Volt Energia Solar', description: 'Transformando energia solar em economia para o futuro.', type: 'website', locale: 'pt_BR' },
  icons: { icon: '/asa.jpg' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR" className={`${inter.variable} ${poppins.variable}`}><body>{children}</body></html>;
}
