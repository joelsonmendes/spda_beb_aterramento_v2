import './globals.css';

export const metadata = {
  title: 'Laboratório SPDA | SENAI Hub',
  description: 'Laboratório de engenharia para SPDA, equipotencialização, aterramento e DPS.',
};

export const viewport = { themeColor: '#0B132B' };

export default function Layout({ children }) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
